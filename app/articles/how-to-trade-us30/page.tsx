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

const SLUG = "how-to-trade-us30";
const CATEGORY = "أدلة التداول";
const CATEGORY_HREF = "/articles";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "كيفية تداول مؤشر داو جونز US30",

  seoTitle: "كيفية تداول مؤشر داو جونز US30",

  shortTitle: "تداول مؤشر داو جونز",

  description:
    "دليل شامل لتداول مؤشر داو جونز US30، يشمل قيمة النقطة وحجم اللوت والهامش وساعات التداول والاستراتيجيات وتكاليف التداول وأهم شركات تداول المؤشر.",

  subcategory: CATEGORY,

  articleType: "دليل تداول المؤشرات",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "تداول مؤشر داو جونز US30 عبر منصات التداول الإلكترونية وتحليل حركة المؤشرات الأمريكية",

  heroCaption:
    "يتيح تداول مؤشر داو جونز التعرض لحركة أسعار مجموعة من أبرز الشركات الأمريكية من خلال أدوات مالية متعددة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",
  brokers: "/brokers",
  compareAccounts: "/compare-accounts",

  bestIndexBrokers: "/best-brokers/indices",

  economicCalendar: "/tools/economic-calendar",

  technicalAnalysis: "/technical-analysis",

  riskCalculator: "/tools/risk-calculator",
  lotCalculator: "/tools/lot-size-calculator",
  pipCalculator: "/tools/pip-calculator",
  profitCalculator: "/tools/profit-calculator",
  marginCalculator: "/tools/margin-calculator",
  leverageCalculator: "/tools/leverage-calculator",

  nasdaq: "/articles/nasdaq-100-trading-guide",
  sp500: "/articles/sp500-trading-guide",
  dowForecast: "/articles/dow-jones-forecast-2027",

  marketHours: "/articles/us-stock-market-hours",

  macd: "/articles/macd-indicator",
  atr: "/articles/atr-indicator",
  fibonacci: "/articles/fibonacci-trading-levels",
  gaps: "/articles/price-gaps-trading",
  headAndShoulders: "/articles/head-and-shoulders-pattern",

  slippage: "/articles/forex-slippage",
  leverage: "/articles/high-leverage-trading-risks",
  spread: "/articles/fixed-vs-variable-spread",
  swap: "/articles/forex-swap-fees-calculation",

  stocksVsCfds: "/articles/stocks-vs-cfds",
  platforms: "/articles/mt5-vs-ctrader",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "S&P Dow Jones Indices – مؤشر داو جونز الصناعي",
    url: "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/",
  },
  {
    title: "CME Group – مواصفات عقود Micro E-mini Dow الآجلة",
    url: "https://www.cmegroup.com/markets/equities/dow-jones/micro-e-mini-dow/specs",
  },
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
    "مؤشر داو جونز",
    "تداول الداو جونز",
    "US30",
    "المؤشرات الأمريكية",
    "تداول المؤشرات",
    "قيمة النقطة",
    "حجم اللوت",
    "Dow Jones",
    "DJIA",
    "Index Trading",
    "CFD Trading",
  ],

  keywords: [
    "كيفية تداول مؤشر داو جونز",
    "تداول مؤشر داو جونز US30",
    "تداول الداو جونز",
    "تداول US30",
    "مؤشر داو جونز الأمريكي",
    "رمز الداو جونز في الميتاتريدر",
    "رمز US30 في MT5",
    "قيمة النقطة في الداو جونز",
    "حساب اللوت في الداو جونز",
    "حساب أرباح مؤشر داو جونز",
    "أوقات تداول الداو جونز",
    "متى يفتح مؤشر US30",
    "أفضل وقت لتداول الداو جونز",
    "استراتيجيات تداول US30",
    "سبريد الداو جونز",
    "أفضل شركات تداول مؤشر داو جونز",
    "الفرق بين داو جونز وناسداك",
    "How to Trade US30",
    "Dow Jones Trading",
    "US30 Point Value",
    "US30 Trading Hours",
    "US30 Lot Size",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Dow Jones Industrial Average",
    },
    {
      "@type": "Thing",
      name: "US30",
    },
    {
      "@type": "Thing",
      name: "Stock Market Indices",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Margin Trading",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-us30", label: "ما هو مؤشر داو جونز US30؟" },
  { id: "dow-components", label: "الشركات المكونة لمؤشر داو جونز" },
  { id: "trading-products", label: "طرق تداول مؤشر داو جونز" },
  { id: "how-to-trade", label: "كيفية تداول US30 خطوة بخطوة" },
  { id: "trading-symbols", label: "رمز داو جونز في منصات التداول" },
  { id: "trading-brokers", label: "شركات تداول مؤشر داو جونز" },
  { id: "point-value", label: "حساب قيمة النقطة واللوت والأرباح" },
  { id: "margin-leverage", label: "حساب الهامش والرافعة المالية" },
  { id: "trading-hours", label: "أوقات تداول مؤشر داو جونز" },
  { id: "market-drivers", label: "العوامل المؤثرة على حركة US30" },
  { id: "strategies", label: "استراتيجيات تداول داو جونز" },
  { id: "trading-costs", label: "السبريد وتكاليف تداول US30" },
  { id: "indices-comparison", label: "الفرق بين داو جونز وناسداك وS&P 500" },
  { id: "risk-management", label: "إدارة المخاطر وأخطاء التداول" },
  { id: "faq", label: "الأسئلة الشائعة" },
];

/* =========================================================
   DOW JONES COMPONENTS
   Reference snapshot: December 2026
========================================================= */

