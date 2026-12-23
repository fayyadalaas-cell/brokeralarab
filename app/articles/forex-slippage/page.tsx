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
  ChartCandlestick,
  Calculator,
  Activity,
  Clock3,
  Layers3,
  ShieldCheck,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Star,
  Monitor,
  Scale,
  Wallet,
  BookOpen,
  Info,
  Zap,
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

const SLUG = "forex-slippage";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "الانزلاق السعري في الفوركس وكيف يحدث",

  seoTitle: "ما هو الانزلاق السعري في الفوركس؟",

  shortTitle: "الانزلاق السعري في الفوركس",

  description:
    "تعرف على الانزلاق السعري في الفوركس Slippage، وأسباب حدوثه وأنواعه، وكيفية حساب تكلفته وتأثيره على تنفيذ الصفقات ووقف الخسارة، وطرق تقييم جودة تنفيذ الأوامر لدى شركات التداول.",

  subcategory: CATEGORY,

  articleType: "دليل تعليمي",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "شرح الانزلاق السعري في الفوركس والفرق بين سعر الأمر وسعر تنفيذ صفقة التداول الفعلي",

  heroCaption:
    "يحدث الانزلاق السعري عندما يختلف سعر تنفيذ أمر التداول عن السعر المتوقع نتيجة ظروف السوق والسيولة وآلية التنفيذ.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/brokers",

  bestBrokers:
    "/best-brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  ecnStp:
    "/articles/ecn-vs-stp-forex-brokers",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  fixedVariable:
    "/articles/fixed-vs-variable-spread",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  mt5Ctrader:
    "/articles/mt5-vs-ctrader",

  leverage:
    "/articles/high-leverage-trading-risks",

  spread:
    "/learn-trading/spread",

  calendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "MetaTrader 5 – أنواع الأوامر وطرق التنفيذ",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/general_concept",
  },

  {
    title:
      "MetaTrader 5 – تنفيذ الصفقات وإعدادات الانحراف السعري",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
  },

  {
    title:
      "Pepperstone – سياسة تنفيذ الأوامر",

    url:
      "https://files.pepperstone.com/legal/SCB/SCB_Order_Execution_Policy_ROW.pdf",
  },

  {
    title:
      "FxPro – آلية التنفيذ والانزلاق السعري",

    url:
      "https://www.fxpro.com/help-section/faq",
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
    "الانزلاق السعري",
    "Slippage",
    "الفوركس",
    "تنفيذ الأوامر",
    "السيولة",
    "السبريد",
    "وقف الخسارة",
    "Market Execution",
    "Instant Execution",
    "Forex Slippage",
  ],

  keywords: [
    "الانزلاق السعري في الفوركس",
    "ما هو الانزلاق السعري",
    "معنى Slippage في التداول",
    "أسباب الانزلاق السعري",
    "حساب الانزلاق السعري",
    "الانزلاق السعري الإيجابي",
    "الانزلاق السعري السلبي",
    "الانزلاق السعري في الذهب",
    "الانزلاق السعري عند وقف الخسارة",
    "الفرق بين السبريد والانزلاق السعري",
    "كيفية تقليل الانزلاق السعري",
    "الانزلاق السعري في الميتاتريدر",
    "جودة تنفيذ أوامر الفوركس",
    "إعادة التسعير Requote",
    "Forex Slippage",
    "Positive Slippage",
    "Negative Slippage",
    "Order Execution",
  ],

  about: [
    {
      "@type": "Thing",
      name: "الانزلاق السعري",
    },
    {
      "@type": "Thing",
      name: "تداول الفوركس",
    },
    {
      "@type": "Thing",
      name: "تنفيذ أوامر التداول",
    },
    {
      "@type": "Thing",
      name: "سيولة الأسواق المالية",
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
    id: "what-is-slippage",
    label: "ما هو الانزلاق السعري؟",
  },
  {
    id: "slippage-types",
    label: "أنواع الانزلاق السعري",
  },
  {
    id: "slippage-causes",
    label: "أسباب حدوث الانزلاق السعري",
  },
  {
    id: "slippage-calculation",
    label: "كيفية حساب الانزلاق السعري",
  },
  {
    id: "forex-brokers-execution",
    label: "شركات التداول وجودة التنفيذ",
  },
  {
    id: "order-types",
    label: "الانزلاق السعري وأنواع الأوامر",
  },
  {
    id: "stop-loss-slippage",
    label: "الانزلاق السعري عند وقف الخسارة",
  },
  {
    id: "spread-slippage-requote",
    label: "الفرق بين الانزلاق والسبريد وإعادة التسعير",
  },
  {
    id: "reduce-slippage",
    label: "كيفية تقييم الانزلاق وتقليل أثره",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   DYNAMIC BROKER DATA
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fxpro",
];

type ExecutionBroker = {
  id: number | string;

  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | string | null;

  real_account_url: string | null;
};

async function getExecutionBrokers(): Promise<
  ExecutionBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        `
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
        `
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error || !data) {
      return [];
    }

    const brokers = data as ExecutionBroker[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error(
      "Unable to load execution brokers:",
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

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block tabular-nums ${className}`}
    >
      {children}
    </bdi>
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
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f5f8fc] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e8bd64]">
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
        <div className="border-t border-[#dce6ef] bg-white/70 px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "blue",
}: {
  label: string;
  value: string;
  description: string;
  color?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue: "text-[#176ac8]",
    green: "text-[#14876b]",
    red: "text-[#b94c4c]",
    gold: "text-[#a7812d]",
  };

  return (
    <div className="flex min-w-0 flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">
      <div className="text-[11px] font-black leading-5 text-slate-600 sm:text-xs">
        {label}
      </div>

      <div
        dir="ltr"
        className={`mt-2 break-words text-xl font-black tabular-nums sm:text-2xl lg:text-[30px] ${colors[color]}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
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
    <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      <table className="w-full table-fixed border-collapse text-right">
        <thead>
          <tr className="bg-[#eaf2fc]">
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
              className="border-t border-[#dce6ef] even:bg-slate-50/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="break-words px-2 py-3 text-[11px] leading-6 text-slate-700 sm:px-4 sm:py-4 sm:text-[13px]"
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
  label,
  formula,
  result,
}: {
  label: string;
  formula: string;
  result?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
      <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-sm">
        {label}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-[15px] font-black tabular-nums leading-8 text-[#176ac8] sm:text-[19px]"
      >
        {formula}
      </div>

      {result && (
        <div
          dir="ltr"
          className="mt-3 text-2xl font-black tabular-nums text-[#14876b] sm:text-3xl"
        >
          {result}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   SLIPPAGE SUMMARY
========================================================= */

function SlippageSummary() {
  return (
    <Panel
      title="الانزلاق السعري بالأرقام"
      icon={<BarChart3 size={22} />}
      footnote="مثال افتراضي لأمر شراء EUR/USD بحجم لوت قياسي يساوي 100,000 يورو، في حساب بالدولار الأمريكي."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="السعر المطلوب"
          value="1.08500"
          description="سعر الشراء المتوقع"
        />

        <StatCard
          label="سعر التنفيذ"
          value="1.08520"
          description="السعر الفعلي"
          color="gold"
        />

        <StatCard
          label="الانزلاق السعري"
          value="2 Pips"
          description="انزلاق غير ملائم"
          color="red"
        />

        <StatCard
          label="الأثر المالي"
          value="$20"
          description="لكل لوت قياسي"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   ORDER EXECUTION FLOW
========================================================= */

const EXECUTION_STEPS = [
  {
    title: "ظهور السعر",

    value: "1.08500",

    description:
      "السعر الذي يراه المتداول قبل إرسال أمر الشراء.",

    icon: Monitor,
  },

  {
    title: "إرسال الأمر",

    value: "BUY",

    description:
      "ينتقل أمر التداول إلى خادم الوسيط للمعالجة.",

    icon: ArrowLeftRight,
  },

  {
    title: "تغير السعر",

    value: "1.08520",

    description:
      "يتغير السعر القابل للتنفيذ أثناء معالجة الأمر.",

    icon: Activity,
  },

  {
    title: "تنفيذ الصفقة",

    value: "1.08520",

    description:
      "تُفتح الصفقة وفق السعر المتاح وشروط التنفيذ.",

    icon: CheckCircle2,
  },
];

function ExecutionFlow() {
  return (
    <Panel
      title="كيف يحدث الانزلاق السعري أثناء تنفيذ الأمر؟"
      icon={<Zap size={22} />}
      footnote="تسلسل توضيحي افتراضي لأمر سوق، وليس سجلاً زمنياً لعملية تنفيذ فعلية."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {EXECUTION_STEPS.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={19} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {step.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-4 text-center text-[17px] font-black text-[#176ac8] sm:text-xl"
              >
                {step.value}
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {step.description}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-5">
        <div className="text-[12px] font-bold text-[#b94c4c] sm:text-sm">
          الفرق بين السعر المطلوب وسعر التنفيذ
        </div>

        <NumberValue className="mt-2 text-2xl font-black text-[#b94c4c] sm:text-3xl">
          2 Pips
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   TYPES OF SLIPPAGE
========================================================= */

const SLIPPAGE_TYPES = [
  {
    title: "الانزلاق الإيجابي",

    english: "Positive Slippage",

    execution: "1.08480",

    value: "2 Pips",

    result: "$20",

    description:
      "تنفيذ أمر الشراء بسعر أقل من السعر المتوقع.",

    icon: TrendingUp,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },

  {
    title: "دون انزلاق",

    english: "Zero Slippage",

    execution: "1.08500",

    value: "0 Pips",

    result: "$0",

    description:
      "تطابق سعر التنفيذ مع السعر المطلوب.",

    icon: CheckCircle2,

    color: "text-[#176ac8]",

    background: "bg-[#edf4fc]",

    border: "border-blue-200",
  },

  {
    title: "الانزلاق السلبي",

    english: "Negative Slippage",

    execution: "1.08520",

    value: "2 Pips",

    result: "-$20",

    description:
      "تنفيذ أمر الشراء بسعر أعلى من المتوقع.",

    icon: TrendingDown,

    color: "text-[#b94c4c]",

    background: "bg-red-50",

    border: "border-red-200",
  },
];

function SlippageTypesPanel() {
  return (
    <Panel
      title="الأنواع الثلاثة للانزلاق السعري"
      icon={<Scale size={22} />}
      footnote="أمثلة شراء EUR/USD عند سعر مرجعي 1.08500 وبحجم لوت قياسي. الأثر المالي يقيس الفرق عن التنفيذ المتوقع، وليس إجمالي ربح أو خسارة الصفقة."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {SLIPPAGE_TYPES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`min-w-0 overflow-hidden rounded-xl border bg-white ${item.border}`}
            >
              <div
                className={`p-4 sm:p-5 ${item.background}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    size={24}
                    className={`shrink-0 ${item.color}`}
                  />

                  <div className="min-w-0">
                    <div
                      className={`text-[13px] font-black sm:text-sm ${item.color}`}
                    >
                      {item.title}
                    </div>

                    <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                      {item.english}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-600 sm:text-xs">
                    سعر التنفيذ
                  </span>

                  <NumberValue className="text-sm font-black text-[#102747]">
                    {item.execution}
                  </NumberValue>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-600 sm:text-xs">
                    الانزلاق
                  </span>

                  <NumberValue
                    className={`text-sm font-black ${item.color}`}
                  >
                    {item.value}
                  </NumberValue>
                </div>

                <div
                  className={`rounded-lg p-3 text-center ${item.background}`}
                >
                  <div className="text-[11px] font-bold text-slate-600">
                    الأثر مقارنة بالسعر المتوقع
                  </div>

                  <NumberValue
                    className={`mt-2 text-2xl font-black ${item.color}`}
                  >
                    {item.result}
                  </NumberValue>
                </div>

                <div className="text-[11px] leading-6 text-slate-600 sm:text-xs">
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

function BuySellComparison() {
  return (
    <Panel
      title="الانزلاق السعري في أوامر الشراء والبيع"
      icon={<ArrowLeftRight size={22} />}
      footnote="المقارنة تفترض سعراً مرجعياً قدره 1.08500 لكل مثال بصورة مستقلة."
    >
      <DataTable
        headers={[
          "نوع الأمر",
          "تنفيذ إيجابي",
          "تنفيذ سلبي",
        ]}
        rows={[
          [
            <span key="buy" className="font-black text-[#14876b]">
              شراء BUY
            </span>,

            <NumberValue key="bp" className="font-black text-[#14876b]">
              1.08480
            </NumberValue>,

            <NumberValue key="bn" className="font-black text-[#b94c4c]">
              1.08520
            </NumberValue>,
          ],

          [
            <span key="sell" className="font-black text-[#b94c4c]">
              بيع SELL
            </span>,

            <NumberValue key="sp" className="font-black text-[#14876b]">
              1.08520
            </NumberValue>,

            <NumberValue key="sn" className="font-black text-[#b94c4c]">
              1.08480
            </NumberValue>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   SLIPPAGE CAUSES
========================================================= */

const SLIPPAGE_CAUSES = [
  {
    title: "الأخبار الاقتصادية",

    description:
      "قد تؤدي البيانات المهمة إلى تغير الأسعار بسرعة قبل اكتمال تنفيذ الأمر.",

    icon: CalendarDays,
  },

  {
    title: "ضعف السيولة",

    description:
      "قد لا تتوفر كميات كافية بالسعر الذي يتوقعه المتداول.",

    icon: Activity,
  },

  {
    title: "ارتفاع التقلبات",

    description:
      "تزداد احتمالات تغير الأسعار عندما يتحرك السوق بصورة حادة.",

    icon: ChartCandlestick,
  },

  {
    title: "زمن معالجة الأوامر",

    description:
      "يمكن أن تتغير الأسعار خلال انتقال الأمر ومعالجته وتنفيذه.",

    icon: Clock3,
  },

  {
    title: "حجم الصفقة",

    description:
      "قد يتطلب تنفيذ أمر كبير الحصول على أسعار من عدة مستويات.",

    icon: Layers3,
  },

  {
    title: "الفجوات السعرية",

    description:
      "قد ينتقل السوق إلى سعر جديد دون توفر تنفيذ عند المستوى السابق.",

    icon: ChartNoAxesCombined,
  },
];

function SlippageCausesPanel() {
  return (
    <Panel
      title="أهم أسباب حدوث الانزلاق السعري"
      icon={<Activity size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {SLIPPAGE_CAUSES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={20} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.title}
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
   MARKET DEPTH AND VWAP EXAMPLE
========================================================= */

function MarketDepthExample() {
  return (
    <Panel
      title="كيف يؤثر حجم الأمر على متوسط سعر التنفيذ؟"
      icon={<Layers3 size={22} />}
      footnote="مثال افتراضي لتوفر سيولة على ثلاثة مستويات سعرية. لا تمثل الكميات بيانات فعلية لعمق سوق الفوركس."
    >
      <DataTable
        headers={[
          "سعر الشراء",
          "الكمية المتاحة",
          "الحجم المنفذ",
        ]}
        rows={[
          [
            <NumberValue key="p1">
              1.08500
            </NumberValue>,
            "1.00 لوت",
            "1.00 لوت",
          ],

          [
            <NumberValue key="p2">
              1.08510
            </NumberValue>,
            "1.00 لوت",
            "1.00 لوت",
          ],

          [
            <NumberValue key="p3">
              1.08520
            </NumberValue>,
            "1.00 لوت",
            "1.00 لوت",
          ],
        ]}
      />

      <FormulaBox
        label="متوسط سعر التنفيذ المرجح للكمية VWAP"
        formula="(1.08500 + 1.08510 + 1.08520) ÷ 3"
        result="1.08510"
      />

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="حجم الأمر"
          value="3 Lots"
          description="ثلاثة مستويات تنفيذ"
        />

        <StatCard
          label="متوسط الانزلاق"
          value="1 Pip"
          description="مقارنة بأفضل سعر أولي"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SLIPPAGE COST CALCULATION
========================================================= */

function SlippageCostTable() {
  const volumes = [
    0.01,
    0.1,
    0.5,
    1,
    2,
  ];

  return (
    <Panel
      title="تكلفة الانزلاق السعري حسب حجم اللوت"
      icon={<Calculator size={22} />}
      footnote="الحسابات لزوج EUR/USD في حساب بالدولار الأمريكي، بافتراض قيمة بيب تبلغ 10 دولارات للوت القياسي."
    >
      <DataTable
        headers={[
          "حجم اللوت",
          "1 Pip",
          "3 Pips",
          "5 Pips",
        ]}
        rows={volumes.map((lot) => [
          <NumberValue
            key="lot"
            className="font-black text-[#102747]"
          >
            {lot.toFixed(2)}
          </NumberValue>,

          ...[1, 3, 5].map((pips) => (
            <NumberValue
              key={pips}
              className="font-bold text-[#b94c4c]"
            >
              ${(lot * pips * 10).toFixed(2)}
            </NumberValue>
          )),
        ])}
      />
    </Panel>
  );
}

function GoldSlippageExample() {
  return (
    <Panel
      title="مثال على الانزلاق السعري في الذهب XAUUSD"
      icon={<Calculator size={22} />}
      footnote="مثال افتراضي لأمر شراء الذهب، على أساس عقد قياسي يبلغ 100 أونصة، دون احتساب الرسوم الأخرى."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="السعر المتوقع"
          value="4200.00"
          description="سعر الشراء"
        />

        <StatCard
          label="سعر التنفيذ"
          value="4200.50"
          description="السعر الفعلي"
          color="red"
        />

        <StatCard
          label="فرق السعر"
          value="$0.50"
          description="لكل أونصة"
          color="gold"
        />

        <StatCard
          label="تكلفة 1 لوت"
          value="$50"
          description="أثر الانزلاق"
          color="red"
        />
      </div>

      <FormulaBox
        label="تكلفة الانزلاق = فرق السعر × عدد الأونصات"
        formula="0.50 × 100"
        result="$50.00"
      />
    </Panel>
  );
}

/* =========================================================
   BROKER LOGO SIZING
========================================================= */

function getLogoScaleClass(
  slug: string | null
) {
  const normalized = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "exness") {
    return "scale-110 sm:scale-125 lg:scale-[1.35]";
  }

  if (normalized === "ultimamarkets") {
    return "scale-90 sm:scale-100";
  }

  return "scale-[1.65] sm:scale-[1.75] lg:scale-[1.8]";
}

function getSafeExternalUrl(
  value: string | null
) {
  if (!value) {
    return null;
  }

  try {
    const parsed = new URL(value);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   DYNAMIC BROKER CARDS
========================================================= */

function ExecutionBrokerCards({
  brokers,
}: {
  brokers: ExecutionBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <Panel
      title="شركات التداول ومقارنة شروط تنفيذ الأوامر"
      icon={<ShieldCheck size={23} />}
      footnote="الشركات المعروضة أمثلة لوسطاء يمكن مراجعة حساباتهم وشروط تنفيذ الأوامر لديهم، وليست ترتيباً حسب أقل انزلاق سعري. قد تختلف الشروط حسب الكيان القانوني والحساب والدولة. قد يحصل بروكر العرب على عمولة من روابط الإحالة. ينطوي تداول عقود الفروقات على مخاطر مرتفعة."
    >
      <div
        className={`grid gap-2 sm:gap-3 ${
          brokers.length === 1
            ? "grid-cols-1"
            : brokers.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        }`}
      >
        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeExternalUrl(
              broker.real_account_url
            );

          const rating =
            broker.rating === null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[78px] items-center justify-center overflow-hidden sm:h-[115px] lg:h-[125px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${name}`}
                    loading="lazy"
                    className={`!m-0 !block !h-[72%] !w-[76%] !max-w-full !rounded-none object-contain sm:!h-[78%] sm:!w-[80%] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <span className="break-words px-1 text-center text-[12px] font-black text-[#102747] sm:text-xl">
                    {name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-100 bg-[#edf7ec] px-1 py-2 sm:py-3"
                  >
                    <Star
                      size={14}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-[#14876b] sm:text-xl">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-[14px] font-black text-[#102747] sm:block">
                {name}
              </div>

              <div className="mt-2 hidden flex-1 rounded-lg bg-[#f5f8fc] p-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                تعرف على الحسابات والمنصات
                وتكاليف التداول وشروط تنفيذ
                الأوامر لدى الشركة.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={14}
                    className="hidden shrink-0 sm:block"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={13}
                      className="hidden shrink-0 sm:block"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER COMPARISON CTA
========================================================= */

function BrokerComparisonCTA() {
  const items = [
    {
      title: "مقارنة شركات التداول",

      description:
        "التقييمات والتراخيص والمنصات",

      href: LINKS.compare,

      icon: ShieldCheck,
    },

    {
      title: "مقارنة حسابات التداول",

      description:
        "السبريد والعمولات وشروط الحساب",

      href: LINKS.compareAccounts,

      icon: Scale,
    },
  ];

  return (
    <div className="my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
              <Icon size={22} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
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
  );
}

/* =========================================================
   ORDER TYPES
========================================================= */

const ORDER_TYPES = [
  {
    name: "Market Order",

    arabic: "أمر السوق",

    description:
      "يُنفذ وفق الأسعار المتاحة وشروط التنفيذ.",

    risk: "قد يحدث انزلاق",

    color: "text-[#b94c4c]",

    background: "bg-red-50",
  },

  {
    name: "Buy Limit",

    arabic: "أمر شراء محدد",

    description:
      "الشراء عند السعر المحدد أو سعر أقل، وقد لا يُنفذ الأمر.",

    risk: "تحديد سعر مقبول",

    color: "text-[#14876b]",

    background: "bg-emerald-50",
  },

  {
    name: "Sell Limit",

    arabic: "أمر بيع محدد",

    description:
      "البيع عند السعر المحدد أو سعر أعلى، وقد لا يُنفذ الأمر.",

    risk: "تحديد سعر مقبول",

    color: "text-[#14876b]",

    background: "bg-emerald-50",
  },

  {
    name: "Buy Stop",

    arabic: "أمر شراء إيقافي",

    description:
      "يتفعل عند بلوغ المستوى المحدد وقد يتغير سعر التنفيذ.",

    risk: "قد يحدث انزلاق",

    color: "text-[#b94c4c]",

    background: "bg-red-50",
  },

  {
    name: "Sell Stop",

    arabic: "أمر بيع إيقافي",

    description:
      "يتفعل عند بلوغ المستوى المحدد دون ضمان سعر التنفيذ.",

    risk: "قد يحدث انزلاق",

    color: "text-[#b94c4c]",

    background: "bg-red-50",
  },

  {
    name: "Stop Loss",

    arabic: "وقف الخسارة",

    description:
      "يهدف إلى إغلاق الصفقة عند التفعيل وفق شروط الوسيط.",

    risk: "قد يختلف سعر الإغلاق",

    color: "text-[#b94c4c]",

    background: "bg-red-50",
  },

  {
    name: "Stop Limit",

    arabic: "أمر إيقاف محدد",

    description:
      "يتحول إلى أمر Limit عند التفعيل، وقد لا يتم تنفيذه.",

    risk: "التنفيذ غير مضمون",

    color: "text-amber-700",

    background: "bg-amber-50",
  },
];

function OrderTypesPanel() {
  return (
    <Panel
      title="مقارنة أنواع أوامر التداول والانزلاق السعري"
      icon={<Layers3 size={22} />}
      footnote="تعكس المقارنة الخصائص العامة للأوامر. تعتمد آلية التفعيل والتنفيذ الفعلية على المنصة والأداة وسياسة الوسيط."
    >
      <div className="space-y-2.5">
        {ORDER_TYPES.map((item) => (
          <div
            key={item.name}
            className="grid grid-cols-1 gap-2 rounded-xl border border-[#dce6ef] bg-white p-3 sm:grid-cols-[minmax(130px,1fr)_minmax(0,2fr)_minmax(110px,1fr)] sm:items-center sm:gap-4 sm:p-4"
          >
            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                {item.name}
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                {item.arabic}
              </div>
            </div>

            <div className="text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </div>

            <div
              className={`rounded-lg px-2.5 py-2 text-center text-[11px] font-black leading-5 ${item.color} ${item.background}`}
            >
              {item.risk}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   STOP LOSS GAP CHART
========================================================= */

function StopLossGapChart() {
  return (
    <Panel
      title="الانزلاق السعري عند حدوث فجوة ووقف الخسارة"
      icon={<ChartCandlestick size={22} />}
      footnote="رسم افتراضي لصفقة شراء EUR/USD. لا يمثل الرسم أسعاراً تاريخية أو حركة سوق حقيقية."
    >
      <div className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-6">
        <div
          dir="ltr"
          className="mx-auto w-full max-w-[850px]"
        >
          <svg
            viewBox="0 0 640 290"
            className="block h-auto w-full"
            role="img"
            aria-label="فجوة سعرية ينتقل فيها سعر اليورو دولار من أعلى مستوى وقف الخسارة إلى 1.07900"
          >
            <rect
              x="10"
              y="10"
              width="620"
              height="265"
              rx="12"
              fill="#f8fafc"
            />

            {[55, 105, 155, 205, 255].map(
              (y) => (
                <line
                  key={y}
                  x1="25"
                  y1={y}
                  x2="615"
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              )
            )}

            <line
              x1="25"
              y1="116"
              x2="615"
              y2="116"
              stroke="#d4a64b"
              strokeWidth="2"
              strokeDasharray="8 6"
            />

            <line
              x1="25"
              y1="218"
              x2="615"
              y2="218"
              stroke="#b94c4c"
              strokeWidth="2"
              strokeDasharray="8 6"
            />

            <path
              d="M28 32 L65 46 L101 39 L137 73 L172 60 L210 91 L246 96"
              fill="none"
              stroke="#176ac8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M246 96 L320 218"
              fill="none"
              stroke="#b94c4c"
              strokeWidth="3"
              strokeDasharray="7 7"
            />

            <path
              d="M320 218 L360 230 L400 212 L440 239 L480 224 L520 247 L555 231 L605 246"
              fill="none"
              stroke="#176ac8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="320"
              cy="218"
              r="7"
              fill="#b94c4c"
              stroke="white"
              strokeWidth="3"
            />

            <rect
              x="410"
              y="85"
              width="190"
              height="27"
              rx="6"
              fill="#fffbeb"
              stroke="#f1dfaa"
            />

            <text
              x="505"
              y="104"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#98731c"
            >
              Stop Loss: 1.08000
            </text>

            <rect
              x="410"
              y="181"
              width="190"
              height="28"
              rx="6"
              fill="#fef2f2"
              stroke="#fecaca"
            />

            <text
              x="505"
              y="200"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#b94c4c"
            >
              Execution: 1.07900
            </text>

            <text
              x="225"
              y="168"
              fontSize="13"
              fontWeight="700"
              fill="#b94c4c"
            >
              Price Gap
            </text>
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-[11px] text-slate-600 sm:text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />
            حركة السعر
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#d4a64b]" />
            وقف الخسارة
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b94c4c]" />
            سعر التنفيذ الفعلي
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="وقف الخسارة"
          value="1.08000"
          description="المستوى المحدد"
          color="gold"
        />

        <StatCard
          label="سعر الإغلاق"
          value="1.07900"
          description="التنفيذ الفعلي"
          color="red"
        />

        <StatCard
          label="الانزلاق"
          value="10 Pips"
          description="فرق التنفيذ"
          color="red"
        />

        <StatCard
          label="الخسارة الإضافية"
          value="$100"
          description="لوت قياسي واحد"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SPREAD VS SLIPPAGE VS REQUOTE
========================================================= */

function ExecutionTerminologyTable() {
  return (
    <Panel
      title="الفرق بين مصطلحات تسعير وتنفيذ الصفقات"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "المصطلح",
          "المعنى",
          "الأثر",
        ]}
        rows={[
          [
            <span key="spread" className="font-black text-[#102747]">
              السبريد
              <span className="mt-1 block text-[10px] text-slate-500">
                Spread
              </span>
            </span>,

            "الفرق بين Bid وAsk.",

            "تكلفة فرق السعر.",
          ],

          [
            <span key="slippage" className="font-black text-[#102747]">
              الانزلاق السعري
              <span className="mt-1 block text-[10px] text-slate-500">
                Slippage
              </span>
            </span>,

            "الفرق بين السعر المتوقع والتنفيذ.",

            "قد يفيد المتداول أو يضره.",
          ],

          [
            <span key="requote" className="font-black text-[#102747]">
              إعادة التسعير
              <span className="mt-1 block text-[10px] text-slate-500">
                Requote
              </span>
            </span>,

            "عرض سعر جديد للأمر.",

            "قد يتطلب قبول السعر.",
          ],

          [
            <span key="latency" className="font-black text-[#102747]">
              زمن الاستجابة
              <span className="mt-1 block text-[10px] text-slate-500">
                Latency
              </span>
            </span>,

            "التأخير في انتقال ومعالجة البيانات.",

            "قد يزيد احتمالات تغير السعر.",
          ],

          [
            <span key="gap" className="font-black text-[#102747]">
              الفجوة السعرية
              <span className="mt-1 block text-[10px] text-slate-500">
                Price Gap
              </span>
            </span>,

            "انتقال السعر دون تنفيذ عند مستويات وسيطة.",

            "قد تؤدي إلى انزلاق كبير.",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   EXECUTION MODES
========================================================= */

function ExecutionModesPanel() {
  return (
    <Panel
      title="Market Execution مقابل Instant Execution"
      icon={<Monitor size={22} />}
      footnote="يوفر MetaTrader 5 أيضاً أوضاع تنفيذ أخرى. يحدد الوسيط وضع التنفيذ المتاح لكل أداة وحساب."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <Activity size={23} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-base">
                Market Execution
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                تنفيذ السوق
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />
              التنفيذ وفق السعر المتاح وشروط الوسيط.
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />
              احتمال اختلاف سعر التنفيذ عن السعر المتوقع.
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />
              لا يضمن تنفيذ الأمر عند سعر محدد.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <Zap size={23} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-base">
                Instant Execution
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                التنفيذ الفوري
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-amber-700"
              />
              يعتمد على السعر المرسل مع أمر التداول.
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-amber-700"
              />
              قد يظهر سعر جديد عند تجاوز الانحراف المسموح.
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-amber-700"
              />
              قد يُرفض الأمر أو يتطلب قبول إعادة التسعير.
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EXECUTION QUALITY STATISTICS
========================================================= */

function ExecutionStatistics() {
  const items = [
    {
      label: "انزلاق إيجابي",

      value: 20,

      count: 20,

      color: "bg-[#14876b]",

      text: "text-[#14876b]",
    },

    {
      label: "دون انزلاق",

      value: 60,

      count: 60,

      color: "bg-[#176ac8]",

      text: "text-[#176ac8]",
    },

    {
      label: "انزلاق سلبي",

      value: 20,

      count: 20,

      color: "bg-[#b94c4c]",

      text: "text-[#b94c4c]",
    },
  ];

  return (
    <Panel
      title="مثال على قراءة إحصائيات جودة تنفيذ الأوامر"
      icon={<BarChart3 size={22} />}
      footnote="بيانات افتراضية لعينة تضم 100 أمر منفذ، وليست نتائج اختبار أو إحصائيات لشركة تداول معينة."
    >
      <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-6">
        <div className="mb-5 text-center">
          <NumberValue className="text-3xl font-black text-[#102747] sm:text-4xl">
            100
          </NumberValue>

          <div className="mt-2 text-xs text-slate-500 sm:text-sm">
            أمر تداول منفذ
          </div>
        </div>

        <div
          dir="ltr"
          className="flex h-8 overflow-hidden rounded-lg sm:h-10"
        >
          {items.map((item) => (
            <div
              key={item.label}
              className={`flex items-center justify-center text-[11px] font-black text-white sm:text-sm ${item.color}`}
              style={{ width: `${item.value}%` }}
            >
              {item.value}%
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-lg border border-slate-100 bg-slate-50 p-2 text-center sm:p-4"
            >
              <div
                className={`text-xl font-black tabular-nums sm:text-2xl ${item.text}`}
              >
                {item.count}
              </div>

              <div className="mt-2 text-[11px] font-bold leading-5 text-slate-600 sm:text-xs">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 sm:p-4">
        <Info
          size={19}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          تساوي نسبة الانزلاق الإيجابي والسلبي
          لا يعني بالضرورة أن الأثر المالي
          متساوٍ. يجب أيضاً قياس متوسط
          حجم الانزلاق بالنقاط، وأحجام
          الأوامر، وظروف السوق.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EXECUTION QUALITY CHECKLIST
========================================================= */

function ExecutionChecklist() {
  const items = [
    "مراجعة سياسة تنفيذ الأوامر لدى الوسيط",

    "مراقبة متوسط الانزلاق الإيجابي والسلبي",

    "تقييم نسبة الأوامر المرفوضة والمعاد تسعيرها",

    "مقارنة الأوامر المتشابهة في الحجم والنوع",

    "مراعاة أوقات الأخبار وضعف السيولة",

    "التحقق من اتصال منصة التداول بالخادم",

    "الاحتفاظ بسجل أسعار التنفيذ وأرقام الأوامر",

    "التحقق من تراخيص الشركة والكيان القانوني",
  ];

  return (
    <Panel
      title="معايير تقييم جودة تنفيذ الصفقات"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <CheckCircle2
              size={19}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

const RELATED_ITEMS = [
  {
    title: "الفرق بين شركات ECN وSTP",

    href: LINKS.ecnStp,

    icon: Layers3,
  },

  {
    title: "الفرق بين Standard وRaw Spread",

    href: LINKS.standardRaw,

    icon: Scale,
  },

  {
    title: "الفرق بين السبريد الثابت والمتغير",

    href: LINKS.fixedVariable,

    icon: ArrowLeftRight,
  },

  {
    title: "سبريد الذهب وتكاليف التداول",

    href: LINKS.goldSpread,

    icon: Wallet,
  },

  {
    title: "الفرق بين MT5 وcTrader",

    href: LINKS.mt5Ctrader,

    icon: Monitor,
  },

  {
    title: "كيفية اختيار أفضل وسيط فوركس",

    href: LINKS.chooseBroker,

    icon: ShieldCheck,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="مقالات مرتبطة بتكاليف التداول وتنفيذ الصفقات"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={20} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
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
   SOURCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع"
      icon={<BookOpen size={21} />}
      footnote="تم الاستعانة بالمراجع للتحقق من أنواع الأوامر وآلية التنفيذ والانزلاق السعري. تعتمد شروط التنفيذ الفعلية على سياسة الوسيط والكيان القانوني للحساب."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={18} />
            </span>

            <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs">
              {source.title}
            </span>

            <ExternalLink
              size={14}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function ForexSlippagePage() {
  const brokers =
    await getExecutionBrokers();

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
            قد يلاحظ المتداول عند فتح
            صفقة في سوق الفوركس أن السعر
            الذي تم تنفيذ الأمر عنده
            يختلف عن السعر الذي كان
            ظاهراً على منصة التداول قبل
            الضغط على زر الشراء أو البيع.
            وتُعرف هذه الظاهرة باسم{" "}
            <Strong>
              الانزلاق السعري Slippage
            </Strong>
            .
          </Paragraph>

          <Paragraph>
            لا يعني الانزلاق السعري
            بالضرورة حدوث مشكلة في منصة
            التداول أو تلاعب من شركة
            الوساطة، إذ يمكن أن يحدث
            نتيجة تغير الأسعار والسيولة
            خلال الفترة بين إرسال الأمر
            وتنفيذه.
          </Paragraph>

          <Paragraph>
            وقد يكون الانزلاق السعري
            في صالح المتداول أو ضده،
            كما يمكن أن يؤثر على أوامر
            السوق ووقف الخسارة والأوامر
            المعلقة، خصوصاً خلال فترات
            التقلبات المرتفعة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح كيفية حدوث الانزلاق
            السعري، وأنواعه، وطريقة
            حساب تكلفته، والفرق بينه
            وبين السبريد وإعادة التسعير،
            وكيفية تقييم جودة تنفيذ
            الأوامر لدى شركات التداول.
          </Paragraph>

          <SlippageSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-slippage"
        eyebrow="أساسيات تنفيذ الأوامر"
        title="ما هو الانزلاق السعري في الفوركس؟"
      >
        <Paragraph>
          الانزلاق السعري هو الفرق
          بين السعر الذي يتوقع المتداول
          تنفيذ أمر التداول عنده والسعر
          الذي يتم تنفيذ الأمر عنده
          فعلياً.
        </Paragraph>

        <Paragraph>
          فعند إرسال أمر شراء أو بيع،
          ينتقل الأمر من منصة التداول
          إلى أنظمة التنفيذ لدى الوسيط.
          وخلال هذه الفترة يمكن أن
          يتغير السعر القابل للتنفيذ،
          حتى إذا كانت مدة معالجة
          الأمر قصيرة جداً.
        </Paragraph>

        <ExecutionFlow />

        <Paragraph>
          إذا أرسل المتداول أمر شراء
          لزوج EUR/USD عند سعر
          1.08500 وتم تنفيذه عند
          1.08520، فإن سعر الشراء
          الفعلي أصبح أعلى بمقدار
          0.00020، أي بيبين.
        </Paragraph>

        <SubHeading>
          هل السعر الظاهر على الشاشة مضمون؟
        </SubHeading>

        <Paragraph>
          لا يمثل السعر الظاهر في
          منصة التداول ضماناً لتنفيذ
          جميع الأوامر عند المستوى
          نفسه، لأن السعر قد يتغير
          أو لا تتوفر الكمية المطلوبة
          عنده. وتعتمد النتيجة أيضاً
          على نوع الأمر وآلية التنفيذ
          المطبقة على الحساب.
        </Paragraph>

        <Note
          title="الانزلاق السعري ليس رسماً ثابتاً"
          tone="blue"
        >
          يختلف الانزلاق عن العمولات
          التي يحددها الوسيط مسبقاً،
          لأنه ينتج عن اختلاف سعر
          التنفيذ عن السعر المرجعي،
          وقد يكون إيجابياً أو سلبياً
          أو لا يحدث إطلاقاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="slippage-types"
        eyebrow="أنواع الانزلاق السعري"
        title="ما الفرق بين الانزلاق السعري الإيجابي والسلبي؟"
      >
        <Paragraph>
          يعتقد بعض المتداولين أن
          الانزلاق السعري يؤدي دائماً
          إلى خسارة إضافية، إلا أن
          تغير السعر أثناء معالجة
          الأمر قد يؤدي أيضاً إلى
          الحصول على سعر أفضل من
          السعر المتوقع.
        </Paragraph>

        <SlippageTypesPanel />

        <SubHeading>
          الانزلاق السعري الإيجابي
        </SubHeading>

        <Paragraph>
          يحدث Positive Slippage
          عندما يحصل المتداول على
          سعر تنفيذ أفضل من السعر
          المتوقع، مثل تنفيذ أمر
          شراء عند سعر أقل أو أمر
          بيع عند سعر أعلى.
        </Paragraph>

        <SubHeading>
          الانزلاق السعري السلبي
        </SubHeading>

        <Paragraph>
          يحدث Negative Slippage
          عندما يكون سعر التنفيذ
          أسوأ من السعر المتوقع،
          مما يزيد تكلفة الدخول أو
          يقلل نتيجة الخروج من الصفقة
          مقارنة بالسعر المرجعي.
        </Paragraph>

        <BuySellComparison />

        <Paragraph>
          لذلك يجب النظر إلى اتجاه
          الأمر نفسه عند تحديد ما إذا
          كان الانزلاق السعري إيجابياً
          أم سلبياً، وليس الاعتماد على
          ارتفاع السعر أو انخفاضه فقط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="slippage-causes"
        eyebrow="السيولة وظروف السوق"
        title="ما أسباب حدوث الانزلاق السعري في الفوركس؟"
      >
        <Paragraph>
          يحدث الانزلاق السعري نتيجة
          عدة عوامل تتعلق بظروف السوق
          وتوفر السيولة وخصائص أمر
          التداول والبنية التقنية
          المستخدمة في تنفيذ الصفقات.
        </Paragraph>

        <SlippageCausesPanel />

        <SubHeading>
          الانزلاق السعري خلال الأخبار الاقتصادية
        </SubHeading>

        <Paragraph>
          قد تتغير أسعار العملات
          بصورة سريعة عند صدور بيانات
          التضخم الأمريكية أو الوظائف
          غير الزراعية أو قرارات أسعار
          الفائدة، مما يزيد احتمال
          اختلاف سعر التنفيذ عن السعر
          الذي ظهر قبل إرسال الأمر.
        </Paragraph>

        <Paragraph>
          يمكن متابعة مواعيد البيانات
          الاقتصادية المهمة من خلال{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          تأثير حجم الصفقة على التنفيذ
        </SubHeading>

        <Paragraph>
          قد لا تتوفر الكمية الكاملة
          المطلوبة لتنفيذ أمر كبير عند
          أفضل سعر ظاهر، مما قد يؤدي
          إلى تنفيذ أجزاء من الأمر
          بأسعار مختلفة إذا كانت آلية
          التنفيذ تسمح بذلك.
        </Paragraph>

        <MarketDepthExample />

        <Paragraph>
          يُعرف متوسط السعر المرجح
          بكميات التنفيذ باسم VWAP.
          وفي سوق الفوركس خارج البورصة،
          لا تمثل بالضرورة بيانات عمق
          السوق لدى الوسيط جميع السيولة
          المتاحة على مستوى السوق
          العالمي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="slippage-calculation"
        eyebrow="الحسابات والأمثلة العملية"
        title="كيفية حساب الانزلاق السعري بالنقاط والدولار"
      >
        <Paragraph>
          يمكن حساب مقدار الانزلاق
          السعري من خلال معرفة الفرق
          بين السعر المتوقع وسعر
          التنفيذ الفعلي، ثم تحويل
          هذا الفرق إلى عدد البيبات
          باستخدام حجم البيب للأداة.
        </Paragraph>

        <FormulaBox
          label="مقدار الانزلاق = القيمة المطلقة لفرق السعر ÷ حجم البيب"
          formula="|1.08520 − 1.08500| ÷ 0.0001"
          result="2 Pips"
        />

        <Paragraph>
          لتحديد الأثر المالي، نضرب
          عدد البيبات في قيمة البيب
          لحجم الصفقة. وفي زوج EUR/USD،
          تبلغ قيمة البيب 10 دولارات
          للوت القياسي البالغ 100,000
          يورو عندما يكون الحساب
          بالدولار الأمريكي.
        </Paragraph>

        <FormulaBox
          label="الأثر المالي للانزلاق"
          formula="2 × $10"
          result="$20.00"
        />

        <SlippageCostTable />

        <SubHeading>
          كيفية حساب الانزلاق في الذهب XAUUSD
        </SubHeading>

        <Paragraph>
          تختلف مواصفات عقود الذهب
          عن أزواج العملات، ولذلك
          يعتمد حساب الانزلاق في
          XAUUSD على فرق السعر
          وعدد الأونصات التي يمثلها
          حجم الصفقة.
        </Paragraph>

        <GoldSlippageExample />

        <Paragraph>
          للمزيد من الأمثلة المتعلقة
          بعقود الذهب، يمكنك مراجعة
          مقالة{" "}
          <InternalLink href={LINKS.goldSpread}>
            سبريد الذهب XAUUSD وتكاليف التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          COMMERCIAL BROKER PLACEMENT
      ===================================================== */}

      <ArticleSection
        id="forex-brokers-execution"
        eyebrow="شركات التداول وجودة التنفيذ"
        title="هل يختلف الانزلاق السعري بين شركات الفوركس؟"
      >
        <Paragraph>
          قد تختلف نتائج تنفيذ الأوامر
          بين شركات التداول نتيجة
          اختلاف مصادر السيولة، وأنظمة
          معالجة الأوامر، ونوع الحساب،
          وموقع الخوادم وسياسات التنفيذ.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يكفي الاعتماد
          على عبارة التنفيذ السريع أو
          السبريد المنخفض للحكم على
          جودة تنفيذ الصفقات. كما لا
          يمكن تحديد أقل الشركات
          انزلاقاً دون قياسات قابلة
          للمقارنة في ظروف تداول
          متماثلة.
        </Paragraph>

        <ExecutionBrokerCards
          brokers={brokers}
        />

        <BrokerComparisonCTA />

        <SubHeading>
          هل تمنع حسابات ECN الانزلاق السعري؟
        </SubHeading>

        <Paragraph>
          لا يؤدي استخدام حساب ECN
          أو STP إلى منع الانزلاق
          السعري بصورة كاملة، لأن
          السعر قد يتغير قبل اكتمال
          تنفيذ الأمر حتى عند توفر
          مصادر سيولة متعددة.
        </Paragraph>

        <Paragraph>
          تناولنا هذه التفاصيل في
          مقالة{" "}
          <InternalLink href={LINKS.ecnStp}>
            الفرق بين شركات التداول ECN وSTP
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          عند مقارنة الوسطاء، ينبغي
          أيضاً مراجعة التراخيص
          والكيان القانوني وسياسة
          معالجة شكاوى التنفيذ. ويوفر
          قسم{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          معلومات إضافية حول الجهات
          الرقابية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="order-types"
        eyebrow="أنواع أوامر التداول"
        title="كيف يؤثر نوع أمر التداول على الانزلاق السعري؟"
      >
        <Paragraph>
          تختلف احتمالات الانزلاق
          السعري بحسب نوع الأمر، إذ
          تركز بعض الأوامر على تنفيذ
          الصفقة وفق الأسعار المتاحة،
          بينما تضع أوامر أخرى قيوداً
          على السعر المقبول للتنفيذ.
        </Paragraph>

        <OrderTypesPanel />

        <SubHeading>
          أوامر السوق Market Orders
        </SubHeading>

        <Paragraph>
          يُرسل أمر السوق بهدف التنفيذ
          وفق الأسعار المتاحة، ولذلك
          لا يضمن السعر الذي كان
          ظاهراً على الشاشة لحظة
          إرسال الأمر.
        </Paragraph>

        <SubHeading>
          الأوامر المحددة Limit Orders
        </SubHeading>

        <Paragraph>
          يحدد أمر Limit السعر
          المقبول للمتداول. ويمكن
          تنفيذ أمر الشراء عند السعر
          المحدد أو أقل منه، وأمر البيع
          عند السعر المحدد أو أعلى منه،
          لكن تنفيذ الأمر نفسه ليس
          مضموناً.
        </Paragraph>

        <SubHeading>
          الأوامر الإيقافية Stop Orders
        </SubHeading>

        <Paragraph>
          يتفعل أمر Stop عند بلوغ
          المستوى المحدد، ولكن سعر
          تنفيذه قد يختلف عن سعر
          التفعيل بسبب حركة السوق أو
          عدم توفر السيولة عند ذلك
          المستوى.
        </Paragraph>

        <Note
          title="اختلاف سعر التفعيل عن سعر التنفيذ"
          tone="blue"
        >
          يجب التمييز بين الشرط الذي
          يؤدي إلى تفعيل الأمر والسعر
          الذي يتم التنفيذ عنده بعد
          تحقق ذلك الشرط.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="stop-loss-slippage"
        eyebrow="إدارة المخاطر"
        title="لماذا يحدث الانزلاق السعري عند وقف الخسارة؟"
      >
        <Paragraph>
          يعد اختلاف سعر تنفيذ وقف
          الخسارة عن السعر المحدد من
          أكثر الحالات التي تثير
          تساؤلات المتداولين بشأن
          الانزلاق السعري.
        </Paragraph>

        <Paragraph>
          يعمل وقف الخسارة العادي
          على تفعيل أمر إغلاق الصفقة
          عند تحقق شرط السعر، لكنه
          لا يضمن إمكانية تنفيذ
          الإغلاق عند المستوى نفسه
          في جميع ظروف السوق.
        </Paragraph>

        <StopLossGapChart />

        <Paragraph>
          في المثال السابق، تم تحديد
          وقف خسارة لصفقة شراء
          EUR/USD عند 1.08000، لكن
          السوق انتقل إلى 1.07900 دون
          توفر تنفيذ عند المستوى
          المحدد.
        </Paragraph>

        <Paragraph>
          أدى ذلك إلى انزلاق سلبي
          قدره 10 بيبات، أي خسارة
          إضافية تبلغ 100 دولار
          للوت القياسي مقارنة بالإغلاق
          عند سعر وقف الخسارة المتوقع.
        </Paragraph>

        <SubHeading>
          هل يمكن أن تحدث الفجوات بعد عطلة نهاية الأسبوع؟
        </SubHeading>

        <Paragraph>
          نعم، فقد تتغير توقعات
          المستثمرين والأسعار المرجعية
          خلال إغلاق السوق، ثم تستأنف
          بعض الأدوات التداول عند
          مستويات مختلفة عن آخر سعر
          متاح قبل الإغلاق.
        </Paragraph>

        <SubHeading>
          ما هو وقف الخسارة المضمون؟
        </SubHeading>

        <Paragraph>
          توفر بعض الشركات أنواعاً
          من الأوامر تعرف باسم
          Guaranteed Stop Loss، تطبق
          عليها شروط ورسوم وقيود خاصة.
          ولا ينبغي افتراض توفر هذا
          الخيار أو ضمان سعر الوقف
          إلا إذا نصت شروط الوسيط
          والأداة على ذلك بوضوح.
        </Paragraph>

        <Note
          title="وقف الخسارة العادي لا يحدد دائماً الحد النهائي للخسارة"
          tone="amber"
        >
          قد تؤدي الفجوات السعرية
          والتقلبات المرتفعة إلى تجاوز
          الخسارة المتوقعة، خصوصاً مع
          استخدام الرافعة المالية.
          راجع دليل{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="spread-slippage-requote"
        eyebrow="تكاليف التداول والتنفيذ"
        title="ما الفرق بين الانزلاق السعري والسبريد وإعادة التسعير؟"
      >
        <Paragraph>
          على الرغم من ارتباط هذه
          المصطلحات بعملية التداول،
          فإن كل مصطلح يشير إلى
          مفهوم مختلف يجب فهمه عند
          تقييم تكلفة الصفقة وجودة
          تنفيذها.
        </Paragraph>

        <ExecutionTerminologyTable />

        <Paragraph>
          يمثل السبريد الفرق بين
          سعر Bid وسعر Ask، بينما
          يمثل الانزلاق الفرق بين
          السعر المرجعي المتوقع وسعر
          التنفيذ الفعلي.
        </Paragraph>

        <Paragraph>
          أما إعادة التسعير فتحدث
          عندما يُعرض على المتداول
          سعر جديد بدلاً من تنفيذ
          الأمر عند السعر المرسل
          بصورة مباشرة.
        </Paragraph>

        <ExecutionModesPanel />

        <SubHeading>
          ما معنى Deviation في الميتاتريدر؟
        </SubHeading>

        <Paragraph>
          يشير Deviation إلى مقدار
          الانحراف السعري الذي يمكن
          السماح به في أوضاع التنفيذ
          التي تدعم هذا الإعداد.
          وقد يؤدي تجاوز المقدار
          المحدد إلى رفض السعر أو
          ظهور إعادة تسعير.
        </Paragraph>

        <Paragraph>
          لا يعمل هذا الإعداد بالضرورة
          بالطريقة نفسها في جميع أوضاع
          التنفيذ، ولا يمثل ضماناً
          عاماً لمنع الانزلاق السعري.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على الفروق
          بين أدوات التداول وإدارة
          الأوامر في مقالة{" "}
          <InternalLink href={LINKS.mt5Ctrader}>
            الفرق بين منصتي MT5 وcTrader
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="reduce-slippage"
        eyebrow="تقييم جودة التنفيذ"
        title="كيف يمكن تقييم الانزلاق السعري وتقليل أثره؟"
      >
        <Paragraph>
          لا يمكن ضمان تجنب الانزلاق
          السعري في جميع ظروف السوق،
          إلا أن فهم أسباب حدوثه
          ومراجعة نتائج التنفيذ يساعدان
          على تقييم جودة التداول
          بصورة أكثر موضوعية.
        </Paragraph>

        <ExecutionChecklist />

        <SubHeading>
          كيفية قراءة إحصائيات تنفيذ الصفقات
        </SubHeading>

        <Paragraph>
          لا ينبغي تقييم جودة تنفيذ
          الأوامر بناءً على صفقة واحدة
          أو حالة منفردة، وإنما من
          خلال مراجعة مجموعة من الأوامر
          المتشابهة في النوع والحجم
          وظروف السوق.
        </Paragraph>

        <ExecutionStatistics />

        <Paragraph>
          إضافة إلى معرفة نسبة الأوامر
          التي شهدت انزلاقاً، ينبغي
          دراسة متوسط حجم الانزلاق
          الإيجابي والسلبي والأوامر
          المرفوضة ووقت التنفيذ.
        </Paragraph>

        <SubHeading>
          هل الانزلاق السعري دليل على تلاعب الوسيط؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. قد يحدث
          الانزلاق بصورة طبيعية نتيجة
          تقلبات السوق أو انخفاض
          السيولة. لكن تكرار نتائج
          تنفيذ غير ملائمة بصورة غير
          معتادة قد يستدعي مراجعة
          سجل الأوامر وسياسة تنفيذ
          الشركة.
        </Paragraph>

        <Paragraph>
          عند وجود اعتراض على تنفيذ
          صفقة، يمكن الاحتفاظ برقم
          الأمر ووقت التنفيذ والسعر
          المرجعي وسجل التداول،
          ثم طلب تفسير من الوسيط
          وفق آلية معالجة الشكاوى
          المتاحة.
        </Paragraph>

        <Paragraph>
          تظل مقارنة بيانات الأسعار
          بين وسيطين بحاجة إلى مراعاة
          اختلاف مصادر السيولة وفروق
          الأسعار والرموز والكيانات
          القانونية.
        </Paragraph>

        <Paragraph>
          للمزيد حول تقييم الوسطاء،
          اقرأ مقالة{" "}
          <InternalLink href={LINKS.chooseBroker}>
            كيفية اختيار أفضل وسيط فوركس
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول الانزلاق السعري في الفوركس"
      >
        <FAQItem question="ما هو الانزلاق السعري في الفوركس؟">
          هو الفرق بين السعر المتوقع
          لتنفيذ أمر التداول والسعر
          الذي يتم التنفيذ عنده فعلياً.
          وقد يكون هذا الفرق إيجابياً
          أو سلبياً بحسب اتجاه الأمر
          وسعر التنفيذ.
        </FAQItem>

        <FAQItem question="هل الانزلاق السعري تلاعب من شركة الفوركس؟">
          لا يعني حدوث الانزلاق
          بالضرورة وجود تلاعب، فقد
          ينتج عن ظروف السوق والسيولة
          وتغير الأسعار. لكن الحالات
          غير المعتادة والمتكررة تستحق
          مراجعة سجل التنفيذ وسياسة
          الوسيط.
        </FAQItem>

        <FAQItem question="هل يحدث الانزلاق السعري في حسابات ECN؟">
          نعم. يمكن أن يحدث الانزلاق
          في حسابات ECN وSTP وغيرها
          عندما يتغير السعر أو لا
          تتوفر الكمية المطلوبة عند
          المستوى المتوقع.
        </FAQItem>

        <FAQItem question="هل يمكن أن يكون الانزلاق السعري إيجابياً؟">
          نعم، يحدث الانزلاق الإيجابي
          عندما يتم تنفيذ أمر الشراء
          بسعر أقل من المتوقع أو أمر
          البيع بسعر أعلى من المتوقع.
        </FAQItem>

        <FAQItem question="لماذا يتم تنفيذ وقف الخسارة بسعر مختلف؟">
          لأن وقف الخسارة العادي لا
          يضمن سعر التنفيذ المحدد
          عند حدوث فجوات سعرية أو
          تغيرات سريعة في الأسعار.
          وقد يتم الإغلاق وفق السعر
          المتاح وشروط الوسيط.
        </FAQItem>

        <FAQItem question="هل يؤثر الانزلاق السعري على السكالبينج؟">
          نعم، قد يكون تأثير اختلاف
          سعر التنفيذ أكثر وضوحاً
          عند تنفيذ صفقات قصيرة الأجل
          أو متكررة، لأن تكاليف
          التنفيذ قد تمثل نسبة أكبر
          من الحركة السعرية المستهدفة.
        </FAQItem>

        <FAQItem question="هل يمكن منع الانزلاق السعري نهائياً؟">
          لا يمكن ضمان منع الانزلاق
          في جميع أوضاع التنفيذ
          وظروف السوق. وتوفر أوامر
          Limit قيوداً على السعر
          المقبول، لكنها لا تضمن
          تنفيذ الصفقة.
        </FAQItem>

        <FAQItem question="ما الفرق بين الانزلاق السعري وإعادة التسعير؟">
          يحدث الانزلاق عندما يتم
          تنفيذ الأمر بسعر مختلف
          عن المتوقع، بينما تعني
          إعادة التسعير تقديم سعر
          جديد بدلاً من التنفيذ
          المباشر بالسعر السابق.
        </FAQItem>

        <FAQItem question="هل يحدث الانزلاق السعري في الحساب التجريبي؟">
          قد تحاكي الحسابات التجريبية
          تغيرات الأسعار وظروف التنفيذ،
          لكن نتائجها لا تعكس بالضرورة
          جودة التنفيذ والسيولة
          الفعلية في الحسابات الحقيقية.
        </FAQItem>

        <FAQItem question="هل يحدث الانزلاق السعري عند تداول الذهب؟">
          نعم. يمكن أن يحدث عند
          تداول الذهب XAUUSD أو
          المؤشرات والسلع وغيرها من
          الأدوات المالية، خصوصاً
          خلال التقلبات السعرية
          وضعف السيولة.
        </FAQItem>

        <FAQItem question="ما أفضل شركات الفوركس من حيث تنفيذ الأوامر؟">
          لا يمكن تحديد أفضل شركة
          لجميع المتداولين دون مراجعة
          بيانات تنفيذ قابلة للمقارنة.
          ينبغي مراعاة متوسط الانزلاق
          والسيولة ونسبة رفض الأوامر
          والتكاليف الكاملة والتراخيص.
          ويمكن استخدام{" "}
          <InternalLink href={LINKS.compare}>
            نظام مقارنة شركات التداول
          </InternalLink>{" "}
          للاطلاع على خصائص الوسطاء.
        </FAQItem>

        <div className="my-7 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-6">
          <div className="flex items-center gap-2.5">
            <ChartNoAxesCombined
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-lg">
              خلاصة الانزلاق السعري
            </h3>
          </div>

          <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-[14px] sm:leading-8">
            الانزلاق السعري جزء محتمل
            من عملية تنفيذ الأوامر في
            الأسواق المالية، وقد يحدث
            في صالح المتداول أو ضده.
            ولا يكفي انخفاض السبريد أو
            سرعة التنفيذ وحدهما للحكم
            على جودة الوسيط، بل يجب
            تقييم النتائج الفعلية
            للتنفيذ وتكاليف التداول
            الكاملة وسياسات معالجة
            الأوامر.
          </p>
        </div>

        <div className="my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <div className="text-[13px] font-black text-amber-900">
              تحذير مخاطر التداول
            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
              ينطوي تداول الفوركس وعقود
              الفروقات بالرافعة المالية
              على مخاطر مرتفعة. وقد
              يؤدي الانزلاق السعري إلى
              خسائر تتجاوز المبالغ
              المتوقعة عند تحديد أوامر
              وقف الخسارة. جميع الأمثلة
              الحسابية في هذه المقالة
              افتراضية ولأغراض تعليمية.
            </p>
          </div>
        </div>

        <RelatedArticles />

        <SourcesPanel />
      </ArticleSection>
    </ArticleLayout>
  );
}