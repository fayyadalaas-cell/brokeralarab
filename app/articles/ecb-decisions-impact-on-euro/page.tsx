import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Star } from "lucide-react";

import {
  ArrowLeft,
  Activity,
  Landmark,
  TrendingUp,
  TrendingDown,
  Scale,
  Clock3,
  CalendarDays,
  BarChart3,
  Globe2,
  BookOpen,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Target,
  ShieldCheck,
  Layers3,
  MessageSquare,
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

const SLUG = "ecb-decisions-impact-on-euro";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "تأثير قرارات البنك المركزي الأوروبي على اليورو",

  shortTitle: "قرارات المركزي الأوروبي واليورو",

  seoTitle: "تأثير قرارات البنك المركزي الأوروبي على اليورو",

  description:
    "تعرف على تأثير قرارات البنك المركزي الأوروبي ECB وأسعار الفائدة والسياسة النقدية على سعر اليورو مقابل الدولار، وكيف تؤثر توقعات الأسواق والمؤتمرات الصحفية على حركة العملة الأوروبية، مع أمثلة تاريخية وسيناريوهات عملية.",

  subcategory: CATEGORY,

  articleType: "تحليل اقتصادي",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "تأثير قرارات البنك المركزي الأوروبي وأسعار الفائدة على حركة اليورو مقابل الدولار في الأسواق المالية",

  heroCaption:
    "تتأثر قيمة اليورو بقرارات السياسة النقدية الأوروبية وتوقعات أسعار الفائدة مقارنة بالاقتصادات الرئيسية الأخرى.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  eurusd: "/articles/how-to-trade-eurusd",

  euroForecast: "/articles/eur-usd-forecast-2027",

  dollarForecast: "/articles/us-dollar-forecast-2027",

  dxy: "/articles/us-dollar-index-dxy",

  economicCalendar: "/tools/economic-calendar",

  interestRates: "/interest-rates",

  fundamental: "/articles/what-is-fundamental-analysis",

  technical: "/articles/what-is-technical-analysis",

  risk: "/articles/forex-risk-money-management",

  slippage: "/articles/forex-slippage",

  spreadTypes: "/articles/fixed-vs-variable-spread",

  priceGaps: "/articles/price-gaps-trading",

  swap: "/articles/forex-swap-fees-calculation",

  leverage: "/articles/high-leverage-trading-risks",

  london: "/articles/london-forex-session",

  newYork: "/articles/new-york-forex-session",

  marketHours: "/tools/market-hours",

  technicalSnapshot: "/technical-analysis",

  riskCalculator: "/tools/risk-calculator",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "البنك المركزي الأوروبي ECB – السجل التاريخي لأسعار الفائدة الرئيسية",

    url:
      "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html",
  },
  {
    title:
      "رويترز – استجابة الأسواق لقرار خفض الفائدة الأوروبية في يونيو 2024",

    url:
      "https://www.reuters.com/markets/global-markets-wrapup-1-2024-06-06/",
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
    "البنك المركزي الأوروبي",
    "ECB",
    "اليورو",
    "أسعار الفائدة",
    "السياسة النقدية",
    "اليورو مقابل الدولار",
    "EUR/USD",
    "الاقتصاد الأوروبي",
  ],

  keywords: [
    "تأثير قرارات البنك المركزي الأوروبي على اليورو",
    "تأثير الفائدة الأوروبية على اليورو",
    "قرارات البنك المركزي الأوروبي",
    "رفع الفائدة الأوروبية",
    "خفض الفائدة الأوروبية",
    "تأثير أسعار الفائدة على العملات",
    "اجتماعات البنك المركزي الأوروبي",
    "تأثير المركزي الأوروبي على اليورو دولار",
    "السياسة النقدية الأوروبية",
    "سعر الفائدة على اليورو",
    "ECB Interest Rate Decision",
    "ECB Impact on Euro",
  ],

  about: [
    {
  "@type": "Organization",
  name: "European Central Bank",
},
    {
      "@type": "Thing",
      name: "Euro",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Interest Rates",
    },
    {
      "@type": "Thing",
      name: "EUR/USD",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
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
    id: "what-is-ecb",
    label: "ما هو البنك المركزي الأوروبي؟",
  },
  {
    id: "ecb-interest-rates",
    label: "أسعار الفائدة الأوروبية الثلاثة",
  },
  {
    id: "impact-on-euro",
    label: "كيف تؤثر قرارات المركزي على اليورو؟",
  },
  {
    id: "rate-scenarios",
    label: "تأثير رفع الفائدة وخفضها وتثبيتها",
  },
  {
    id: "market-expectations",
    label: "توقعات الأسواق ومفاجآت الفائدة",
  },
  {
    id: "hawkish-dovish",
    label: "السياسة المتشددة والتيسيرية",
  },
  {
    id: "ecb-vs-fed",
    label: "الفيدرالي والمركزي الأوروبي",
  },
  {
    id: "economic-indicators",
    label: "المؤشرات المؤثرة على قرارات البنك",
  },
  {
    id: "press-conference",
    label: "أهمية المؤتمر الصحفي",
  },
  {
    id: "qe-qt",
    label: "التيسير والتشديد الكمي",
  },
  {
    id: "currency-pairs",
    label: "التأثير على أزواج اليورو",
  },
  {
    id: "historical-examples",
    label: "أمثلة تاريخية حقيقية",
  },
  {
    id: "ecb-meetings",
    label: "كيفية متابعة اجتماعات البنك",
  },
  {
    id: "common-mistakes",
    label: "أخطاء التداول وقت القرارات",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   SHARED ARTICLE COMPONENTS
========================================================= */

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
      className="font-bold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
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
      className={`inline-block whitespace-nowrap font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </span>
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
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-sm font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-600 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="rtl"
          className="!m-0 w-full border-collapse text-[14px] leading-7 lg:text-[15px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-black text-[#102747] ${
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
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-slate-200 px-4 py-4 align-middle last:border-l-0 ${
                      cellIndex === 0
                        ? "text-right font-bold text-[#102747]"
                        : "text-center text-slate-700"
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

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`p-3.5 ${
              rowIndex % 2 === 0
                ? "bg-white"
                : "bg-slate-50"
            }`}
          >
            <div className="mb-2.5 text-sm font-black text-[#102747]">
              {row[0]}
            </div>

            <div className="grid gap-2">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="w-[38%] shrink-0 text-[12px] font-semibold leading-6 text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <div className="min-w-0 flex-1 text-left text-[13px] leading-6 text-slate-700">
                    {cell}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="!my-4 !list-none space-y-3 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   QUICK OVERVIEW
========================================================= */

function ECBOverview() {
  const cards = [
    {
      label: "الهدف الرئيسي",
      value: "2%",
      description: "التضخم على المدى المتوسط",
      icon: Target,
    },
    {
      label: "أدوات الفائدة",
      value: "3",
      description: "أسعار فائدة رئيسية",
      icon: Landmark,
    },
    {
      label: "اجتماعات السياسة النقدية",
      value: "6 أسابيع",
      description: "الدورية المعتادة للاجتماعات",
      icon: CalendarDays,
    },
    {
      label: "أبرز أزواج العملات",
      value: "EUR/USD",
      description: "اليورو مقابل الدولار",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="البنك المركزي الأوروبي في لمحة"
      icon={<Landmark size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-4 text-center sm:p-5"
            >
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">
                <Icon size={21} />
              </div>

              <div className="text-[11px] font-semibold leading-5 text-slate-500 sm:text-[13px]">
                {item.label}
              </div>

              <div className="my-2 text-lg font-black text-[#102747] sm:text-2xl">
                <bdi>{item.value}</bdi>
              </div>

              <div className="text-[11px] leading-5 text-slate-600 sm:text-[13px]">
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
   THREE ECB POLICY RATES
========================================================= */

function ECBRates() {
  const rates = [
    {
      english: "Deposit Facility Rate",
      title: "سعر الفائدة على تسهيلات الإيداع",
      description:
        "الفائدة التي تحصل عليها البنوك عند إيداع الأموال لليلة واحدة لدى نظام اليورو.",
      importance:
        "الأداة الرئيسية لتوجيه موقف السياسة النقدية وأسعار الفائدة قصيرة الأجل.",
      color: "border-blue-200 bg-blue-50",
      icon: Landmark,
    },
    {
      english: "Main Refinancing Operations",
      title: "سعر عمليات إعادة التمويل الرئيسية",
      description:
        "سعر الفائدة المرتبط بعمليات التمويل الرئيسية التي يوفرها نظام اليورو للبنوك مقابل ضمانات مؤهلة.",
      importance:
        "يساعد على تحديد تكلفة التمويل المصرفي والسيولة المتاحة.",
      color: "border-slate-200 bg-white",
      icon: Scale,
    },
    {
      english: "Marginal Lending Facility",
      title: "سعر تسهيلات الإقراض الهامشي",
      description:
        "الفائدة التي تدفعها البنوك عند الحصول على سيولة لليلة واحدة من نظام اليورو.",
      importance:
        "يشكل عادة الحد الأعلى لممر أسعار الفائدة لليلة واحدة.",
      color: "border-slate-200 bg-white",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="أسعار الفائدة الرئيسية للبنك المركزي الأوروبي"
      icon={<Landmark size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {rates.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.english}
              className={`rounded-xl border p-4 sm:p-5 ${item.color}`}
            >
              
              <div className="flex items-center gap-3">
                <Icon
                  size={23}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="min-w-0 flex-1 text-[15px] font-bold leading-6 text-[#102747] sm:text-base sm:leading-7">
                  {item.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-1 text-right text-[11px] font-semibold text-slate-500 sm:text-xs"
              >
                {item.english}
              </div>

              <p className="!my-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.description}
              </p>

              <div className="rounded-lg border border-slate-200 bg-white p-3 text-[12px] leading-6 text-[#102747] sm:text-[13px]">
                {item.importance}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MONETARY POLICY TRANSMISSION
========================================================= */

function TransmissionFlow() {
  const steps = [
    {
      title: "قرار المركزي الأوروبي",
      description:
        "الفائدة والتوجيهات المستقبلية",
    },
    {
      title: "توقعات المستثمرين",
      description:
        "إعادة تقييم مسار الفائدة",
    },
    {
      title: "عوائد الأصول",
      description:
        "تغير عائد السندات والتمويل",
    },
    {
      title: "تدفقات رؤوس الأموال",
      description:
        "تغير الطلب النسبي على اليورو",
    },
    {
      title: "سعر صرف اليورو",
      description:
        "استجابة سوق العملات",
    },
  ];

  return (
    <Panel
      title="كيف تنتقل قرارات السياسة النقدية إلى سعر اليورو؟"
      icon={<Activity size={22} />}
      footnote="مخطط مبسط للانتقال المحتمل للتأثير. تتداخل هذه القنوات وقد تتغير استجابة السوق بحسب الظروف الاقتصادية."
    >
      <div className="grid gap-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`relative rounded-xl border p-4 text-center ${
              index === steps.length - 1
                ? "border-blue-200 bg-[#edf5fd]"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#102747] text-xs font-black text-white">
              {index + 1}
            </div>

            <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-sm">
              {step.title}
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-600">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RATE DECISION SCENARIOS
========================================================= */

function RateScenarios() {
  return (
    <Panel
      title="تأثير قرارات الفائدة الأوروبية على اليورو"
      icon={<Scale size={22} />}
      footnote="هذه استجابات محتملة وليست قواعد ثابتة، وتفترض عدم وجود عوامل أخرى تغير اتجاه السوق."
    >
      <DataTable
        headers={[
          "القرار",
          "التوقعات",
          "التأثير المحتمل على اليورو",
        ]}
        rows={[
          [
            "رفع الفائدة",
            "أعلى من المتوقع",
            <span className="font-bold text-emerald-700">
              دعم اليورو
            </span>,
          ],
          [
            "رفع الفائدة",
            "مطابق للتوقعات",
            "تأثير محدود أو متباين",
          ],
          [
            "رفع الفائدة",
            "أقل من المتوقع",
            <span className="font-bold text-red-600">
              قد يتراجع اليورو
            </span>,
          ],
          [
            "خفض الفائدة",
            "أكبر من المتوقع",
            <span className="font-bold text-red-600">
              ضغط على اليورو
            </span>,
          ],
          [
            "خفض الفائدة",
            "أقل من المتوقع",
            <span className="font-bold text-emerald-700">
              قد يرتفع اليورو
            </span>,
          ],
          [
            "تثبيت الفائدة",
            "تلميحات متشددة",
            <span className="font-bold text-emerald-700">
              دعم محتمل لليورو
            </span>,
          ],
          [
            "تثبيت الفائدة",
            "تلميحات تيسيرية",
            <span className="font-bold text-red-600">
              ضعف محتمل لليورو
            </span>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   EXPECTATIONS VS ACTUAL DECISION
========================================================= */

function SurpriseExamples() {
  const cards = [
    {
      title: "رفع أقل من المتوقع",
      expected: "+50 bp",
      actual: "+25 bp",
      surprise: "-25 bp",

      result:
        "قد يهبط اليورو رغم رفع الفائدة، لأن القرار أقل تشدداً مما توقعته السوق.",

      positive: false,
    },
    {
      title: "خفض أقل من المتوقع",
      expected: "-50 bp",
      actual: "-25 bp",
      surprise: "+25 bp",

      result:
        "قد يرتفع اليورو رغم خفض الفائدة، لأن القرار أقل تيسيراً مما توقعته السوق.",

      positive: true,
    },
  ];

  return (
    <Panel
      title="لماذا تختلف استجابة اليورو عن اتجاه قرار الفائدة؟"
      icon={<BarChart3 size={22} />}
      footnote="أمثلة تعليمية افتراضية. تعادل 25 نقطة أساس ربع نقطة مئوية."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {cards.map((item) => (
          <div
            key={item.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3.5">
              {item.positive ? (
                <TrendingUp
                  size={20}
                  className="text-emerald-600"
                />
              ) : (
                <TrendingDown
                  size={20}
                  className="text-red-600"
                />
              )}

              <div className="text-sm font-black text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="p-3.5 sm:p-5">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-slate-100 p-3 text-center">
                  <div className="text-[12px] text-slate-500">
                    توقعات السوق
                  </div>

                  <div className="mt-2 text-lg sm:text-xl">
                    <NumberValue>
                      {item.expected}
                    </NumberValue>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 p-3 text-center">
                  <div className="text-[12px] text-slate-500">
                    القرار الفعلي
                  </div>

                  <div className="mt-2 text-lg sm:text-xl">
                    <NumberValue color="blue">
                      {item.actual}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div
                className={`mt-3 rounded-lg p-3 text-center ${
                  item.positive
                    ? "bg-emerald-50"
                    : "bg-red-50"
                }`}
              >
                <div className="text-xs font-semibold text-slate-600">
                  مفاجأة القرار
                </div>

                <div className="mt-1 text-xl">
                  <NumberValue
                    color={item.positive ? "green" : "red"}
                  >
                    {item.surprise}
                  </NumberValue>
                </div>
              </div>

              <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.result}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ILLUSTRATIVE MARKET REACTION CHART
========================================================= */

function ReactionChart() {
  return (
    <Panel
      title="كيف يمكن أن ينعكس اتجاه اليورو خلال المؤتمر الصحفي؟"
      icon={<Activity size={22} />}
      footnote="رسم تعليمي افتراضي يوضح تغير التوقعات خلال يوم الاجتماع، ولا يمثل بيانات تداول تاريخية أو أسعاراً فعلية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 text-sm font-bold text-[#102747] sm:text-base">
          حركة افتراضية لزوج EUR/USD
        </div>

        <svg
          viewBox="0 0 640 265"
          className="block h-auto w-full"
          direction="ltr"
          role="img"
          aria-label="ارتفاع افتراضي لليورو بعد صدور القرار ثم تراجعه عقب المؤتمر الصحفي"
        >
          <rect
            x="1"
            y="1"
            width="638"
            height="263"
            rx="12"
            fill="#f4f7fa"
          />

          {[35, 80, 125, 170, 215].map((y) => (
            <line
              key={y}
              x1="25"
              y1={y}
              x2="615"
              y2={y}
              stroke="#dce5ed"
              strokeWidth="1"
            />
          ))}

          {[210, 405].map((x) => (
            <line
              key={x}
              x1={x}
              y1="20"
              x2={x}
              y2="238"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />
          ))}

          <line
            x1="25"
            y1="155"
            x2="615"
            y2="155"
            stroke="#b1c1d0"
            strokeDasharray="4 5"
          />

          <polyline
            points="30,165 60,151 90,160 120,147 150,154 180,145 210,135 225,78 250,48 275,70 300,41 330,58 360,49 390,70 405,82 430,134 455,166 480,150 510,200 535,189 565,215 610,202"
            fill="none"
            stroke="#176ac8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="225"
            cy="78"
            r="7"
            fill="#059669"
            stroke="white"
            strokeWidth="3"
          />

          <circle
            cx="455"
            cy="166"
            r="7"
            fill="#dc2626"
            stroke="white"
            strokeWidth="3"
          />
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-3">
          <div className="rounded-lg bg-red-50 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-black text-red-700 sm:text-sm">
              المؤتمر الصحفي
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              تراجع التوقعات
            </div>
          </div>

          <div className="rounded-lg bg-emerald-50 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-black text-emerald-700 sm:text-sm">
              صدور القرار
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              ارتفاع أولي
            </div>
          </div>

          <div className="rounded-lg bg-slate-100 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-black text-slate-700 sm:text-sm">
              قبل الاجتماع
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              ترقب الأسواق
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HAWKISH VS DOVISH
========================================================= */

function PolicyComparison() {
  return (
    <Panel
      title="مقارنة السياسة النقدية المتشددة والتيسيرية"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <TrendingUp size={22} />

            <div className="font-black">
              السياسة المتشددة
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-xs font-semibold text-slate-500"
          >
            Hawkish Monetary Policy
          </div>

          <BulletList
            items={[
              "تركيز أكبر على احتواء التضخم.",
              "احتمال رفع الفائدة أو إبقائها مرتفعة.",
              "تقليص التحفيز النقدي.",
              "احتمال ارتفاع توقعات عوائد الأصول الأوروبية.",
            ]}
          />

          <div className="rounded-lg bg-emerald-50 p-3 text-center text-sm font-bold text-emerald-700">
            دعم محتمل لليورو
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-red-600">
            <TrendingDown size={22} />

            <div className="font-black">
              السياسة التيسيرية
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-xs font-semibold text-slate-500"
          >
            Dovish Monetary Policy
          </div>

          <BulletList
            items={[
              "اهتمام أكبر بمخاطر ضعف النمو.",
              "احتمال خفض أسعار الفائدة.",
              "إمكانية توسيع التحفيز النقدي.",
              "احتمال تراجع توقعات عوائد الأصول الأوروبية.",
            ]}
          />

          <div className="rounded-lg bg-red-50 p-3 text-center text-sm font-bold text-red-700">
            ضغط محتمل على اليورو
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INTEREST RATE DIFFERENTIAL
========================================================= */

function RateDifferential() {
  const scenarios = [
    {
      label: "قبل التغيير",
      european: 3,
      american: 4.5,
      difference: "-1.50%",
    },
    {
      label: "بعد خفض الفائدة الأمريكية",
      european: 3,
      american: 3.5,
      difference: "-0.50%",
    },
  ];

  return (
    <Panel
      title="مثال على تضييق فارق الفائدة بين أوروبا وأمريكا"
      icon={<BarChart3 size={22} />}
      footnote="قيم افتراضية لأغراض الشرح فقط. لا تمثل أسعار الفائدة الحالية. لا تكفي الفائدة الاسمية وحدها لتوقع اتجاه العملات."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="mb-5 text-center text-sm font-black text-[#102747] sm:text-base">
              {item.label}
            </div>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                    الفائدة الأوروبية
                  </span>

                  <NumberValue color="blue">
                    {item.european.toFixed(2)}%
                  </NumberValue>
                </div>

                <div
                  dir="ltr"
                  className="h-4 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full bg-[#176ac8]"
                    style={{
                      width: `${(item.european / 5) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                    الفائدة الأمريكية
                  </span>

                  <NumberValue>
                    {item.american.toFixed(2)}%
                  </NumberValue>
                </div>

                <div
                  dir="ltr"
                  className="h-4 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full bg-[#102747]"
                    style={{
                      width: `${(item.american / 5) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-center">
              <div className="text-xs text-slate-600">
                الفارق الأوروبي ناقص الأمريكي
              </div>

              <div className="mt-2 text-xl">
                <NumberValue color="blue">
                  {item.difference}
                </NumberValue>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC INDICATORS
========================================================= */

function EconomicIndicators() {
  return (
    <Panel
      title="أهم المؤشرات التي تراقبها الأسواق قبل قرارات المركزي الأوروبي"
      icon={<BarChart3 size={22} />}
    >
      <DataTable
        headers={[
          "المؤشر الاقتصادي",
          "ماذا يقيس؟",
          "أهميته للسياسة النقدية",
        ]}
        rows={[
          [
            "التضخم المنسق HICP",
            "التغير في أسعار السلع والخدمات",
            "متابعة استقرار الأسعار",
          ],
          [
            "التضخم الأساسي",
            "الضغوط السعرية دون بعض المكونات المتقلبة",
            "فهم استمرار التضخم",
          ],
          [
            "نمو الأجور",
            "التغير في أجور العاملين",
            "تقييم ضغوط تكاليف الإنتاج والخدمات",
          ],
          [
            "الناتج المحلي GDP",
            "النمو أو الانكماش الاقتصادي",
            "تقييم قوة النشاط الاقتصادي",
          ],
          [
            "مؤشرات PMI",
            "نشاط التصنيع والخدمات",
            "إشارات مبكرة حول اتجاه الاقتصاد",
          ],
          [
            "معدل البطالة",
            "أوضاع سوق العمل",
            "تقييم قوة الطلب والإنفاق",
          ],
          [
            "توقعات التضخم",
            "المسار المتوقع للأسعار",
            "تقييم مخاطر التضخم المستقبلية",
          ],
          [
            "بيانات الإقراض",
            "الائتمان المصرفي وشروط التمويل",
            "قياس انتقال السياسة النقدية",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ECB ANNOUNCEMENT TIMELINE
========================================================= */

function AnnouncementTimeline() {
  const items = [
    {
      title: "قبل الاجتماع",
      time: "توقعات السوق",
      detail:
        "متابعة البيانات الاقتصادية والتسعير المتوقع للفائدة.",
      icon: CalendarDays,
    },
    {
      title: "صدور القرار",
      clock: "14:15",
      detail:
        "الإعلان عن أسعار الفائدة وقرارات السياسة النقدية.",
      icon: Landmark,
    },
    {
      title: "المؤتمر الصحفي",
      clock: "14:45",
      detail:
        "شرح القرار والتوجيهات المستقبلية والإجابة عن الأسئلة.",
      icon: MessageSquare,
    },
    {
      title: "بعد الاجتماع",
      time: "إعادة التسعير",
      detail:
        "إعادة تقييم مسار الفائدة واستيعاب المعلومات الجديدة.",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="المراحل الرئيسية ليوم اجتماع البنك المركزي الأوروبي"
      icon={<Clock3 size={22} />}
      footnote="الساعات بتوقيت فرانكفورت المحلي، وفق الجدول المعتاد. قد تختلف المواعيد الاستثنائية، كما تتغير الساعة المقابلة في الدول الأخرى حسب التوقيت الصيفي."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="text-[13px] font-black text-[#102747] sm:text-base">
                {item.title}
              </div>

              <div className="my-2.5 text-[14px] font-black text-[#176ac8] sm:text-lg">
                {item.clock ? (
                  <bdi dir="ltr">{item.clock}</bdi>
                ) : (
                  item.time
                )}
              </div>

              <div className="text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {item.detail}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   QE AND QT
========================================================= */

function BalanceSheetComparison() {
  return (
    <Panel
      title="الفرق بين التيسير الكمي والتشديد الكمي"
      icon={<Layers3 size={22} />}
      footnote="يعتمد التأثير النهائي على حجم البرنامج وتوقعات المستثمرين والظروف الاقتصادية والسياسات النقدية في الاقتصادات الأخرى."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-base font-black text-[#102747]">
            التيسير الكمي QE
          </div>

          <div className="mt-3 rounded-xl bg-blue-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-600">
              ميزانية البنك المركزي
            </div>

            <div
              dir="ltr"
              className="mt-4 flex justify-center gap-2"
            >
              {[30, 45, 65, 90].map((height, index) => (
                <div
                  key={index}
                  className="flex h-24 w-10 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-[#176ac8]"
                    style={{ height }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 text-sm font-bold text-[#176ac8]">
              توسع الميزانية
            </div>
          </div>

          <BulletList
            items={[
              "شراء السندات والأصول المؤهلة.",
              "زيادة احتياطيات الجهاز المصرفي.",
              "احتمال خفض عوائد السندات طويلة الأجل.",
              "ضغط محتمل على العملة.",
            ]}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-base font-black text-[#102747]">
            التشديد الكمي QT
          </div>

          <div className="mt-3 rounded-xl bg-slate-100 p-4 text-center">
            <div className="text-xs font-semibold text-slate-600">
              ميزانية البنك المركزي
            </div>

            <div
              dir="ltr"
              className="mt-4 flex justify-center gap-2"
            >
              {[90, 65, 45, 30].map((height, index) => (
                <div
                  key={index}
                  className="flex h-24 w-10 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-[#102747]"
                    style={{ height }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 text-sm font-bold text-[#102747]">
              تقلص الميزانية
            </div>
          </div>

          <BulletList
            items={[
              "تقليص محفظة الأصول بمرور الوقت.",
              "انخفاض السيولة أو الاحتياطيات مقارنة بالتيسير.",
              "احتمال ارتفاع عوائد السندات.",
              "دعم محتمل للعملة مع وجود استثناءات.",
            ]}
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EURO CURRENCY PAIRS
========================================================= */

function EuroPairs() {
  const pairs = [
    {
      pair: "EUR/USD",
      title: "اليورو مقابل الدولار",
      central: "الفيدرالي الأمريكي",
      description:
        "يتأثر بالفارق بين توقعات الفائدة الأوروبية والأمريكية.",
    },
    {
      pair: "EUR/GBP",
      title: "اليورو مقابل الجنيه الإسترليني",
      central: "بنك إنجلترا",
      description:
        "يتأثر باختلاف السياسة النقدية الأوروبية والبريطانية.",
    },
    {
      pair: "EUR/JPY",
      title: "اليورو مقابل الين الياباني",
      central: "بنك اليابان",
      description:
        "يتأثر بفوارق العائد وشهية المخاطرة وتغير مراكز التمويل.",
    },
    {
      pair: "EUR/CHF",
      title: "اليورو مقابل الفرنك السويسري",
      central: "البنك الوطني السويسري",
      description:
        "يتأثر بالسياسة النقدية وتدفقات رؤوس الأموال نحو الملاذات.",
    },
  ];

  return (
    <Panel
      title="أزواج العملات المتأثرة بقرارات المركزي الأوروبي"
      icon={<Globe2 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {pairs.map((item) => (
          <div
            key={item.pair}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-black text-[#102747] sm:text-base">
                {item.title}
              </div>

              <span
                dir="ltr"
                className="rounded-md bg-blue-50 px-2.5 py-1.5 text-xs font-black text-[#176ac8]"
              >
                {item.pair}
              </span>
            </div>

            <div className="mt-3 text-xs font-semibold text-slate-500">
              البنك المركزي المقابل
            </div>

            <div className="mt-1 text-sm font-bold text-[#102747]">
              {item.central}
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL POLICY DECISIONS
========================================================= */

function HistoricalDecisions() {
  const decisions = [
    {
      date: "يوليو 2022",
      change: "+50 bp",
      previous: "-0.50%",
      after: "0.00%",
      positive: true,

      description:
        "رفع البنك المركزي الأوروبي أسعار الفائدة الرئيسية بمقدار 50 نقطة أساس، لينهي مرحلة الفائدة السلبية على تسهيلات الإيداع.",
    },
    {
      date: "سبتمبر 2023",
      change: "+25 bp",
      previous: "3.75%",
      after: "4.00%",
      positive: true,

      description:
        "وصل سعر تسهيلات الإيداع إلى 4% بعد سلسلة من الزيادات التي استهدفت ضغوط التضخم.",
    },
    {
      date: "يونيو 2024",
      change: "-25 bp",
      previous: "4.00%",
      after: "3.75%",
      positive: false,

      description:
        "بدأ البنك تخفيف درجة التشديد النقدي بعد فترة من تثبيت أسعار الفائدة، لكنه لم يلتزم بمسار محدد للتخفيضات التالية.",
    },
  ];

  return (
    <Panel
      title="محطات تاريخية في السياسة النقدية الأوروبية"
      icon={<CalendarDays size={22} />}
      footnote="تعبر القيم عن سعر تسهيلات الإيداع قبل القرار وبعد سريانه، وليست نسب تغير سعر صرف اليورو."
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {decisions.map((item) => (
          <div
            key={item.date}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-black text-[#102747]">
                {item.date}
              </div>

              <div
                className={`rounded-lg px-2.5 py-1.5 text-xs ${
                  item.positive
                    ? "bg-emerald-50"
                    : "bg-red-50"
                }`}
              >
                <NumberValue
                  color={item.positive ? "green" : "red"}
                >
                  {item.change}
                </NumberValue>
              </div>
            </div>

            <div className="my-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-100 p-3 text-center">
                <div className="text-xs text-slate-500">
                  قبل القرار
                </div>

                <div className="mt-1.5 text-lg">
                  <NumberValue>
                    {item.previous}
                  </NumberValue>
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-center">
                <div className="text-xs text-slate-500">
                  بعد القرار
                </div>

                <div className="mt-1.5 text-lg">
                  <NumberValue color="blue">
                    {item.after}
                  </NumberValue>
                </div>
              </div>
            </div>

            <p className="!mb-0 !mt-0 text-[13px] leading-7 text-slate-700 sm:text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL CASE STUDY
========================================================= */

function June2024CaseStudy() {
  return (
    <Panel
      title="دراسة حالة: ارتفاع اليورو رغم خفض الفائدة في يونيو 2024"
      icon={<Activity size={22} />}
      footnote="بيانات القرار بتاريخ 6 يونيو 2024، وحركة اليورو وفق التغطية السوقية المنشورة في اليوم نفسه. لا يمثل السعر المعروض إغلاقاً يومياً أو قياساً لحجم الحركة الناتجة عن القرار وحده."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          {
            label: "الفائدة السابقة",
            value: "4.00%",
          },
          {
            label: "الفائدة الجديدة",
            value: "3.75%",
          },
          {
            label: "حجم الخفض",
            value: "-25 bp",
          },
          {
            label: "مستوى بلغه EUR/USD",
            value: "≈ 1.0890",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >
            <div className="text-[12px] leading-6 text-slate-500 sm:text-sm">
              {item.label}
            </div>

            <div className="mt-2 text-lg sm:text-2xl">
              <NumberValue color="blue">
                {item.value}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
        <div className="flex items-center gap-2 font-black text-emerald-700">
          <TrendingUp size={21} />

          لماذا ارتفع اليورو؟
        </div>

        <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
          كان خفض الفائدة منتظراً إلى حد كبير، بينما
          لم يقدم البنك التزاماً واضحاً بتخفيضات
          متتالية. كما أبقت توقعات التضخم والضغوط
          المرتبطة بالأجور حالة عدم اليقين قائمة بشأن
          سرعة التيسير النقدي مستقبلاً.
        </p>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR CTA
========================================================= */

function CalendarCTA() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#102747] sm:rounded-2xl">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c]">
            <CalendarDays size={23} />
          </div>

          <div>
            <div className="text-base font-black leading-7 text-white sm:text-xl">
              تابع قرارات الفائدة والأخبار الاقتصادية
            </div>

            <p className="!mb-0 !mt-1 text-[12px] leading-6 !text-slate-200 sm:text-sm">
              مواعيد اجتماعات البنوك المركزية والبيانات
              الاقتصادية والتوقعات والنتائج الفعلية
              من خلال التقويم الاقتصادي لبروكر العرب.
            </p>
          </div>
        </div>

        <Link
          href={LINKS.economicCalendar}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e9c467] px-5 py-3 text-sm font-black !text-[#102747] !no-underline transition hover:bg-[#f5d47f]"
        >
          التقويم الاقتصادي

          <ArrowLeft size={17} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   MEETING CHECKLIST
========================================================= */

function MeetingChecklist() {
  const items = [
    {
      title: "قبل القرار",
      list: [
        "مراجعة الفائدة الحالية وتوقعات الاجتماع.",
        "متابعة بيانات التضخم والأجور والنمو.",
        "تقييم تحركات الدولار وعوائد السندات.",
      ],
    },
    {
      title: "وقت الإعلان",
      list: [
        "مقارنة القرار الفعلي بما كان متوقعاً.",
        "قراءة بيان السياسة النقدية كاملاً.",
        "مراعاة احتمالات اتساع السبريد والانزلاق.",
      ],
    },
    {
      title: "بعد المؤتمر",
      list: [
        "متابعة التغير في توقعات الاجتماعات المقبلة.",
        "تمييز الحركة الأولية عن الاتجاه اللاحق.",
        "تقييم المعلومات الاقتصادية الأخرى المؤثرة.",
      ],
    },
  ];

  return (
    <Panel
      title="قائمة متابعة اجتماعات المركزي الأوروبي"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="border-b border-slate-100 pb-3 text-sm font-black text-[#102747] sm:text-base">
              {item.title}
            </div>

            <BulletList items={item.list} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED RESOURCES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "كيفية تداول اليورو مقابل الدولار",
      href: LINKS.eurusd,
    },
    {
      title: "توقعات اليورو مقابل الدولار 2027",
      href: LINKS.euroForecast,
    },
    {
      title: "توقعات الدولار الأمريكي 2027",
      href: LINKS.dollarForecast,
    },
    {
      title: "مؤشر الدولار الأمريكي DXY",
      href: LINKS.dxy,
    },
    {
      title: "أسعار الفائدة العالمية",
      href: LINKS.interestRates,
    },
    {
      title: "التقويم الاقتصادي",
      href: LINKS.economicCalendar,
    },
    {
      title: "التحليل الأساسي في الأسواق المالية",
      href: LINKS.fundamental,
    },
    {
      title: "إدارة المخاطر ورأس المال في الفوركس",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="مقالات وأدوات مرتبطة باليورو والسياسة النقدية"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
          >
            {item.title}

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[13px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-sm"
          >
            {source.title}

            <ExternalLink
              size={15}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "كيف تؤثر قرارات البنك المركزي الأوروبي على اليورو؟",

    answer:
      "تؤثر قرارات البنك على توقعات أسعار الفائدة وعوائد الأصول الأوروبية وتدفقات رؤوس الأموال. وقد تؤدي السياسة الأكثر تشدداً من المتوقع إلى دعم اليورو، بينما قد تضغط السياسة الأكثر تيسيراً من المتوقع على العملة.",
  },
  {
    question:
      "هل يرتفع اليورو عند رفع أسعار الفائدة الأوروبية؟",

    answer:
      "ليس بالضرورة. يعتمد رد فعل اليورو على حجم الرفع مقارنة بتوقعات الأسواق، والتوجيهات المستقبلية، والسياسة النقدية في الاقتصادات الأخرى، وظروف الاقتصاد الأوروبي.",
  },
  {
    question:
      "لماذا يرتفع اليورو أحياناً بعد خفض الفائدة؟",

    answer:
      "قد تكون الأسواق قد سعرت خفضاً أكبر، أو قد يتضمن القرار إشارات إلى أن التخفيضات المستقبلية ستكون أقل من المتوقع. وفي هذه الحالة يمكن أن ترتفع توقعات العائد النسبي على اليورو رغم خفض الفائدة الحالية.",
  },
  {
    question:
      "ما أهم سعر فائدة يحدده البنك المركزي الأوروبي؟",

    answer:
      "يعد سعر الفائدة على تسهيلات الإيداع الأداة الرئيسية لتوجيه موقف السياسة النقدية في الإطار التشغيلي للبنك المركزي الأوروبي، إلى جانب سعر عمليات إعادة التمويل الرئيسية وسعر تسهيلات الإقراض الهامشي.",
  },
  {
    question:
      "كم مرة يجتمع البنك المركزي الأوروبي لتحديد الفائدة؟",

    answer:
      "يعقد مجلس محافظي البنك المركزي الأوروبي اجتماعات السياسة النقدية عادة كل ستة أسابيع، أي نحو ثمانية اجتماعات منتظمة سنوياً، مع إمكانية عقد اجتماعات استثنائية عند الحاجة.",
  },
  {
    question:
      "متى يصدر قرار الفائدة الأوروبية؟",

    answer:
      "وفق الجدول المعتاد يصدر القرار عند الساعة 14:15 بتوقيت فرانكفورت المحلي، ويبدأ المؤتمر الصحفي عند الساعة 14:45. ويجب مراجعة الموعد المحدد لكل اجتماع ومراعاة التوقيت الصيفي.",
  },
  {
    question:
      "هل تؤثر قرارات المركزي الأوروبي على جميع أزواج اليورو؟",

    answer:
      "نعم، يمكن أن تؤثر على مختلف أزواج اليورو، لكن حجم واتجاه التأثير يختلفان حسب العملة المقابلة وسياسة البنك المركزي الآخر وعوامل المخاطرة والسيولة.",
  },
  {
    question:
      "ما الفرق بين البنك المركزي الأوروبي والفيدرالي الأمريكي؟",

    answer:
      "يدير البنك المركزي الأوروبي السياسة النقدية لمنطقة اليورو مع إعطاء الأولوية لاستقرار الأسعار، بينما يدير الاحتياطي الفيدرالي السياسة النقدية الأمريكية ضمن أهداف تشمل استقرار الأسعار وتحقيق أقصى توظيف مستدام.",
  },
  {
    question:
      "هل يتدخل البنك المركزي الأوروبي لتحديد سعر صرف اليورو؟",

    answer:
      "لا يستهدف البنك المركزي الأوروبي عادة مستوى ثابتاً لسعر صرف اليورو. لكنه يراقب سعر العملة وتأثيره على التضخم والاقتصاد، ويمكن أن تؤثر أدواته النقدية بصورة مباشرة أو غير مباشرة على قيمتها.",
  },
  {
    question:
      "أين يمكن متابعة قرارات الفائدة الأوروبية؟",

    answer:
      "يمكن متابعة مواعيد القرارات ونتائجها والتوقعات الاقتصادية عبر التقويم الاقتصادي لبروكر العرب، وكذلك البيانات والمؤتمرات الرسمية الصادرة عن البنك المركزي الأوروبي.",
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
   MAIN ARTICLE PAGE
========================================================= */


/* =========================================================
   FEATURED FOREX BROKERS
========================================================= */

const ECB_BROKER_SLUGS = ["xs", "xm"];

type ECBBroker = {
  id: number | string;
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

async function getECBBrokers(): Promise<ECBBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("id,slug,name,name_en,logo,rating,real_account_url")
      .in("slug", ECB_BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[ECB Brokers]", error.message);
      return [];
    }

    const brokers = (data ?? []) as ECBBroker[];

    return ECB_BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find((item) => item.slug === slug);
      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error("[ECB Brokers]", error);
    return [];
  }
}

function getECBAccountUrl(value: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function ECBBrokerCards({
  brokers,
  language,
}: {
  brokers: ECBBroker[];
  language: "ar" | "en";
}) {
  if (!brokers.length) return null;

  const ar = language === "ar";
  const prefix = ar ? "" : "/en";

  return (
    <Panel
      title={
        ar
          ? "شركات تداول اليورو والعملات الأجنبية"
          : "Forex and Euro Trading Brokers"
      }
      icon={<ShieldCheck size={22} />}
      footnote={
        ar
          ? "قد يحصل بروكر العرب على مقابل عبر روابط الإحالة. تختلف شروط التداول حسب الدولة والحساب والكيان التنظيمي. ينطوي التداول على مخاطر خسارة رأس المال."
          : "Broker Alarab may receive compensation through affiliate links. Trading conditions vary by jurisdiction, account and legal entity. Trading involves the risk of capital loss."
      }
    >
      <div className="space-y-2.5 sm:space-y-3">
        {brokers.map((broker) => {
          const name = ar
            ? broker.name || broker.name_en || broker.slug.toUpperCase()
            : broker.name_en || broker.name || broker.slug.toUpperCase();

          const rating = Number(broker.rating);

          const validRating =
            broker.rating !== null &&
            Number.isFinite(rating) &&
            rating > 0 &&
            rating <= 5;

          const reviewUrl =
            prefix + "/brokers/" + broker.slug;

          const accountUrl =
            getECBAccountUrl(broker.real_account_url);

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[135px_minmax(0,1fr)_165px] md:p-4 lg:grid-cols-[160px_minmax(0,1fr)_200px] lg:gap-5"
            >
              <div className="min-w-0">
                <Link
                  href={reviewUrl}
                  className="flex h-[65px] items-center justify-center overflow-hidden !no-underline md:h-[82px] lg:h-[90px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={name + " logo"}
                      loading="lazy"
                      className="!m-0 !block !h-[55px] !w-[115px] !max-w-full !rounded-none object-contain md:!h-[72px] md:!w-[130px] lg:!h-[80px] lg:!w-[150px]"
                    />
                  ) : (
                    <span className="text-base font-bold text-[#102747]">
                      {name}
                    </span>
                  )}
                </Link>

                {validRating && (
                  <div className="mt-1 flex items-center justify-center gap-1.5 md:hidden">
                    <Star
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />

                    <bdi className="text-xs font-bold text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </bdi>
                  </div>
                )}
              </div>

              <div className="hidden min-w-0 md:block">
                <Link
                  href={reviewUrl}
                  className="block text-base font-bold leading-7 !text-[#102747] !no-underline hover:!text-[#176ac8] lg:text-lg"
                >
                  {name}
                </Link>

                <p className="!my-1.5 text-[13px] leading-6 text-slate-600">
                  {ar
                    ? "تعرف على حسابات التداول والمنصات وشروط تداول الفوركس والعملات الأجنبية."
                    : "Explore forex trading accounts, platforms, costs and trading conditions."}
                </p>

                {validRating && (
                  <div className="flex items-center gap-1.5">
                    <Star
                      size={16}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <bdi className="text-sm font-bold text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </bdi>

                    <span className="text-[11px] text-slate-500">
                      {ar
                        ? "تقييم بروكر العرب"
                        : "Broker Alarab Rating"}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-col gap-2 border-s border-slate-100 ps-3">
                <Link
                  href={reviewUrl}
                  className="flex min-h-[36px] items-center justify-center rounded-lg border border-[#176ac8] px-2 py-2 text-center text-xs font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[42px] sm:text-sm"
                >
                  {ar ? "تقييم الشركة" : "Read Review"}
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-xs font-bold !text-white !no-underline transition hover:bg-[#102747] sm:min-h-[42px] sm:text-sm"
                  >
                    {ar ? "فتح حساب" : "Open Account"}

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
    </Panel>
  );
}


export default async function ECBImpactOnEuroArabicPage() {
  const ecbBrokers = await getECBBrokers();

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
            تعد قرارات{" "}
            <Strong>
              البنك المركزي الأوروبي (ECB)
            </Strong>{" "}
            من أبرز المحركات الاقتصادية لسعر اليورو
            في سوق العملات الأجنبية، إذ تؤثر على
            تكلفة الاقتراض وعوائد السندات وتوقعات
            المستثمرين بشأن مستقبل اقتصاد منطقة اليورو.
          </Paragraph>

          <Paragraph>
            وعادة ما تحظى اجتماعات البنك باهتمام كبير
            من المتداولين والمؤسسات المالية، ليس فقط
            لمعرفة ما إذا كان سيرفع أسعار الفائدة أو
            يخفضها، وإنما أيضاً لفهم التوجه المحتمل
            للسياسة النقدية خلال الأشهر المقبلة.
          </Paragraph>

          <Paragraph>
            وعلى الرغم من الاعتقاد الشائع بأن رفع
            الفائدة يؤدي دائماً إلى ارتفاع العملة
            وخفضها يؤدي إلى انخفاضها، فإن رد فعل
            اليورو في الأسواق أكثر تعقيداً من ذلك.
            فقد يرتفع اليورو بعد خفض الفائدة، أو
            يتراجع رغم قرار رفعها.
          </Paragraph>

          <Paragraph>
            نستعرض في هذا التقرير من بروكر العرب
            الآليات التي تنتقل من خلالها قرارات
            المركزي الأوروبي إلى سوق العملات،
            وأسباب اختلاف ردود فعل المستثمرين،
            والعلاقة بين السياسة النقدية الأوروبية
            والأمريكية، مع أمثلة تاريخية وسيناريوهات
            توضيحية.
          </Paragraph>

          <ECBOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-ecb"
        eyebrow="السياسة النقدية الأوروبية"
        title="ما هو البنك المركزي الأوروبي؟"
      >
        <Paragraph>
          البنك المركزي الأوروبي، المعروف اختصاراً
          باسم ECB، هو المؤسسة المسؤولة عن إدارة
          السياسة النقدية في الدول التي تستخدم
          اليورو عملة رسمية. تأسس عام 1998 ويتخذ
          من مدينة فرانكفورت الألمانية مقراً له.
        </Paragraph>

        <Paragraph>
          يعمل البنك بالتعاون مع البنوك المركزية
          الوطنية في منطقة اليورو ضمن ما يعرف
          بنظام اليورو، ويتولى مجلس المحافظين
          اتخاذ القرارات الرئيسية المتعلقة
          بالسياسة النقدية.
        </Paragraph>

        <SubHeading>
          ما الهدف الرئيسي للبنك المركزي الأوروبي؟
        </SubHeading>

        <Paragraph>
          تتمثل الأولوية الرئيسية للبنك في الحفاظ
          على استقرار الأسعار، ويعتمد هدفاً متماثلاً
          للتضخم عند مستوى{" "}
          <NumberValue color="blue">2%</NumberValue>{" "}
          على المدى المتوسط.
        </Paragraph>

        <Paragraph>
          ويعني تماثل الهدف أن استمرار التضخم فوق
          المستوى المستهدف أو دونه يمكن أن يمثل
          مشكلة للسياسة النقدية. ومع ذلك، لا يتعامل
          البنك مع كل تغير شهري في التضخم باعتباره
          سبباً كافياً لتعديل أسعار الفائدة.
        </Paragraph>

        <BulletList
          items={[
            "تحديد أسعار الفائدة الرئيسية في منطقة اليورو.",
            "إدارة عمليات السياسة النقدية والسيولة.",
            "متابعة تطورات الأسعار والتضخم.",
            "المساهمة في سلامة النظام المالي والمصرفي.",
          ]}
        />

        <Note
          title="البنك المركزي الأوروبي لا يحدد سعر اليورو مباشرة"
          tone="blue"
        >
          لا يملك البنك سعراً ثابتاً مستهدفاً
          لزوج EUR/USD، لكن تغير السياسة النقدية
          يمكن أن يؤثر على قيمة اليورو من خلال
          توقعات المستثمرين وحركة رؤوس الأموال.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="ecb-interest-rates"
        eyebrow="أدوات السياسة النقدية"
        title="ما أسعار الفائدة الرئيسية للبنك المركزي الأوروبي؟"
      >
        <Paragraph>
          عندما تتحدث وسائل الإعلام عن قرار
          الفائدة الأوروبية، فإنها تشير غالباً
          إلى سعر الفائدة على تسهيلات الإيداع،
          لكن البنك المركزي الأوروبي يحدد ثلاثة
          أسعار فائدة رئيسية تؤدي وظائف مختلفة
          داخل النظام المصرفي.
        </Paragraph>

        <ECBRates />

        <SubHeading>
          ما المقصود بنقاط الأساس Basis Points؟
        </SubHeading>

        <Paragraph>
          تستخدم نقاط الأساس للتعبير عن التغير
          في أسعار الفائدة والعوائد المالية بصورة
          أكثر دقة، حيث تعادل نقطة أساس واحدة
          مقدار{" "}
          <NumberValue>0.01%</NumberValue>{" "}
          من النقطة المئوية.
        </Paragraph>

        <Panel
          title="تحويل نقاط الأساس إلى نقاط مئوية"
          icon={<Scale size={22} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["10 bp", "0.10%"],
              ["25 bp", "0.25%"],
              ["50 bp", "0.50%"],
              ["100 bp", "1.00%"],
            ].map(([bp, percent]) => (
              <div
                key={bp}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center"
              >
                <div className="text-lg">
                  <NumberValue>{bp}</NumberValue>
                </div>

                <div className="my-1 text-xs text-slate-500">
                  تعادل
                </div>

                <div className="text-xl">
                  <NumberValue color="blue">
                    {percent}
                  </NumberValue>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          ويمكن متابعة أحدث مستويات الفائدة لدى
          البنوك المركزية الرئيسية من خلال صفحة{" "}
          <ArticleLink href={LINKS.interestRates}>
            أسعار الفائدة العالمية
          </ArticleLink>{" "}
          على بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="impact-on-euro"
        eyebrow="العلاقة بين الفائدة والعملات"
        title="كيف تؤثر قرارات البنك المركزي الأوروبي على سعر اليورو؟"
      >
        <Paragraph>
          تمتد آثار قرارات المركزي الأوروبي إلى
          سوق الفوركس من خلال عدة قنوات اقتصادية
          ومالية. فعندما ترتفع توقعات أسعار الفائدة
          الأوروبية مقارنة بالدول الأخرى، قد تصبح
          بعض الأصول المقومة باليورو أكثر جاذبية
          للمستثمرين الباحثين عن العائد.
        </Paragraph>

        <TransmissionFlow />

        <SubHeading>
          أولاً: عوائد السندات الأوروبية
        </SubHeading>

        <Paragraph>
          تؤثر توقعات الفائدة على عوائد السندات،
          خصوصاً السندات ذات آجال الاستحقاق القصيرة.
          وقد يؤدي ارتفاع العائد المتوقع للأصول
          الأوروبية مقارنة بالأصول الأمريكية إلى
          زيادة الطلب على اليورو، مع مراعاة مخاطر
          العملة والتحوط.
        </Paragraph>

        <SubHeading>
          ثانياً: حركة رؤوس الأموال
        </SubHeading>

        <Paragraph>
          تعيد المؤسسات المالية توزيع استثماراتها
          بين الأسواق مع تغير العائد المتوقع
          والمخاطر. ويمكن أن تؤثر هذه التدفقات
          على الطلب النسبي على العملات المختلفة.
        </Paragraph>

        <SubHeading>
          ثالثاً: النمو الاقتصادي
        </SubHeading>

        <Paragraph>
          قد تؤدي أسعار الفائدة المرتفعة إلى
          إبطاء الاستثمار والائتمان والاستهلاك.
          وإذا اعتقد المستثمرون أن التشديد النقدي
          سيضعف الاقتصاد بصورة كبيرة، فقد يصبح
          هذا العامل مصدراً للضغط على اليورو بدلاً
          من دعمه.
        </Paragraph>

        <SubHeading>
          رابعاً: توقعات التضخم
        </SubHeading>

        <Paragraph>
          لا ينظر المستثمرون إلى سعر الفائدة
          الاسمي وحده، بل يراقبون أيضاً التضخم
          المتوقع والعائد الحقيقي. فقد يكون سعر
          الفائدة مرتفعاً، بينما يظل العائد الحقيقي
          ضعيفاً بسبب استمرار الضغوط التضخمية.
        </Paragraph>

        <Paragraph>
          وتمثل دراسة هذه العوامل جزءاً أساسياً من{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي في الأسواق المالية
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="rate-scenarios"
        eyebrow="سيناريوهات أسعار الفائدة"
        title="تأثير رفع الفائدة وخفضها وتثبيتها على اليورو"
      >
        <SubHeading>
          تأثير رفع أسعار الفائدة الأوروبية
        </SubHeading>

        <Paragraph>
          يميل رفع الفائدة، خصوصاً إذا كان أكبر
          من المتوقع، إلى دعم العوائد الأوروبية.
          وقد يؤدي ذلك إلى ارتفاع اليورو إذا أعاد
          المستثمرون تقييم مسار الفائدة المستقبلية
          نحو مستويات أعلى.
        </Paragraph>

        <Paragraph>
          لكن إذا كانت الزيادة متوقعة بالكامل،
          أو رافقها إعلان يشير إلى انتهاء دورة
          التشديد النقدي، فقد يكون رد فعل العملة
          محدوداً أو سلبياً.
        </Paragraph>

        <SubHeading>
          تأثير خفض أسعار الفائدة الأوروبية
        </SubHeading>

        <Paragraph>
          يمكن أن يؤدي الخفض إلى تقليل جاذبية
          الأصول المقومة باليورو من ناحية العائد،
          خاصة إذا توقع المستثمرون سلسلة طويلة
          من التخفيضات مقارنة بالبنوك المركزية
          الأخرى.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد يرتفع اليورو إذا كان الخفض
          أقل من توقعات السوق، أو إذا رأى المستثمرون
          أن تخفيف السياسة النقدية سيحسن فرص
          النمو الاقتصادي.
        </Paragraph>

        <SubHeading>
          تأثير تثبيت أسعار الفائدة
        </SubHeading>

        <Paragraph>
          لا يعني تثبيت الفائدة بالضرورة أن السوق
          سيبقى مستقراً. فقد يؤدي تغيير لهجة
          البيان أو التصريحات المتعلقة بالاجتماعات
          القادمة إلى تحركات أكبر من تلك الناتجة
          عن قرار الفائدة نفسه.
        </Paragraph>

        <RateScenarios />
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="market-expectations"
        eyebrow="تسعير توقعات السوق"
        title="لماذا قد ينخفض اليورو رغم رفع أسعار الفائدة؟"
      >
        <Paragraph>
          من أهم المفاهيم لفهم رد فعل العملات تجاه
          قرارات البنوك المركزية مفهوم التسعير
          المسبق، أو ما يعرف باسم{" "}
          <Strong>Priced In</Strong>.
        </Paragraph>

        <Paragraph>
          تبدأ الأسواق عادة في استيعاب توقعات
          القرارات النقدية قبل صدورها. فإذا أشارت
          بيانات التضخم وتصريحات المسؤولين إلى
          احتمال رفع الفائدة، فقد يرتفع اليورو
          قبل الاجتماع نتيجة تعديل المستثمرين
          لمراكزهم وتوقعاتهم.
        </Paragraph>

        <Paragraph>
          وعندما يصدر القرار الفعلي، يصبح السؤال
          الأساسي ليس ما إذا كانت الفائدة قد
          ارتفعت أو انخفضت، وإنما ما إذا كانت
          المعلومات الجديدة تختلف عما توقعته
          الأسواق بالفعل.
        </Paragraph>

        <SurpriseExamples />

        <SubHeading>
          كيف تتشكل توقعات أسعار الفائدة؟
        </SubHeading>

        <Paragraph>
          تراقب المؤسسات المالية مجموعة من
          الأدوات والأسواق، من بينها عقود مبادلة
          أسعار الفائدة لليلة واحدة OIS،
          ومؤشرات أسعار الفائدة قصيرة الأجل
          مثل €STR، وعوائد السندات الحكومية.
        </Paragraph>

        <Paragraph>
          وتساعد هذه الأدوات على فهم المسار
          الذي تسعره الأسواق، لكن التسعير الضمني
          ليس ضماناً للقرار القادم، إذ يتغير مع
          البيانات الاقتصادية والمعلومات الجديدة
          وعلاوات المخاطر.
        </Paragraph>

        <Note
          title="القرار ليس العامل الوحيد"
          tone="blue"
        >
          قد تكون المفاجأة الحقيقية في التوقعات
          الاقتصادية المنشورة أو في تصريحات
          رئيس البنك حول الاجتماعات التالية،
          حتى عندما يأتي قرار الفائدة مطابقاً
          لتوقعات السوق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="hawkish-dovish"
        eyebrow="لغة البنوك المركزية"
        title="ما الفرق بين السياسة النقدية المتشددة والتيسيرية؟"
      >
        <Paragraph>
          يستخدم المحللون مصطلحي Hawkish
          وDovish لوصف توجهات السياسة النقدية
          وتصريحات مسؤولي البنوك المركزية.
          ويساعد فهمهما على تفسير رد فعل اليورو
          تجاه البيانات والمؤتمرات الصحفية.
        </Paragraph>

        <PolicyComparison />

        <Paragraph>
          قد يكون البنك في مرحلة خفض الفائدة،
          لكن نبرته تصبح أكثر تشدداً إذا تحدث
          عن استمرار التضخم والحاجة إلى الحذر
          قبل اتخاذ خطوات إضافية.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يرفع البنك الفائدة
          لكنه يقدم توجيهات تيسيرية إذا أشار
          إلى أن الزيادة الحالية قد تكون الأخيرة،
          أو إلى أن الاقتصاد يواجه مخاطر انكماش
          متزايدة.
        </Paragraph>

        <SubHeading>
          ما المقصود بالتوجيهات المستقبلية؟
        </SubHeading>

        <Paragraph>
          التوجيهات المستقبلية، أو Forward Guidance،
          هي المعلومات التي يقدمها البنك حول
          موقف السياسة النقدية المحتمل مستقبلاً.
          وقد تأتي في صورة تصريحات أو توقعات
          اقتصادية أو توضيحات للشروط التي يمكن
          أن تؤدي إلى تغيير الفائدة.
        </Paragraph>

        <Paragraph>
          ولا تمثل هذه التوجيهات دائماً التزاماً
          بقرار محدد، خصوصاً عندما يؤكد البنك
          أن قراراته تعتمد على البيانات الاقتصادية
          الواردة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="ecb-vs-fed"
        eyebrow="السياسة النقدية الأمريكية والأوروبية"
        title="العلاقة بين البنك المركزي الأوروبي والفيدرالي الأمريكي"
      >
        <Paragraph>
          لا يمكن تحليل حركة زوج EUR/USD من
          خلال السياسة النقدية الأوروبية وحدها،
          لأن سعر الزوج يعبر عن القيمة النسبية
          لليورو مقابل الدولار الأمريكي.
        </Paragraph>

        <Paragraph>
          فقد يحافظ المركزي الأوروبي على سعر
          الفائدة نفسه، بينما يتجه الاحتياطي
          الفيدرالي إلى خفض الفائدة. ويمكن أن
          يؤدي هذا الاختلاف إلى تضييق فجوة
          العوائد المتوقعة ودعم اليورو أمام
          الدولار، دون صدور قرار أوروبي جديد.
        </Paragraph>

        <RateDifferential />

        <Panel
          title="سيناريوهات اختلاف السياسة النقدية بين أوروبا وأمريكا"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "المركزي الأوروبي",
              "الفيدرالي الأمريكي",
              "التأثير المحتمل على EUR/USD",
            ]}
            rows={[
              [
                "رفع الفائدة",
                "خفض الفائدة",
                "دعم اليورو",
              ],
              [
                "خفض الفائدة",
                "رفع الفائدة",
                "ضغط على اليورو",
              ],
              [
                "تثبيت الفائدة",
                "خفض الفائدة",
                "دعم محتمل لليورو",
              ],
              [
                "خفض الفائدة",
                "تثبيت الفائدة",
                "ضغط محتمل على اليورو",
              ],
              [
                "خفض الفائدة",
                "خفض الفائدة",
                "يعتمد على الفارق في الحجم والتوقعات",
              ],
              [
                "تثبيت الفائدة",
                "تثبيت الفائدة",
                "يعتمد على التوجيهات والبيانات",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          أهمية عوائد السندات لأجل عامين
        </SubHeading>

        <Paragraph>
          يراقب المحللون الفارق بين عوائد
          السندات الأمريكية والألمانية قصيرة
          الأجل، خصوصاً لأجل عامين، باعتباره
          أحد المؤشرات التي تعكس توقعات السياسة
          النقدية النسبية. لكن العوائد تتأثر
          أيضاً بعوامل أخرى، ولذلك لا تعطي
          إشارة مضمونة لاتجاه اليورو.
        </Paragraph>

        <Paragraph>
          ويمكن فهم الجانب الأمريكي من المعادلة
          من خلال متابعة{" "}
          <ArticleLink href={LINKS.dxy}>
            مؤشر الدولار الأمريكي DXY
          </ArticleLink>
          ، إلى جانب{" "}
          <ArticleLink href={LINKS.dollarForecast}>
            توقعات الدولار الأمريكي
          </ArticleLink>.
        </Paragraph>

        <Note
          title="العوائد والتحوط ومخاطر الاقتصاد"
          tone="blue"
        >
          لا تعني الفائدة الأعلى أن العملة
          ستكون الأقوى دائماً. تؤثر تكاليف
          التحوط والتضخم المتوقع ومخاطر النمو
          وشهية المستثمرين للمخاطرة على العائد
          النهائي وجاذبية العملة.
        </Note>
      </ArticleSection>

      <ECBBrokerCards brokers={ecbBrokers} language="ar" />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="economic-indicators"
        eyebrow="البيانات الاقتصادية الأوروبية"
        title="ما العوامل التي تؤثر على قرارات البنك المركزي الأوروبي؟"
      >
        <Paragraph>
          تعتمد قرارات مجلس المحافظين على تقييم
          شامل للتضخم والنشاط الاقتصادي وكيفية
          انتقال السياسة النقدية إلى الاقتصاد.
          لذلك لا تكفي قراءة مؤشر اقتصادي واحد
          للتنبؤ بالقرار القادم.
        </Paragraph>

        <EconomicIndicators />

        <SubHeading>
          التضخم الأساسي وتضخم الخدمات
        </SubHeading>

        <Paragraph>
          يمكن أن يتراجع التضخم العام نتيجة
          انخفاض أسعار الطاقة، بينما تبقى أسعار
          الخدمات مرتفعة بسبب نمو الأجور واستمرار
          الطلب المحلي.
        </Paragraph>

        <Paragraph>
          وقد تدفع هذه الصورة المتباينة البنك
          إلى التريث قبل خفض الفائدة، حتى عندما
          يبدو التضخم العام قريباً من المستوى
          المستهدف.
        </Paragraph>

        <SubHeading>
          أسعار الطاقة والظروف الاقتصادية
        </SubHeading>

        <Paragraph>
          قد يؤدي ارتفاع تكلفة الطاقة إلى زيادة
          الضغوط التضخمية وإضعاف القوة الشرائية
          والنشاط الصناعي في الوقت نفسه. وفي
          هذه الحالة تصبح مهمة السياسة النقدية
          أكثر تعقيداً بسبب التداخل بين مخاطر
          ارتفاع الأسعار وضعف الاقتصاد.
        </Paragraph>

        <CalendarCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="press-conference"
        eyebrow="المؤتمرات الصحفية"
        title="لماذا يحظى المؤتمر الصحفي للمركزي الأوروبي بأهمية كبيرة؟"
      >
        <Paragraph>
          لا تنتهي المعلومات التي تستوعبها
          الأسواق بمجرد صدور قرار الفائدة.
          إذ يقدم رئيس البنك المركزي الأوروبي
          شرحاً لتقييم مجلس المحافظين للاقتصاد
          والتضخم، ثم يجيب عن أسئلة الصحفيين.
        </Paragraph>

        <Paragraph>
          ويمكن لكلمة أو عبارة تشير إلى تغيير
          موقف البنك بشأن المخاطر الاقتصادية
          أن تؤدي إلى إعادة تسعير توقعات الفائدة،
          خصوصاً إذا اختلفت عن التوقعات التي
          كانت سائدة قبل المؤتمر.
        </Paragraph>

        <AnnouncementTimeline />

        <ReactionChart />

        <SubHeading>
          أهم المعلومات التي تراقبها الأسواق
        </SubHeading>

        <BulletList
          items={[
            "تقييم البنك لاستمرار الضغوط التضخمية.",
            "مدى القلق بشأن ضعف النشاط الاقتصادي.",
            "وجود إشارات إلى رفع الفائدة أو خفضها مستقبلاً.",
            "تحديث توقعات التضخم والنمو عند نشرها.",
            "تقييم قوة انتقال السياسة النقدية إلى الاقتصاد.",
          ]}
        />

        <Paragraph>
          وقد تظهر هذه الاستجابة على الرسوم البيانية
          في صورة ارتفاع التقلبات أو انعكاس الاتجاه
          الأولي أو اختبار مستويات سعرية مهمة.
          ويمكن دراسة حركة السعر باستخدام أدوات{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني
          </ArticleLink>{" "}
          إلى جانب فهم الأسباب الاقتصادية للحركة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="qe-qt"
        eyebrow="أدوات السياسة النقدية غير التقليدية"
        title="تأثير التيسير الكمي والتشديد الكمي على اليورو"
      >
        <Paragraph>
          لا تقتصر أدوات البنك المركزي الأوروبي
          على أسعار الفائدة. فقد استخدم البنك
          برامج شراء الأصول وتوفير التمويل
          طويل الأجل للبنوك للتأثير على الظروف
          المالية ودعم انتقال السياسة النقدية.
        </Paragraph>

        <SubHeading>
          ما هو التيسير الكمي Quantitative Easing؟
        </SubHeading>

        <Paragraph>
          يعتمد التيسير الكمي على شراء البنك
          المركزي للسندات والأصول المؤهلة بهدف
          التأثير على العوائد والظروف التمويلية،
          بما يدعم تحقيق أهداف السياسة النقدية.
        </Paragraph>

        <Paragraph>
          ويمكن أن تؤدي هذه العملية إلى تراجع
          العوائد طويلة الأجل، مما قد يضعف
          جاذبية العملة من ناحية العائد النسبي.
          لكن تأثيرها يتوقف أيضاً على التوقعات
          وأوضاع الاقتصاد العالمي.
        </Paragraph>

        <SubHeading>
          ما هو التشديد الكمي Quantitative Tightening؟
        </SubHeading>

        <Paragraph>
          يشير التشديد الكمي إلى تقليص ميزانية
          البنك المركزي عبر السماح باستحقاق
          الأصول دون إعادة استثمار قيمتها
          بالكامل أو من خلال بيع الأصول، بحسب
          الإطار المتبع.
        </Paragraph>

        <BalanceSheetComparison />

        <SubHeading>
          برامج شراء الأصول الأوروبية
        </SubHeading>

        <Paragraph>
          من أبرز البرامج التي استخدمها البنك
          المركزي الأوروبي برنامج شراء الأصول
          APP وبرنامج الشراء الطارئ لمواجهة
          الجائحة PEPP، وقد اختلفت أهداف هذه
          البرامج وأحجامها وأطرها الزمنية
          بحسب الظروف الاقتصادية.
        </Paragraph>

        <Paragraph>
          ويهتم المستثمرون أيضاً بطريقة تقليص
          المحافظ الناتجة عنها وآثار ذلك على
          عوائد السندات وفروق العائد بين دول
          منطقة اليورو.
        </Paragraph>

        <Note
          title="التشديد الكمي لا يضمن ارتفاع اليورو"
          tone="blue"
        >
          إذا أدى تقليص الميزانية إلى ارتفاع
          مخاطر التمويل أو اتساع فروق عوائد
          السندات بين دول منطقة اليورو، فقد
          يصبح تأثيره على العملة مختلفاً عن
          التوقع التقليدي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="currency-pairs"
        eyebrow="أسواق العملات الأجنبية"
        title="كيف تؤثر قرارات المركزي الأوروبي على أزواج اليورو المختلفة؟"
      >
        <Paragraph>
          تمتد آثار السياسة النقدية الأوروبية
          إلى أزواج العملات التي يكون اليورو
          أحد طرفيها. لكن لا يلزم أن تتحرك هذه
          الأزواج في الاتجاه نفسه أو بالقوة نفسها
          عقب إعلان القرار.
        </Paragraph>

        <EuroPairs />

        <Paragraph>
          فعلى سبيل المثال، قد يرتفع اليورو
          مقابل الدولار بسبب تراجع توقعات
          الفائدة الأمريكية، بينما يكون أداؤه
          أضعف أمام الجنيه الإسترليني إذا
          أصبحت السياسة النقدية البريطانية
          أكثر تشدداً.
        </Paragraph>

        <Paragraph>
          وتزداد أهمية هذه المقارنة في الأوقات
          التي تتزامن فيها اجتماعات عدة بنوك
          مركزية خلال الأسبوع نفسه.
        </Paragraph>

        <Paragraph>
          وللتعرف على خصائص زوج اليورو مقابل
          الدولار وقيمة النقطة وساعات التداول
          والتكاليف، يمكن الرجوع إلى دليل{" "}
          <ArticleLink href={LINKS.eurusd}>
            كيفية تداول زوج اليورو مقابل الدولار EUR/USD
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="دراسات وأمثلة تاريخية"
        title="أمثلة تاريخية على تأثير قرارات المركزي الأوروبي على اليورو"
      >
        <Paragraph>
          شهدت السياسة النقدية الأوروبية
          تحولات كبيرة خلال السنوات الماضية،
          انتقلت خلالها أسعار الفائدة من
          المستويات السلبية إلى مستويات
          مرتفعة، ثم بدأت مرحلة تخفيف التشديد
          النقدي مع تغير ظروف التضخم.
        </Paragraph>

        <HistoricalDecisions />

        <SubHeading>
          يوليو 2022: الخروج من الفائدة السلبية
        </SubHeading>

        <Paragraph>
          في 21 يوليو 2022، أعلن البنك المركزي
          الأوروبي رفع أسعار الفائدة الرئيسية
          بمقدار 50 نقطة أساس، وهي زيادة أكبر
          من الخطوة التي كان قد أشار إليها
          في اجتماعه السابق.
        </Paragraph>

        <Paragraph>
          ومثل القرار تحولاً مهماً في مسار
          السياسة النقدية، لكنه جاء بالتزامن
          مع تحديات اقتصادية كبيرة، من بينها
          ارتفاع أسعار الطاقة ومخاطر ضعف النمو
          في منطقة اليورو.
        </Paragraph>

        <SubHeading>
          يونيو 2024: خفض الفائدة دون ضعف فوري لليورو
        </SubHeading>

        <Paragraph>
          في 6 يونيو 2024، خفض البنك المركزي
          الأوروبي أسعار الفائدة الرئيسية
          بمقدار 25 نقطة أساس، بعد فترة
          من تثبيت الفائدة عند مستوياتها
          المرتفعة.
        </Paragraph>

        <Paragraph>
          وعلى الرغم من أن القرار يمثل خطوة
          تيسيرية، شهد اليورو ارتفاعاً خلال
          تداولات ذلك اليوم وفق التغطية
          السوقية المنشورة، بعدما ركز المستثمرون
          على حذر البنك بشأن التخفيضات التالية.
        </Paragraph>

        <June2024CaseStudy />

        <Paragraph>
          وتوضح هذه الحالة أن معرفة اتجاه
          قرار الفائدة وحده ليست كافية
          لتفسير حركة العملات. فقد يكون
          المسار المتوقع بعد القرار أكثر
          أهمية من التغيير الحالي نفسه.
        </Paragraph>

        <Note
          title="الاستفادة من الأمثلة التاريخية"
          tone="blue"
        >
          تساعد هذه الحالات على فهم آلية
          استجابة الأسواق، لكنها لا تعني
          أن القرارات المستقبلية المماثلة
          ستؤدي بالضرورة إلى الاتجاه السعري
          نفسه.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="ecb-meetings"
        eyebrow="متابعة الأخبار الاقتصادية"
        title="كيفية متابعة اجتماعات البنك المركزي الأوروبي"
      >
        <Paragraph>
          يعقد مجلس محافظي البنك المركزي
          الأوروبي اجتماعات السياسة النقدية
          عادة كل ستة أسابيع، ويترقب المستثمرون
          خلالها القرارات المتعلقة بالفائدة
          وتقييم البنك للنشاط الاقتصادي
          والتضخم.
        </Paragraph>

        <Paragraph>
          وتبدأ متابعة الاجتماع قبل موعده
          الفعلي، من خلال قراءة البيانات
          والتوقعات المتعلقة بالقرار. كما
          تستمر عملية تقييم المعلومات بعد
          صدور البيان والمؤتمر الصحفي.
        </Paragraph>

        <MeetingChecklist />

        <SubHeading>
          السيولة وتقلب الأسعار وقت الاجتماع
        </SubHeading>

        <Paragraph>
          تأتي قرارات المركزي الأوروبي خلال
          ساعات النشاط في الأسواق الأوروبية،
          وقد تتزامن مع بداية أو اقتراب فترة
          النشاط الأمريكي بحسب التوقيت الموسمي.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على مواعيد{" "}
          <ArticleLink href={LINKS.london}>
            جلسة لندن
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.newYork}>
            جلسة نيويورك
          </ArticleLink>{" "}
          لفهم العلاقة بين توقيت الإعلان
          وسيولة سوق الفوركس.
        </Paragraph>

        <Paragraph>
          ومع زيادة النشاط، قد تتسع فروق
          الأسعار نتيجة تغير السيولة أو
          تسارع الحركة السعرية، وتزداد
          احتمالات{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          عند تنفيذ الأوامر.
        </Paragraph>

        <Note
          title="ارتفاع التقلبات لا يعني سهولة التداول"
          tone="amber"
        >
          قد تؤدي الأخبار الاقتصادية المهمة
          إلى تغيرات سريعة وغير منتظمة في
          الأسعار. ولا يضمن أمر وقف الخسارة
          التقليدي دائماً التنفيذ عند السعر
          المحدد، خصوصاً أثناء الفجوات أو
          اضطرابات السيولة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="فهم مخاطر التداول"
        title="الأخطاء الشائعة عند متابعة قرارات البنك المركزي الأوروبي"
      >
        <Panel
          title="أبرز الأخطاء في تفسير قرارات الفائدة الأوروبية"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "الاعتماد على اتجاه قرار الفائدة فقط",
                text: "تجاهل توقعات السوق والتوجيهات المستقبلية قد يؤدي إلى تفسير غير دقيق لحركة اليورو.",
              },
              {
                title: "تجاهل الفيدرالي الأمريكي",
                text: "سعر EUR/USD يعكس اقتصادين وعملتين، وليس السياسة النقدية الأوروبية وحدها.",
              },
              {
                title: "اعتبار أول حركة سعراً نهائياً",
                text: "قد تنعكس الحركة الأولية بعد قراءة البيان أو المؤتمر الصحفي.",
              },
              {
                title: "تجاهل تكاليف تنفيذ الأوامر",
                text: "قد تتسع فروق الأسعار ويزداد الانزلاق خلال الأخبار.",
              },
              {
                title: "المبالغة في استخدام الرافعة المالية",
                text: "يمكن أن تضخم الرافعة أثر التحركات السعرية السريعة والخسائر المحتملة.",
              },
              {
                title: "افتراض تكرار السيناريوهات التاريخية",
                text: "تختلف الظروف الاقتصادية والتوقعات والمراكز الاستثمارية بين اجتماع وآخر.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    size={18}
                    className="mt-1 shrink-0 text-amber-600"
                  />

                  <div className="text-sm font-black leading-7 text-[#102747]">
                    {item.title}
                  </div>
                </div>

                <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          وتساعد معرفة{" "}
          <ArticleLink href={LINKS.spreadTypes}>
            الفرق بين السبريد الثابت والمتغير
          </ArticleLink>{" "}
          وفهم{" "}
          <ArticleLink href={LINKS.priceGaps}>
            الفجوات السعرية
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.leverage}>
            مخاطر الرافعة المالية
          </ArticleLink>{" "}
          على تكوين صورة أكثر واقعية عن
          ظروف التنفيذ خلال القرارات الاقتصادية.
        </Paragraph>

        <Paragraph>
          كما تمثل{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          جزءاً مستقلاً عن عملية توقع اتجاه
          العملة، إذ لا تضمن صحة التحليل
          الاقتصادي تحقيق نتيجة إيجابية
          في التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة التقرير"
        title="الخلاصة: كيف نفهم تأثير المركزي الأوروبي على اليورو؟"
      >
        <Paragraph>
          تؤثر قرارات البنك المركزي الأوروبي
          على سعر اليورو من خلال توقعات الفائدة
          والعوائد وتدفقات رؤوس الأموال
          والتطورات الاقتصادية. لكن هذه
          العلاقة ليست ثابتة أو أحادية الاتجاه.
        </Paragraph>

        <Paragraph>
          ويكمن المفتاح لفهم رد فعل سوق العملات
          في التمييز بين القرار الذي اتخذه
          البنك فعلياً والقرار الذي كانت
          الأسواق تتوقعه، مع مراعاة التغيرات
          المحتملة في مسار السياسة النقدية
          المستقبلية.
        </Paragraph>

        <Panel
          title="أهم ما يجب معرفته عن قرارات المركزي الأوروبي"
          icon={<ShieldCheck size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <BulletList
              items={[
                "رفع أسعار الفائدة لا يضمن ارتفاع اليورو.",
                "خفض الفائدة قد يتزامن مع ارتفاع العملة إذا كانت توقعات السوق أكثر تيسيراً.",
                "المؤتمر الصحفي قد يكون مؤثراً بقدر القرار نفسه.",
                "الفارق المتوقع بين السياسة النقدية الأوروبية والأمريكية عنصر أساسي في تحليل EUR/USD.",
                "الظروف الاقتصادية وشهية المخاطرة قد تغير التأثير التقليدي للفائدة.",
                "التحركات التاريخية تساعد على الفهم، لكنها لا تضمن تكرار النتيجة مستقبلاً.",
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          وللاطلاع على السيناريوهات المتعلقة
          باتجاه العملة الأوروبية خلال العام
          المقبل، يمكن متابعة تقرير{" "}
          <ArticleLink href={LINKS.euroForecast}>
            توقعات اليورو مقابل الدولار 2027
          </ArticleLink>.
        </Paragraph>

        <RelatedResources />
      </ArticleSection>

      {/* =====================================================
          REFERENCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول تأثير قرارات البنك المركزي الأوروبي على اليورو"
      >
        <div className="space-y-3">
          {FAQS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
            >
              {item.answer}
            </FAQItem>
          ))}
        </div>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم هذا المقال معلومات اقتصادية
          وتعليمية عامة، ولا يتضمن توصيات
          بشراء أو بيع العملات. الرسوم
          والسيناريوهات الافتراضية لأغراض
          الشرح فقط. ينطوي تداول الفوركس
          وعقود الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة، وقد
          يؤدي إلى خسارة جزء من رأس المال
          أو كامل رأس المال المستثمر،
          وقد تتجاوزه الخسائر بحسب شروط
          الحساب والحماية التنظيمية المتاحة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}