const DOW_COMPONENTS = [
  { name: "3M", symbol: "MMM", sector: "الصناعة" },
  { name: "Alphabet", symbol: "GOOGL", sector: "خدمات الاتصالات" },
  { name: "Amazon", symbol: "AMZN", sector: "الاستهلاك غير الأساسي" },
  { name: "American Express", symbol: "AXP", sector: "الخدمات المالية" },
  { name: "Amgen", symbol: "AMGN", sector: "الرعاية الصحية" },
  { name: "Apple", symbol: "AAPL", sector: "التكنولوجيا" },
  { name: "Boeing", symbol: "BA", sector: "الصناعة" },
  { name: "Caterpillar", symbol: "CAT", sector: "الصناعة" },
  { name: "Chevron", symbol: "CVX", sector: "الطاقة" },
  { name: "Cisco", symbol: "CSCO", sector: "التكنولوجيا" },
  { name: "Coca-Cola", symbol: "KO", sector: "الاستهلاك الأساسي" },
  { name: "Disney", symbol: "DIS", sector: "خدمات الاتصالات" },
  { name: "Goldman Sachs", symbol: "GS", sector: "الخدمات المالية" },
  { name: "Home Depot", symbol: "HD", sector: "الاستهلاك غير الأساسي" },
  { name: "Honeywell", symbol: "HON", sector: "الصناعة" },
  { name: "IBM", symbol: "IBM", sector: "التكنولوجيا" },
  { name: "Johnson & Johnson", symbol: "JNJ", sector: "الرعاية الصحية" },
  { name: "JPMorgan Chase", symbol: "JPM", sector: "الخدمات المالية" },
  { name: "McDonald's", symbol: "MCD", sector: "الاستهلاك غير الأساسي" },
  { name: "Merck", symbol: "MRK", sector: "الرعاية الصحية" },
  { name: "Microsoft", symbol: "MSFT", sector: "التكنولوجيا" },
  { name: "Nike", symbol: "NKE", sector: "الاستهلاك غير الأساسي" },
  { name: "NVIDIA", symbol: "NVDA", sector: "التكنولوجيا" },
  { name: "Procter & Gamble", symbol: "PG", sector: "الاستهلاك الأساسي" },
  { name: "Salesforce", symbol: "CRM", sector: "التكنولوجيا" },
  { name: "Sherwin-Williams", symbol: "SHW", sector: "المواد الأساسية" },
  { name: "Travelers", symbol: "TRV", sector: "الخدمات المالية" },
  { name: "UnitedHealth", symbol: "UNH", sector: "الرعاية الصحية" },
  { name: "Visa", symbol: "V", sector: "الخدمات المالية" },
  { name: "Walmart", symbol: "WMT", sector: "الاستهلاك الأساسي" },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هو مؤشر US30 في التداول؟",
    answer:
      "US30 هو رمز شائع تستخدمه شركات التداول للأدوات المالية المرتبطة بمؤشر داو جونز الصناعي، الذي يقيس أداء 30 شركة أمريكية قيادية. ويظهر غالباً على منصات التداول في صورة عقد فروقات.",
  },
  {
    question: "كيف أتداول مؤشر داو جونز؟",
    answer:
      "يمكن الحصول على تعرض لحركة مؤشر داو جونز باستخدام عقود الفروقات أو العقود الآجلة أو صناديق المؤشرات المتداولة. ويعتمد تنفيذ الصفقة على نوع المنتج المالي ومواصفات العقد والحساب والمنصة المستخدمة.",
  },
  {
    question: "كم تساوي النقطة الواحدة في مؤشر US30؟",
    answer:
      "تختلف قيمة النقطة حسب حجم العقد ومضاعفه وحجم الصفقة. فإذا كانت قيمة نقطة المؤشر تساوي دولاراً واحداً لكل لوت، فإن صفقة بحجم 0.50 لوت تتأثر بمقدار 0.50 دولار لكل نقطة مؤشر كاملة.",
  },
  {
    question: "كم تساوي حركة 100 نقطة في الداو جونز؟",
    answer:
      "إذا كانت قيمة النقطة دولاراً واحداً للوت، فإن حركة 100 نقطة تؤدي إلى ربح أو خسارة إجمالية قدرها 100 دولار للوت الواحد، أو 10 دولارات عند حجم 0.10 لوت، قبل تكاليف التداول. وقد تختلف النتيجة لدى الوسطاء الذين يستخدمون مواصفات عقود مختلفة.",
  },
  {
    question: "ما أقل حجم لوت لتداول US30؟",
    answer:
      "لا يوجد حد أدنى موحد لجميع شركات التداول. ويحدد الوسيط أقل حجم للصفقة وخطوة زيادة الحجم ومضاعف العقد. ويمكن معرفة هذه المعلومات من نافذة مواصفات الأداة المالية.",
  },
  {
    question: "كم رأس المال المطلوب لتداول مؤشر داو جونز؟",
    answer:
      "لا يوجد مبلغ ثابت يصلح لجميع المتداولين. يعتمد ذلك على الحد الأدنى لحجم الصفقة ومتطلبات الهامش وقيمة النقطة والتقلبات والتكاليف وقدرة صاحب الحساب على تحمل الخسائر.",
  },
  {
    question: "متى يفتح مؤشر داو جونز بتوقيت السعودية؟",
    answer:
      "تبدأ الجلسة الرئيسية لسوق الأسهم الأمريكية الساعة 4:30 مساءً بتوقيت السعودية خلال التوقيت الصيفي الأمريكي، والساعة 5:30 مساءً خلال التوقيت الشتوي. وقد تكون عقود US30 متاحة خارج هذه الجلسة وفق جدول الوسيط.",
  },
  {
    question: "ما أفضل وقت لتداول مؤشر داو جونز؟",
    answer:
      "تشهد فترات افتتاح سوق الأسهم الأمريكية وصدور البيانات الاقتصادية نشاطاً وتذبذباً ملحوظين في كثير من الأحيان. لكن لا توجد فترة تضمن نتائج تداول أفضل، وقد يؤدي ارتفاع التقلبات إلى اتساع السبريد والانزلاق السعري.",
  },
  {
    question: "ما رمز مؤشر داو جونز في MT4 وMT5؟",
    answer:
      "من الرموز الشائعة US30 وDJ30 وWS30 وUS30Cash، وقد تظهر لاحقات مختلفة بحسب شركة التداول والحساب. ويجب التحقق من مواصفات الأداة وليس الاعتماد على الرمز وحده.",
  },
  {
    question: "ما الفرق بين مؤشر داو جونز وناسداك؟",
    answer:
      "يتكون داو جونز من 30 شركة أمريكية قيادية ويستخدم الترجيح السعري، بينما يتكون ناسداك 100 من 100 شركة غير مالية مدرجة في بورصة ناسداك ويعتمد على منهجية القيمة السوقية المعدلة.",
  },
  {
    question: "هل يمكن الاستثمار في داو جونز دون رافعة مالية؟",
    answer:
      "يمكن الحصول على تعرض استثماري للمؤشر من خلال شراء وحدات صندوق غير مرفوع مالياً يتتبع أداءه، وفق توفر المنتج والوسيط والأنظمة المطبقة. ويختلف ذلك عن تداول عقود الفروقات بالهامش.",
  },
  {
    question: "لماذا يختلف سعر US30 بين شركات التداول؟",
    answer:
      "قد تنتج الاختلافات عن مصادر التسعير ونوع العقد والسبريد وساعات التداول وتسعير العقود الآجلة والتمويل وتعديلات توزيعات الأرباح. لذلك لا يُفترض أن تكون أسعار جميع الأدوات التي تحمل رمز US30 متطابقة.",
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

const BROKER_SLUGS = ["exness", "xm", "equiti"];

const BROKER_DETAILS: Record<
  string,
  {
    symbol: string;
    description: string;
    source: string;
  }
> = {
  exness: {
    symbol: "US30",
    description:
      "توفر عقود الفروقات على مؤشر داو جونز عبر منصات التداول المدعومة.",
    source: "https://www.exness.com/indices/us30/",
  },

  xm: {
    symbol: "US30Cash",
    description:
      "توفر أدوات مرتبطة بالمؤشرات الأمريكية، بما فيها مؤشر داو جونز النقدي.",
    source: "https://www.xm.com/equity-indices",
  },

  equiti: {
    symbol: "US30",
    description:
      "توفر تداول مجموعة من المؤشرات العالمية والأمريكية، بما فيها US30.",
    source: "https://www.equiti.com/jo-en/frequently-asked-questions/",
  },
};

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
      .select("id,slug,name,name_en,logo,rating,real_account_url")
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[US30 Arabic]", error.message);
      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find((item) => item.slug === slug);

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,
          displayName: broker.name || broker.name_en || broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error("[US30 Arabic]", error);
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

    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function getBrokerRating(
  value: string | number | null
): number | null {
  if (value === null || String(value).trim() === "") {
    return null;
  }

  const rating = Number(value);

  return Number.isFinite(rating) && rating > 0 && rating <= 5
    ? rating
    : null;
}

/* =========================================================
   SHARED DESIGN COMPONENTS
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
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">{icon}</span>

        <h3 className="!m-0 text-xs font-black leading-6 !text-white sm:text-base">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">{children}</div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

type StatColor = "navy" | "blue" | "green" | "red" | "gold";

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description?: string;
  color?: StatColor;
}) {
  const colors: Record<StatColor, string> = {
    navy: "text-[#102747]",
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    red: "text-red-600",
    gold: "text-[#99721e]",
  };

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        className={`mt-2 break-words text-lg font-black tabular-nums sm:text-2xl ${colors[color]}`}
      >
        <bdi>{value}</bdi>
      </div>

      {description && (
        <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      )}
    </div>
  );
}

function FormulaBox({
  title,
  formula,
  result,
}: {
  title: string;
  formula: string;
  result?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-5">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-sm font-black leading-8 text-[#102747] sm:text-lg"
      >
        {formula}
      </div>

      {result && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-white p-3 text-base font-black tabular-nums text-[#176ac8] sm:text-xl"
        >
          {result}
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
    <div
      dir="rtl"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table className="!m-0 w-full border-collapse text-right">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-3 py-3.5 !text-[13px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] lg:!text-[16px]"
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className="break-words px-3 py-3.5 align-middle !text-[13px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] lg:!text-[16px] [&_a]:!text-[13px] sm:[&_a]:!text-[15px]"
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

function Checklist({ items }: { items: string[] }) {
  return (
    <div className="my-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#f4f7fa] p-3 text-xs leading-6 text-[#102747] sm:text-sm"
        >
          <CheckCircle2
            size={17}
            className="mt-1 shrink-0 text-emerald-600"
          />

          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   US30 QUICK OVERVIEW
========================================================= */

function IndexOverview() {
  return (
    <Panel
      title="مؤشر داو جونز في لمحة"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard label="عدد الشركات" value="30" description="شركة أمريكية قيادية" />

        <StatCard label="الرمز التداولي" value="US30" color="blue" />

        <StatCard label="الرمز المرجعي" value="DJIA" />

        <StatCard
          label="منهجية المؤشر"
          value="سعرية"
          description="Price Weighted"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE WEIGHTED INDEX VISUAL
========================================================= */

function PriceWeightedExample() {
  const companies = [
    {
      name: "السهم A",
      price: 100,
      weight: 16.67,
      color: "#176ac8",
    },
    {
      name: "السهم B",
      price: 200,
      weight: 33.33,
      color: "#102747",
    },
    {
      name: "السهم C",
      price: 300,
      weight: 50,
      color: "#c59b42",
    },
  ];

  return (
    <Panel
      title="كيف يؤثر سعر السهم على وزن الشركة؟"
      icon={<Scale size={22} />}
      footnote="محاكاة مبسطة لمؤشر افتراضي يضم ثلاثة أسهم. لا تمثل الأوزان الفعلية لشركات داو جونز."
    >
      <div className="space-y-3">
        {companies.map((company) => (
          <div
            key={company.name}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <strong className="text-[#102747]">{company.name}</strong>

              <bdi className="font-black tabular-nums text-[#102747]">
                ${company.price}
              </bdi>
            </div>

            <div
              dir="ltr"
              className="mt-3 h-4 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${company.weight}%`,
                  backgroundColor: company.color,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 sm:text-xs">
              <span>الوزن النسبي</span>

              <bdi className="font-black text-[#102747]">
                {company.weight.toFixed(2)}%
              </bdi>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMPONENTS TABLE
========================================================= */

function DowComponentsTable() {
  const logoDomains: Record<string, string> = {
    BA: "boeing.com",
    DIS: "disney.com",
    IBM: "ibm.com",
    NKE: "nike.com",
    UNH: "unitedhealthgroup.com",
    V: "visa.com",
  };

  const renderCompany = (
    company: (typeof DOW_COMPONENTS)[number]
  ) => (
    <div
      key={company.symbol}
      className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 sm:flex-row sm:gap-3 sm:p-4"
    >
      <div className="flex h-[42px] w-[54px] shrink-0 items-center justify-center overflow-hidden sm:h-[48px] sm:w-[58px]">
        <img
          src={
            logoDomains[company.symbol]
              ? `https://www.google.com/s2/favicons?domain=${logoDomains[company.symbol]}&sz=128`
              : `https://images.financialmodelingprep.com/symbol/${company.symbol}.png`
          }
          alt={`شعار ${company.name}`}
          loading="lazy"
          decoding="async"
          className="!m-0 !block !h-[38px] !w-[48px] !max-w-full !rounded-none object-contain sm:!h-[44px] sm:!w-[54px]"
        />
      </div>

      <div className="min-w-0 flex-1 text-center sm:text-right">
        <div
          dir="ltr"
          className="break-words text-[12px] font-black leading-5 text-[#102747] sm:text-right sm:text-[14px] lg:text-[15px]"
        >
          {company.name}
        </div>

        <div className="mt-0.5 text-[10px] leading-4 text-slate-500 sm:text-xs">
          {company.sector}
        </div>
      </div>

      <span
        dir="ltr"
        className="shrink-0 rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[11px]"
      >
        {company.symbol}
      </span>
    </div>
  );

  return (
    <Panel
      title="الشركات الثلاثون المكونة لمؤشر داو جونز"
      icon={<Building2 size={22} />}
      footnote="قد تتغير مكونات المؤشر والتصنيفات القطاعية مستقبلاً."
    >
      {/* Mobile layout */}
      <div dir="rtl" className="sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          {DOW_COMPONENTS.slice(0, 8).map(
            renderCompany
          )}
        </div>

        <details className="group mt-3">
          <summary className="flex cursor-pointer list-none items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 py-3 text-[13px] font-bold text-[#176ac8] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              عرض جميع الشركات ({DOW_COMPONENTS.length})
            </span>

            <span className="hidden group-open:inline">
              عرض القائمة المختصرة
            </span>

            <span
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            >
              ▼
            </span>
          </summary>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {DOW_COMPONENTS.slice(8).map(
              renderCompany
            )}
          </div>
        </details>
      </div>

      {/* Tablet and desktop layout */}
      <div
        dir="rtl"
        className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3"
      >
        {DOW_COMPONENTS.map(renderCompany)}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING INSTRUMENTS
========================================================= */

function TradingProducts() {
  const products = [
    {
      title: "عقود الفروقات",
      english: "CFDs",
      icon: ChartCandlestick,
      description:
        "التعرض لتغير السعر صعوداً أو هبوطاً دون امتلاك الأسهم المكونة للمؤشر.",
      feature: "تداول بالهامش بحسب شروط الوسيط",
    },
    {
      title: "العقود الآجلة",
      english: "Futures",
      icon: Activity,
      description:
        "عقود مالية معيارية يتم تداولها في بورصة منظمة ولها مواصفات واستحقاقات محددة.",
      feature: "YM / MYM",
    },
    {
      title: "صناديق المؤشرات",
      english: "ETFs",
      icon: Layers3,
      description:
        "شراء وحدات صندوق يتتبع أداء المؤشر بدرجة تعتمد على منهجية الصندوق ورسومه.",
      feature: "مثال: DIA",
    },
    {
      title: "الأسهم المباشرة",
      english: "Stocks",
      icon: Building2,
      description:
        "امتلاك أسهم شركات منفردة من مكونات المؤشر دون تطابق تلقائي مع أدائه.",
      feature: "ملكية أسهم الشركات",
    },
  ];

  return (
    <Panel
      title="طرق الوصول إلى حركة مؤشر داو جونز"
      icon={<Layers3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {products.map((product) => {
          const Icon = product.icon;

          return (
            <div
              key={product.english}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  <div className="text-[11px] font-black text-[#102747] sm:text-sm">
                    {product.title}
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500">
                    {product.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {product.description}
              </div>

              <div className="mt-3 rounded-lg bg-[#f4f7fa] p-2 text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs">
                {product.feature}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FUTURES COMPARISON
========================================================= */

function FuturesComparison() {
  return (
    <Panel
      title="الفرق بين عقود YM وMYM وعقود US30"
      icon={<Scale size={22} />}
      footnote="تطبق القيم الثابتة الموضحة على العقود الآجلة المحددة في CME، بينما تختلف مواصفات عقود الفروقات بين الوسطاء."
    >
      <DataTable
        headers={["الأداة", "قيمة نقطة المؤشر", "الاستحقاق"]}
        rows={[
          ["E-mini Dow (YM)", "$5", "استحقاقات محددة"],
          ["Micro E-mini Dow (MYM)", "$0.50", "استحقاقات محددة"],
          ["US30 CFD", "حسب العقد واللوت", "حسب نوع العقد"],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <StatCard
          label="حركة 100 نقطة — YM"
          value="$500"
          description="ربح أو خسارة للعقد الواحد"
          color="blue"
        />

        <StatCard
          label="حركة 100 نقطة — MYM"
          value="$50"
          description="ربح أو خسارة للعقد الواحد"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

function TradingSteps() {
  const steps = [
    {
      title: "اختيار حساب ومنصة التداول",
      description:
        "التحقق من توفر تداول المؤشرات ومن مواصفات الأداة والكيان التنظيمي للحساب.",
      icon: ShieldCheck,
    },
    {
      title: "إظهار رمز المؤشر",
      description:
        "فتح Market Watch ثم البحث عن US30 أو الرمز الذي تعتمده الشركة.",
      icon: Globe2,
    },
    {
      title: "قراءة مواصفات العقد",
      description:
        "معرفة حجم العقد وقيمة الحركة السعرية والحد الأدنى للوت والهامش.",
      icon: BookOpen,
    },
    {
      title: "دراسة الرسم البياني",
      description:
        "تحليل الاتجاه والتقلبات والمستويات السعرية ومواعيد الأخبار.",
      icon: ChartCandlestick,
    },
    {
      title: "تحديد حجم الصفقة",
      description:
        "ربط حجم المركز بالقيمة المالية للحركة السعرية والخسارة المحتملة.",
      icon: Calculator,
    },
    {
      title: "إدخال أمر التداول",
      description:
        "تحديد نوع الأمر وحجم الصفقة ومستويات الخروج إن كانت مناسبة للخطة.",
      icon: Target,
    },
    {
      title: "متابعة الصفقة وإغلاقها",
      description:
        "مراجعة التنفيذ والهامش المتاح والتكاليف وتقييم نتيجة الصفقة.",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="مراحل تنفيذ صفقة US30"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="space-y-2">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:items-center sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] font-black text-white">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-[#102747] sm:text-sm">
                  {step.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                  {step.description}
                </div>
              </div>

              <Icon
                size={21}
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
   CONTRACT SPECIFICATIONS
========================================================= */

function ContractSpecifications() {
  return (
    <Panel
      title="نموذج افتراضي لمواصفات عقد US30"
      icon={<BookOpen size={22} />}
      footnote="هذا المثال تعليمي وليس مواصفات عقد تابعة لشركة محددة."
    >
      <DataTable
        headers={["المواصفة", "القيمة الافتراضية"]}
        rows={[
          ["Symbol", <bdi key="symbol">US30</bdi>],
          ["Contract Size", <bdi key="contract">1</bdi>],
          ["Digits", <bdi key="digits">2</bdi>],
          ["Tick Size", <bdi key="tick-size">0.01</bdi>],
          ["Tick Value لكل لوت", <bdi key="tick-value">$0.01</bdi>],
          ["قيمة نقطة مؤشر كاملة لكل لوت", <bdi key="point-value">$1.00</bdi>],
          ["Minimum Volume", <bdi key="minimum">0.10 Lot</bdi>],
          ["Volume Step", <bdi key="step">0.10 Lot</bdi>],
          ["Profit Currency", <bdi key="currency">USD</bdi>],
          ["Margin Rate", <bdi key="margin">5%</bdi>],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   BROKER SYMBOL TABLE
========================================================= */

function BrokerSymbols() {
  const names: Record<string, string> = {
    exness: "Exness",
    xm: "XM",
    equiti: "Equiti",
  };

  return (
    <Panel
      title="رمز تداول الداو جونز لدى شركات التداول"
      icon={<Building2 size={22} />}
      footnote="الرموز مستندة إلى صفحات الشركات الرسمية وقد تختلف اللاحقات والمواصفات وفق المنصة والحساب والكيان القانوني."
    >
      <DataTable
        headers={["الشركة", "الرمز", "مواصفات الأداة"]}
        rows={BROKER_SLUGS.map((slug) => {
          const details = BROKER_DETAILS[slug];

          return [
            names[slug],
            <bdi
              key={`${slug}-symbol`}
              className="font-black text-[#176ac8]"
            >
              {details.symbol}
            </bdi>,
            <a
              key={`${slug}-source`}
              href={details.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#176ac8] sm:text-xs"
            >
              المصدر
              <ExternalLink size={11} />
            </a>,
          ];
        })}
      />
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
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-6 sm:py-4">
        <ShieldCheck
          size={23}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 !text-[14px] font-black leading-7 !text-white sm:!text-[17px] lg:!text-[18px]">
          شركات توفر تداول مؤشر داو جونز US30
        </h3>
      </div>

      <div className="space-y-2.5 p-2.5 sm:space-y-3 sm:p-4">
        {brokers.map((broker) => {
          const rating = getBrokerRating(
            broker.rating
          );

          const accountUrl = getSafeExternalUrl(
            broker.real_account_url
          );

          const details = BROKER_DETAILS[broker.slug];

          const logoScale =
            broker.slug === "exness"
              ? "scale-110"
              : "scale-150";

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-x-3 gap-y-1.5 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:grid-cols-[160px_minmax(0,1fr)_auto_245px] lg:gap-x-5 lg:p-5"
            >
              {/* BROKER LOGO */}

              <Link
                href={`/brokers/${broker.slug}`}
                className="col-start-1 row-start-1 flex h-[76px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:col-start-auto sm:row-start-auto sm:h-[86px] lg:h-[92px]"
              >
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className={`!m-0 !block !h-[66px] !w-[135px] !max-w-full !rounded-none object-contain sm:!h-[70px] sm:!w-[130px] lg:!h-[76px] lg:!w-[150px] ${logoScale}`}
                  />
                ) : (
                  <span className="break-words text-center text-sm font-black text-[#102747]">
                    {broker.displayName}
                  </span>
                )}
              </Link>

              {/* BROKER INFORMATION */}

              <div className="hidden min-w-0 sm:block">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="block break-words !text-[16px] font-black leading-7 !text-[#102747] !no-underline transition hover:!text-[#176ac8] lg:!text-[18px]"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-1 flex items-center gap-1.5 text-[13px] font-bold leading-6 text-[#176ac8]">
                  <ChartCandlestick
                    size={17}
                    className="shrink-0 text-[#b78c37]"
                  />

                  تداول المؤشرات الأمريكية
                </div>

                {details && (
                  <div className="mt-1 hidden text-[13px] leading-6 text-slate-500 lg:block">
                    {details.description}
                  </div>
                )}
              </div>

              {/* BROKER RATING */}

              <div className="col-start-1 row-start-2 flex shrink-0 justify-center sm:col-start-auto sm:row-start-auto">
                {rating !== null ? (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1.5 sm:px-3.5 sm:py-3"
                  >
                    <Star
                      size={15}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[14px] font-black tabular-nums text-emerald-700 sm:text-[17px]">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[10px] font-bold text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    —
                  </span>
                )}
              </div>

              {/* ACTION BUTTONS */}

              <div
                className={`col-start-2 row-span-2 row-start-1 grid grid-cols-1 gap-2 self-center border-s border-slate-100 ps-3 sm:col-span-3 sm:col-start-auto sm:row-span-1 sm:row-start-auto sm:border-s-0 sm:border-t sm:ps-0 sm:pt-3 lg:col-span-1 lg:border-t-0 lg:pt-0 ${
                  accountUrl
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1"
                }`}
              >
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2.5 text-center !text-[12px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[45px] sm:!text-[13px]"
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
                    className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2.5 text-center !text-[12px] font-black leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[45px] sm:!text-[13px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 bg-white/80 px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
        تختلف شروط تداول المؤشرات ومواصفات العقود
        والحسابات بحسب شركة التداول والكيان القانوني
        ودولة الإقامة. قد يحصل بروكر العرب على مقابل
        تجاري من روابط الإحالة. لا يمثل عرض الشركات
        ضماناً لملاءمتها لجميع المتداولين.
      </div>
    </div>
  );
}

/* =========================================================
   POINT VS TICK
========================================================= */

function PointVsTick() {
  return (
    <Panel
      title="الفرق بين نقطة المؤشر وTick"
      icon={<Calculator size={22} />}
      footnote="يفترض المثال أصغر تغير سعري يساوي 0.01، وقيمة Tick تساوي 0.01 دولار لكل لوت."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div
          dir="ltr"
          className="flex items-center justify-center gap-3 text-sm font-black tabular-nums text-[#102747] sm:gap-6 sm:text-xl"
        >
          <span>50,000.00</span>

          <TrendingUp size={24} className="shrink-0 text-emerald-600" />

          <span>50,001.00</span>
        </div>

        <div className="mt-3 text-center text-xs font-bold text-slate-500">
          حركة سعرية مقدارها نقطة مؤشر كاملة
        </div>

        <div className="mt-4 flex h-5 overflow-hidden rounded-lg bg-slate-100">
          {Array.from({ length: 20 }, (_, index) => (
            <div
              key={index}
              className="flex-1 border-l border-white bg-[#176ac8]"
            />
          ))}
        </div>

        <div className="mt-2 text-center text-[10px] text-slate-500">
          كل جزء ملون يمثل 5 تغيرات سعرية من فئة 0.01
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard label="حركة المؤشر" value="1.00" color="blue" />
        <StatCard label="عدد تغيرات Tick" value="100" />
        <StatCard label="القيمة للوت" value="$1" color="green" />
      </div>

      <FormulaBox
        title="قيمة نقطة مؤشر كاملة لكل لوت"
        formula="Tick Value ÷ Tick Size"
        result="$0.01 ÷ 0.01 = $1"
      />
    </Panel>
  );
}

/* =========================================================
   LOT SIZE AND POINT VALUE
========================================================= */

function PointValueExamples() {
  const lots = [0.1, 0.2, 0.5, 1, 2, 5];

  return (
    <Panel
      title="قيمة النقطة والأثر المالي لحركة US30"
      icon={<Calculator size={22} />}
      footnote="جميع النتائج تفترض قيمة نقطة مؤشر كاملة تساوي دولاراً واحداً لكل لوت، قبل رسوم التداول."
    >
      <DataTable
        headers={["اللوت", "قيمة النقطة", "حركة 100 نقطة", "حركة 200 نقطة"]}
        rows={lots.map((lot) => [
          <bdi key={`${lot}-lot`} className="font-black text-[#102747]">
            {lot.toFixed(2)}
          </bdi>,

          <bdi key={`${lot}-point`}>
            ${(lot * 1).toFixed(2)}
          </bdi>,

          <bdi key={`${lot}-100`} className="font-bold">
            ${(lot * 100).toFixed(0)}
          </bdi>,

          <bdi
            key={`${lot}-200`}
            className="font-black text-[#176ac8]"
          >
            ${(lot * 200).toFixed(0)}
          </bdi>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   TRADING EXAMPLE
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartLevel = {
  value: number;
  label: string;
  color: string;
};

function makeCandles(values: number[]): Candle[] {
  return values.map((close, index) => {
    const open = index === 0 ? close - 12 : values[index - 1];

    return {
      open,
      close,
      high: Math.max(open, close) + 10 + ((index * 7) % 12),
      low: Math.min(open, close) - 10 - ((index * 5) % 12),
    };
  });
}

function CandleChart({
  candles,
  levels = [],
  ariaLabel,
}: {
  candles: Candle[];
  levels?: ChartLevel[];
  ariaLabel: string;
}) {
  const width = 560;
  const height = 250;

  const left = 12;
  const right = 105;
  const top = 18;
  const bottom = 18;

  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const values = [
    ...candles.flatMap((candle) => [candle.high, candle.low]),
    ...levels.map((level) => level.value),
  ];

  const minValue = Math.min(...values) - 20;
  const maxValue = Math.max(...values) + 20;

  const range = Math.max(maxValue - minValue, 1);

  const y = (value: number) =>
    top + ((maxValue - value) / range) * plotHeight;

  const step = plotWidth / Math.max(candles.length, 1);
  const bodyWidth = Math.max(3, Math.min(13, step * 0.57));

  const formatPrice = (value: number) =>
    Math.round(value).toLocaleString("en-US");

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
          x={0}
          y={0}
          width={width}
          height={height}
          fill="#ffffff"
        />

        {Array.from({ length: 5 }, (_, index) => {
          const value = minValue + (range * index) / 4;
          const lineY = y(value);

          return (
            <g key={`grid-${index}`}>
              <line
                x1={left}
                x2={width - right}
                y1={lineY}
                y2={lineY}
                stroke="#edf1f5"
              />

              {levels.length === 0 && (
                <text
                  x={width - 9}
                  y={lineY + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="#64748b"
                >
                  {formatPrice(value)}
                </text>
              )}
            </g>
          );
        })}

        {candles.map((candle, index) => {
          const x = left + step * index + step / 2;

          const bullish = candle.close >= candle.open;
          const color = bullish ? "#159b70" : "#dc4c55";

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x}
                x2={x}
                y1={y(candle.high)}
                y2={y(candle.low)}
                stroke={color}
                strokeWidth={1.4}
              />

              <rect
                x={x - bodyWidth / 2}
                y={Math.min(y(candle.open), y(candle.close))}
                width={bodyWidth}
                height={Math.max(
                  2,
                  Math.abs(y(candle.open) - y(candle.close))
                )}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {levels.map((level, index) => (
          <g key={`${level.label}-${index}`}>
            <line
              x1={left}
              x2={width - right + 3}
              y1={y(level.value)}
              y2={y(level.value)}
              stroke={level.color}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />

            <rect
              x={width - right + 5}
              y={y(level.value) - 9}
              width={96}
              height={18}
              rx={3}
              fill={level.color}
            />

            <text
              x={width - right + 53}
              y={y(level.value) + 3.5}
              textAnchor="middle"
              fontSize={9}
              fontWeight={700}
              fill="#ffffff"
            >
              {level.label} {formatPrice(level.value)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function BuySellExamples() {
  const buyCandles = makeCandles([
    49920, 49955, 49930, 49980, 49970, 50000,
    50055, 50035, 50085, 50065, 50120,
    50105, 50160, 50135, 50200,
  ]);

  const sellCandles = makeCandles([
    50280, 50235, 50260, 50210, 50230, 50200,
    50150, 50170, 50110, 50130, 50080,
    50100, 50050, 50065, 50000,
  ]);

  return (
    <Panel
      title="أمثلة حسابية لصفقات الشراء والبيع"
      icon={<ChartCandlestick size={22} />}
      footnote="رسومات وأسعار افتراضية، بافتراض تنفيذ الصفقات عند المستويات الموضحة ودون تكاليف إضافية."
    >
      <div className="grid gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp size={21} className="text-emerald-600" />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              مثال على صفقة شراء Buy
            </h4>
          </div>

          <CandleChart
            candles={buyCandles}
            ariaLabel="مثال تعليمي لصعود مؤشر US30 من 50000 إلى 50200"
            levels={[
              { value: 50000, label: "Entry", color: "#176ac8" },
              { value: 50200, label: "Exit", color: "#159b70" },
            ]}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatCard label="الدخول" value="50,000" />
            <StatCard label="الخروج" value="50,200" />
            <StatCard label="النتيجة" value="+$100" color="green" />
          </div>

          <FormulaBox
            title="حجم الصفقة 0.50 لوت"
            formula="(50,200 − 50,000) × 0.50 × 1"
            result="+$100"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingDown size={21} className="text-red-600" />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              مثال على صفقة بيع Sell
            </h4>
          </div>

          <CandleChart
            candles={sellCandles}
            ariaLabel="مثال تعليمي لهبوط مؤشر US30 من 50200 إلى 50000"
            levels={[
              { value: 50200, label: "Entry", color: "#176ac8" },
              { value: 50000, label: "Exit", color: "#159b70" },
            ]}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatCard label="الدخول" value="50,200" />
            <StatCard label="الخروج" value="50,000" />
            <StatCard label="النتيجة" value="+$100" color="green" />
          </div>

          <FormulaBox
            title="حجم الصفقة 0.50 لوت"
            formula="(50,200 − 50,000) × 0.50 × 1"
            result="+$100"
          />
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-xs leading-6 text-red-800 sm:text-sm">
        لو تحرك المؤشر 200 نقطة في الاتجاه المعاكس لأي من الصفقتين،
        لكانت النتيجة الإجمالية خسارة قدرها 100 دولار، قبل تكاليف التداول.
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGE AND MARGIN
========================================================= */

function MarginExample() {
  const leverageValues = [20, 50, 100, 200, 500];

  const notional = 50000;

  return (
    <Panel
      title="مقارنة الهامش المطلوب حسب الرافعة المالية"
      icon={<Scale size={22} />}
      footnote="مستويات الرافعة المستخدمة افتراضية وليست عروضاً متاحة لدى الشركات المذكورة."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard label="مستوى المؤشر" value="50,000" />
        <StatCard label="حجم الصفقة" value="1 Lot" />
        <StatCard label="التعرض المالي" value="$50,000" color="blue" />
      </div>

      <div className="mt-4 space-y-3">
        {leverageValues.map((leverage) => (
          <div
            key={leverage}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <bdi className="font-black text-[#102747]">
                1:{leverage}
              </bdi>

              <bdi className="font-black text-[#176ac8]">
                ${(notional / leverage).toLocaleString("en-US")}
              </bdi>
            </div>

            <div
              dir="ltr"
              className="mt-2.5 h-3 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{
                  width: `${(20 / leverage) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <FormulaBox
        title="الهامش المطلوب عند رافعة 1:100"
        formula="50,000 × 1 × 1 ÷ 100"
        result="$500"
      />
    </Panel>
  );
}

function ExposureExample() {
  return (
    <Panel
      title="الهامش ليس مقدار الخسارة القصوى"
      icon={<AlertTriangle size={22} />}
      footnote="يفترض المثال قيمة نقطة واحدة تساوي دولاراً واحداً للوت."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard label="رصيد الحساب" value="$2,000" />
        <StatCard label="التعرض المالي" value="$50,000" />
        <StatCard label="الهامش المحجوز" value="$500" color="gold" />
        <StatCard label="خسارة 300 نقطة" value="−$300" color="red" />
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-xs font-bold text-[#102747]">
          <span>أثر الخسارة على الرصيد الابتدائي</span>
          <span className="text-red-600">15%</span>
        </div>

        <div
          dir="ltr"
          className="mt-3 flex h-5 overflow-hidden rounded-full bg-emerald-100"
        >
          <div className="h-full w-[15%] bg-red-500" />
          <div className="h-full w-[85%] bg-slate-200" />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING HOURS
========================================================= */

function MarketHoursTable() {
  const rows = [
    {
      country: "نيويورك",
      flag: "us",
      summer: ["09:30", "16:00"],
      winter: ["09:30", "16:00"],
    },
    {
      country: "السعودية",
      flag: "sa",
      summer: ["16:30", "23:00"],
      winter: ["17:30", "00:00"],
    },
    {
      country: "الإمارات",
      flag: "ae",
      summer: ["17:30", "00:00"],
      winter: ["18:30", "01:00"],
    },
    {
      country: "الكويت",
      flag: "kw",
      summer: ["16:30", "23:00"],
      winter: ["17:30", "00:00"],
    },
    {
      country: "قطر",
      flag: "qa",
      summer: ["16:30", "23:00"],
      winter: ["17:30", "00:00"],
    },
    {
      country: "البحرين",
      flag: "bh",
      summer: ["16:30", "23:00"],
      winter: ["17:30", "00:00"],
    },
    {
      country: "عُمان",
      flag: "om",
      summer: ["17:30", "00:00"],
      winter: ["18:30", "01:00"],
    },
    {
      country: "الأردن",
      flag: "jo",
      summer: ["16:30", "23:00"],
      winter: ["17:30", "00:00"],
    },
  ];

  function TradingHours({
    open,
    close,
  }: {
    open: string;
    close: string;
  }) {
    const nextDay = close < open;

    return (
      <div className="mx-auto grid w-fit grid-cols-[auto_auto] items-center gap-x-1.5 gap-y-1.5 sm:gap-x-3 sm:gap-y-2">

        {/* OPENING TIME */}

        <span className="text-[10px] font-bold text-emerald-700 sm:text-[13px] lg:text-[14px]">
          افتتاح
        </span>

        <span
          dir="ltr"
          className="whitespace-nowrap text-[12px] font-black tabular-nums text-[#102747] sm:text-[15px] lg:text-[16px]"
        >
          {open}
        </span>

        {/* CLOSING TIME */}

        <span className="text-[10px] font-bold text-red-600 sm:text-[13px] lg:text-[14px]">
          إغلاق
        </span>

        <span
          dir="ltr"
          className="whitespace-nowrap text-[12px] font-black tabular-nums text-[#102747] sm:text-[15px] lg:text-[16px]"
        >
          {close}

          {nextDay && (
            <sup
              title="الإغلاق في اليوم التالي"
              className="ml-0.5 text-[8px] font-bold text-slate-500 sm:text-[10px]"
            >
              +1
            </sup>
          )}
        </span>
      </div>
    );
  }

  return (
    <Panel
      title="ساعات الجلسة الرئيسية الأمريكية بتوقيت الدول العربية"
      icon={<Clock3 size={22} />}
    >
      <div
        dir="rtl"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        <table className="!m-0 w-full table-fixed border-collapse text-center">

          <colgroup>
            <col className="w-[26%] sm:w-[28%]" />
            <col className="w-[37%] sm:w-[36%]" />
            <col className="w-[37%] sm:w-[36%]" />
          </colgroup>

          <thead>
            <tr className="bg-[#eaf0f7]">
              <th
                scope="col"
                className="px-1 py-3 !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[15px]"
              >
                الدولة
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[15px]"
              >
                التوقيت الصيفي
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[15px]"
              >
                التوقيت الشتوي
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.flag}
                className="border-t border-slate-200 even:bg-[#f8fafc]"
              >
                {/* COUNTRY AND FLAG */}

                <td className="px-1 py-2.5 align-middle sm:px-4 sm:py-4">
                  <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">

                    <span className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] lg:text-[15px]">
                      {row.country}
                    </span>

                    <img
                      src={`https://flagcdn.com/w80/${row.flag}.png`}
                      alt={`علم ${row.country}`}
                      loading="lazy"
                      className="!m-0 !block !h-[17px] !w-[26px] !rounded-[2px] border border-slate-200 object-contain sm:!h-[23px] sm:!w-[35px] lg:!h-[26px] lg:!w-[40px]"
                    />

                  </div>
                </td>

                {/* SUMMER HOURS */}

                <td className="px-1 py-2.5 align-middle sm:px-4 sm:py-4">
                  <TradingHours
                    open={row.summer[0]}
                    close={row.summer[1]}
                  />
                </td>

                {/* WINTER HOURS */}

                <td className="px-1 py-2.5 align-middle sm:px-4 sm:py-4">
                  <TradingHours
                    open={row.winter[0]}
                    close={row.winter[1]}
                  />
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#edf4fc] px-3 py-2.5 text-[11px] leading-5 text-slate-600 sm:text-[13px]">
        <span
          dir="ltr"
          className="shrink-0 rounded bg-white px-2 py-1 font-black text-[#176ac8]"
        >
          +1
        </span>

        تعني أن الإغلاق يحدث في اليوم التالي.
      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs sm:leading-6">
        جميع الأوقات بنظام 24 ساعة وفق التوقيت الصيفي
        والشتوي الأمريكي. يوضح الجدول ساعات الجلسة
        الرئيسية للبورصة الأمريكية، وليس كامل ساعات
        تداول عقود US30 لدى شركات التداول.
      </div>
    </Panel>
  );
}

function MarketSessionVisual() {
  const periods = [
    {
      title: "قبل الافتتاح",
      time: "Before 09:30",
      description:
        "متابعة الأخبار والنتائج المالية والحركة السابقة لافتتاح السوق.",
      color: "#64748b",
    },
    {
      title: "افتتاح السوق",
      time: "09:30 – 10:30",
      description:
        "قد تشهد الساعة الأولى إعادة تسعير سريعة وتذبذباً ملحوظاً.",
      color: "#176ac8",
    },
    {
      title: "منتصف الجلسة",
      time: "10:30 – 15:00",
      description:
        "يتغير النشاط تبعاً للبيانات الاقتصادية وأخبار الشركات وتدفقات التداول.",
      color: "#159b70",
    },
    {
      title: "نهاية الجلسة",
      time: "15:00 – 16:00",
      description:
        "قد تؤثر أوامر الإغلاق وإعادة موازنة المحافظ في حركة الأسعار.",
      color: "#c29a40",
    },
  ];

  return (
    <Panel
      title="خصائص فترات التداول خلال الجلسة الأمريكية"
      icon={<Activity size={22} />}
      footnote="وصف نوعي لفترات السوق، وليس قياساً إحصائياً لحجم التداول أو التقلبات."
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {periods.map((period) => (
          <div
            key={period.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div
              className="h-1.5"
              style={{ backgroundColor: period.color }}
            />

            <div className="p-3">
              <div className="text-xs font-black text-[#102747]">
                {period.title}
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[10px] font-bold text-[#176ac8] sm:text-xs"
              >
                {period.time}
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600">
                {period.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const drivers = [
    {
      title: "السياسة النقدية الأمريكية",
      english: "Federal Reserve",
      icon: Building2,
      description:
        "تغير أسعار الفائدة وتوقعات السياسة النقدية يؤثر على التمويل وتقييم الأسهم.",
    },
    {
      title: "التضخم",
      english: "CPI / PCE",
      icon: Activity,
      description:
        "تؤثر مفاجآت التضخم في توقعات الفائدة والنمو وأسعار الأصول.",
    },
    {
      title: "سوق العمل",
      english: "NFP",
      icon: BarChart3,
      description:
        "تؤثر بيانات الوظائف والبطالة والأجور في توقعات الاقتصاد والفائدة.",
    },
    {
      title: "نتائج أرباح الشركات",
      english: "Corporate Earnings",
      icon: Coins,
      description:
        "قد تؤثر الأرباح والتوقعات التشغيلية للشركات ذات الأوزان المؤثرة في المؤشر.",
    },
    {
      title: "عوائد السندات",
      english: "Treasury Yields",
      icon: TrendingUp,
      description:
        "تؤثر تغيرات العوائد على تكلفة رأس المال وجاذبية الأسهم مقارنة بالسندات.",
    },
    {
      title: "شهية المخاطرة",
      english: "Risk Sentiment",
      icon: Globe2,
      description:
        "تؤثر الأحداث السياسية والاقتصادية وتوقعات المستثمرين في تدفقات رؤوس الأموال.",
    },
  ];

  return (
    <Panel
      title="أهم محركات أسعار مؤشر US30"
      icon={<Globe2 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
        {drivers.map((driver) => {
          const Icon = driver.icon;

          return (
            <div
              key={driver.english}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  <div className="text-[11px] font-black text-[#102747] sm:text-xs">
                    {driver.title}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500">
                    {driver.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {driver.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGY CHARTS
========================================================= */

type StrategyExample = {
  title: string;
  english: string;
  description: string;
  risk: string;
  prices: number[];
  levels: ChartLevel[];
};

const STRATEGIES: StrategyExample[] = [
  {
    title: "اختراق نطاق الافتتاح",
    english: "Opening Range Breakout",

    description:
      "تدرس هذه الطريقة نطاق الحركة خلال أول فترة محددة من الجلسة، ثم تراقب تغير السعر خارج حدوده بعد اكتمال النطاق.",

    risk:
      "قد يعود السعر سريعاً داخل النطاق بعد الاختراق، خصوصاً أثناء ارتفاع التقلبات.",

    prices: [
      50010, 50050, 50025, 49990, 50030, 49985, 50060,
      50035, 50045, 50105, 50090, 50145, 50130, 50185,
    ],

    levels: [
      { value: 50080, label: "Range High", color: "#176ac8" },
      { value: 49960, label: "Range Low", color: "#98731c" },
    ],
  },

  {
    title: "التداول مع الاتجاه",
    english: "Trend Following",

    description:
      "يركز التحليل على بنية القمم والقيعان المتتابعة، وعلى استمرار الاتجاه بعد الحركات التصحيحية بدلاً من افتراض انعكاسه عند كل تراجع.",

    risk:
      "قد يتحول التصحيح المؤقت إلى انعكاس كامل للاتجاه.",

    prices: [
      49900, 49945, 49925, 49990, 49960, 50030, 49995,
      50075, 50045, 50120, 50085, 50165, 50120, 50200,
    ],

    levels: [],
  },

  {
    title: "الدعم والمقاومة",
    english: "Support and Resistance",

    description:
      "تدرس هذه الطريقة مناطق تكرار استجابة السعر لمستويات معينة، مع الانتباه إلى أن مستويات الدعم والمقاومة مناطق احتمالية وليست حواجز ثابتة.",

    risk:
      "قد يخترق السعر المستوى دون ارتداد أو بعد تكرار اختباره.",

    prices: [
      50010, 50060, 50095, 50050, 49995, 49965,
      50010, 50075, 50100, 50045, 49970, 50015, 50080,
    ],

    levels: [
      { value: 50115, label: "Resistance", color: "#dc4c55" },
      { value: 49950, label: "Support", color: "#159b70" },
    ],
  },

  {
    title: "الاختراق وإعادة الاختبار",
    english: "Breakout and Retest",

    description:
      "بعد خروج السعر من نطاق سابق تراقب بعض الأساليب استجابته عند العودة إلى منطقة الاختراق، قبل تقييم فرضية استمرار الحركة.",

    risk:
      "لا تحدث إعادة الاختبار دائماً، وقد يفشل المستوى في أداء دوره الجديد.",

    prices: [
      49940, 49985, 49960, 50020, 49995, 50035,
      50015, 50095, 50150, 50095, 50060, 50090,
      50135, 50180, 50200,
    ],

    levels: [
      { value: 50050, label: "Breakout", color: "#176ac8" },
    ],
  },

  {
    title: "العودة إلى المتوسط",
    english: "Mean Reversion",

    description:
      "تقوم الفكرة على دراسة انحراف السعر عن مستوى مرجعي أو متوسط خلال ظروف سوق محددة، واحتمال تراجعه نحو ذلك المستوى.",

    risk:
      "قد يستمر الانحراف لفترة طويلة خلال الاتجاهات القوية، ويؤدي إلى خسائر كبيرة.",

    prices: [
      50005, 50030, 49995, 50050, 50075, 50130,
      50190, 50150, 50095, 50050, 50010, 49995,
    ],

    levels: [
      { value: 50030, label: "Reference", color: "#176ac8" },
    ],
  },
];

function StrategyCharts() {
  return (
    <Panel
      title="خمس طرق لتحليل حركة US30"
      icon={<ChartCandlestick size={22} />}
      footnote="جميع الرسومات افتراضية وتشرح المفهوم الفني فقط. لا تمثل بيانات تاريخية أو نتائج اختبار لاستراتيجية تداول."
    >
      <div className="space-y-3">
        {STRATEGIES.map((strategy) => (
          <div
            key={strategy.english}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <ChartCandlestick size={20} />
                </span>

                <div>
                  <h4 className="!m-0 text-sm font-black text-[#102747]">
                    {strategy.title}
                  </h4>

                  <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    {strategy.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs leading-7 text-slate-600">
                {strategy.description}
              </div>

              <div className="mt-3">
                <CandleChart
                  candles={makeCandles(strategy.prices)}
                  levels={strategy.levels}
                  ariaLabel={`رسم توضيحي لاستراتيجية ${strategy.title}`}
                />
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50 p-3">
                <AlertTriangle
                  size={16}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div className="text-[11px] leading-6 text-amber-800 sm:text-xs">
                  {strategy.risk}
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
   TRADING COSTS
========================================================= */

function SpreadExample() {
  return (
    <Panel
      title="كيفية حساب سبريد مؤشر داو جونز"
      icon={<Calculator size={22} />}
      footnote="أسعار افتراضية وليست أسعاراً حية أو عروضاً من شركات التداول."
    >
      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="سعر البيع Bid"
          value="50,000"
          color="red"
        />

        <StatCard
          label="سعر الشراء Ask"
          value="50,003"
          color="green"
        />
      </div>

      <FormulaBox
        title="فرق السعر بوحدات المؤشر"
        formula="50,003 − 50,000"
        result="3 Index Points"
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard label="تكلفة 0.10 لوت" value="$0.30" />
        <StatCard label="تكلفة 0.50 لوت" value="$1.50" />
        <StatCard label="تكلفة 1 لوت" value="$3.00" color="blue" />
      </div>
    </Panel>
  );
}

function TotalCostExample() {
  return (
    <Panel
      title="مثال على إجمالي تكاليف صفقة US30"
      icon={<Coins size={22} />}
      footnote="يفترض المثال حركة مرجعية قدرها 200 نقطة، وحجم 1 لوت، وقيمة نقطة تساوي دولاراً واحداً، وتكاليف افتراضية غير مدرجة في الحركة المرجعية."
    >
      <DataTable
        headers={["البند", "القيمة"]}
        rows={[
          ["الربح الإجمالي قبل التكاليف", "$200"],
          ["تكلفة السبريد", "−$3"],
          ["عمولة التداول الإجمالية", "−$2"],
          ["رسوم التمويل", "−$4"],
          ["أثر الانزلاق السعري", "−$2"],
          [
            <strong key="net-title" className="text-[#102747]">
              صافي النتيجة
            </strong>,
            <bdi key="net-value" className="font-black text-emerald-700">
              +$189
            </bdi>,
          ],
        ]}
      />

      <FormulaBox
        title="الربح الصافي بعد التكاليف"
        formula="200 − 3 − 2 − 4 − 2"
        result="$189"
      />
    </Panel>
  );
}

/* =========================================================
   INDEX COMPARISON
========================================================= */

function IndexComparison() {
  return (
    <Panel
      title="مقارنة المؤشرات الأمريكية الرئيسية"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            Dow Jones
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            30
          </div>

          <div className="mt-1 text-[10px] text-slate-500">US30</div>
        </div>

        <Link
          href={LINKS.nasdaq}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center !no-underline transition hover:border-blue-400"
        >
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            Nasdaq-100
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            100
          </div>

          <div className="mt-1 text-[10px] text-slate-500">NAS100</div>
        </Link>

        <Link
          href={LINKS.sp500}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center !no-underline transition hover:border-blue-400"
        >
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            S&P 500
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            500
          </div>

          <div className="mt-1 text-[10px] text-slate-500">US500</div>
        </Link>
      </div>

      <div className="mt-3">
        <DataTable
          headers={["المقارنة", "US30", "NAS100", "US500"]}
          rows={[
            ["الشركات", "30", "100", "نحو 500"],
            ["الترجيح", "سعر السهم", "القيمة السوقية المعدلة", "القيمة السوقية الحرة"],
            ["التركيز", "شركات قيادية", "ثقل تكنولوجي", "قطاعات متعددة"],
            ["التداول", "حسب العقد", "حسب العقد", "حسب العقد"],
          ]}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITION SIZING AND RISK
========================================================= */

function PositionSizingExample() {
  const examples = [
    { stop: 100, lots: 1 },
    { stop: 200, lots: 0.5 },
    { stop: 500, lots: 0.2 },
  ];

  return (
    <Panel
      title="العلاقة بين مسافة الوقف وحجم الصفقة"
      icon={<ShieldCheck size={22} />}
      footnote="المخاطرة محسوبة نظرياً قبل الرسوم والانزلاق السعري، ولا تمثل الحد الأقصى المضمون للخسارة."
    >
      <div className="grid grid-cols-2 gap-2">
        <StatCard label="رصيد افتراضي" value="$10,000" />
        <StatCard
          label="المخاطرة المفترضة"
          value="$100"
          description="1% من الرصيد في المثال"
          color="blue"
        />
      </div>

      <FormulaBox
        title="معادلة حساب حجم الصفقة"
        formula="Risk Amount ÷ (Stop Distance × Point Value per Lot)"
        result="100 ÷ (200 × 1) = 0.50 Lot"
      />

      <div className="space-y-2">
        {examples.map((item) => (
          <div
            key={item.stop}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  مسافة وقف الخسارة
                </div>

                <bdi className="text-sm font-black text-[#102747]">
                  {item.stop} Points
                </bdi>
              </div>

              <div className="text-left">
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  حجم الصفقة النظري
                </div>

                <bdi className="font-black text-[#176ac8]">
                  {item.lots.toFixed(2)} Lot
                </bdi>
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{ width: `${item.lots * 100}%` }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>المخاطرة النظرية</span>
              <bdi className="font-black text-[#102747]">$100</bdi>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function RiskRewardExample() {
  const candles = makeCandles([
    49890, 49925, 49970, 49945, 50000, 50030,
    49960, 50015, 50080, 50045, 50130, 50095,
    50180, 50140, 50230, 50300,
  ]);

  return (
    <Panel
      title="مثال على العائد المحتمل إلى المخاطرة"
      icon={<Target size={22} />}
      footnote="مثال افتراضي يوضح المسافات السعرية، وليس صفقة موصى بها أو نتيجة متوقعة."
    >
      <CandleChart
        candles={candles}
        ariaLabel="مثال على نسبة العائد إلى المخاطرة في صفقة شراء"
        levels={[
          { value: 50300, label: "TP", color: "#159b70" },
          { value: 50000, label: "Entry", color: "#176ac8" },
          { value: 49850, label: "SL", color: "#dc4c55" },
        ]}
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatCard label="مسافة الوقف" value="150" description="نقطة" color="red" />
        <StatCard label="مسافة الهدف" value="300" description="نقطة" color="green" />
        <StatCard label="العائد / المخاطرة" value="2 : 1" color="blue" />
      </div>

      <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span>الخسارة النظرية عند 1 لوت</span>
            <bdi className="font-black text-red-600">$150</bdi>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-1/2 rounded-full bg-red-500" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span>العائد النظري عند 1 لوت</span>
            <bdi className="font-black text-emerald-600">$300</bdi>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-emerald-500" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TOOLS AND RELATED ARTICLES
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      title: "حاسبة إدارة المخاطر",
      description: "فهم مقدار المخاطرة النقدية.",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "حاسبة حجم اللوت",
      description: "دراسة العلاقة بين الحجم والمخاطرة.",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
    {
      title: "حاسبة الهامش",
      description: "فهم متطلبات الهامش والتعرض.",
      href: LINKS.marginCalculator,
      icon: Scale,
    },
    {
      title: "حاسبة الأرباح والخسائر",
      description: "فهم طريقة حساب نتائج التداول.",
      href: LINKS.profitCalculator,
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لحسابات التداول"
      icon={<Calculator size={22} />}
      footnote="تم تطوير الحاسبات لأصول ومواصفات عقود محددة. تحقق من دعم US30 وتوافق وحدات السعر وحجم العقد قبل استخدام نتائجها."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={20} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-[#102747]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {tool.description}
                </div>
              </div>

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

function RelatedArticles() {
  const items = [
    {
      title: "كيفية تداول مؤشر ناسداك 100",
      href: LINKS.nasdaq,
    },
    {
      title: "كيفية تداول مؤشر S&P 500",
      href: LINKS.sp500,
    },
    {
      title: "توقعات مؤشر داو جونز لعام 2027",
      href: LINKS.dowForecast,
    },
    {
      title: "مواعيد فتح وإغلاق البورصة الأمريكية",
      href: LINKS.marketHours,
    },
    {
      title: "شرح مؤشر ATR وقياس تقلبات السوق",
      href: LINKS.atr,
    },
    {
      title: "مخاطر الرافعة المالية المرتفعة",
      href: LINKS.leverage,
    },
  ];

  return (
    <Panel
      title="مقالات وأدلة مرتبطة بتداول المؤشرات"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300"
          >
            <span>{item.title}</span>

            <ArrowLeft
              size={15}
              className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

function SourcesPanel() {
  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-[#f4f7fa] p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <BookOpen size={20} className="text-[#176ac8]" />

        <h3 className="!m-0 text-sm font-black text-[#102747] sm:text-base">
          المصادر والمراجع الرسمية
        </h3>
      </div>

      <div className="mt-3 space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-bold leading-6 !text-[#176ac8] !no-underline"
          >
            <span>{source.title}</span>

            <ExternalLink size={15} className="shrink-0" />
          </a>
        ))}
      </div>

      <div className="mt-3 text-[10px] leading-6 text-slate-500 sm:text-xs">
        تمت مراجعة البيانات المرجعية في 25 ديسمبر 2026. يمكن أن تتغير
        مكونات المؤشرات ومواصفات العقود وساعات التداول مستقبلاً.
      </div>
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function US30ArabicPage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(FAQ_SCHEMA).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            يُعد{" "}
            <Strong>
              مؤشر داو جونز الصناعي Dow Jones Industrial Average
            </Strong>{" "}
            أحد أشهر مؤشرات الأسهم الأمريكية، ويستخدمه المستثمرون
            والمتداولون لمتابعة أداء مجموعة من أبرز الشركات المدرجة
            في الأسواق المالية الأمريكية.
          </Paragraph>

          <Paragraph>
            ويظهر المؤشر لدى العديد من شركات التداول تحت الرمز{" "}
            <Strong>US30</Strong>، حيث يمكن الحصول على تعرض لحركته
            السعرية من خلال عقود الفروقات والعقود الآجلة وغيرها من
            الأدوات المالية، دون الحاجة إلى شراء الأسهم الثلاثين
            المكونة للمؤشر بصورة منفصلة.
          </Paragraph>

          <Paragraph>
            ويختلف تداول الداو جونز عن تداول أزواج العملات في عدد من
            الجوانب، من بينها طريقة حساب قيمة النقطة وحجم العقد
            والهامش، وتأثره بنتائج الشركات وافتتاح سوق الأسهم
            الأمريكية والبيانات الاقتصادية.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نستعرض كيفية تداول مؤشر
            داو جونز US30، والرموز المستخدمة لدى شركات التداول،
            وطريقة حساب حجم الصفقة والأرباح والخسائر، بالإضافة إلى
            أوقات التداول والاستراتيجيات والتكاليف والمخاطر.
          </Paragraph>

          <IndexOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-us30"
        eyebrow="أساسيات المؤشرات الأمريكية"
        title="ما هو مؤشر داو جونز US30؟"
      >
        <Paragraph>
          مؤشر داو جونز الصناعي، المعروف اختصاراً باسم{" "}
          <Strong>DJIA</Strong>، هو مؤشر مالي يتتبع أداء ثلاثين شركة
          أمريكية قيادية، تمثل مجموعة من القطاعات الاقتصادية،
          بما فيها التكنولوجيا والخدمات المالية والصناعة والطاقة
          والرعاية الصحية والقطاعات الاستهلاكية.
        </Paragraph>

        <Paragraph>
          ويُستخدم المؤشر باعتباره أحد المقاييس المرجعية لأداء سوق
          الأسهم الأمريكية، إلا أنه لا يمثل جميع الشركات المدرجة
          في الولايات المتحدة. كما أنه لا يضم بالضرورة أكبر ثلاثين
          شركة من حيث القيمة السوقية.
        </Paragraph>

        <SubHeading>
          ما الفرق بين Dow Jones وDJIA وUS30؟
        </SubHeading>

        <Panel
          title="الأسماء والرموز المرتبطة بمؤشر داو جونز"
          icon={<BookOpen size={21} />}
        >
          <DataTable
            headers={["الاسم أو الرمز", "المقصود به"]}
            rows={[
              [
                "Dow Jones",
                "الاسم المختصر المتداول للمؤشر.",
              ],
              [
                "DJIA",
                "اختصار الاسم الرسمي لمؤشر داو جونز الصناعي.",
              ],
              [
                "US30",
                "رمز شائع للأدوات المرتبطة بالمؤشر لدى الوسطاء.",
              ],
              [
                "Wall Street 30",
                "تسمية تداولية بديلة لدى بعض الشركات.",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          كيف يتم احتساب مؤشر داو جونز؟
        </SubHeading>

        <Paragraph>
          يعتمد المؤشر على منهجية الترجيح السعري{" "}
          <Strong>Price-Weighted Index</Strong>، أي إن الوزن النسبي
          لكل شركة يرتبط بسعر سهمها، بخلاف مؤشرات أخرى تعتمد على
          القيمة السوقية للشركات.
        </Paragraph>

        <FormulaBox
          title="المعادلة العامة لاحتساب مؤشر داو جونز"
          formula="DJIA = Sum of Component Share Prices ÷ Dow Divisor"
        />

        <Paragraph>
          يتم استخدام معامل خاص يعرف باسم Dow Divisor، ويخضع
          للتعديل عند حدوث تجزئة للأسهم أو تغييرات أخرى تؤثر على
          قابلية مقارنة قيمة المؤشر عبر الزمن.
        </Paragraph>

        <PriceWeightedExample />

        <Note
          title="ارتفاع سعر السهم لا يعني أن الشركة هي الأكبر"
          tone="blue"
        >
          قد يكون تأثير شركة ذات سعر سهم مرتفع أكبر من تأثير شركة
          أخرى ذات قيمة سوقية أعلى ولكن سعر سهم أقل، نظراً لطريقة
          الترجيح المستخدمة في مؤشر داو جونز.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="dow-components"
        eyebrow="مكونات المؤشر"
        title="ما هي الشركات المكونة لمؤشر داو جونز؟"
      >
        <Paragraph>
          يتكون مؤشر داو جونز من شركات أمريكية معروفة تعمل في
          قطاعات متعددة، مثل Microsoft وApple وGoldman Sachs
          وCaterpillar وJPMorgan Chase وNVIDIA وغيرها.
        </Paragraph>

        <Paragraph>
          وتؤثر حركة أسعار أسهم هذه الشركات في المستوى الإجمالي
          للمؤشر بدرجات تختلف تبعاً لأوزانها السعرية.
        </Paragraph>

        <DowComponentsTable />

        <SubHeading>
          لماذا تعتبر نتائج أرباح الشركات مهمة لمتداول US30؟
        </SubHeading>

        <Paragraph>
          عندما تعلن إحدى الشركات ذات الوزن المؤثر عن نتائج
          مالية تختلف بشكل كبير عن توقعات السوق، قد يؤثر تغير
          سعر سهمها على حركة المؤشر الإجمالية. ويعتمد حجم هذا
          الأثر أيضاً على أداء بقية الشركات خلال الفترة نفسها.
        </Paragraph>

        <Paragraph>
          ويمكن أن تتغير مكونات المؤشر تبعاً لقرارات الجهة
          المسؤولة عن إدارته، لذلك لا ينبغي الاعتماد على قوائم
          قديمة عند دراسة الأوزان الحالية للشركات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="trading-products"
        eyebrow="الأدوات المالية"
        title="ما هي طرق تداول مؤشر داو جونز؟"
      >
        <Paragraph>
          لا يمكن شراء المؤشر نفسه بوصفه سهماً مستقلاً، لأنه
          يمثل قيمة مرجعية محسوبة من أسعار مجموعة من الأسهم.
          ولكن توجد عدة أدوات مالية توفر درجات مختلفة من التعرض
          لأدائه.
        </Paragraph>

        <TradingProducts />

        <SubHeading>
          تداول مؤشر داو جونز عبر عقود الفروقات CFDs
        </SubHeading>

        <Paragraph>
          تقدم العديد من شركات الفوركس عقود فروقات مرتبطة
          بمؤشر داو جونز، وتتيح هذه العقود فتح مراكز شراء أو بيع
          والاستفادة المحتملة من تغير الأسعار، دون امتلاك أسهم
          الشركات المكونة للمؤشر.
        </Paragraph>

        <Paragraph>
          تخضع عقود الفروقات لشروط الوسيط المتعلقة بحجم العقد
          والهامش والتمويل والتنفيذ، كما قد تؤدي الرافعة المالية
          إلى خسائر كبيرة مقارنة برأس المال المودع.
        </Paragraph>

        <SubHeading>
          تداول العقود الآجلة لمؤشر داو جونز
        </SubHeading>

        <Paragraph>
          تتوفر عقود آجلة مرتبطة بالمؤشر ضمن منتجات CME Group،
          من بينها E-mini Dow المعروف بالرمز YM، وعقد Micro
          E-mini Dow المعروف بالرمز MYM.
        </Paragraph>

        <FuturesComparison />

        <SubHeading>
          الاستثمار في داو جونز من خلال صناديق ETFs
        </SubHeading>

        <Paragraph>
          تتيح صناديق المؤشرات المتداولة شراء وحدات صندوق مصمم
          لتتبع أداء المؤشر. ومن الأمثلة المعروفة صندوق DIA
          المرتبط بمؤشر داو جونز.
        </Paragraph>

        <Paragraph>
          تختلف ملكية وحدات الصندوق عن امتلاك عقد فروقات،
          كما تختلف الرسوم والرافعة المالية وحقوق المستثمر
          وآلية التعامل مع توزيعات الأرباح.
        </Paragraph>

        <Paragraph>
          للمزيد حول هذا الفرق، يمكن قراءة دليل{" "}
          <InternalLink href={LINKS.stocksVsCfds}>
            الأسهم الحقيقية مقابل عقود الفروقات
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        eyebrow="خطوات التداول العملية"
        title="كيفية تداول مؤشر داو جونز US30 خطوة بخطوة"
      >
        <Paragraph>
          يعتمد تنفيذ صفقات مؤشر داو جونز على المنصة التي
          توفرها شركة التداول، مثل MetaTrader 4 أو MetaTrader 5
          أو غيرهما من المنصات.
        </Paragraph>

        <Paragraph>
          وتتشابه الخطوات الأساسية لتنفيذ أوامر تداول المؤشر
          مع الأدوات المالية الأخرى، ولكن حساب حجم الصفقة
          والقيمة المالية للحركة قد يختلف عن أزواج العملات.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          كيفية العثور على مؤشر داو جونز في MT5
        </SubHeading>

        <Paragraph>
          يمكن إظهار الأدوات المالية المتاحة من نافذة مراقبة
          السوق Market Watch داخل منصة MetaTrader 5، ثم فتح
          قائمة الرموز Symbols والبحث ضمن مجموعة المؤشرات
          الأمريكية أو العالمية.
        </Paragraph>

        <Paragraph>
          وبعد العثور على الرمز المطلوب، يمكن فتح الرسم
          البياني أو الضغط بزر الفأرة الأيمن على الأداة
          والانتقال إلى Specification للاطلاع على مواصفات العقد.
        </Paragraph>

        <ContractSpecifications />

        <SubHeading>
          ما أهم مواصفات عقد US30؟
        </SubHeading>

        <Checklist
          items={[
            "حجم العقد Contract Size.",
            "أصغر حركة سعرية Tick Size.",
            "قيمة أصغر حركة Tick Value.",
            "أقل حجم صفقة Minimum Volume.",
            "خطوة زيادة الحجم Volume Step.",
            "متطلبات الهامش Margin.",
            "عملة احتساب الأرباح والخسائر.",
            "رسوم التمويل وساعات التداول.",
          ]}
        />

        <Note
          title="اللوت ليس وحدة ثابتة لجميع الأدوات المالية"
          tone="amber"
        >
          لا تعني صفقة بحجم لوت واحد على مؤشر US30 أنها تعادل
          لوتاً واحداً على زوج EUR/USD أو الذهب. فلكل أداة
          مواصفات عقد مختلفة تحدد التعرض والقيمة المالية لحركة السعر.
        </Note>

        <Paragraph>
          ويمكن التعرف على الفروق بين خصائص منصات التداول من
          خلال دليل{" "}
          <InternalLink href={LINKS.platforms}>
            المقارنة بين MT5 وcTrader
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="trading-symbols"
        eyebrow="رموز أدوات التداول"
        title="ما هو رمز مؤشر داو جونز في MT4 وMT5؟"
      >
        <Paragraph>
          يعد US30 أحد أكثر الرموز شيوعاً للإشارة إلى الأدوات
          المرتبطة بمؤشر داو جونز، إلا أن كل شركة قد تستخدم
          تسمية مختلفة بحسب نوع العقد والمنصة والحساب.
        </Paragraph>

        <Panel
          title="الرموز الشائعة لمؤشر داو جونز"
          icon={<ChartCandlestick size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {["US30", "DJ30", "WS30", "US30Cash"].map((symbol) => (
              <div
                key={symbol}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center"
              >
                <bdi className="text-base font-black text-[#176ac8] sm:text-lg">
                  {symbol}
                </bdi>
              </div>
            ))}
          </div>
        </Panel>

        <BrokerSymbols />

        <SubHeading>
          ما الفرق بين US30 Cash وUS30 Futures؟
        </SubHeading>

        <Paragraph>
          قد تستخدم بعض الشركات تسمية Cash للإشارة إلى عقد
          فروقات نقدي مستمر يرتبط بحركة المؤشر المرجعي، وقد
          تقدم أدوات أخرى ترتبط بعقد آجل ذي شهر استحقاق محدد.
        </Paragraph>

        <Paragraph>
          يختلف النوعان في طريقة التسعير والتمويل وإمكانية
          انتهاء العقد أو ترحيله، كما يمكن أن توجد فروق بين
          سعر المؤشر النقدي وسعر العقد الآجل نتيجة عوامل مثل
          أسعار الفائدة وتوزيعات الأرباح المتوقعة والمدة
          المتبقية للاستحقاق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="trading-brokers"
        eyebrow="شركات تداول المؤشرات"
        title="شركات تداول مؤشر داو جونز US30"
      >
        <Paragraph>
          توفر مجموعة من شركات التداول العالمية إمكانية
          تداول عقود مرتبطة بمؤشر داو جونز إلى جانب المؤشرات
          الأمريكية والأوروبية والآسيوية الأخرى.
        </Paragraph>

        <Paragraph>
          ومن أمثلة الشركات التي تعرض تداول أدوات مرتبطة
          بالمؤشر Exness وXM وEquiti، مع اختلاف خصائص التداول
          والأدوات والحسابات المتاحة لدى كل شركة.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          كيف تتم مقارنة شركات تداول الداو جونز؟
        </SubHeading>

        <Checklist
          items={[
            "الترخيص الرقابي والكيان القانوني.",
            "حجم عقد US30 وقيمة نقطة المؤشر.",
            "أقل حجم صفقة مسموح به.",
            "السبريد خلال ظروف السوق المختلفة.",
            "الهامش والرافعة الخاصة بالمؤشر.",
            "تكاليف الاحتفاظ بالمراكز المفتوحة.",
            "ساعات التداول وفترات التوقف.",
            "سياسة تنفيذ الأوامر والانزلاق.",
          ]}
        />

        <Paragraph>
          قد توفر شركتان الرمز نفسه، ولكن تختلف قيمة النقطة
          الفعلية لكل لوت أو متطلبات الهامش بشكل كبير.
          لذلك لا تكفي مقارنة السبريد المعلن وحده لتحديد
          التكلفة الكاملة للصفقة.
        </Paragraph>

        <div className="my-4 grid gap-2 sm:grid-cols-2">
          <Link
            href={LINKS.bestIndexBrokers}
            className="flex items-center justify-between gap-2 rounded-xl bg-[#176ac8] p-4 text-xs font-black !text-white !no-underline transition hover:bg-[#102747] sm:text-sm"
          >
            شركات تداول المؤشرات
            <ArrowLeft size={18} />
          </Link>

          <Link
            href={LINKS.compareAccounts}
            className="flex items-center justify-between gap-2 rounded-xl border border-[#176ac8] bg-white p-4 text-xs font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-sm"
          >
            مقارنة حسابات التداول
            <ArrowLeft size={18} />
          </Link>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="point-value"
        eyebrow="حسابات التداول"
        title="كيفية حساب قيمة النقطة واللوت في مؤشر US30"
      >
        <Paragraph>
          تعتبر معرفة قيمة النقطة من أهم مراحل فهم تداول
          مؤشر داو جونز، إذ تحدد مقدار الربح أو الخسارة
          الناتج عن كل وحدة تغير في سعر المؤشر.
        </Paragraph>

        <SubHeading>
          ماذا تعني نقطة واحدة في مؤشر داو جونز؟
        </SubHeading>

        <Paragraph>
          إذا ارتفع المؤشر من 50,000 إلى 50,001، فإنه يكون
          قد تحرك بمقدار نقطة مؤشر كاملة. وإذا ارتفع إلى
          50,200، فإن الحركة تساوي 200 نقطة مؤشر.
        </Paragraph>

        <Paragraph>
          وقد يعرض الوسيط السعر بمنزلة عشرية واحدة أو
          منزلتين عشريتين، لذلك قد يختلف عدد أصغر التغيرات
          السعرية المعروضة في المنصة عن عدد نقاط المؤشر
          الكاملة.
        </Paragraph>

        <PointVsTick />

        <SubHeading>
          كيف تحسب قيمة النقطة لكل حجم صفقة؟
        </SubHeading>

        <Paragraph>
          بالنسبة إلى عقد خطي مقوم بالدولار، إذا كانت قيمة
          نقطة المؤشر الكاملة لكل لوت تساوي دولاراً واحداً،
          فإن قيمة النقطة تتغير بصورة تناسبية مع حجم
          الصفقة.
        </Paragraph>

        <FormulaBox
          title="القيمة المالية لنقطة المؤشر"
          formula="Point Value per Lot × Lot Size"
          result="$1 × 0.50 = $0.50"
        />

        <PointValueExamples />

        <Note
          title="قيمة النقطة تختلف بين شركات التداول"
          tone="amber"
        >
          ليست قيمة نقطة US30 دولاراً واحداً لكل لوت في جميع
          الحالات. فقد يستخدم وسيط مضاعفاً مختلفاً للعقد،
          كما يمكن أن تؤثر عملة حساب التداول في القيمة
          النهائية بعد التحويل.
        </Note>

        <SubHeading>
          كيفية حساب أرباح وخسائر تداول داو جونز
        </SubHeading>

        <Paragraph>
          تعتمد نتيجة الصفقة على اتجاهها، والفرق بين
          سعري الدخول والخروج، وحجم الصفقة وقيمة وحدة
          الحركة السعرية لكل لوت.
        </Paragraph>

        <FormulaBox
          title="النتيجة الإجمالية لصفقة الشراء"
          formula="(Exit Price − Entry Price) × Point Value per Lot × Lots"
        />

        <FormulaBox
          title="النتيجة الإجمالية لصفقة البيع"
          formula="(Entry Price − Exit Price) × Point Value per Lot × Lots"
        />

        <BuySellExamples />

        <Paragraph>
          وتمثل هذه النتائج الأرباح أو الخسائر الإجمالية
          وفق أسعار التنفيذ المفترضة، قبل احتساب العمولات
          والتمويل وأي تكاليف أخرى غير مضمنة في أسعار التنفيذ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="margin-leverage"
        eyebrow="الهامش والتعرض المالي"
        title="كيفية حساب الهامش والرافعة المالية في تداول US30"
      >
        <Paragraph>
          يتيح تداول المؤشرات باستخدام الرافعة المالية فتح
          مركز مالي بقيمة اسمية قد تكون أعلى من رصيد حساب
          التداول. ويعرف المبلغ المطلوب لحجز جزء من التعرض
          باسم الهامش Margin.
        </Paragraph>

        <SubHeading>
          كيفية حساب القيمة الاسمية للصفقة
        </SubHeading>

        <Paragraph>
          بالنسبة إلى عقد خطي يستخدم مضاعفاً ثابتاً، يمكن
          تقدير القيمة الاسمية بضرب سعر المؤشر في مضاعف
          العقد وحجم الصفقة.
        </Paragraph>

        <FormulaBox
          title="حساب القيمة الاسمية"
          formula="Index Price × Contract Multiplier × Lots"
          result="50,000 × 1 × 1 = $50,000"
        />

        <SubHeading>
          حساب الهامش المطلوب
        </SubHeading>

        <Paragraph>
          في نموذج الهامش النسبي البسيط، يمكن حساب الهامش
          بقسمة القيمة الاسمية على نسبة الرافعة، أو ضربها
          في معدل الهامش الذي يطبقه الوسيط.
        </Paragraph>

        <FormulaBox
          title="حساب الهامش وفق معدل الهامش"
          formula="Notional Value × Margin Rate"
          result="50,000 × 5% = $2,500"
        />

        <MarginExample />

        <SubHeading>
          هل تؤثر الرافعة على الربح والخسارة لكل نقطة؟
        </SubHeading>

        <Paragraph>
          عند ثبات حجم الصفقة ومواصفات العقد، لا تتغير
          القيمة المالية لحركة المؤشر نتيجة تغيير الرافعة
          المتاحة وحدها. وإنما تتغير متطلبات الهامش اللازمة
          لفتح المركز.
        </Paragraph>

        <Paragraph>
          ويزداد التعرض للمخاطرة عندما يستخدم المتداول
          إمكانية فتح مراكز أكبر نتيجة انخفاض الهامش المطلوب.
        </Paragraph>

        <ExposureExample />

        <Paragraph>
          قد تطبق الشركات أيضاً متطلبات هامش متدرجة، أو
          تزيد الهامش خلال الأخبار أو فترات التقلبات المرتفعة
          وقبل إغلاق السوق الأسبوعي.
        </Paragraph>

        <Paragraph>
          اقرأ أيضاً{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية المرتفعة
          </InternalLink>{" "}
          لفهم العلاقة بين الرافعة المتاحة والتعرض المالي
          الحقيقي للحساب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="جلسات الأسواق الأمريكية"
        title="أوقات تداول مؤشر داو جونز US30"
      >
        <Paragraph>
          ترتبط حركة مؤشر داو جونز بصورة وثيقة بمواعيد
          تداول سوق الأسهم الأمريكية، حيث تبدأ الجلسة
          الرئيسية في الساعة 9:30 صباحاً وتنتهي في الساعة
          4:00 مساءً بتوقيت نيويورك خلال أيام التداول
          الاعتيادية.
        </Paragraph>

        <MarketHoursTable />

        <SubHeading>
          هل يمكن تداول US30 خارج ساعات البورصة الأمريكية؟
        </SubHeading>

        <Paragraph>
          قد توفر شركات عقود الفروقات تداول المؤشر خلال
          معظم ساعات أيام العمل، بما في ذلك فترات خارج
          الجلسة الرئيسية، تبعاً لساعات نشاط الأسواق
          المرجعية والعقود المستخدمة في التسعير.
        </Paragraph>

        <Paragraph>
          ولكن يمكن أن توجد فترات توقف يومية للصيانة أو
          تغيرات في ساعات التداول خلال العطلات وبدايات
          ونهايات الأسبوع.
        </Paragraph>

        <SubHeading>
          ما أفضل وقت لتداول مؤشر داو جونز؟
        </SubHeading>

        <Paragraph>
          يراقب العديد من متداولي المؤشرات فترة افتتاح
          السوق الأمريكية بسبب بدء التداول الرئيسي لأسهم
          الشركات المكونة للمؤشر، كما تتأثر بعض الفترات
          بمواعيد صدور البيانات الاقتصادية الأمريكية.
        </Paragraph>

        <MarketSessionVisual />

        <Paragraph>
          ليس ارتفاع التذبذب أو زيادة نشاط السوق مؤشراً
          على أن الفترة أكثر ربحية بالضرورة. فقد يصاحب ذلك
          تحركات سريعة وفجوات سعرية وارتفاع في تكاليف
          التنفيذ.
        </Paragraph>

        <Paragraph>
          للمزيد من التفاصيل حول التوقيت المحلي والعطلات،
          يمكن الاطلاع على دليل{" "}
          <InternalLink href={LINKS.marketHours}>
            مواعيد فتح وإغلاق البورصة الأمريكية بتوقيت الدول العربية
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="التحليل الأساسي"
        title="ما العوامل التي تؤثر على حركة مؤشر داو جونز؟"
      >
        <Paragraph>
          يتأثر مؤشر داو جونز بعدد من العوامل الاقتصادية
          والمالية التي تؤثر في أسعار الشركات المكونة له،
          إضافة إلى توقعات المستثمرين بشأن النمو وأسعار
          الفائدة وأداء الاقتصاد الأمريكي.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          تأثير قرارات الفيدرالي الأمريكي على US30
        </SubHeading>

        <Paragraph>
          قد يؤدي تغير توقعات أسعار الفائدة إلى إعادة
          تقييم أسهم الشركات بسبب تأثيره المحتمل في تكلفة
          التمويل والأرباح المستقبلية ومعدلات الخصم
          المستخدمة في تقييم الأصول المالية.
        </Paragraph>

        <Paragraph>
          مع ذلك، لا يستجيب مؤشر داو جونز لجميع قرارات
          رفع أو خفض الفائدة بالطريقة نفسها. إذ تعتمد
          الحركة على ما كان متوقعاً قبل القرار، وتصريحات
          البنك المركزي وأسباب تغير السياسة النقدية.
        </Paragraph>

        <SubHeading>
          تأثير بيانات الوظائف والتضخم
        </SubHeading>

        <Paragraph>
          قد تحدث تحركات كبيرة في المؤشر عند صدور بيانات
          الوظائف غير الزراعية NFP أو مؤشر أسعار المستهلكين
          CPI نتيجة تغير توقعات المستثمرين بشأن قوة
          الاقتصاد والسياسة النقدية.
        </Paragraph>

        <Paragraph>
          وقد تكون البيانات الاقتصادية القوية داعمة
          لتوقعات أرباح الشركات في بعض الحالات، لكنها
          قد ترفع أيضاً توقعات استمرار الفائدة المرتفعة.
          لذلك لا يمكن تصنيف جميع البيانات القوية باعتبارها
          إيجابية للمؤشر بشكل تلقائي.
        </Paragraph>

        <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 sm:p-5">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
              <Clock3 size={24} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black text-[#102747]">
                التقويم الاقتصادي لبروكر العرب
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-600">
                تابع مواعيد البيانات الأمريكية وقرارات الفيدرالي
                والنتائج الفعلية والتوقعات حسب توقيت دولتك.
              </div>
            </div>
          </div>

          <Link
            href={LINKS.economicCalendar}
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#176ac8] p-3 text-xs font-black !text-white !no-underline transition hover:bg-[#102747]"
          >
            عرض التقويم الاقتصادي
            <ArrowLeft size={16} />
          </Link>
        </div>

        <Paragraph>
          ويمكن الاطلاع على رؤية أوسع للعوامل الاقتصادية
          والسيناريوهات المستقبلية من خلال تقرير{" "}
          <InternalLink href={LINKS.dowForecast}>
            توقعات مؤشر داو جونز لعام 2027
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="strategies"
        eyebrow="التحليل الفني واستراتيجيات التداول"
        title="استراتيجيات تداول مؤشر داو جونز US30"
      >
        <Paragraph>
          يستخدم متداولو المؤشرات الأمريكية أساليب متعددة
          لتحليل حركة السعر، ويعتمد اختيار الأسلوب على
          طبيعة السوق والإطار الزمني وتكاليف التنفيذ وقواعد
          إدارة المخاطر.
        </Paragraph>

        <Paragraph>
          وفيما يلي خمس طرق شائعة لدراسة حركة المؤشر،
          مع توضيح الفكرة الأساسية والمخاطر المرتبطة بكل
          طريقة من خلال أمثلة افتراضية.
        </Paragraph>

        <StrategyCharts />

        <SubHeading>
          استخدام المؤشرات الفنية في تحليل US30
        </SubHeading>

        <Paragraph>
          يمكن استخدام مؤشرات التحليل الفني لتقييم جوانب
          مختلفة من حركة الداو جونز، مثل الاتجاه والزخم
          ومدى التقلبات السعرية.
        </Paragraph>

        <Panel
          title="أدوات التحليل الفني المستخدمة مع US30"
          icon={<Activity size={22} />}
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              {
                name: "مؤشر ATR",
                description: "دراسة نطاق الحركة والتقلبات السعرية.",
                href: LINKS.atr,
              },
              {
                name: "مؤشر MACD",
                description: "دراسة الاتجاه والزخم وتغيرات الحركة.",
                href: LINKS.macd,
              },
              {
                name: "مستويات فيبوناتشي",
                description: "دراسة مستويات التصحيح والامتداد المحتملة.",
                href: LINKS.fibonacci,
              },
              {
                name: "نموذج الرأس والكتفين",
                description: "دراسة احتمالات انعكاس الاتجاه.",
                href: LINKS.headAndShoulders,
              },
            ].map((indicator) => (
              <Link
                key={indicator.href}
                href={indicator.href}
                className="group rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#102747] sm:text-sm">
                    {indicator.name}
                  </span>

                  <ArrowLeft
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-500">
                  {indicator.description}
                </div>
              </Link>
            ))}
          </div>
        </Panel>

        <SubHeading>
          ما أفضل إطار زمني لتحليل مؤشر داو جونز؟
        </SubHeading>

        <DataTable
          headers={["الإطار الزمني", "الاستخدام التحليلي الشائع"]}
          rows={[
            ["M1 – M5", "دراسة التحركات السعرية القصيرة جداً."],
            ["M15 – M30", "دراسة الحركة خلال الجلسة ونطاق الافتتاح."],
            ["H1 – H4", "متابعة الاتجاهات والتصحيحات المتوسطة."],
            ["D1 – W1", "دراسة الاتجاهات الرئيسية والمستويات طويلة الأجل."],
          ]}
        />

        <Paragraph>
          يؤدي استخدام أطر زمنية قصيرة عادة إلى زيادة
          حساسية التحليل للحركات السريعة وضوضاء السوق،
          وقد يجعل تكاليف التداول أكثر تأثيراً مع زيادة
          عدد الصفقات.
        </Paragraph>

        <Note
          title="الاستراتيجيات الفنية لا تضمن نجاح التداول"
          tone="amber"
        >
          لا توجد استراتيجية أو مجموعة مؤشرات فنية تضمن
          تحقيق الأرباح. ويحتاج تقييم أي أسلوب إلى بيانات
          واختبارات مناسبة تراعي تكاليف التنفيذ وتغير
          ظروف السوق، وليس الاعتماد على الرسوم التوضيحية وحدها.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="تكاليف التداول"
        title="كم تبلغ تكاليف تداول مؤشر داو جونز US30؟"
      >
        <Paragraph>
          لا تقتصر تكلفة تداول مؤشر داو جونز على فرق
          السعر بين الشراء والبيع، بل قد تشمل مجموعة من
          التكاليف الأخرى التي تختلف حسب نوع العقد
          والوسيط والحساب ومدة الاحتفاظ بالصفقة.
        </Paragraph>

        <SubHeading>
          سبريد مؤشر داو جونز
        </SubHeading>

        <Paragraph>
          السبريد Spread هو الفرق بين سعر الشراء Ask
          وسعر البيع Bid. ويتم تحديد أثره المالي من خلال
          ضرب فرق السعر في قيمة نقطة المؤشر الخاصة بحجم
          الصفقة.
        </Paragraph>

        <SpreadExample />

        <Paragraph>
          قد يتغير السبريد خلال فترات افتتاح السوق أو صدور
          الأخبار أو انخفاض السيولة، ويمكن قراءة المزيد
          حول آليات تسعير السبريد في مقال{" "}
          <InternalLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          الرسوم والتكاليف الأخرى
        </SubHeading>

        <DataTable
          headers={["التكلفة", "طريقة تأثيرها"]}
          rows={[
            [
              "العمولة Commission",
              "رسوم منفصلة قد تطبق عند فتح الصفقة أو إغلاقها.",
            ],
            [
              "التمويل الليلي",
              "تكلفة أو تسوية مرتبطة بالاحتفاظ بالمركز بحسب شروط العقد.",
            ],
            [
              "الانزلاق السعري",
              "اختلاف سعر التنفيذ عن السعر المتوقع.",
            ],
            [
              "تحويل العملات",
              "تكلفة محتملة عند اختلاف عملة الحساب عن عملة العقد.",
            ],
            [
              "ترحيل العقود",
              "تسويات محتملة عند الانتقال بين العقود ذات الاستحقاقات.",
            ],
            [
              "تعديلات توزيعات الأرباح",
              "تسويات نقدية قد تكون إضافة أو خصماً بحسب اتجاه المركز وشروط العقد.",
            ],
          ]}
        />

        <SubHeading>
          ما هي تعديلات توزيعات الأرباح على US30؟
        </SubHeading>

        <Paragraph>
          عندما تدخل إحدى الشركات المكونة للمؤشر في تاريخ
          التداول دون أحقية توزيعات الأرباح، قد يتأثر
          سعر سهمها وقيمة المؤشر نتيجة ذلك.
        </Paragraph>

        <Paragraph>
          ويمكن أن تجري شركات عقود الفروقات تعديلات نقدية
          على المراكز المفتوحة المرتبطة بالمؤشر لتسوية أثر
          هذا التغير، وقد تكون التعديلات دائنة لمراكز
          معينة ومدينة لمراكز أخرى.
        </Paragraph>

        <Paragraph>
          وتختلف هذه التسويات عن امتلاك الأسهم مباشرة
          واستلام توزيعات الأرباح، كما تعتمد قيمتها وموعدها
          على مواصفات العقد وسياسة الشركة.
        </Paragraph>

        <TotalCostExample />

        <Note
          title="تجنب احتساب تكلفة السبريد مرتين"
          tone="blue"
        >
          إذا تم احتساب نتيجة الصفقة باستخدام أسعار التنفيذ
          الفعلية للشراء والبيع، فإن أثر السبريد والانزلاق
          قد يكون مضمناً بالفعل في هذه الأسعار. لذلك لا
          ينبغي خصمه مرة أخرى عند حساب النتيجة الصافية.
        </Note>

        <Paragraph>
          للمزيد حول تكاليف الاحتفاظ بالمراكز المفتوحة،
          اطلع على دليل{" "}
          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="indices-comparison"
        eyebrow="مقارنة المؤشرات الأمريكية"
        title="ما الفرق بين داو جونز وناسداك وS&P 500؟"
      >
        <Paragraph>
          تعتبر مؤشرات Dow Jones وNasdaq-100 وS&P 500 من
          أبرز مؤشرات الأسهم الأمريكية، إلا أن اختلاف
          عدد الشركات ومنهجيات الترجيح والتركيز القطاعي
          يؤدي إلى اختلاف طبيعة حركتها.
        </Paragraph>

        <IndexComparison />

        <SubHeading>
          داو جونز مقابل ناسداك 100
        </SubHeading>

        <Paragraph>
          يضم داو جونز ثلاثين شركة قيادية ويعتمد على الترجيح
          السعري، بينما يضم ناسداك 100 مجموعة من أكبر الشركات
          غير المالية المدرجة في بورصة ناسداك، مع ثقل كبير
          للشركات التكنولوجية.
        </Paragraph>

        <Paragraph>
          قد تتأثر حركة ناسداك بدرجة مختلفة بأخبار التكنولوجيا
          والذكاء الاصطناعي وتقييمات شركات النمو، بينما يتأثر
          داو جونز أيضاً بتغير أسعار أسهم شركات الصناعة
          والقطاع المالي وغيرها.
        </Paragraph>

        <SubHeading>
          داو جونز مقابل S&P 500
        </SubHeading>

        <Paragraph>
          يوفر مؤشر S&P 500 تغطية أوسع لسوق الأسهم الأمريكية
          من خلال نحو 500 شركة كبرى، ويعتمد على القيمة
          السوقية المعدلة بالأسهم المتاحة للتداول العام،
          بخلاف منهجية الترجيح السعري في داو جونز.
        </Paragraph>

        <SubHeading>
          هل داو جونز أكثر تقلباً من ناسداك؟
        </SubHeading>

        <Paragraph>
          لا يمكن اعتبار مؤشر معين أكثر تقلباً دائماً
          اعتماداً على عدد النقاط التي يتحركها فقط. فحركة
          300 نقطة على مؤشر بمستوى 50,000 تعادل 0.6%،
          بينما الحركة نفسها على مؤشر بمستوى 20,000 تعادل
          1.5%.
        </Paragraph>

        <Panel
          title="مقارنة حركة 300 نقطة بين مستويين مختلفين"
          icon={<Scale size={22} />}
          footnote="مستويات افتراضية وليست أسعاراً حالية للمؤشرات."
        >
          <div className="grid grid-cols-2 gap-2">
            <StatCard
              label="مؤشر بمستوى 50,000"
              value="0.60%"
              description="حركة 300 نقطة"
              color="blue"
            />

            <StatCard
              label="مؤشر بمستوى 20,000"
              value="1.50%"
              description="حركة 300 نقطة"
              color="gold"
            />
          </div>
        </Panel>

        <Paragraph>
          لذلك تفيد مقارنة التغيرات النسبية والتقلبات
          التاريخية وقيمة النقطة ومواصفات العقود بصورة
          أكبر من مقارنة عدد النقاط وحده.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة رأس المال"
        title="إدارة المخاطر وأبرز أخطاء تداول الداو جونز"
      >
        <Paragraph>
          يمكن أن يشهد مؤشر داو جونز تحركات سعرية سريعة
          نتيجة تغيرات السوق الأمريكي، كما قد تزيد الرافعة
          المالية من أثر الحركة على حسابات التداول ذات
          الأحجام الكبيرة مقارنة برأس المال.
        </Paragraph>

        <SubHeading>
          حساب حجم الصفقة وفق المخاطرة المفترضة
        </SubHeading>

        <Paragraph>
          تعتمد الطريقة الحسابية الشائعة لتحديد الحجم على
          مبلغ المخاطرة المفترض، ومسافة وقف الخسارة، والقيمة
          المالية لكل نقطة مؤشر عند تداول لوت واحد.
        </Paragraph>

        <PositionSizingExample />

        <Paragraph>
          قد لا يكون حجم الصفقة الناتج متاحاً بصورة فعلية
          لدى الوسيط، بسبب الحد الأدنى للتداول أو خطوة
          زيادة الحجم. كما أن الرسوم والانزلاق السعري
          قد يؤديان إلى اختلاف الخسارة النهائية عن
          التقدير النظري.
        </Paragraph>

        <SubHeading>
          فهم نسبة العائد المحتمل إلى المخاطرة
        </SubHeading>

        <Paragraph>
          توضح نسبة العائد إلى المخاطرة العلاقة بين
          المسافة السعرية المحتملة للهدف والمسافة إلى
          وقف الخسارة، لكنها لا تقيس احتمال نجاح الصفقة
          أو تضمن وصول السعر للهدف.
        </Paragraph>

        <RiskRewardExample />

        <SubHeading>
          أخطاء شائعة في تداول مؤشر US30
        </SubHeading>

        <div className="my-5 grid gap-2 sm:grid-cols-2">
          {[
            {
              title: "عدم معرفة مواصفات العقد",
              description:
                "افتراض أن قيمة النقطة وحجم اللوت متطابقان لدى جميع الوسطاء.",
            },
            {
              title: "الخلط بين الهامش والمخاطرة",
              description:
                "اعتبار المبلغ المحجوز لفتح المركز هو الحد الأقصى للخسارة.",
            },
            {
              title: "تجاهل الأخبار الاقتصادية",
              description:
                "عدم مراعاة احتمالات التقلبات السريعة وتغير شروط التنفيذ.",
            },
            {
              title: "الاعتماد على عدد النقاط فقط",
              description:
                "إهمال قيمة النقطة والتعرض المالي الفعلي للصفقة.",
            },
            {
              title: "تجاهل مخاطر الفجوات",
              description:
                "افتراض إمكانية تنفيذ جميع أوامر الخروج عند أسعارها المحددة.",
            },
            {
              title: "تجميع التعرض المترابط",
              description:
                "فتح عدة صفقات على مؤشرات مترابطة دون دراسة المخاطرة الإجمالية.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-red-100 bg-[#fffafa] p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={17}
                  className="shrink-0 text-red-500"
                />

                <span className="text-xs font-black text-[#102747] sm:text-sm">
                  {item.title}
                </span>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          ومن المهم فهم كيفية تأثير{" "}
          <InternalLink href={LINKS.gaps}>
            الفجوات السعرية
          </InternalLink>{" "}
          و
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>{" "}
          على تنفيذ الأوامر، خصوصاً عند تغير الأسعار بسرعة
          أو عودة السوق للتداول بعد فترة إغلاق.
        </Paragraph>

        <CalculatorLinks />

        <Note
          title="وقف الخسارة ليس ضماناً لسعر التنفيذ"
          tone="amber"
        >
          قد يتم تنفيذ أمر وقف الخسارة عند سعر مختلف عن
          المستوى المحدد، سواء بسبب فجوة سعرية أو تغير
          سريع في السيولة والأسعار. وتعتمد آلية التنفيذ
          والحماية المتاحة على طبيعة الأمر وسياسة الوسيط.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول تداول مؤشر داو جونز US30"
      >
        {FAQS.map((item) => (
          <FAQItem key={item.question} question={item.question}>
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <SourcesPanel />

        <div className="my-6 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={22} className="text-[#176ac8]" />

            <h3 className="!m-0 text-base font-black text-[#102747]">
              الخلاصة
            </h3>
          </div>

          <div className="mt-3 text-sm leading-8 text-slate-700">
            يمثل مؤشر داو جونز أحد أهم المؤشرات التي يتابعها
            المتداولون في الأسواق الأمريكية. ويبدأ فهم تداول
            US30 من معرفة طبيعة الأداة المالية ومواصفات العقد
            وقيمة النقطة، إلى جانب حساب الهامش والتعرض المالي
            وتكاليف التداول.

            كما تؤثر البيانات الاقتصادية وأرباح الشركات
            وساعات السوق الأمريكية على حركة المؤشر، بينما
            تساعد أدوات التحليل الفني وإدارة المخاطر في
            دراسة السيناريوهات المحتملة دون ضمان نتائج التداول.
          </div>
        </div>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى تعليمياً ومعلوماتياً
          ومقارنات لشركات التداول، ولا يقدم توصيات استثمارية
          شخصية. جميع الأسعار والرسوم والأمثلة الحسابية
          والرسومات البيانية في هذه المقالة افتراضية، ولا
          تمثل نتائج تداول فعلية أو عروضاً مباشرة من الوسطاء.

          تختلف مواصفات العقود والتكاليف ومتطلبات الهامش
          حسب الشركة والحساب والكيان القانوني. وينطوي تداول
          عقود الفروقات باستخدام الرافعة المالية على مخاطر
          مرتفعة قد تؤدي إلى خسارة رأس المال، وقد تتجاوز
          الخسائر الإيداع الأولي في بعض الظروف والحسابات.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}