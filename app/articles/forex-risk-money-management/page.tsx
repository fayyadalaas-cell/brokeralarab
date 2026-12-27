import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChartCandlestick,
  Clock3,
  Coins,
  Layers3,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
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

const SLUG = "forex-risk-money-management";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "إدارة المخاطر ورأس المال في الفوركس",

  seoTitle: "إدارة المخاطر ورأس المال في الفوركس",

  shortTitle: "إدارة المخاطر ورأس المال",

  description:
    "تعلم إدارة المخاطر ورأس المال في الفوركس، وحساب نسبة المخاطرة وحجم اللوت ووقف الخسارة والعائد إلى المخاطرة والتراجع في الحساب، مع أمثلة عملية ورسوم توضيحية.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في إدارة المخاطر",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-27",

  modified: "2026-12-27",

  heroAlt:
    "إدارة المخاطر ورأس المال في الفوركس وتحليل حجم الصفقات والرافعة المالية والتراجع في حساب التداول",

  heroCaption:
    "تعتمد إدارة المخاطر في الفوركس على التحكم في حجم التعرض المالي والخسائر المحتملة، وليس على محاولة تجنب جميع الصفقات الخاسرة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",
  technicalAnalysis: "/technical-analysis",
  strategies: "/strategies",

  supportResistance:
    "/strategies/support-and-resistance",

  riskCalculator: "/tools/risk-calculator",
  lotCalculator: "/tools/lot-size-calculator",
  pipCalculator: "/tools/pip-calculator",
  marginCalculator: "/tools/margin-calculator",
  leverageCalculator: "/tools/leverage-calculator",
  profitCalculator: "/tools/profit-calculator",
  drawdownCalculator: "/tools/drawdown-calculator",
  compoundCalculator: "/tools/compound-calculator",
  calendar: "/tools/economic-calendar",

  atr: "/articles/atr-indicator",
  macd: "/articles/macd-indicator",
  divergence: "/articles/divergence-in-trading",
  fibonacci: "/articles/fibonacci-trading-levels",
  gaps: "/articles/price-gaps-trading",
  slippage: "/articles/forex-slippage",
  leverage: "/articles/high-leverage-trading-risks",
  spread: "/articles/fixed-vs-variable-spread",
  swap: "/articles/forex-swap-fees-calculation",
  goldTrading: "/articles/gold-trading-for-beginners",
  goldSpread: "/articles/gold-spread-trading-costs",
  us30: "/articles/how-to-trade-us30",
  platforms: "/articles/mt5-vs-ctrader",
  compareAccounts: "/compare-accounts",

  exness: "/brokers/exness",
};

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
    "إدارة المخاطر",
    "إدارة رأس المال",
    "إدارة رأس المال في الفوركس",
    "حجم اللوت",
    "وقف الخسارة",
    "نسبة المخاطرة",
    "الرافعة المالية",
    "التراجع في رأس المال",
    "Risk Management",
    "Money Management",
    "Position Sizing",
    "Drawdown",
  ],

  keywords: [
    "إدارة المخاطر ورأس المال في الفوركس",
    "إدارة المخاطر في الفوركس",
    "إدارة رأس المال في الفوركس",
    "إدارة رأس المال في التداول",
    "كيفية إدارة رأس المال في الفوركس",
    "حساب نسبة المخاطرة في الفوركس",
    "حساب حجم اللوت المناسب",
    "إدارة رأس المال للمبتدئين",
    "قاعدة 1% في التداول",
    "قاعدة 2% في الفوركس",
    "نسبة العائد إلى المخاطرة",
    "حساب وقف الخسارة",
    "خطة إدارة رأس المال",
    "إدارة مخاطر التداول",
    "التراجع في رأس المال",
    "حساب Drawdown",
    "إدارة مخاطر الرافعة المالية",
    "Forex Risk Management",
    "Forex Money Management",
    "Position Sizing",
    "Risk Reward Ratio",
    "Trading Drawdown",
    "Risk Per Trade",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Risk Management",
    },
    {
      "@type": "Thing",
      name: "Money Management",
    },
    {
      "@type": "Thing",
      name: "Position Sizing",
    },
    {
      "@type": "Thing",
      name: "Stop-Loss Orders",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "Trading Drawdown",
    },
    {
      "@type": "Thing",
      name: "Risk Reward Ratio",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-risk-management",
    label: "ما هي إدارة المخاطر في الفوركس؟",
  },
  {
    id: "risk-vs-money-management",
    label: "الفرق بين إدارة المخاطر ورأس المال",
  },
  {
    id: "types-of-risk",
    label: "أنواع مخاطر تداول الفوركس",
  },
  {
    id: "risk-per-trade",
    label: "حساب نسبة المخاطرة لكل صفقة",
  },
  {
    id: "position-sizing",
    label: "حساب حجم اللوت المناسب",
  },
  {
    id: "stop-loss",
    label: "وقف الخسارة وإدارة المخاطر",
  },
  {
    id: "risk-reward-ratio",
    label: "نسبة العائد إلى المخاطرة",
  },
  {
    id: "win-rate-expectancy",
    label: "نسبة النجاح والتوقع الرياضي",
  },
  {
    id: "leverage-margin",
    label: "الرافعة المالية والهامش",
  },
  {
    id: "portfolio-risk",
    label: "مخاطر الصفقات المفتوحة والارتباط",
  },
  {
    id: "drawdown",
    label: "التراجع في رأس المال Drawdown",
  },
  {
    id: "losing-streaks",
    label: "تأثير الخسائر المتتالية",
  },
  {
    id: "money-management-plan",
    label: "كيفية إعداد خطة إدارة رأس المال",
  },
  {
    id: "common-mistakes",
    label: "أخطاء إدارة رأس المال",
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
    question: "ما هي إدارة المخاطر في الفوركس؟",
    answer:
      "إدارة المخاطر هي عملية تحديد وتقييم والتحكم في الخسائر المحتملة الناتجة عن تداول العملات، من خلال تحديد حجم الصفقة والتعرض المالي ومستويات الإبطال ومتابعة إجمالي مخاطر الحساب.",
  },
  {
    question: "ما الفرق بين إدارة المخاطر وإدارة رأس المال؟",
    answer:
      "تركز إدارة المخاطر على قياس المخاطر المحتملة والتحكم بها، بينما تهتم إدارة رأس المال بتوزيع الأموال وتحديد ميزانية المخاطر وأحجام الصفقات والمحافظة على استمرارية الحساب.",
  },
  {
    question: "ما هي قاعدة 1% في الفوركس؟",
    answer:
      "تعني قاعدة 1% تخصيص نسبة مخاطرة مخططة تعادل 1% من قيمة الحساب للصفقة الواحدة. فعلى سبيل المثال، تعادل 1% من حساب بقيمة 5,000 دولار مبلغ 50 دولاراً. وقد تتجاوز الخسارة الفعلية هذا المبلغ بسبب الانزلاق أو الفجوات السعرية.",
  },
  {
    question: "هل نسبة المخاطرة 2% مناسبة لجميع المتداولين؟",
    answer:
      "لا توجد نسبة مخاطرة تناسب الجميع. تختلف النسبة المناسبة بحسب رأس المال والقدرة على تحمل الخسائر والاستراتيجية والتقلبات وإجمالي التعرض المالي.",
  },
  {
    question: "كيف أحسب حجم اللوت المناسب؟",
    answer:
      "يتم حساب حجم اللوت من خلال قسمة مبلغ المخاطرة على حاصل ضرب مسافة وقف الخسارة بالنقاط في قيمة النقطة للوت القياسي، مع مراعاة تكاليف التداول ومواصفات العقد وعملة الحساب.",
  },
  {
    question: "هل الرافعة المالية تحدد مقدار خسارة الصفقة؟",
    answer:
      "لا تحدد الرافعة المالية وحدها مقدار الخسارة. تعتمد الخسارة على حجم المركز وحركة السعر وتكاليف التداول، بينما تؤثر الرافعة في الهامش المطلوب والقدرة على فتح مراكز أكبر.",
  },
  {
    question: "هل يمكن إدارة المخاطر دون وقف خسارة؟",
    answer:
      "توجد أساليب مختلفة للتحكم في التعرض المالي، ولكن عدم وجود مستوى خروج محدد يجعل تقدير الخسارة المحتملة أكثر صعوبة، خصوصاً في التداول باستخدام الرافعة المالية.",
  },
  {
    question: "هل يضمن وقف الخسارة عدم تجاوز المبلغ المحدد؟",
    answer:
      "أمر وقف الخسارة العادي لا يضمن دائماً التنفيذ عند السعر المحدد. فقد يحدث انزلاق سعري أو فجوة تؤدي إلى التنفيذ عند سعر مختلف.",
  },
  {
    question: "ما هي أفضل نسبة عائد إلى مخاطرة؟",
    answer:
      "لا توجد نسبة مثالية لجميع الاستراتيجيات. يجب تقييم العائد المحتمل مقارنة بالمخاطرة ونسبة الصفقات الرابحة ومتوسط الخسائر والأرباح وتكاليف التداول.",
  },
  {
    question: "ما هو Drawdown في التداول؟",
    answer:
      "التراجع في رأس المال هو مقدار الانخفاض من قمة سابقة في قيمة الحساب إلى قاع لاحق، ويقاس عادة بالمبلغ النقدي والنسبة المئوية.",
  },
  {
    question: "كم أحتاج لتعويض خسارة 50% من رأس المال؟",
    answer:
      "يتطلب تعويض خسارة 50% تحقيق عائد يساوي 100% على رأس المال المتبقي. فعند انخفاض الحساب من 10,000 إلى 5,000 دولار، يجب مضاعفة المبلغ المتبقي للعودة إلى القيمة الأصلية.",
  },
  {
    question: "هل أستخدم حجم اللوت نفسه في جميع الصفقات؟",
    answer:
      "قد ينتج عن استخدام حجم لوت ثابت مستويات مخاطرة مختلفة بسبب تغير مسافة وقف الخسارة وقيمة النقطة والأداة المالية. يتيح تحديد حجم الصفقة وفق المخاطرة تقديراً أكثر اتساقاً لهذه الخسائر المحتملة.",
  },
  {
    question: "ما المقصود بالتعرض المالي في الفوركس؟",
    answer:
      "التعرض المالي هو القيمة الاسمية للمراكز التي يتحكم بها المتداول، وقد تكون أكبر بكثير من الهامش المحجوز بسبب الرافعة المالية.",
  },
  {
    question: "هل تضمن إدارة رأس المال تحقيق الأرباح؟",
    answer:
      "لا. تساعد إدارة رأس المال على تنظيم المخاطر والخسائر المحتملة، لكنها لا تحول استراتيجية خاسرة إلى استراتيجية مربحة تلقائياً ولا تضمن المحافظة على رأس المال.",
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
   FEATURED PARTNER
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
      .select(
        "slug,name,name_en,logo,real_account_url"
      )
      .eq("slug", "exness")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Risk Management Featured Partner]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Risk Management Featured Partner]",
      error
    );

    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   SHARED UI
========================================================= */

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
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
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
    <div
      dir="rtl"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table className="!m-0 w-full border-collapse">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, columnIndex) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  columnIndex === 0
                    ? "!text-right"
                    : "!text-center"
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-right font-semibold"
                      : "!text-center"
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
  );
}

function ArticleLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Numeric({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      dir="ltr"
      className={`font-bold tabular-nums ${colors[tone]}`}
    >
      {children}
    </span>
  );
}

function FormulaBox({
  title,
  formula,
  result,
}: {
  title: string;
  formula: ReactNode;
  result?: ReactNode;
}) {
  return (
    <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-5">
      <div className="text-[13px] font-bold text-[#176ac8] sm:text-[15px]">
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
          className="mt-3 rounded-lg bg-white p-3 text-lg font-black tabular-nums text-[#176ac8] sm:text-2xl"
        >
          {result}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "المخاطرة",
      value: "الخسارة المحتملة",
      icon: ShieldCheck,
    },
    {
      title: "حجم الصفقة",
      value: "Position Size",
      icon: Calculator,
    },
    {
      title: "التعرض المالي",
      value: "Market Exposure",
      icon: Layers3,
    },
    {
      title: "التراجع في الحساب",
      value: "Drawdown",
      icon: TrendingDown,
    },
  ];

  return (
    <Panel
      title="عناصر إدارة المخاطر ورأس المال"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={24}
                  className="text-[#176ac8]"
                />
              </div>

              <div className="mt-3 text-[12px] font-bold text-slate-500 sm:text-sm">
                {item.title}
              </div>

              <div className="mt-2 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK TYPES
========================================================= */

function RiskTypes() {
  const risks = [
    {
      title: "مخاطر السوق",
      english: "Market Risk",
      description:
        "الخسائر الناتجة عن تحرك أسعار العملات في اتجاه مخالف للمركز المفتوح.",
      icon: ChartCandlestick,
    },
    {
      title: "مخاطر الرافعة المالية",
      english: "Leverage Risk",
      description:
        "زيادة التعرض المالي مقارنة بقيمة الحساب، وما يصاحب ذلك من تضخم الأرباح والخسائر.",
      icon: TrendingUp,
    },
    {
      title: "مخاطر السيولة",
      english: "Liquidity Risk",
      description:
        "صعوبة التنفيذ عند الأسعار المتوقعة بسبب تغير السيولة أو اتساع الفروق السعرية.",
      icon: Activity,
    },
    {
      title: "مخاطر التنفيذ",
      english: "Execution Risk",
      description:
        "الانزلاق السعري وإعادة التسعير والتأخير أو اختلاف سعر التنفيذ الفعلي.",
      icon: Clock3,
    },
    {
      title: "مخاطر الارتباط",
      english: "Correlation Risk",
      description:
        "تراكم المخاطر نتيجة فتح عدة مراكز تتأثر بالعوامل الاقتصادية والعملات نفسها.",
      icon: Layers3,
    },
    {
      title: "مخاطر الطرف المقابل",
      english: "Counterparty Risk",
      description:
        "المخاطر المرتبطة بالوسيط والجهة التي توفر تنفيذ العقود والاحتفاظ بأموال العملاء.",
      icon: ShieldCheck,
    },
    {
      title: "المخاطر التشغيلية",
      english: "Operational Risk",
      description:
        "أخطاء إدخال الأوامر والمشكلات التقنية وانقطاع الاتصال أو الوصول إلى المنصة.",
      icon: Target,
    },
    {
      title: "المخاطر السلوكية",
      english: "Behavioral Risk",
      description:
        "اتخاذ قرارات غير منضبطة نتيجة الخوف أو الطمع أو محاولة تعويض الخسائر بسرعة.",
      icon: AlertTriangle,
    },
  ];

  return (
    <Panel
      title="أنواع المخاطر التي يتعرض لها متداول الفوركس"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <div
              key={risk.title}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
                  <Icon
                    size={21}
                    className="text-[#176ac8]"
                  />
                </span>

                <div>
                  <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                    {risk.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[10px] font-medium text-slate-500 sm:text-xs"
                  >
                    {risk.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-sm">
                {risk.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK PER TRADE
========================================================= */

function RiskPercentageTable() {
  const balances = [
    500,
    1000,
    2000,
    5000,
    10000,
    25000,
  ];

  return (
    <Panel
      title="مقارنة قيمة المخاطرة حسب رصيد الحساب"
      icon={<Calculator size={22} />}
      footnote="تعرض القيم أمثلة حسابية لنسب مختلفة، وليست نسب مخاطرة موصى بها لجميع المتداولين."
    >
      <DataTable
        headers={[
          "رصيد الحساب",
          "0.5%",
          "1%",
          "2%",
          "5%",
        ]}
        rows={balances.map((balance) => [
          <Numeric key="balance">
            ${balance.toLocaleString("en-US")}
          </Numeric>,

          <Numeric key="half">
            ${balance * 0.005}
          </Numeric>,

          <Numeric key="one" tone="blue">
            ${balance * 0.01}
          </Numeric>,

          <Numeric key="two" tone="navy">
            ${balance * 0.02}
          </Numeric>,

          <Numeric key="five" tone="red">
            ${balance * 0.05}
          </Numeric>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   POSITION SIZE EXAMPLES
========================================================= */

function PositionSizeExample({
  title,
  symbol,
  rows,
  result,
  explanation,
}: {
  title: string;
  symbol: string;
  rows: ReactNode[][];
  result: string;
  explanation: string;
}) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#f4f7fa] px-4 py-3.5 sm:px-5">
        <div className="text-[14px] font-black text-[#102747] sm:text-base">
          {title}
        </div>

        <span
          dir="ltr"
          className="rounded-md bg-white px-2 py-1 text-xs font-black text-[#176ac8]"
        >
          {symbol}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <DataTable
          headers={[
            "العنصر",
            "القيمة",
          ]}
          rows={rows}
        />

        <div className="mt-3 rounded-lg bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-slate-500">
            حجم الصفقة النظري
          </div>

          <div
            dir="ltr"
            className="mt-1 text-xl font-black text-[#176ac8] sm:text-2xl"
          >
            {result}
          </div>
        </div>

        <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-sm">
          {explanation}
        </div>
      </div>
    </div>
  );
}

function LotSizeComparison() {
  return (
    <Panel
      title="تأثير مسافة وقف الخسارة في حجم اللوت"
      icon={<Scale size={22} />}
      footnote="يفترض المثال حساباً بالدولار ومخاطرة مخططة قدرها 50 دولاراً وقيمة نقطة 10 دولارات لكل لوت قياسي على EUR/USD، دون تكاليف التنفيذ."
    >
      <DataTable
        headers={[
          "وقف الخسارة",
          "مبلغ المخاطرة",
          "حجم اللوت النظري",
        ]}
        rows={[
          [
            <Numeric key="a">20 Pips</Numeric>,
            <Numeric key="b">$50</Numeric>,
            <Numeric key="c" tone="blue">
              0.25
            </Numeric>,
          ],
          [
            "25 Pip",
            "$50",
            <Numeric key="d" tone="blue">
              0.20
            </Numeric>,
          ],
          [
            "50 Pip",
            "$50",
            <Numeric key="e" tone="blue">
              0.10
            </Numeric>,
          ],
          [
            "100 Pip",
            "$50",
            <Numeric key="f" tone="blue">
              0.05
            </Numeric>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   RISK REWARD VISUAL
========================================================= */

function RiskRewardVisual() {
  return (
    <Panel
      title="مثال بصري على نسبة العائد إلى المخاطرة 2:1"
      icon={<Scale size={22} />}
      footnote="رسم تخطيطي لسيناريو شراء افتراضي على EUR/USD، دون احتساب تكاليف التداول."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 600 320"
          role="img"
          aria-label="رسم يوضح هدف الربح ووقف الخسارة بنسبة عائد إلى مخاطرة اثنين إلى واحد"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          <rect
            x="20"
            y="30"
            width="560"
            height="260"
            rx="10"
            fill="#f4f7fa"
          />

          {[65, 105, 145, 185, 225, 265].map(
            (y) => (
              <line
                key={y}
                x1="25"
                x2="575"
                y1={y}
                y2={y}
                stroke="#dce5ed"
                strokeDasharray="4 4"
              />
            )
          )}

          <rect
            x="235"
            y="65"
            width="325"
            height="120"
            fill="#d1fae5"
            opacity=".9"
          />

          <rect
            x="235"
            y="185"
            width="325"
            height="60"
            fill="#fee2e2"
            opacity=".9"
          />

          <line
            x1="235"
            x2="560"
            y1="65"
            y2="65"
            stroke="#159b70"
            strokeWidth="2"
          />

          <line
            x1="235"
            x2="560"
            y1="185"
            y2="185"
            stroke="#176ac8"
            strokeWidth="2"
          />

          <line
            x1="235"
            x2="560"
            y1="245"
            y2="245"
            stroke="#dc4444"
            strokeWidth="2"
          />

          <polyline
            points="35,220 75,208 105,235 140,192 170,211 200,182 235,185 270,160 305,174 345,130 380,145 425,100 460,119 510,65"
            stroke="#176ac8"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="235"
            cy="185"
            r="5"
            fill="#176ac8"
          />

          <text
            x="250"
            y="54"
            fontSize="14"
            fontWeight="700"
            fill="#15803d"
          >
            TAKE PROFIT 1.0850
          </text>

          <text
            x="250"
            y="177"
            fontSize="14"
            fontWeight="700"
            fill="#176ac8"
          >
            ENTRY 1.0800
          </text>

          <text
            x="250"
            y="266"
            fontSize="14"
            fontWeight="700"
            fill="#dc2626"
          >
            STOP LOSS 1.0775
          </text>

          <text
            x="440"
            y="122"
            fontSize="17"
            fontWeight="800"
            fill="#15803d"
          >
            +50 PIPS
          </text>

          <text
            x="440"
            y="220"
            fontSize="17"
            fontWeight="800"
            fill="#b91c1c"
          >
            -25 PIPS
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-emerald-50 p-3 text-center">
            <div className="text-xs font-bold text-emerald-800">
              العائد المحتمل
            </div>

            <div
              dir="ltr"
              className="mt-2 text-xl font-black text-emerald-700"
            >
              50 Pips
            </div>
          </div>

          <div className="rounded-xl bg-red-50 p-3 text-center">
            <div className="text-xs font-bold text-red-800">
              المخاطرة المخططة
            </div>

            <div
              dir="ltr"
              className="mt-2 text-xl font-black text-red-600"
            >
              25 Pips
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WIN RATE AND EXPECTANCY
========================================================= */

function ExpectancyTable() {
  return (
    <Panel
      title="العلاقة بين نسبة النجاح والعائد إلى المخاطرة"
      icon={<BarChart3 size={22} />}
      footnote="يفترض الجدول صفقات ذات متوسط خسارة يساوي 1R. جميع النتائج نظرية وقبل احتساب التكاليف."
    >
      <DataTable
        headers={[
          "نسبة النجاح",
          "متوسط الربح",
          "التوقع لكل صفقة",
        ]}
        rows={[
          [
            "30%",
            "2R",
            <Numeric key="a" tone="red">
              -0.10R
            </Numeric>,
          ],
          [
            "40%",
            "2R",
            <Numeric key="b" tone="green">
              +0.20R
            </Numeric>,
          ],
          [
            "50%",
            "1R",
            <Numeric key="c">0.00R</Numeric>,
          ],
          [
            "50%",
            "1.5R",
            <Numeric key="d" tone="green">
              +0.25R
            </Numeric>,
          ],
          [
            "60%",
            "0.5R",
            <Numeric key="e" tone="red">
              -0.10R
            </Numeric>,
          ],
          [
            "70%",
            "0.3R",
            <Numeric key="f" tone="red">
              -0.09R
            </Numeric>,
          ],
        ]}
      />
    </Panel>
  );
}

function ExampleTradeResults() {
  return (
    <Panel
      title="مثال: الربحية النظرية رغم انخفاض نسبة النجاح"
      icon={<TrendingUp size={22} />}
      footnote="مثال حسابي افتراضي يفترض ثبات المخاطرة نقدياً وعدم احتساب تكاليف التداول."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "عدد الصفقات",
            value: "100",
            color: "text-[#102747]",
          },
          {
            label: "الصفقات الرابحة",
            value: "40",
            color: "text-emerald-700",
          },
          {
            label: "الصفقات الخاسرة",
            value: "60",
            color: "text-red-600",
          },
          {
            label: "نسبة النجاح",
            value: "40%",
            color: "text-[#176ac8]",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className={`text-xl font-black sm:text-2xl ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] font-medium text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-4 flex h-8 overflow-hidden rounded-lg"
      >
        <div className="flex w-[40%] items-center justify-center bg-emerald-600 text-xs font-bold text-white">
          40%
        </div>

        <div className="flex w-[60%] items-center justify-center bg-red-500 text-xs font-bold text-white">
          60%
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <div className="rounded-lg bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            إجمالي الأرباح
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-emerald-700"
          >
            +80R
          </div>
        </div>

        <div className="rounded-lg bg-red-50 p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            إجمالي الخسائر
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-red-600"
          >
            -60R
          </div>
        </div>

        <div className="rounded-lg border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            النتيجة النظرية
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-[#176ac8]"
          >
            +20R
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED PARTNER CARD
========================================================= */

function FeaturedPartnerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  const displayName =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="rtl"
      aria-label="عرض ترويجي لشريك بروكر العرب"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#9d792c]" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e1b95c]/30 bg-white/5">
            <Star
              size={14}
              className="fill-[#e1b95c] text-[#e1b95c]"
            />
          </span>

          <span className="text-[12px] font-black text-[#f1d78a] sm:text-[15px]">
            تعرف على شريكنا المميز
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 text-[9px] text-slate-300 sm:text-[10px]">
          عرض ترويجي
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-3 p-3.5 sm:grid-cols-[130px_minmax(0,1fr)_170px] sm:gap-4 sm:p-5 lg:grid-cols-[145px_minmax(0,1fr)_200px]">
        <Link
          href={LINKS.exness}
          className="flex h-[78px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 !no-underline sm:h-[90px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${displayName} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[65px] !w-[115px] !max-w-full !rounded-none object-contain sm:!w-[130px]"
            />
          ) : (
            <span className="font-black text-[#102747]">
              {displayName}
            </span>
          )}
        </Link>

        <div className="hidden min-w-0 sm:block">
          <div className="text-[18px] font-black text-white lg:text-[23px]">
            {displayName}
          </div>

          <div className="mt-1 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            تعرف على حسابات التداول ومنصات الشركة
            وشروط التداول ومتطلبات الهامش.
          </div>

          <div className="mt-2 hidden flex-wrap gap-2 lg:flex">
            {[
              "MT4",
              "MT5",
              "حسابات تداول متنوعة",
            ].map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-[#ffd84a] to-[#ffbd00] px-2 py-2.5 !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              فتح حساب

              <ArrowLeft size={14} />
            </a>
          )}

          <Link
            href={LINKS.exness}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-2 py-2.5 !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:!text-[13px]"
          >
            تقييم الشركة

            <ArrowUpLeft size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-2.5 text-center text-[9px] leading-5 text-slate-300 sm:px-5 sm:text-[10px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        العرض الترويجي مستقل عن المحتوى التحريري.
        تختلف شروط التداول بحسب الحساب والكيان القانوني.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   LEVERAGE COMPARISON
========================================================= */

function LeverageComparison() {
  return (
    <Panel
      title="تأثير الرافعة المالية مع ثبات حجم الصفقة"
      icon={<Layers3 size={22} />}
      footnote="يفترض المثال حساباً بالدولار وصفقة EUR/USD بحجم 0.10 لوت وسعر 1.0800، ووقف خسارة يبعد 40 نقطة، دون تكاليف التداول."
    >
      <DataTable
        headers={[
          "الرافعة",
          "قيمة الصفقة",
          "الهامش",
          "المخاطرة المخططة",
        ]}
        rows={[
          [
            "1:50",
            "$10,800",
            "$216",
            "$40",
          ],
          [
            "1:100",
            "$10,800",
            "$108",
            "$40",
          ],
          [
            "1:200",
            "$10,800",
            "$54",
            "$40",
          ],
          [
            "1:400",
            "$10,800",
            "$27",
            "$40",
          ],
        ]}
      />

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#edf4fc] p-4 text-[13px] leading-7 text-[#102747] sm:text-sm">
        لاحظ أن الهامش المطلوب يتغير مع الرافعة المالية،
        بينما تبقى الخسارة السعرية المخططة متساوية
        في هذا المثال لأن حجم الصفقة ومسافة وقف الخسارة
        لم يتغيرا.
      </div>
    </Panel>
  );
}

/* =========================================================
   PORTFOLIO RISK
========================================================= */

function PortfolioRiskVisual() {
  return (
    <Panel
      title="المخاطر المجمعة للصفقات المرتبطة بالدولار"
      icon={<Layers3 size={22} />}
      footnote="يفترض المثال حساباً بقيمة 10,000 دولار ومخاطرة مخططة مقدارها 100 دولار لكل صفقة."
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          "EURUSD",
          "GBPUSD",
          "AUDUSD",
        ].map((symbol) => (
          <div
            key={symbol}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-5"
          >
            <div
              dir="ltr"
              className="text-[12px] font-black text-[#102747] sm:text-base"
            >
              {symbol}
            </div>

            <div className="mt-2 rounded-lg bg-emerald-50 py-1.5 text-[11px] font-bold text-emerald-700 sm:text-xs">
              شراء
            </div>

            <div
              dir="ltr"
              className="mt-2 text-lg font-black text-red-600 sm:text-2xl"
            >
              1%
            </div>

            <div
              dir="ltr"
              className="mt-1 text-xs font-bold text-slate-500"
            >
              $100
            </div>
          </div>
        ))}
      </div>

      <div className="my-4 text-center text-2xl font-bold text-slate-400">
        ↓
      </div>

      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center sm:p-5">
        <div className="text-sm font-black text-red-800">
          إجمالي المخاطرة المخططة
        </div>

        <div
          dir="ltr"
          className="mt-2 text-2xl font-black text-red-600 sm:text-3xl"
        >
          $300 / 3%
        </div>

        <div className="mt-2 text-[12px] leading-6 text-red-800">
          قد تتأثر المراكز الثلاثة بتحركات
          الدولار الأمريكي في الوقت نفسه.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DRAWDOWN VISUAL
========================================================= */

function DrawdownVisual() {
  return (
    <Panel
      title="كيفية قياس التراجع من القمة إلى القاع"
      icon={<TrendingDown size={22} />}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 600 280"
          role="img"
          aria-label="رسم توضيحي لانخفاض قيمة حساب من اثني عشر ألف دولار إلى تسعة آلاف دولار"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          <rect
            x="20"
            y="20"
            width="560"
            height="230"
            rx="8"
            fill="#f4f7fa"
          />

          {[55, 95, 135, 175, 215].map((y) => (
            <line
              key={y}
              x1="25"
              x2="575"
              y1={y}
              y2={y}
              stroke="#dce5ed"
              strokeDasharray="4 4"
            />
          ))}

          <path
            d="M 190 55 L 240 85 L 290 70 L 335 120 L 380 105 L 425 180 L 465 205 L 465 55 Z"
            fill="#fee2e2"
            opacity=".9"
          />

          <polyline
            points="35,175 75,155 110,165 150,100 190,55 240,85 290,70 335,120 380,105 425,180 465,205 505,170 565,145"
            stroke="#176ac8"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <line
            x1="190"
            y1="55"
            x2="465"
            y2="55"
            stroke="#dc4444"
            strokeDasharray="6 4"
          />

          <line
            x1="465"
            y1="55"
            x2="465"
            y2="205"
            stroke="#dc4444"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          <circle
            cx="190"
            cy="55"
            r="5"
            fill="#159b70"
          />

          <circle
            cx="465"
            cy="205"
            r="5"
            fill="#dc4444"
          />

          <text
            x="110"
            y="42"
            fontSize="15"
            fontWeight="700"
            fill="#15803d"
          >
            PEAK $12,000
          </text>

          <text
            x="380"
            y="228"
            fontSize="15"
            fontWeight="700"
            fill="#dc2626"
          >
            TROUGH $9,000
          </text>

          <text
            x="305"
            y="153"
            fontSize="20"
            fontWeight="800"
            fill="#dc2626"
          >
            -25%
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            {
              label: "القمة",
              value: "$12,000",
              color: "text-emerald-700",
            },
            {
              label: "القاع",
              value: "$9,000",
              color: "text-[#102747]",
            },
            {
              label: "التراجع",
              value: "25%",
              color: "text-red-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg bg-[#f4f7fa] p-3 text-center"
            >
              <div className="text-[11px] font-medium text-slate-500 sm:text-sm">
                {item.label}
              </div>

              <div
                dir="ltr"
                className={`mt-2 text-[14px] font-black sm:text-xl ${item.color}`}
              >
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
   DRAWDOWN RECOVERY TABLE
========================================================= */

function RecoveryTable() {
  const losses = [
    5,
    10,
    20,
    25,
    30,
    40,
    50,
    60,
    80,
    90,
  ];

  return (
    <Panel
      title="كم تحتاج من الأرباح لتعويض خسائر رأس المال؟"
      icon={<TrendingDown size={22} />}
      footnote="يفترض المثال رأس مال أولياً قدره 10,000 دولار، دون إيداعات أو سحوبات لاحقة."
    >
      <DataTable
        headers={[
          "نسبة الخسارة",
          "الرصيد المتبقي",
          "العائد اللازم للتعويض",
        ]}
        rows={losses.map((loss) => {
          const remaining =
            10000 * (1 - loss / 100);

          const recovery =
            (loss / (100 - loss)) * 100;

          return [
            <Numeric key="loss" tone="red">
              {loss}%
            </Numeric>,

            <Numeric key="balance">
              ${Math.round(remaining).toLocaleString("en-US")}
            </Numeric>,

            <Numeric key="recovery" tone="green">
              {Number(recovery.toFixed(2))}%
            </Numeric>,
          ];
        })}
      />
    </Panel>
  );
}

/* =========================================================
   LOSING STREAK CHART
========================================================= */

function LosingStreakChart() {
  const initialBalance = 10000;

  const series = [
    {
      risk: 1,
      color: "#159b70",
    },
    {
      risk: 2,
      color: "#176ac8",
    },
    {
      risk: 5,
      color: "#dc4444",
    },
  ];

  const balanceAfter = (
    risk: number,
    count: number
  ) =>
    initialBalance *
    Math.pow(1 - risk / 100, count);

  const getX = (count: number) =>
    82 + count * 47;

  const getY = (balance: number) =>
    35 + ((10000 - balance) / 4500) * 225;

  return (
    <Panel
      title="تأثير 10 صفقات خاسرة متتالية على رأس المال"
      icon={<BarChart3 size={22} />}
      footnote="محاكاة حسابية تبدأ من 10,000 دولار، وتعيد حساب نسبة المخاطرة من الرصيد المتبقي بعد كل خسارة. لا تشمل تكاليف التداول."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-5">
        <div className="mb-3 flex flex-wrap justify-center gap-3 sm:gap-5">
          {series.map((item) => (
            <div
              key={item.risk}
              className="flex items-center gap-1.5"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
                مخاطرة {item.risk}%
              </span>
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 600 300"
          role="img"
          aria-label="مقارنة انخفاض رأس المال بعد عشر صفقات خاسرة عند نسب مخاطرة مختلفة"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          {[6000, 7000, 8000, 9000, 10000].map(
            (balance) => (
              <g key={balance}>
                <line
                  x1="82"
                  x2="552"
                  y1={getY(balance)}
                  y2={getY(balance)}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />

                <text
                  x="8"
                  y={getY(balance) + 4}
                  fontSize="12"
                  fill="#64748b"
                  fontWeight="600"
                >
                  ${balance.toLocaleString("en-US")}
                </text>
              </g>
            )
          )}

          {Array.from(
            { length: 11 },
            (_, index) => index
          ).map((count) => (
            <text
              key={count}
              x={getX(count)}
              y="284"
              fontSize="12"
              fill="#64748b"
              textAnchor="middle"
            >
              {count}
            </text>
          ))}

          {series.map((item) => (
            <g key={item.risk}>
              <polyline
                points={Array.from(
                  { length: 11 },
                  (_, count) =>
                    `${getX(count)},${getY(
                      balanceAfter(
                        item.risk,
                        count
                      )
                    )}`
                ).join(" ")}
                fill="none"
                stroke={item.color}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {Array.from(
                { length: 11 },
                (_, count) => (
                  <circle
                    key={count}
                    cx={getX(count)}
                    cy={getY(
                      balanceAfter(
                        item.risk,
                        count
                      )
                    )}
                    r="3"
                    fill={item.color}
                  />
                )
              )}
            </g>
          ))}
        </svg>

        <div className="mt-2 text-center text-[11px] font-medium text-slate-500 sm:text-xs">
          عدد الصفقات الخاسرة المتتالية
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {series.map((item) => {
          const balance = balanceAfter(
            item.risk,
            10
          );

          const drawdown =
            (1 - balance / initialBalance) *
            100;

          return (
            <div
              key={item.risk}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
            >
              <div className="text-[11px] font-bold text-slate-500 sm:text-sm">
                مخاطرة {item.risk}%
              </div>

              <div
                dir="ltr"
                style={{
                  color: item.color,
                }}
                className="mt-2 text-[14px] font-black sm:text-xl"
              >
                ${Math.round(balance).toLocaleString("en-US")}
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[11px] font-bold text-red-600 sm:text-sm"
              >
                -{drawdown.toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT PLAN
========================================================= */

function TradingPlanChecklist() {
  const items = [
    {
      title: "رأس المال المخصص",
      description:
        "تحديد الأموال المخصصة للتداول بصورة منفصلة عن الالتزامات والنفقات الأساسية.",
    },
    {
      title: "ميزانية المخاطرة لكل صفقة",
      description:
        "تحديد مبلغ أو نسبة المخاطرة التي تدخل في حساب حجم المركز.",
    },
    {
      title: "إجمالي المخاطرة المفتوحة",
      description:
        "تحديد الحدود التي تنظم مجموع المخاطر لجميع المراكز المفتوحة.",
    },
    {
      title: "حد الخسارة اليومي والأسبوعي",
      description:
        "تعريف الظروف التي تتوقف عندها عملية فتح مراكز جديدة وتبدأ مراجعة الأداء.",
    },
    {
      title: "شروط الدخول والخروج",
      description:
        "تحديد شروط الاستراتيجية ومستويات الإبطال والهدف أو طريقة الخروج.",
    },
    {
      title: "مخاطر الأخبار",
      description:
        "وضع قواعد للتعامل مع التقلبات والأحداث الاقتصادية والفجوات السعرية.",
    },
    {
      title: "سجل التداول",
      description:
        "توثيق حجم الصفقة والمخاطرة والنتيجة والتكاليف والقرارات المرتبطة بها.",
    },
    {
      title: "مراجعة الأداء",
      description:
        "تقييم التراجع في الحساب ومتوسط الربح والخسارة والتوقع الرياضي بصورة دورية.",
    },
  ];

  return (
    <Panel
      title="عناصر خطة إدارة رأس المال المكتوبة"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>
              <div className="text-[14px] font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-sm">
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
   TRADING TOOLS
========================================================= */

function RiskManagementTools() {
  const items = [
    {
      title: "حاسبة إدارة المخاطر",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "حاسبة حجم اللوت",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
    {
      title: "حاسبة قيمة النقطة",
      href: LINKS.pipCalculator,
      icon: Coins,
    },
    {
      title: "حاسبة الهامش",
      href: LINKS.marginCalculator,
      icon: Layers3,
    },
    {
      title: "حاسبة الرافعة المالية",
      href: LINKS.leverageCalculator,
      icon: TrendingUp,
    },
    {
      title: "حاسبة التراجع في رأس المال",
      href: LINKS.drawdownCalculator,
      icon: TrendingDown,
    },
    {
      title: "حاسبة الأرباح والخسائر",
      href: LINKS.profitCalculator,
      icon: BarChart3,
    },
    {
      title: "حاسبة النمو المركب",
      href: LINKS.compoundCalculator,
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لإدارة المخاطر ورأس المال"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={19}
                  className="text-[#176ac8]"
                />
              </span>

              <span className="min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[14px]">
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
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const items = [
    {
      title: "فتح الصفقات بحجم لوت عشوائي",
      description:
        "اختيار حجم الصفقة دون ربطه بقيمة الحساب ومسافة وقف الخسارة يؤدي إلى اختلاف المخاطرة من صفقة إلى أخرى.",
    },
    {
      title: "زيادة حجم الصفقة بعد الخسارة",
      description:
        "محاولة تعويض الخسارة من خلال مضاعفة حجم المركز قد تؤدي إلى نمو سريع في التعرض والخسائر المحتملة.",
    },
    {
      title: "استخدام الرافعة المالية القصوى",
      description:
        "القدرة على فتح مركز كبير لا تعني أن رأس المال يمكنه تحمل تحركات السعر المرتبطة بهذا المركز.",
    },
    {
      title: "تحريك وقف الخسارة بعيداً",
      description:
        "توسيع مسافة وقف الخسارة دون تعديل حجم المركز قد يزيد المخاطرة عن الميزانية الأصلية.",
    },
    {
      title: "تجاهل ارتباط الصفقات",
      description:
        "فتح عدة صفقات مرتبطة بالعملة نفسها قد يضاعف المخاطر الناتجة عن حركة سوق واحدة.",
    },
    {
      title: "الخلط بين الهامش والمخاطرة",
      description:
        "الهامش المحجوز ليس الحد الأقصى للخسارة، ولا يمثل بالضرورة رأس المال المعرض للمخاطر.",
    },
    {
      title: "التداول الانتقامي",
      description:
        "اتخاذ قرارات بهدف استعادة الخسائر السابقة دون الالتزام بقواعد التحليل والمخاطر.",
    },
    {
      title: "تجاهل تكاليف التداول",
      description:
        "عدم احتساب السبريد والعمولات ورسوم التبييت والانزلاق قد يعطي صورة غير واقعية عن نتائج الاستراتيجية.",
    },
    {
      title: "الاعتماد على نسبة النجاح وحدها",
      description:
        "قد تكون الاستراتيجية ذات نسبة نجاح مرتفعة خاسرة إذا تجاوز متوسط الخسائر متوسط الأرباح بدرجة كبيرة.",
    },
    {
      title: "استخدام أموال الالتزامات الأساسية",
      description:
        "تعريض الأموال المخصصة للنفقات الضرورية أو سداد الديون لمخاطر التداول قد يفاقم العواقب المالية للخسائر.",
    },
  ];

  return (
    <div className="my-5 space-y-2.5">
      {items.map((item, index) => (
        <div
          key={item.title}
          className="flex items-start gap-3 rounded-xl border border-red-100 bg-white p-3.5 sm:p-4"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[13px] font-black text-red-600">
            {index + 1}
          </span>

          <div>
            <div className="text-[14px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-sm">
              {item.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "مخاطر الرافعة المالية العالية",
      description:
        "تعرف على تأثير الرافعة في التعرض المالي والخسائر المحتملة.",
      href: LINKS.leverage,
    },
    {
      title: "شرح مؤشر ATR",
      description:
        "تعلم كيفية قياس تقلبات السوق والمدى السعري.",
      href: LINKS.atr,
    },
    {
      title: "الانزلاق السعري في الفوركس",
      description:
        "تعرف على أسباب اختلاف أسعار التنفيذ عن الأسعار المطلوبة.",
      href: LINKS.slippage,
    },
    {
      title: "الفجوات السعرية في التداول",
      description:
        "تعرف على فجوات افتتاح الأسواق وتأثيرها في تنفيذ الأوامر.",
      href: LINKS.gaps,
    },
    {
      title: "السبريد الثابت والمتغير",
      description:
        "تعرف على تأثير فروق الأسعار في تكاليف التداول.",
      href: LINKS.spread,
    },
    {
      title: "رسوم التبييت في الفوركس",
      description:
        "تعرف على تكاليف الاحتفاظ بالصفقات المفتوحة.",
      href: LINKS.swap,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بإدارة المخاطر والتداول"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
              <BookOpen
                size={19}
                className="text-[#176ac8]"
              />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function ForexRiskManagementArabicPage() {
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
            تمثل{" "}
            <Strong>
              إدارة المخاطر ورأس المال في الفوركس
            </Strong>{" "}
            أحد العناصر الأساسية التي تحدد مقدار
            الخسائر المحتملة ومدى قدرة حساب التداول
            على تحمل فترات الأداء السلبي.
          </Paragraph>

          <Paragraph>
            ولا تعتمد نتائج التداول على القدرة على
            تحديد اتجاه السوق أو اختيار نقاط الدخول
            والخروج فقط، بل تتأثر كذلك بحجم الصفقة
            والرافعة المالية وتكاليف التنفيذ وطريقة
            التعامل مع الصفقات الخاسرة.
          </Paragraph>

          <Paragraph>
            فقد يستخدم متداولان الاستراتيجية نفسها
            وينفذان الصفقات عند الأسعار نفسها،
            لكنهما يحققان نتائج مالية مختلفة بصورة
            كبيرة بسبب اختلاف أسلوب إدارة رأس المال.
          </Paragraph>

          <Paragraph>
            نستعرض في هذا الدليل كيفية إدارة المخاطر
            في الفوركس، وحساب نسبة المخاطرة وحجم
            اللوت ووقف الخسارة والعائد إلى المخاطرة،
            إلى جانب التراجع في رأس المال وتأثير
            الخسائر المتتالية وكيفية إعداد خطة
            واضحة لإدارة حساب التداول.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-risk-management"
        eyebrow="أساسيات إدارة المخاطر"
        title="ما هي إدارة المخاطر في الفوركس؟"
      >
        <Paragraph>
          إدارة المخاطر أو{" "}
          <Strong>Risk Management</Strong>{" "}
          هي عملية تحديد وتقييم والتحكم في
          المخاطر التي يتعرض لها المتداول نتيجة
          تقلبات أسعار العملات والأدوات المالية،
          واستخدام الرافعة المالية وفتح المراكز
          داخل الأسواق.
        </Paragraph>

        <Paragraph>
          ويكمن الهدف الأساسي منها في تحديد
          مقدار التعرض المالي والخسائر المحتملة
          بصورة واضحة، بدلاً من الاعتماد على
          توقع حركة السعر وحده.
        </Paragraph>

        <Paragraph>
          فحتى الاستراتيجية التي تمتلك أفضلية
          إحصائية قد تمر بفترات طويلة من الخسائر
          والتراجع في الحساب، خصوصاً عند تغير
          الظروف الاقتصادية أو زيادة تقلبات السوق.
        </Paragraph>

        <SubHeading>
          لماذا تعتبر إدارة المخاطر مهمة في الفوركس؟
        </SubHeading>

        <Paragraph>
          يتم تداول العديد من منتجات الفوركس
          باستخدام الهامش والرافعة المالية،
          مما يسمح بالتحكم في مراكز تتجاوز
          قيمتها الأموال المتاحة داخل الحساب.
        </Paragraph>

        <Paragraph>
          ويؤدي ذلك إلى تضخيم الأثر المالي
          للتحركات السعرية، بحيث يمكن أن تنتج
          عن حركة تبدو صغيرة في سعر العملة
          خسارة كبيرة مقارنة برأس المال،
          إذا كان حجم المركز مرتفعاً.
        </Paragraph>

        <Note
          title="إدارة المخاطر لا تعني منع جميع الخسائر"
          tone="blue"
        >
          لا توجد استراتيجية تضمن تحقيق الأرباح
          في كل صفقة. تهدف إدارة المخاطر إلى
          تنظيم التعرض المالي والحد من أثر
          الخسائر المحتملة، دون ضمان عدم
          خسارة رأس المال.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="risk-vs-money-management"
        eyebrow="المفاهيم المالية الأساسية"
        title="الفرق بين إدارة المخاطر وإدارة رأس المال"
      >
        <Paragraph>
          يستخدم مصطلحا إدارة المخاطر وإدارة
          رأس المال بصورة متداخلة في أدبيات
          التداول، إذ يرتبط كلاهما بتنظيم
          الخسائر والتعرض المالي.
        </Paragraph>

        <Paragraph>
          ومع ذلك، يمكن التمييز بينهما من
          خلال طبيعة القرارات التي يتناولها
          كل مفهوم.
        </Paragraph>

        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                size={25}
                className="text-[#176ac8]"
              />

              <div className="font-black text-[#102747]">
                إدارة المخاطر
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2 text-right text-xs font-bold text-[#176ac8]"
            >
              Risk Management
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              تحديد مصادر المخاطر وقياس الخسائر
              المحتملة، ومراقبة التقلبات والرافعة
              والتنفيذ وارتباط المراكز المالية.
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <Coins
                size={25}
                className="text-amber-700"
              />

              <div className="font-black text-[#102747]">
                إدارة رأس المال
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2 text-right text-xs font-bold text-amber-700"
            >
              Money Management
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              تنظيم الأموال المخصصة للتداول،
              وتحديد ميزانية المخاطرة وأحجام
              الصفقات ومتابعة التراجع والأداء
              المالي للحساب.
            </div>
          </div>
        </div>

        <Paragraph>
          فعندما يحدد المتداول مستوى سعرياً
          يصبح عنده التحليل غير صالح، يكون
          ذلك جزءاً من عملية تقييم المخاطر.
          وعندما يحسب حجم المركز وفق مقدار
          المال المخصص للمخاطرة، فإنه يطبق
          جانباً من إدارة رأس المال.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="types-of-risk"
        eyebrow="فهم مصادر الخسائر"
        title="أنواع مخاطر تداول الفوركس"
      >
        <Paragraph>
          لا تقتصر مخاطر تداول العملات على
          توقع الاتجاه بصورة خاطئة، إذ توجد
          مخاطر مرتبطة بهيكل السوق والسيولة
          وتنفيذ الأوامر والوسيط والسلوك
          الشخصي للمتداول.
        </Paragraph>

        <RiskTypes />

        <SubHeading>
          مخاطر الأخبار الاقتصادية وتقلبات السوق
        </SubHeading>

        <Paragraph>
          قد تتغير أسعار العملات بسرعة أثناء
          صدور بيانات التضخم والوظائف وقرارات
          الفائدة وتصريحات البنوك المركزية،
          كما قد تتسع الفروق السعرية وتنخفض
          السيولة المتاحة عند بعض مستويات السعر.
        </Paragraph>

        <Paragraph>
          ويتيح{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          متابعة مواعيد الأحداث المالية، بينما
          تساعد أدوات قياس التقلبات مثل{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر ATR
          </ArticleLink>{" "}
          على فهم اتساع الحركة السعرية، دون
          ضمان توقع اتجاهها.
        </Paragraph>

        <SubHeading>
          تأثير السبريد والانزلاق في المخاطر
        </SubHeading>

        <Paragraph>
          تختلف تكلفة تنفيذ الصفقة عن مقدار
          خسارتها الناتجة عن حركة السعر فقط.
          وقد تؤدي العمولات وفروق الأسعار
          ورسوم الاحتفاظ بالمراكز إلى زيادة
          الخسارة الفعلية.
        </Paragraph>

        <Paragraph>
          لذلك من المهم فهم الفرق بين{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد الثابت والسبريد المتغير
          </ArticleLink>{" "}
          وطبيعة{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="risk-per-trade"
        eyebrow="ميزانية المخاطرة"
        title="كيفية حساب نسبة المخاطرة لكل صفقة"
      >
        <Paragraph>
          تمثل نسبة المخاطرة لكل صفقة الجزء
          من قيمة حساب التداول الذي يستخدم
          في تقدير الخسارة المخططة عند الوصول
          إلى مستوى الخروج المحدد.
        </Paragraph>

        <Paragraph>
          فإذا كانت قيمة الحساب 5,000 دولار،
          فإن تخصيص نسبة مخاطرة قدرها 1%
          يعني أن مبلغ المخاطرة المستخدم
          في الحساب يساوي 50 دولاراً.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب مبلغ المخاطرة"
          formula="Risk Amount = Account Value × Risk %"
          result="$5,000 × 1% = $50"
        />

        <Paragraph>
          ولا يعني تحديد 50 دولاراً أن المتداول
          يحتاج إلى فتح صفقة بقيمة اسمية
          تعادل 50 دولاراً. فمبلغ المخاطرة
          يختلف عن حجم التعرض المالي وعن
          الهامش الذي يحجزه الوسيط.
        </Paragraph>

        <RiskPercentageTable />

        <SubHeading>
          ما هي قاعدة 1% وقاعدة 2% في التداول؟
        </SubHeading>

        <Paragraph>
          تشير قاعدة 1% إلى استخدام نسبة
          مخاطرة مخططة تعادل 1% من قيمة
          الحساب لكل صفقة، بينما تستخدم
          قاعدة 2% نسبة أعلى في الحساب نفسه.
        </Paragraph>

        <Paragraph>
          ولا تمثل هذه القواعد نسباً إلزامية
          أو آمنة لجميع المتداولين. إذ تختلف
          القدرة على تحمل الخسائر بحسب الظروف
          المالية وحجم الحساب والاستراتيجية
          وعدد المراكز المفتوحة.
        </Paragraph>

        <SubHeading>
          هل تحسب المخاطرة من الرصيد أم الإيكويتي؟
        </SubHeading>

        <Paragraph>
          يمثل الرصيد Balance نتيجة العمليات
          المغلقة، بينما تعكس قيمة الحساب
          الحالية Equity الرصيد مضافاً إليه
          صافي الأرباح والخسائر العائمة.
        </Paragraph>

        <Paragraph>
          فإذا كان الرصيد 5,000 دولار،
          وكانت الصفقات المفتوحة تسجل خسارة
          عائمة قدرها 500 دولار، تصبح قيمة
          الإيكويتي 4,500 دولار.
        </Paragraph>

        <DataTable
          headers={[
            "أساس الحساب",
            "قيمة الحساب",
            "مخاطرة 1%",
          ]}
          rows={[
            [
              "الرصيد Balance",
              "$5,000",
              "$50",
            ],
            [
              "الإيكويتي Equity",
              "$4,500",
              "$45",
            ],
          ]}
        />

        <Paragraph>
          يوضح المثال أهمية تحديد أساس حساب
          المخاطرة بصورة واضحة، خصوصاً عندما
          يكون الحساب معرضاً بالفعل لأرباح
          أو خسائر غير محققة.
        </Paragraph>

        <Paragraph>
          يمكن استخدام{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            حاسبة إدارة المخاطر في الفوركس
          </ArticleLink>{" "}
          لتقدير مبلغ المخاطرة وحجم الصفقة
          وفق المدخلات المحددة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="position-sizing"
        eyebrow="حساب حجم الصفقة"
        title="كيفية حساب حجم اللوت المناسب لإدارة رأس المال"
      >
        <Paragraph>
          يمثل تحديد حجم الصفقة أو{" "}
          <Strong>Position Sizing</Strong>{" "}
          أحد أهم التطبيقات الحسابية لإدارة
          رأس المال في الفوركس.
        </Paragraph>

        <Paragraph>
          ويتحدد حجم المركز وفق مبلغ المخاطرة
          ومسافة وقف الخسارة وقيمة النقطة
          ومواصفات العقد الخاص بالأداة المالية.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب حجم اللوت"
          formula={
            <>
              Lot Size = Risk Amount ÷
              (Stop Loss in Pips × Pip Value per Lot)
            </>
          }
        />

        <SubHeading>
          المثال الأول: حساب حجم اللوت في EURUSD
        </SubHeading>

        <PositionSizeExample
          title="اليورو مقابل الدولار"
          symbol="EURUSD"
          rows={[
            ["قيمة الحساب", "$5,000"],
            ["نسبة المخاطرة", "1%"],
            ["مبلغ المخاطرة", "$50"],
            ["وقف الخسارة", "50 Pips"],
            ["قيمة النقطة لكل لوت قياسي", "$10"],
          ]}
          result="0.10 Lot"
          explanation="بقسمة 50 دولاراً على حاصل ضرب 50 نقطة في 10 دولارات، يكون حجم المركز النظري 0.10 لوت. ويبلغ الأثر المالي لحركة 50 نقطة نحو 50 دولاراً قبل التكاليف."
        />

        <SubHeading>
          المثال الثاني: حساب حجم اللوت في USDJPY
        </SubHeading>

        <Paragraph>
          تختلف قيمة النقطة في أزواج العملات
          التي لا يكون الدولار الأمريكي عملة
          التسعير فيها، إذ تتطلب بعض الحالات
          تحويل قيمة النقطة إلى عملة الحساب.
        </Paragraph>

        <PositionSizeExample
          title="الدولار مقابل الين الياباني"
          symbol="USDJPY"
          rows={[
            ["قيمة الحساب", "$5,000"],
            ["نسبة المخاطرة", "1%"],
            ["مبلغ المخاطرة", "$50"],
            ["سعر الزوج المفترض", "150.00"],
            ["وقف الخسارة", "30 Pips"],
            [
              "قيمة النقطة لكل لوت",
              "$6.67 تقريباً",
            ],
          ]}
          result="0.25 Lot تقريباً"
          explanation="تعادل النقطة للوت القياسي 1,000 ين، أو نحو 6.67 دولار عند سعر 150 يناً للدولار. وقد تتغير القيمة بالدولار مع تغير سعر التحويل."
        />

        <SubHeading>
          المثال الثالث: إدارة رأس المال في تداول الذهب
        </SubHeading>

        <PositionSizeExample
          title="الذهب مقابل الدولار"
          symbol="XAUUSD"
          rows={[
            ["قيمة الحساب", "$5,000"],
            ["نسبة المخاطرة", "1%"],
            ["مبلغ المخاطرة", "$50"],
            ["حجم العقد المفترض لكل لوت", "100 oz"],
            ["مسافة وقف الخسارة", "$5 / oz"],
            ["الخسارة السعرية لكل لوت", "$500"],
          ]}
          result="0.10 Lot"
          explanation="بافتراض عقد يساوي 100 أونصة لكل لوت، فإن حركة سعرية مقدارها 5 دولارات للأونصة تعادل 500 دولار لكل لوت. وعليه يعادل حجم 0.10 لوت مخاطرة سعرية مخططة قدرها 50 دولاراً."
        />

        <Paragraph>
          تختلف أحجام العقود وطريقة تسعير النقاط
          بين العملات والذهب والمؤشرات، لذلك
          يجب مراجعة مواصفات العقد لدى الوسيط.
          ويمكن الاطلاع على{" "}
          <ArticleLink href={LINKS.goldTrading}>
            دليل تداول الذهب
          </ArticleLink>{" "}
          للتعرف على خصائص هذه الأداة.
        </Paragraph>

        <LotSizeComparison />

        <Paragraph>
          تساعد{" "}
          <ArticleLink href={LINKS.lotCalculator}>
            حاسبة حجم اللوت
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.pipCalculator}>
            حاسبة قيمة النقطة
          </ArticleLink>{" "}
          على إجراء الحسابات بصورة أسهل.
        </Paragraph>

        <Note
          title="الحد الأدنى لحجم الصفقة"
          tone="amber"
        >
          قد يكون حجم اللوت الناتج عن الحساب
          أصغر من الحد الأدنى المتاح لدى الوسيط.
          وتقريب الحجم إلى الأعلى قد يرفع
          المخاطرة فوق الميزانية المحددة.
          وجود حد أدنى لا يعني أن الحساب
          قادر على تحمل المخاطرة الناتجة عنه.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="stop-loss"
        eyebrow="التحكم في الخسائر المحتملة"
        title="وقف الخسارة ودوره في إدارة المخاطر"
      >
        <Paragraph>
          أمر وقف الخسارة Stop Loss هو
          أمر يرتبط بمستوى سعري محدد،
          ويهدف إلى إغلاق المركز عند تحقق
          شروط تفعيله وتنفيذه.
        </Paragraph>

        <Paragraph>
          ويتيح وجود مستوى خروج مخطط
          حساب المسافة بين سعر الدخول
          ومستوى الإبطال، ثم تقدير الخسارة
          السعرية المرتبطة بحجم الصفقة.
        </Paragraph>

        <SubHeading>
          طرق تحديد وقف الخسارة
        </SubHeading>

        <Panel
          title="مقارنة طرق تحديد وقف الخسارة"
          icon={<Target size={22} />}
        >
          <DataTable
            headers={[
              "الطريقة",
              "الأساس",
              "أهم الاعتبارات",
            ]}
            rows={[
              [
                "وقف ثابت",
                "عدد محدد من النقاط",
                "قد لا يعكس تقلبات السوق",
              ],
              [
                "وقف فني",
                "مستويات الدعم والمقاومة",
                "يتأثر باختيار الهيكل السعري",
              ],
              [
                "وقف مرتبط بالتقلب",
                "مؤشر ATR",
                "تتغير المسافة مع حالة السوق",
              ],
              [
                "وقف متحرك",
                "حركة السعر لصالح المركز",
                "قد يتأثر بالتصحيحات المؤقتة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يستخدم بعض المتداولين{" "}
          <ArticleLink href={LINKS.supportResistance}>
            مستويات الدعم والمقاومة
          </ArticleLink>{" "}
          لتحديد مستويات الإبطال الفنية،
          بينما تعتمد طرق أخرى على دراسة
          التقلبات بواسطة مؤشر ATR.
        </Paragraph>

        <Paragraph>
          وتوجد علاقة عكسية بين حجم المركز
          ومسافة وقف الخسارة عند تثبيت مبلغ
          المخاطرة. فزيادة المسافة تستلزم
          انخفاض الحجم النظري إذا أريد
          الإبقاء على المخاطرة السعرية نفسها.
        </Paragraph>

        <SubHeading>
          هل يضمن وقف الخسارة تنفيذ الصفقة عند السعر المحدد؟
        </SubHeading>

        <Paragraph>
          لا يضمن أمر وقف الخسارة العادي
          التنفيذ بالسعر نفسه دائماً.
          ففي الأسواق السريعة أو عند
          افتتاح السوق بعد عطلة، قد
          يتجاوز السعر مستوى التفعيل.
        </Paragraph>

        <Paragraph>
          وقد تتسبب{" "}
          <ArticleLink href={LINKS.gaps}>
            الفجوات السعرية
          </ArticleLink>{" "}
          والانزلاق السعري في تنفيذ المركز
          عند سعر مختلف، بما يؤدي إلى
          خسارة أكبر من المقدار المخطط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="risk-reward-ratio"
        eyebrow="مقارنة الأرباح والخسائر المحتملة"
        title="نسبة العائد إلى المخاطرة في الفوركس"
      >
        <Paragraph>
          تستخدم نسبة العائد إلى المخاطرة
          Reward-to-Risk Ratio لمقارنة
          العائد المحتمل من صفقة بمقدار
          الخسارة المخططة المرتبطة بها.
        </Paragraph>

        <Paragraph>
          فإذا كان الهدف الافتراضي يبعد
          50 نقطة، بينما يبعد مستوى وقف
          الخسارة 25 نقطة، فإن نسبة العائد
          المحتمل إلى المخاطرة تساوي 2:1
          قبل احتساب تكاليف التداول.
        </Paragraph>

        <FormulaBox
          title="معادلة العائد إلى المخاطرة"
          formula="Reward-to-Risk = Potential Reward ÷ Planned Risk"
          result="50 ÷ 25 = 2 : 1"
        />

        <RiskRewardVisual />

        <SubHeading>
          مقارنة نسب العائد إلى المخاطرة
        </SubHeading>

        <DataTable
          headers={[
            "المخاطرة",
            "العائد المحتمل",
            "العائد إلى المخاطرة",
          ]}
          rows={[
            ["$50", "$25", "0.5 : 1"],
            ["$50", "$50", "1 : 1"],
            ["$50", "$75", "1.5 : 1"],
            ["$50", "$100", "2 : 1"],
            ["$50", "$150", "3 : 1"],
          ]}
        />

        <Paragraph>
          لا تعني النسبة المرتفعة بالضرورة
          أن الصفقة أفضل، لأن زيادة بعد
          الهدف قد ترتبط بانخفاض احتمال
          وصول السعر إليه.
        </Paragraph>

        <Paragraph>
          وتعتمد القيمة الفعلية لهذه النسبة
          على خصائص الاستراتيجية وسلوك
          السوق ومتوسط نتائج الصفقات،
          وليس على العلاقة الحسابية وحدها.
        </Paragraph>

        <Note
          title="انتبه إلى ترتيب النسبة"
          tone="blue"
        >
          نستخدم في هذه المقالة نسبة العائد
          إلى المخاطرة. فإذا كان العائد يساوي
          ضعف المخاطرة، نكتب النسبة 2:1.
          وقد تستخدم بعض المراجع النسبة
          المعاكسة، المخاطرة إلى العائد،
          وتكتب للحالة نفسها 1:2.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED PARTNER
      ===================================================== */}

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="win-rate-expectancy"
        eyebrow="قياس الأداء الرياضي"
        title="العلاقة بين نسبة الصفقات الرابحة والتوقع الرياضي"
      >
        <Paragraph>
          من الأخطاء الشائعة تقييم استراتيجية
          التداول بناءً على نسبة الصفقات
          الرابحة Win Rate فقط.
        </Paragraph>

        <Paragraph>
          فقد تكون الاستراتيجية ذات نسبة
          نجاح منخفضة مربحة نظرياً عندما
          يكون متوسط أرباحها أعلى من
          متوسط خسائرها بدرجة كافية.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد تكون استراتيجية
          ذات نسبة نجاح مرتفعة خاسرة إذا
          كانت الصفقات الخاسرة كبيرة
          مقارنة بالصفقات الرابحة.
        </Paragraph>

        <SubHeading>
          ما هو التوقع الرياضي في التداول؟
        </SubHeading>

        <Paragraph>
          يمثل التوقع الرياضي Trading
          Expectancy متوسط النتيجة النظرية
          لكل صفقة، بناءً على احتمال الربح
          والخسارة ومتوسط قيمة كل منهما.
        </Paragraph>

        <FormulaBox
          title="معادلة التوقع الرياضي"
          formula={
            <>
              Expectancy = (Win Rate × Average Win)
              − (Loss Rate × Average Loss)
            </>
          }
          result="(0.40 × 2R) − (0.60 × 1R) = +0.20R"
        />

        <Paragraph>
          يستخدم الرمز R للتعبير عن وحدة
          المخاطرة المخططة. فإذا كانت هذه
          الوحدة تعادل 50 دولاراً، فإن
          2R تعادل 100 دولار.
        </Paragraph>

        <ExampleTradeResults />

        <ExpectancyTable />

        <SubHeading>
          نسبة النجاح اللازمة للوصول إلى نقطة التعادل
        </SubHeading>

        <Paragraph>
          عند افتراض ثبات متوسط الربح
          والخسارة وعدم وجود تكاليف،
          يمكن تقدير نسبة النجاح اللازمة
          للوصول إلى نقطة التعادل حسابياً.
        </Paragraph>

        <DataTable
          headers={[
            "العائد إلى المخاطرة",
            "نسبة النجاح عند التعادل",
          ]}
          rows={[
            ["0.5 : 1", "66.67%"],
            ["1 : 1", "50.00%"],
            ["1.5 : 1", "40.00%"],
            ["2 : 1", "33.33%"],
            ["3 : 1", "25.00%"],
            ["4 : 1", "20.00%"],
          ]}
        />

        <Paragraph>
          ترتفع نسبة النجاح اللازمة فعلياً
          أو يتغير متوسط العائد بعد احتساب
          العمولات والسبريد والانزلاق.
          كما أن نتائج عينة من الصفقات
          السابقة لا تضمن استمرار الأداء
          نفسه في المستقبل.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="leverage-margin"
        eyebrow="التعرض المالي والهامش"
        title="إدارة مخاطر الرافعة المالية والهامش"
      >
        <Paragraph>
          تسمح الرافعة المالية Leverage
          بالتحكم في مراكز ذات قيمة اسمية
          أكبر من الهامش المطلوب لفتحها.
        </Paragraph>

        <Paragraph>
          وتؤثر نسبة الرافعة التي يوفرها
          الوسيط في الهامش المطلوب، لكنها
          لا تغير بمفردها قيمة النقطة
          لصفقة بقي حجمها ثابتاً.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب الهامش التقريبي"
          formula="Required Margin = Position Notional Value ÷ Leverage"
          result="$10,800 ÷ 100 = $108"
        />

        <LeverageComparison />

        <SubHeading>
          الفرق بين الرافعة المتاحة والرافعة الفعلية
        </SubHeading>

        <Paragraph>
          تمثل الرافعة المتاحة الحد الذي
          يسمح به الوسيط وفق شروط الحساب
          والأداة المالية، بينما تقارن
          الرافعة الفعلية قيمة التعرض
          المالي بقيمة الحساب الحالية.
        </Paragraph>

        <FormulaBox
          title="معادلة الرافعة الفعلية"
          formula="Effective Leverage = Total Notional Exposure ÷ Equity"
          result="$50,000 ÷ $5,000 = 10x"
        />

        <Paragraph>
          فإذا بلغت القيمة الاسمية للمراكز
          50,000 دولار وكانت قيمة الحساب
          5,000 دولار، فإن نسبة التعرض
          الاسمي الإجمالي إلى الإيكويتي
          تعادل عشرة أضعاف الحساب.
        </Paragraph>

        <Paragraph>
          ولا يمثل هذا الرقم وحده تقديراً
          كاملاً للخسارة المحتملة، خصوصاً
          عند وجود مراكز متعددة ذات اتجاهات
          أو علاقات ارتباط مختلفة.
        </Paragraph>

        <Paragraph>
          يمكن دراسة هذه المفاهيم باستخدام{" "}
          <ArticleLink href={LINKS.marginCalculator}>
            حاسبة الهامش
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.leverageCalculator}>
            حاسبة الرافعة المالية
          </ArticleLink>
          ، بالإضافة إلى دليل{" "}
          <ArticleLink href={LINKS.leverage}>
            مخاطر الرافعة المالية العالية
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          مخاطر المارجن كول والإغلاق الإجباري
        </SubHeading>

        <Paragraph>
          عندما تنخفض قيمة الحساب نتيجة
          الخسائر العائمة، قد يتراجع مستوى
          الهامش إلى الحدود التي يحددها
          الوسيط لإرسال تنبيه الهامش أو
          البدء في إغلاق المراكز إجبارياً.
        </Paragraph>

        <Paragraph>
          تختلف مستويات Margin Call وStop
          Out وطريقة تطبيقها بحسب المنصة
          والوسيط ونوع الحساب والجهة القانونية
          التي تقدم الخدمة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="portfolio-risk"
        eyebrow="المخاطر على مستوى الحساب"
        title="إدارة مخاطر الصفقات المفتوحة وارتباط العملات"
      >
        <Paragraph>
          لا يكفي قياس نسبة المخاطرة لكل
          صفقة بصورة منفصلة عندما يكون
          الحساب معرضاً لعدة مراكز مالية
          في الوقت نفسه.
        </Paragraph>

        <Paragraph>
          فقد تكون نسبة المخاطرة المخططة
          لكل مركز 1%، لكن وجود خمس
          صفقات مفتوحة يؤدي إلى إجمالي
          مخاطرة مخططة قدرها 5% إذا
          حسبت جميعها من القيمة نفسها
          للحساب.
        </Paragraph>

        <SubHeading>
          ما هي مخاطر ارتباط أزواج العملات؟
        </SubHeading>

        <Paragraph>
          يشير الارتباط Correlation إلى
          درجة واتجاه العلاقة بين تحركات
          الأدوات المالية خلال فترة محددة.
          وقد تتأثر عدة أزواج عملات
          بالعوامل الاقتصادية نفسها.
        </Paragraph>

        <PortfolioRiskVisual />

        <Paragraph>
          يؤدي شراء EURUSD وGBPUSD وAUDUSD
          إلى مراكز تتضمن بيع الدولار الأمريكي
          مقابل العملات الثلاث. لذلك يمكن
          أن يؤثر ارتفاع الدولار سلباً في
          هذه المراكز في الوقت نفسه،
          رغم اختلاف الأزواج.
        </Paragraph>

        <Paragraph>
          ومع ذلك، فإن الارتباط ليس ثابتاً
          وقد تتغير قوته واتجاهه مع تغير
          الظروف الاقتصادية والفترة الزمنية.
        </Paragraph>

        <SubHeading>
          الفرق بين تنويع الصفقات وتنويع المخاطر
        </SubHeading>

        <Paragraph>
          لا يعني فتح صفقات على عدد أكبر
          من الأدوات المالية بالضرورة أن
          الحساب أصبح أقل تعرضاً للمخاطر،
          لأن المراكز قد تعتمد على العملة
          أو الحدث الاقتصادي نفسه.
        </Paragraph>

        <Paragraph>
          وتختلف المخاطر بين الفوركس والذهب
          والمؤشرات. ويمكن التعرف على
          خصائص المؤشرات من خلال دليل{" "}
          <ArticleLink href={LINKS.us30}>
            تداول مؤشر داو جونز US30
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="drawdown"
        eyebrow="قياس خسائر رأس المال"
        title="ما هو التراجع في رأس المال Drawdown؟"
      >
        <Paragraph>
          يشير التراجع في رأس المال Drawdown
          إلى انخفاض قيمة الحساب من قمة
          سابقة إلى قاع لاحق، ويستخدم
          لقياس مقدار الانخفاض الذي تعرض
          له الحساب خلال فترة معينة.
        </Paragraph>

        <Paragraph>
          ويختلف التراجع عن خسارة صفقة
          منفردة لأنه يقيس الأثر التراكمي
          لحركة قيمة الحساب مقارنة
          بأعلى مستوى سابق بلغته.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب التراجع في رأس المال"
          formula="Drawdown % = (Peak − Trough) ÷ Peak × 100"
          result="($12,000 − $9,000) ÷ $12,000 = 25%"
        />

        <DrawdownVisual />

        <SubHeading>
          الفرق بين Drawdown وMaximum Drawdown
        </SubHeading>

        <Paragraph>
          يمثل التراجع مقدار الانخفاض
          خلال حركة معينة من القمة إلى
          القاع، بينما يشير Maximum
          Drawdown إلى أكبر انخفاض
          من قمة إلى قاع لاحق خلال
          الفترة التي يتم تحليلها.
        </Paragraph>

        <Paragraph>
          وقد يختلف التراجع المحسوب بناءً
          على الرصيد عن التراجع المحسوب
          بناءً على الإيكويتي، لأن الأخير
          يتضمن أثر الخسائر والأرباح
          المفتوحة.
        </Paragraph>

        <SubHeading>
          لماذا يصعب تعويض الخسائر الكبيرة؟
        </SubHeading>

        <Paragraph>
          تزداد نسبة العائد المطلوبة
          لاستعادة رأس المال كلما ارتفع
          مقدار الخسارة، لأن الأرباح
          اللاحقة تحسب من رأس المال
          المتبقي وليس من رأس المال
          الأصلي.
        </Paragraph>

        <RecoveryTable />

        <FormulaBox
          title="معادلة العائد المطلوب لتعويض الخسارة"
          formula="Recovery % = Loss % ÷ (100 − Loss %) × 100"
          result="50 ÷ 50 × 100 = 100%"
        />

        <Paragraph>
          يمكن استخدام{" "}
          <ArticleLink href={LINKS.drawdownCalculator}>
            حاسبة التراجع في رأس المال
          </ArticleLink>{" "}
          لدراسة هذا الأثر، ومقارنة
          مقدار الخسارة بالعائد اللازم
          لاستعادة المستوى السابق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="losing-streaks"
        eyebrow="تأثير الخسائر التراكمية"
        title="تأثير الخسائر المتتالية على حساب التداول"
      >
        <Paragraph>
          قد تمر استراتيجيات التداول
          بفترات تتكرر خلالها الصفقات
          الخاسرة، حتى إن أظهرت نتائجها
          السابقة أداءً إيجابياً.
        </Paragraph>

        <Paragraph>
          ويختلف تأثير الخسائر المتتالية
          على الحساب اختلافاً واضحاً
          بحسب نسبة المخاطرة المستخدمة
          وطريقة تحديد حجم الصفقة.
        </Paragraph>

        <LosingStreakChart />

        <SubHeading>
          المخاطرة الثابتة نقدياً والمخاطرة النسبية
        </SubHeading>

        <Paragraph>
          تعتمد بعض طرق إدارة رأس المال
          على تخصيص مبلغ نقدي ثابت لكل
          صفقة، بينما تعتمد طرق أخرى
          على إعادة حساب النسبة من
          قيمة الحساب بعد كل تغير.
        </Paragraph>

        <Paragraph>
          فعند خسارة الحساب، تؤدي طريقة
          النسبة المتغيرة إلى انخفاض
          مبلغ المخاطرة الحسابي للصفقة
          التالية، في حين قد يصبح
          المبلغ النقدي الثابت نسبة
          متزايدة من رأس المال المتبقي.
        </Paragraph>

        <DataTable
          headers={[
            "طريقة المخاطرة",
            "بعد 10 خسائر",
            "نسبة التراجع",
          ]}
          rows={[
            [
              "$100 ثابتة",
              "$9,000",
              "10.00%",
            ],
            [
              "1% من الرصيد المتبقي",
              "$9,043.82",
              "9.56%",
            ],
            [
              "2% من الرصيد المتبقي",
              "$8,170.73",
              "18.29%",
            ],
            [
              "5% من الرصيد المتبقي",
              "$5,987.37",
              "40.13%",
            ],
          ]}
        />

        <Paragraph>
          تفترض هذه الأرقام حساباً أولياً
          بقيمة 10,000 دولار وخسارة
          كل مبلغ مخاطرة مخطط بالكامل،
          دون تكاليف أو إيداعات أو سحوبات.
        </Paragraph>

        <SubHeading>
          هل يمكن أن تحدث خسائر متتالية رغم ارتفاع نسبة النجاح؟
        </SubHeading>

        <Paragraph>
          نعم، لا تحدد نسبة الصفقات
          الرابحة ترتيب النتائج، وقد
          تأتي الخسائر متجمعة خلال
          فترة معينة.
        </Paragraph>

        <Paragraph>
          وتعتمد فرص التعرض لسلسلة
          خسائر على عدد الصفقات ونسبة
          النجاح واستقلال النتائج ومدى
          تغير ظروف السوق. لذلك لا
          يمكن اعتبار النتائج التاريخية
          ضماناً لعدم حدوث تراجع أكبر
          مستقبلاً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="money-management-plan"
        eyebrow="بناء خطة التداول"
        title="كيفية إعداد خطة إدارة المخاطر ورأس المال"
      >
        <Paragraph>
          تتمثل وظيفة خطة إدارة رأس المال
          في تحويل المفاهيم الحسابية إلى
          مجموعة قواعد واضحة يمكن
          مراجعتها وقياس نتائجها.
        </Paragraph>

        <Paragraph>
          وتتضمن الخطة عادة قواعد تتعلق
          بمقدار المخاطرة لكل صفقة
          وإجمالي المراكز المفتوحة
          والحدود الزمنية للخسائر
          ومواصفات الدخول والخروج.
        </Paragraph>

        <TradingPlanChecklist />

        <SubHeading>
          نموذج افتراضي لخطة إدارة رأس المال
        </SubHeading>

        <Panel
          title="مثال لخطة مخاطر افتراضية"
          icon={<ShieldCheck size={22} />}
          footnote="النموذج لأغراض شرح طريقة كتابة الخطة، ولا يمثل نسباً موصى بها أو حدوداً آمنة لجميع المتداولين."
        >
          <DataTable
            headers={[
              "عنصر الخطة",
              "الحد الافتراضي",
              "القيمة الأولية",
            ]}
            rows={[
              [
                "رأس المال المخصص",
                "100%",
                "$10,000",
              ],
              [
                "مخاطرة الصفقة الواحدة",
                "0.5%",
                "$50",
              ],
              [
                "إجمالي المخاطر المفتوحة",
                "1.5%",
                "$150",
              ],
              [
                "حد الخسارة اليومي",
                "1%",
                "$100",
              ],
              [
                "حد الخسارة الأسبوعي",
                "3%",
                "$300",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          في هذا النموذج تستخدم قيمة الحساب
          في بداية الفترة المرجعية كأساس
          لحساب الحدود. ويمكن تعديل القواعد
          بصورة مختلفة بحسب الطريقة
          المستخدمة في إدارة المخاطر.
        </Paragraph>

        <Paragraph>
          ولا تمثل الحدود اليومية أو
          الأسبوعية أوامر مضمونة
          لوقف الخسارة؛ إذ يجب أن تشمل
          الخطة أثر المراكز المفتوحة
          واحتمال التنفيذ عند أسعار
          مختلفة.
        </Paragraph>

        <SubHeading>
          استخدام سجل التداول لتقييم المخاطر
        </SubHeading>

        <Paragraph>
          يساعد سجل التداول Trading Journal
          على مقارنة المخاطرة التي كانت
          مخططة قبل فتح الصفقة مع الخسارة
          أو الربح الفعلي بعد إغلاقها.
        </Paragraph>

        <DataTable
          headers={[
            "البيان المسجل",
            "الغرض",
          ]}
          rows={[
            [
              "الأداة المالية وحجم المركز",
              "قياس التعرض المالي",
            ],
            [
              "سعر الدخول ووقف الخسارة",
              "تقدير المخاطرة السعرية",
            ],
            [
              "الربح أو الخسارة الفعلية",
              "قياس نتائج التداول",
            ],
            [
              "السبريد والعمولات",
              "تقييم تكاليف التنفيذ",
            ],
            [
              "النتيجة بوحدة R",
              "مقارنة الصفقات",
            ],
            [
              "ملاحظات الالتزام بالخطة",
              "مراجعة القرارات السلوكية",
            ],
          ]}
        />

        <Paragraph>
          ولا ينبغي الخلط بين وجود خطة
          لإدارة المخاطر ووجود أفضلية
          إحصائية مثبتة لاستراتيجية
          التداول. فإدارة حجم المراكز
          وحدها لا تضمن ربحية النظام.
        </Paragraph>

        <Paragraph>
          يمكن دراسة طرق التحليل من خلال
          قسم{" "}
          <ArticleLink href={LINKS.strategies}>
            استراتيجيات التداول
          </ArticleLink>{" "}
          وشروحات{" "}
          <ArticleLink href={LINKS.macd}>
            مؤشر MACD
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.divergence}>
            الدايفرجنس
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي
          </ArticleLink>
          .
        </Paragraph>

        <RiskManagementTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="الأخطاء المالية والسلوكية"
        title="أهم أخطاء إدارة رأس المال في الفوركس"
      >
        <Paragraph>
          قد تنشأ خسائر كبيرة ليس بسبب
          ضعف التحليل الفني وحده، وإنما
          نتيجة اختلاف حجم المخاطر الفعلية
          عن المخاطر التي كان المتداول
          يتوقعها قبل فتح المركز.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          مخاطر استراتيجية المضاعفات Martingale
        </SubHeading>

        <Paragraph>
          تقوم فكرة المارتينجال في صورتها
          التقليدية على زيادة حجم المخاطرة
          بعد الخسائر المتتالية، بهدف
          استعادة الخسائر السابقة عند
          تحقق نتيجة رابحة.
        </Paragraph>

        <Paragraph>
          وينشأ خطر هذه الطريقة من النمو
          المتسارع لحجم المخاطرة عندما
          تستمر سلسلة الخسائر.
        </Paragraph>

        <Panel
          title="نمو المخاطرة عند مضاعفتها بعد الخسائر"
          icon={<AlertTriangle size={22} />}
          footnote="مثال رياضي يبدأ بمخاطرة 10 دولارات ويضاعفها بعد كل خسارة، دون احتساب تكاليف التداول أو قيود الهامش."
        >
          <DataTable
            headers={[
              "عدد الصفقات الخاسرة",
              "الخسارة التراكمية",
              "مخاطرة الصفقة التالية",
            ]}
            rows={[
              ["1", "$10", "$20"],
              ["2", "$30", "$40"],
              ["3", "$70", "$80"],
              ["4", "$150", "$160"],
              ["5", "$310", "$320"],
              ["6", "$630", "$640"],
              [
                "7",
                <Numeric key="loss" tone="red">
                  $1,270
                </Numeric>,
                <Numeric key="next" tone="red">
                  $1,280
                </Numeric>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يوضح المثال كيف يمكن أن ترتفع
          الخسائر والمخاطرة المطلوبة
          بصورة أسية خلال عدد محدود من
          النتائج السلبية، وقد تنفد
          الأموال أو القدرة على فتح
          المراكز قبل حدوث صفقة رابحة.
        </Paragraph>

        <SubHeading>
          تجاهل شروط حساب التداول
        </SubHeading>

        <Paragraph>
          تختلف فروق الأسعار والعمولات
          ومتطلبات الهامش وأحجام العقود
          والحدود الدنيا للصفقات من
          حساب تداول إلى آخر.
        </Paragraph>

        <Paragraph>
          لذلك فإن الحساب النظري
          للمخاطرة يحتاج إلى التوافق
          مع مواصفات الحساب الفعلية،
          ويمكن مقارنة هذه المواصفات
          من خلال{" "}
          <ArticleLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="إدارة المخاطر ليست وسيلة لضمان الربح"
          tone="amber"
        >
          قد تؤدي استراتيجيات التداول الخاسرة
          إلى استنزاف رأس المال حتى عند
          استخدام نسب مخاطرة محدودة.
          كما قد تتجاوز الخسائر الفعلية
          المستويات المخططة نتيجة ظروف
          السوق والتنفيذ والرافعة المالية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول إدارة المخاطر ورأس المال في الفوركس"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:rounded-2xl">
          <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
            <CheckCircle2
              size={22}
              className="shrink-0 text-[#e1b95c]"
            />

            <h3 className="!m-0 !text-[14px] font-black !text-white sm:!text-[17px]">
              خلاصة إدارة المخاطر ورأس المال
            </h3>
          </div>

          <div className="space-y-4 p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              تعتمد إدارة المخاطر ورأس المال
              في الفوركس على فهم الخسائر
              المحتملة، وتحديد التعرض المالي
              وحساب حجم الصفقات وفق قواعد
              واضحة وقابلة للمراجعة.
            </p>

            <p className="!m-0">
              ويختلف مبلغ المخاطرة عن
              الهامش المحجوز وعن القيمة
              الاسمية للصفقة، بينما تحدد
              خصائص الأدوات المالية وحجم
              المركز وحركة السعر مقدار
              الأثر المالي الفعلي.
            </p>

            <p className="!m-0">
              كما تساعد دراسة نسبة العائد
              إلى المخاطرة والتوقع الرياضي
              والتراجع في رأس المال على
              تقييم أداء استراتيجيات التداول
              بصورة أشمل من مجرد متابعة
              عدد الصفقات الرابحة.
            </p>

            <p className="!m-0">
              وتظل جميع نتائج التداول
              مرتبطة بالمخاطر وظروف السوق
              والتنفيذ، ولا تضمن أي طريقة
              لإدارة رأس المال تجنب الخسائر
              أو تحقيق الأرباح.
            </p>
          </div>
        </div>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى تعليمياً
          ومعلوماتياً حول الأسواق المالية
          وإدارة المخاطر، ولا يقدم توصيات
          استثمارية شخصية أو ضمانات بشأن
          نتائج التداول.

          جميع النسب والأسعار والأمثلة
          والرسومات والحسابات الواردة
          في هذه المقالة افتراضية
          ولأغراض تعليمية.

          ينطوي تداول الفوركس وعقود
          الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة
          قد تؤدي إلى خسارة جزء من
          رأس المال أو كامل المبلغ
          المستثمر، وقد تتجاوز الخسائر
          الإيداع الأولي في ظروف وحسابات
          معينة بحسب الحماية المطبقة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}