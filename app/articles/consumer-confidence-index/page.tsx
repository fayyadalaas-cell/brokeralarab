import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Landmark,
  DollarSign,
  Coins,
  ShoppingCart,
  CalendarDays,
  Scale,
  Users,
  Globe2,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
  Target,
  Wallet,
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

const SLUG = "consumer-confidence-index";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "مؤشر ثقة المستهلك وتأثيره على الأسواق المالية",

  shortTitle: "مؤشر ثقة المستهلك",

  seoTitle: "مؤشر ثقة المستهلك وتأثيره على الأسواق",

  description:
    "تعرف على مؤشر ثقة المستهلك وكيفية قراءة نتائجه، والفرق بين مؤشر Conference Board وجامعة ميشيغان، وتأثيره على الدولار والذهب والأسهم وأسعار الفائدة.",

  subcategory: CATEGORY,

  articleType: "المؤشرات الاقتصادية وتحليل الأسواق",

  author: "فريق تحرير بروكر العرب",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "مؤشر ثقة المستهلك الأمريكي وتأثير مستويات الإنفاق والتوقعات الاقتصادية على الدولار والأسهم والأسواق المالية",

  heroCaption:
    "يعكس مؤشر ثقة المستهلك تقييم الأسر للظروف الاقتصادية الحالية وتوقعاتها المستقبلية، وقد يؤثر في توقعات النمو والتضخم والسياسة النقدية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  fundamental: "/articles/what-is-fundamental-analysis",

  technical: "/articles/what-is-technical-analysis",

  calendar: "/tools/economic-calendar",

  interestRates: "/interest-rates/fed",

  dollarIndex: "/articles/us-dollar-index-dxy",

  dollarForecast: "/articles/us-dollar-forecast-2027",

  goldForecast: "/articles/gold-price-forecast-2027",

  goldDollar: "/articles/gold-us-dollar-relationship",

  goldInflation: "/articles/us-inflation-impact-on-gold",

  goldFed: "/articles/gold-reaction-fed-decisions",

  goldJobs: "/articles/us-jobs-report-impact-on-gold",

  oilDollar: "/articles/oil-prices-us-dollar-relationship",

  oilForecast: "/articles/oil-price-forecast-2027",

  vix: "/articles/vix-volatility-index",

  sp500: "/articles/sp500-trading-guide",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  dowJones: "/articles/dow-jones-forecast-2027",

  eurusd: "/articles/how-to-trade-eurusd",

  eurusdForecast: "/articles/eur-usd-forecast-2027",

  marketReview: "/articles/global-markets-performance-2026",

  risk: "/articles/forex-risk-money-management",

  spread: "/articles/fixed-vs-variable-spread",

  slippage: "/articles/forex-slippage",

  xs: "/brokers/xs",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "The Conference Board – مؤشر ثقة المستهلك الأمريكي",

    url:
      "https://www.conference-board.org/topics/consumer-confidence/",
  },
  {
    title:
      "University of Michigan – استطلاعات معنويات المستهلك",

    url:
      "https://www.sca.isr.umich.edu/",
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
    "مؤشر ثقة المستهلك",
    "ثقة المستهلك الأمريكي",
    "مؤشر ميشيغان",
    "المؤشرات الاقتصادية",
    "التحليل الأساسي",
    "الدولار الأمريكي",
    "أسعار الفائدة",
    "الأسواق المالية",
    "Consumer Confidence Index",
    "Consumer Sentiment",
  ],

  keywords: [
    "مؤشر ثقة المستهلك",
    "ما هو مؤشر ثقة المستهلك",
    "مؤشر ثقة المستهلك الأمريكي",
    "تأثير مؤشر ثقة المستهلك على الدولار",
    "تأثير ثقة المستهلك على الذهب",
    "مؤشر ثقة المستهلك CB",
    "مؤشر ثقة المستهلك CCI",
    "مؤشر ثقة المستهلك ميشيغان",
    "موعد صدور مؤشر ثقة المستهلك",
    "كيفية قراءة مؤشر ثقة المستهلك",
    "ثقة المستهلك وأسعار الفائدة",
    "ثقة المستهلك والركود الاقتصادي",
    "Consumer Confidence Index",
    "Michigan Consumer Sentiment",
    "CB Consumer Confidence",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Consumer Confidence Index",
    },
    {
      "@type": "Thing",
      name: "Consumer Sentiment Index",
    },
    {
      "@type": "Organization",
      name: "The Conference Board",
    },
    {
      "@type": "Organization",
      name: "University of Michigan",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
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
    id: "what-is-consumer-confidence",
    label: "ما هو مؤشر ثقة المستهلك؟",
  },
  {
    id: "calculation",
    label: "كيف يتم احتساب المؤشر؟",
  },
  {
    id: "conference-board-vs-michigan",
    label: "الفرق بين مؤشر CB وميشيغان",
  },
  {
    id: "release-schedule",
    label: "مواعيد صدور المؤشر",
  },
  {
    id: "reading-the-index",
    label: "كيفية قراءة نتائج المؤشر",
  },
  {
    id: "historical-example",
    label: "مثال فعلي من ديسمبر 2026",
  },
  {
    id: "impact-on-dollar",
    label: "تأثير المؤشر على الدولار",
  },
  {
    id: "impact-on-gold",
    label: "تأثير المؤشر على الذهب",
  },
  {
    id: "impact-on-stocks-bonds",
    label: "تأثير المؤشر على الأسهم والسندات",
  },
  {
    id: "impact-on-oil",
    label: "تأثير ثقة المستهلك على النفط",
  },
  {
    id: "inflation-interest-rates",
    label: "علاقته بالتضخم والفائدة",
  },
  {
    id: "recession",
    label: "ثقة المستهلك والركود الاقتصادي",
  },
  {
    id: "market-scenarios",
    label: "سيناريوهات تفاعل الأسواق",
  },
  {
    id: "other-economic-indicators",
    label: "مقارنته بالمؤشرات الاقتصادية الأخرى",
  },
  {
    id: "common-mistakes",
    label: "أخطاء تحليل نتائج المؤشر",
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
   SHARED UI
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
    <bdi
      dir="ltr"
      className={`inline-block font-bold tabular-nums ${colors[color]}`}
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
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div
      dir="rtl"
      className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="flex shrink-0 items-center text-[#e1b95c]">
          {icon}
        </span>

        <div className="min-w-0 text-sm font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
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
   RESPONSIVE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  minWidth = 550,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="rtl"
          style={{ minWidth }}
          className="!m-0 w-full border-collapse text-[13px] leading-7 lg:text-[14px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-black text-[#102747] ${
                    index === 0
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >
                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-4 py-4 align-middle ${
                      index === 0
                        ? "!text-right font-bold text-[#102747]"
                        : "!text-center text-slate-700"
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
            className="p-3.5"
          >
            <div className="mb-3 text-[13px] font-black text-[#102747]">
              {row[0]}
            </div>

            <div className="space-y-2.5">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3 text-[12px] leading-6"
                >
                  <span className="max-w-[42%] text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <span className="min-w-0 flex-1 text-left font-medium text-slate-700">
                    {cell}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   INFORMATION CARDS
========================================================= */

type InformationItem = {
  icon: ReactNode;
  title: string;
  description: ReactNode;
};

function InformationCards({
  items,
}: {
  items: InformationItem[];
}) {
  return (
    <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[#176ac8]">
              {item.icon}
            </span>

            <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   INDEX OVERVIEW
========================================================= */

function IndexOverview() {
  const metrics = [
    {
      value: "CCI",
      title: "الاختصار الشائع",
      detail: "Consumer Confidence Index",
    },
    {
      value: "1985",
      title: "سنة الأساس",
      detail: "لمؤشر Conference Board",
    },
    {
      value: "5",
      title: "أسئلة رئيسية",
      detail: "تدخل في احتساب المؤشر العام",
    },
    {
      value: "6 أشهر",
      title: "أفق التوقعات",
      detail: "الأوضاع الاقتصادية والوظائف والدخل",
    },
  ];

  return (
    <Panel
      title="مؤشر ثقة المستهلك في لمحة"
      icon={<Users size={21} />}
      footnote="تخص هذه المعلومات مؤشر ثقة المستهلك الأمريكي الصادر عن The Conference Board."
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 lg:grid-cols-4">
        {metrics.map((item) => (
          <div
            key={item.title}
            className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-lg font-black text-[#176ac8] sm:text-2xl">
              {item.value}
            </div>

            <div className="mt-2 text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div className="mt-auto pt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.detail}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIDENCE TRANSMISSION
========================================================= */

function ConfidenceTransmission() {
  const scenarios = [
    {
      title: "ارتفاع ثقة المستهلك",
      icon: <TrendingUp size={19} />,
      color: "text-emerald-700",
      background: "bg-emerald-50",
      steps: [
        "تحسن النظرة إلى الاقتصاد والدخل",
        "زيادة محتملة في الرغبة بالإنفاق",
        "تحسن محتمل في الطلب والإيرادات",
        "دعم النشاط الاقتصادي",
      ],
    },
    {
      title: "انخفاض ثقة المستهلك",
      icon: <TrendingDown size={19} />,
      color: "text-red-700",
      background: "bg-red-50",
      steps: [
        "تزايد المخاوف بشأن الوظائف والدخل",
        "تأجيل محتمل للمشتريات الكبيرة",
        "ضعف محتمل في الإنفاق والطلب",
        "تباطؤ النشاط الاقتصادي",
      ],
    },
  ];

  return (
    <Panel
      title="كيف تنتقل ثقة المستهلك إلى الاقتصاد؟"
      icon={<Activity size={21} />}
      footnote="مخطط توضيحي لمسارات اقتصادية محتملة، وليس علاقة حتمية بين الثقة والإنفاق الفعلي."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        {scenarios.map((scenario) => (
          <div
            key={scenario.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div
              className={`flex items-center justify-center gap-2 rounded-lg p-3 text-[14px] font-black ${scenario.background} ${scenario.color}`}
            >
              {scenario.icon}

              {scenario.title}
            </div>

            <div className="mt-3 flex flex-1 flex-col">
              {scenario.steps.map((step, index) => (
                <div key={step}>
                  <div className="flex min-h-[52px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-[12px] font-medium leading-6 text-slate-700 sm:text-[13px]">
                    {step}
                  </div>

                  {index < scenario.steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="py-1 text-center text-lg font-bold text-[#b28c3e]"
                    >
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   INDEX COMPONENTS
========================================================= */

function IndexComponents() {
  return (
    <Panel
      title="المكونات الرئيسية لمؤشر Conference Board"
      icon={<BarChart3 size={21} />}
      footnote="يمثل عدد الأسئلة وزن كل مجموعة في المؤشر العام، وليس نسبة المستهلكين المتفائلين."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2.5">
            <Activity
              size={20}
              className="shrink-0 text-[#176ac8]"
            />

            <div>
              <div className="font-black text-[#102747]">
                مؤشر الوضع الحالي
              </div>

              <div className="text-[11px] text-slate-500">
                Present Situation Index
              </div>
            </div>
          </div>

          <div className="my-4 text-center">
            <NumberValue color="blue">
              <span className="text-3xl">2 / 5</span>
            </NumberValue>
          </div>

          <BulletList
            items={[
              "تقييم ظروف الأعمال الحالية.",
              "تقييم أوضاع سوق العمل الحالية.",
            ]}
          />
        </div>

        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2.5">
            <Target
              size={20}
              className="shrink-0 text-[#b28c3e]"
            />

            <div>
              <div className="font-black text-[#102747]">
                مؤشر التوقعات المستقبلية
              </div>

              <div className="text-[11px] text-slate-500">
                Expectations Index
              </div>
            </div>
          </div>

          <div className="my-4 text-center">
            <NumberValue color="blue">
              <span className="text-3xl">3 / 5</span>
            </NumberValue>
          </div>

          <BulletList
            items={[
              "توقعات ظروف الأعمال خلال ستة أشهر.",
              "توقعات فرص العمل خلال ستة أشهر.",
              "توقعات دخل الأسرة خلال ستة أشهر.",
            ]}
          />
        </div>
      </div>

      <div
        dir="ltr"
        className="mt-4 flex h-9 overflow-hidden rounded-lg text-xs font-black text-white"
      >
        <div className="flex w-[40%] items-center justify-center bg-[#176ac8]">
          40%
        </div>

        <div className="flex w-[60%] items-center justify-center bg-[#b28c3e]">
          60%
        </div>
      </div>

      <div className="mt-2 flex justify-between gap-3 text-[11px] text-slate-600">
        <span>التوقعات المستقبلية</span>

        <span>الوضع الحالي</span>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR EXAMPLE
========================================================= */

function EconomicReleaseExample() {
  return (
    <Panel
      title="مثال على قراءة مؤشر ثقة المستهلك"
      icon={<CalendarDays size={21} />}
      footnote="بيانات افتراضية للتوضيح، وليست نتائج إعلان اقتصادي حقيقي."
    >
      <div className="grid grid-cols-3 items-stretch gap-2.5">
        {[
          {
            label: "السابق",
            value: "96.0",
            color: "text-[#102747]",
          },
          {
            label: "المتوقع",
            value: "98.0",
            color: "text-[#176ac8]",
          },
          {
            label: "الفعلي",
            value: "103.0",
            color: "text-emerald-700",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white px-2 py-4 text-center sm:p-5"
          >
            <div className="text-[11px] text-slate-500 sm:text-[13px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-xl font-black tabular-nums sm:text-3xl ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3.5 text-center">
          <div className="text-[12px] font-bold text-emerald-800">
            الفرق عن التوقعات
          </div>

          <div className="mt-2 text-xl">
            <NumberValue color="green">
              +5.0
            </NumberValue>
          </div>

          <div className="mt-1 text-[11px] text-emerald-700">
            نقاط مؤشر
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#eaf3fc] p-3.5 text-center">
          <div className="text-[12px] font-bold text-[#176ac8]">
            التغير عن القراءة السابقة
          </div>

          <div className="mt-2 text-xl">
            <NumberValue color="blue">
              +7.0
            </NumberValue>
          </div>

          <div className="mt-1 text-[11px] text-slate-600">
            نقاط مؤشر
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL DECEMBER 2026 EXAMPLE
========================================================= */

function HistoricalExample() {
  const data = [
    {
      name: "Conference Board",
      previous: 102.4,
      current: 92.2,
      change: -10.2,
      bullish: false,
    },
    {
      name: "University of Michigan",
      previous: 51.5,
      current: 56.4,
      change: 4.9,
      bullish: true,
    },
  ];

  return (
    <Panel
      title="مقارنة نتائج ثقة المستهلك في ديسمبر 2026"
      icon={<BarChart3 size={21} />}
      footnote="المصدر: The Conference Board وجامعة ميشيغان. مقارنة بين قراءات نوفمبر وديسمبر كما وردت في إصدارات ديسمبر 2026. لكل مؤشر منهجية وسنة أساس مختلفة."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div
              dir="ltr"
              className="flex min-h-7 items-center justify-center text-center text-sm font-black text-[#102747] sm:text-[16px]"
            >
              {item.name}
            </div>

            <div className="mt-5 space-y-4">
              {[
                {
                  label: "نوفمبر",
                  value: item.previous,
                  color: "#94a3b8",
                },
                {
                  label: "ديسمبر",
                  value: item.current,
                  color: item.bullish
                    ? "#059669"
                    : "#dc3545",
                },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600">
                    <span>{bar.label}</span>

                    <NumberValue>
                      {bar.value.toFixed(1)}
                    </NumberValue>
                  </div>

                  <div
                    dir="ltr"
                    className="h-9 overflow-hidden rounded-md bg-slate-100"
                  >
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${(bar.value / 120) * 100}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-5 rounded-lg p-3 text-center ${
                item.bullish
                  ? "bg-emerald-50"
                  : "bg-red-50"
              }`}
            >
              <div className="text-xl">
                <NumberValue
                  color={item.bullish ? "green" : "red"}
                >
                  {item.change > 0 ? "+" : ""}
                  {item.change.toFixed(1)}
                </NumberValue>
              </div>

              <div className="mt-1 text-[11px] text-slate-600">
                التغير الشهري بالنقاط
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

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker():
  Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "xs")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Consumer Confidence Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Consumer Confidence Featured Broker]",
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

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const name =
    broker.name_en || broker.name || "XS";

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة التداول"
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm sm:my-9"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#b28c3e]" />

      <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[145px_minmax(0,1fr)_auto] sm:gap-4 sm:p-4 lg:grid-cols-[155px_minmax(0,1fr)_auto]">
        <Link
          href={LINKS.xs}
          className="flex h-[70px] min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 sm:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`شعار شركة ${name}`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain !scale-[1.4] origin-center"
            />
          ) : (
            <span className="text-base font-black text-[#102747]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0 border-r border-white/10 pr-3 sm:border-r-0 sm:pr-0">
          <div className="text-[11px] font-black leading-6 text-[#f1d78a] sm:text-[14px]">
            تعرف على شركة التداول
          </div>

          <div className="mt-1 hidden text-[13px] leading-6 text-slate-200 lg:block">
            تعرف على حسابات التداول والمنصات والتكاليف
            والتراخيص من خلال تقييم بروكر العرب.
          </div>
        </div>

        <div className="col-span-2 flex min-w-0 gap-2 sm:col-span-1">
          <Link
            href={LINKS.xs}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 text-center !text-[12px] font-black !text-white !no-underline transition hover:bg-white/10 sm:min-w-[110px] sm:!text-[13px]"
          >
            اقرأ التقييم
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-l from-[#e5bd59] to-[#f8db79] px-3 text-center !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:min-w-[120px] sm:!text-[13px]"
            >
              فتح حساب

              <ArrowLeft
                size={14}
                className="hidden lg:block"
              />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2.5 text-center text-[10px] leading-5 text-slate-300 sm:text-[11px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   MARKET IMPACT CARDS
========================================================= */

function MarketImpactCards() {
  const markets = [
    {
      title: "الدولار الأمريكي",
      symbol: "USD",
      icon: <DollarSign size={21} />,
      strong: "دعم محتمل مع تحسن توقعات النمو والفائدة.",
      weak: "ضغط محتمل عند زيادة توقعات خفض الفائدة.",
    },
    {
      title: "الذهب",
      symbol: "XAU/USD",
      icon: <Coins size={21} />,
      strong: "ضغط محتمل إذا ارتفعت العوائد الحقيقية والدولار.",
      weak: "دعم محتمل مع انخفاض العوائد وزيادة المخاوف.",
    },
    {
      title: "الأسهم",
      symbol: "Equities",
      icon: <TrendingUp size={21} />,
      strong: "تحسن محتمل في توقعات الإيرادات والأرباح.",
      weak: "مخاوف بشأن الإنفاق ونمو أرباح الشركات.",
    },
    {
      title: "السندات",
      symbol: "Bonds",
      icon: <Landmark size={21} />,
      strong: "احتمال ارتفاع العوائد إذا تحسنت توقعات النمو.",
      weak: "احتمال انخفاض العوائد مع توقعات التيسير النقدي.",
    },
    {
      title: "النفط",
      symbol: "WTI / Brent",
      icon: <Activity size={21} />,
      strong: "تحسن محتمل في توقعات الطلب على الطاقة.",
      weak: "مخاوف بشأن نمو الطلب والاستهلاك.",
    },
    {
      title: "تقلبات الأسواق",
      symbol: "VIX",
      icon: <BarChart3 size={21} />,
      strong: "قد تتراجع المخاوف إذا تحسنت النظرة الاقتصادية.",
      weak: "قد ترتفع التقلبات عند تزايد مخاوف النمو.",
    },
  ];

  return (
    <Panel
      title="التأثير المحتمل لثقة المستهلك على الأسواق"
      icon={<Globe2 size={21} />}
      footnote="السيناريوهات مشروطة بثبات العوامل الأخرى، ولا تمثل توقعاً مؤكداً لاتجاه الأسعار."
    >
      <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((market) => (
          <div
            key={market.symbol}
            className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="shrink-0 text-[#176ac8]">
                {market.icon}
              </span>

              <div>
                <div className="text-[14px] font-black text-[#102747]">
                  {market.title}
                </div>

                <div
                  dir="ltr"
                  className="text-[11px] text-slate-500"
                >
                  {market.symbol}
                </div>
              </div>
            </div>

            <div className="mt-4 grid flex-1 grid-rows-2 gap-2.5">
              <div className="rounded-lg bg-emerald-50 p-3">
                <div className="text-[11px] font-black text-emerald-700">
                  ارتفاع الثقة
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-700">
                  {market.strong}
                </div>
              </div>

              <div className="rounded-lg bg-red-50 p-3">
                <div className="text-[11px] font-black text-red-700">
                  انخفاض الثقة
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-700">
                  {market.weak}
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
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هو مؤشر ثقة المستهلك؟",

    answer:
      "مؤشر اقتصادي يعتمد على استطلاعات رأي الأسر لقياس تقييمها للظروف الاقتصادية الحالية وتوقعاتها المستقبلية، بما يشمل فرص العمل والدخل والوضع الاقتصادي العام.",
  },
  {
    question: "ما معنى مؤشر ثقة المستهلك CCI؟",

    answer:
      "CCI هو اختصار Consumer Confidence Index، أي مؤشر ثقة المستهلك. ويشير في سياق البيانات الأمريكية عادة إلى المؤشر الصادر عن مؤسسة The Conference Board.",
  },
  {
    question: "متى يصدر مؤشر ثقة المستهلك الأمريكي؟",

    answer:
      "يصدر مؤشر Conference Board شهرياً، عادة في آخر يوم ثلاثاء من الشهر عند الساعة العاشرة صباحاً بتوقيت نيويورك، مع احتمال تعديل الموعد بسبب العطلات أو جدول النشر الرسمي.",
  },
  {
    question: "ما الفرق بين مؤشر ثقة المستهلك ومؤشر ميشيغان؟",

    answer:
      "يقيس مؤشر Conference Board تقييم ظروف الأعمال والوظائف والتوقعات المستقبلية للدخل وسوق العمل، بينما يركز مؤشر جامعة ميشيغان على الأوضاع المالية الشخصية وتقييم الاقتصاد وظروف شراء السلع المعمرة. ويختلف المؤشران في المنهجية وسنة الأساس ومواعيد الإصدار.",
  },
  {
    question: "هل ارتفاع ثقة المستهلك يؤدي إلى ارتفاع الدولار؟",

    answer:
      "قد يدعم ارتفاع الثقة الدولار إذا عزز توقعات النمو أو أدى إلى ارتفاع توقعات أسعار الفائدة الأمريكية، لكن النتيجة تعتمد على التضخم وعوائد السندات وتوقعات السياسة النقدية والبيانات الأخرى.",
  },
  {
    question: "كيف يؤثر مؤشر ثقة المستهلك على الذهب؟",

    answer:
      "ينتقل تأثيره على الذهب بصورة غير مباشرة من خلال الدولار الأمريكي والعوائد الحقيقية وتوقعات الفائدة والطلب على الملاذات الآمنة. وقد تختلف استجابة الذهب بحسب الظروف الاقتصادية المحيطة بالإعلان.",
  },
  {
    question: "هل انخفاض مؤشر ثقة المستهلك دون 100 يعني ركوداً؟",

    answer:
      "لا. مستوى 100 يمثل قيمة مرجعية مرتبطة بسنة الأساس في مؤشر Conference Board، وليس حداً ثابتاً يفصل بين النمو والركود.",
  },
  {
    question: "هل ثقة المستهلك مؤشر استباقي؟",

    answer:
      "يمكن أن يقدم المؤشر إشارات مبكرة بشأن اتجاهات الإنفاق والنشاط الاقتصادي، إلا أنه يقيس آراء المستهلكين وتوقعاتهم ولا يقيس إنفاقهم الفعلي، ولذلك لا يضمن التنبؤ بالأوضاع الاقتصادية المستقبلية.",
  },
  {
    question: "هل مؤشر CCI الاقتصادي هو نفسه مؤشر CCI الفني؟",

    answer:
      "لا. مؤشر ثقة المستهلك Consumer Confidence Index مؤشر اقتصادي يعتمد على استطلاعات الرأي، بينما مؤشر Commodity Channel Index مؤشر فني يعتمد على بيانات الأسعار لقياس انحراف السعر عن متوسطه.",
  },
  {
    question: "هل يمكن استخدام ثقة المستهلك وحدها لتوقع حركة الأسواق؟",

    answer:
      "لا توجد علاقة ثابتة تضمن اتجاه الأسواق بعد صدور المؤشر. يعتمد التحليل على مقارنة النتيجة بتوقعات السوق والبيانات الاقتصادية الأخرى وتفسيرات المستثمرين وتطور توقعات السياسة النقدية.",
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

export default async function ConsumerConfidenceArabicPage() {
  const featuredBroker = await getFeaturedBroker();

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
            يعد{" "}
            <Strong>مؤشر ثقة المستهلك</Strong>{" "}
            أحد المؤشرات الاقتصادية التي تساعد على فهم
            نظرة الأسر إلى الوضع الاقتصادي الحالي
            وتوقعاتها بشأن الدخل وفرص العمل والظروف
            المعيشية خلال الفترة المقبلة.
          </Paragraph>

          <Paragraph>
            وتنبع أهمية هذا المؤشر من الدور الكبير
            للإنفاق الاستهلاكي في الاقتصاد الأمريكي،
            إذ يمثل نحو ثلثي النشاط الاقتصادي، مما يجعل
            تغير توقعات المستهلكين عاملاً مهماً عند
            دراسة احتمالات النمو أو التباطؤ.
          </Paragraph>

          <Paragraph>
            كما تتابع الأسواق المالية نتائج ثقة
            المستهلك لما قد تحمله من إشارات بشأن
            الطلب المستقبلي وأرباح الشركات والتضخم
            وأسعار الفائدة، وهي عوامل ترتبط بتحركات
            الدولار الأمريكي والذهب والأسهم والسندات.
          </Paragraph>

          <Paragraph>
            في هذا المقال من بروكر العرب، نتعرف على
            كيفية احتساب المؤشر وقراءة نتائجه، والفرق
            بين مؤشر Conference Board ومؤشر جامعة
            ميشيغان، مع توضيح قنوات تأثيرهما على
            الأسواق المالية باستخدام أمثلة رقمية وعملية.
          </Paragraph>

          <IndexOverview />
        </>
      }
    >
      {/* =================================================
          WHAT IS CONSUMER CONFIDENCE?
      ================================================= */}

      <ArticleSection
        id="what-is-consumer-confidence"
        eyebrow="المؤشرات الاقتصادية"
        title="ما هو مؤشر ثقة المستهلك؟"
      >
        <Paragraph>
          مؤشر ثقة المستهلك، المعروف باللغة الإنجليزية
          باسم{" "}
          <Strong>
            Consumer Confidence Index (CCI)
          </Strong>
          ، هو مقياس اقتصادي يعتمد على استطلاعات
          رأي المستهلكين لمعرفة مدى تفاؤلهم أو
          تشاؤمهم بشأن الاقتصاد وأوضاعهم المالية.
        </Paragraph>

        <Paragraph>
          فعندما يشعر المستهلك باستقرار دخله وتوافر
          فرص العمل وتحسن ظروف الاقتصاد، قد يصبح
          أكثر استعداداً للإنفاق أو شراء السلع
          والخدمات. وفي المقابل، قد تدفعه المخاوف
          بشأن المستقبل إلى تأجيل بعض المشتريات
          وزيادة الادخار.
        </Paragraph>

        <Paragraph>
          لا يقيس المؤشر حجم الإنفاق الفعلي، بل
          يقيس التقييمات والتوقعات التي يمكن أن تؤثر
          في قرارات الإنفاق المستقبلية. ولهذا السبب
          يندرج ضمن المؤشرات القائمة على استطلاعات
          الرأي، أو ما يعرف بالبيانات النوعية
          Soft Data.
        </Paragraph>

        <ConfidenceTransmission />

        <SubHeading>
          لماذا تهتم الأسواق بثقة المستهلك الأمريكي؟
        </SubHeading>

        <Paragraph>
          يعتمد جزء كبير من الاقتصاد الأمريكي على
          الإنفاق الشخصي للأسر. ويمكن أن يؤثر تغير
          الطلب الاستهلاكي في إيرادات الشركات وخطط
          التوظيف والاستثمار، وبالتالي في توقعات
          النمو الاقتصادي.
        </Paragraph>

        <Paragraph>
          ولهذا تمثل ثقة المستهلك أحد العناصر
          المستخدمة في{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي للأسواق المالية
          </ArticleLink>
          ، إلى جانب بيانات التضخم والوظائف والناتج
          المحلي الإجمالي.
        </Paragraph>

        <Note title="الثقة ليست الإنفاق الفعلي" tone="blue">
          قد يشعر المستهلكون بالتشاؤم تجاه الاقتصاد
          بسبب ارتفاع الأسعار، بينما يستمر إنفاقهم
          نتيجة استقرار الدخل أو استخدام المدخرات
          والائتمان. ولذلك لا تكفي نتائج الاستطلاع
          وحدها للحكم على قوة الاستهلاك.
        </Note>
      </ArticleSection>

      {/* =================================================
          CALCULATION
      ================================================= */}

      <ArticleSection
        id="calculation"
        eyebrow="منهجية القياس"
        title="كيف يتم احتساب مؤشر ثقة المستهلك؟"
      >
        <Paragraph>
          تعتمد مؤسسة The Conference Board في
          إعداد المؤشر الأمريكي على استطلاع شهري
          يتضمن مجموعة من الأسئلة بشأن ظروف
          الاقتصاد وسوق العمل والتوقعات المستقبلية.
        </Paragraph>

        <Paragraph>
          وتدخل إجابات خمسة أسئلة رئيسية في
          احتساب المؤشر العام، موزعة بين تقييم
          الوضع الحالي وتوقع الظروف خلال الأشهر
          الستة المقبلة.
        </Paragraph>

        <IndexComponents />

        <SubHeading>
          ما معنى مستوى 100 نقطة؟
        </SubHeading>

        <Paragraph>
          يعتمد مؤشر Conference Board على سنة
          1985 بوصفها سنة أساس، حيث تساوي القيمة
          المرجعية للمؤشر 100 نقطة.
        </Paragraph>

        <Paragraph>
          ولا تعني قراءة 100 أن جميع المستهلكين
          متفائلون، كما لا يعني انخفاض المؤشر دون
          هذا المستوى دخول الاقتصاد في حالة ركود.
          تمثل القراءة مقارنة مع المستوى المرجعي
          المستخدم في احتساب المؤشر.
        </Paragraph>

        <Panel
          title="أمثلة على تفسير مستويات مؤشر الثقة"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "قراءة المؤشر",
              "المقارنة بسنة الأساس",
            ]}
            rows={[
              [
                <NumberValue key="a" color="green">
                  120
                </NumberValue>,
                "أعلى من المستوى المرجعي",
              ],
              [
                <NumberValue key="b">
                  100
                </NumberValue>,
                "تساوي المستوى المرجعي",
              ],
              [
                <NumberValue key="c" color="red">
                  80
                </NumberValue>,
                "أقل من المستوى المرجعي",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتكتسب القراءة معناها التحليلي عند مقارنتها
          بالقراءات السابقة واتجاه المؤشر خلال عدة
          أشهر، وليس بمجرد النظر إلى مستواها منفردة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          CONFERENCE BOARD VS MICHIGAN
      ================================================= */}

      <ArticleSection
        id="conference-board-vs-michigan"
        eyebrow="المؤشرات الأمريكية"
        title="الفرق بين مؤشر ثقة المستهلك CB ومؤشر جامعة ميشيغان"
      >
        <Paragraph>
          تظهر في التقويم الاقتصادي الأمريكي عدة
          بيانات مرتبطة بمعنويات المستهلكين، ومن
          أبرزها مؤشر Conference Board ومؤشر جامعة
          ميشيغان. ورغم تشابه الهدف العام، لا
          يمثل المؤشران المقياس نفسه.
        </Paragraph>

        <Panel
          title="مقارنة مؤشري ثقة المستهلك الأمريكي"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "وجه المقارنة",
              "Conference Board",
              "University of Michigan",
            ]}
            rows={[
              [
                "اسم المؤشر",
                "Consumer Confidence Index",
                "Index of Consumer Sentiment",
              ],
              [
                "سنة الأساس",
                "1985",
                "1966",
              ],
              [
                "التركيز الرئيسي",
                "الأعمال والوظائف والدخل",
                "الأوضاع المالية والاقتصاد وظروف الشراء",
              ],
              [
                "أفق التوقعات",
                "الأشهر الستة المقبلة",
                "آفاق قصيرة وطويلة الأجل",
              ],
              [
                "دورية النشر",
                "شهري",
                "قراءة أولية ونهائية شهرياً",
              ],
              [
                "الأهمية للأسواق",
                "توقعات النمو وسوق العمل",
                "المعنويات والأوضاع المالية وتوقعات التضخم",
              ],
              [
                "إمكانية اختلاف النتائج",
                "نعم",
                "نعم",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          مؤشر Conference Board
        </SubHeading>

        <Paragraph>
          يركز المؤشر على تقييم ظروف الأعمال الحالية
          وأوضاع سوق العمل، إلى جانب توقعات الأسر
          بشأن الوظائف والدخل والنشاط الاقتصادي
          خلال ستة أشهر.
        </Paragraph>

        <SubHeading>
          مؤشر معنويات المستهلك بجامعة ميشيغان
        </SubHeading>

        <Paragraph>
          يقيس مؤشر ميشيغان نظرة المستهلكين إلى
          أوضاعهم المالية الشخصية، وظروف الاقتصاد
          الحالية والمستقبلية، ومدى ملاءمة الظروف
          لشراء بعض السلع المعمرة.
        </Paragraph>

        <Paragraph>
          كما يتضمن استطلاع جامعة ميشيغان بيانات
          منفصلة بشأن توقعات المستهلكين للتضخم
          على المدى القصير والطويل، وهي معلومات
          تحظى باهتمام الأسواق عند تحليل توقعات
          السياسة النقدية.
        </Paragraph>

        <Note title="لماذا تختلف قراءة المؤشرين؟" tone="blue">
          تختلف الأسئلة والعينات ومنهجية الحساب
          وسنة الأساس بين المؤشرين. وقد تتحسن
          توقعات المستهلكين المتعلقة بأسعار السلع
          والشراء في الوقت الذي تتراجع فيه توقعاتهم
          بشأن فرص العمل. لذلك يمكن أن يرتفع
          أحد المؤشرين بينما ينخفض الآخر.
        </Note>
      </ArticleSection>

      {/* =================================================
          RELEASE SCHEDULE
      ================================================= */}

      <ArticleSection
        id="release-schedule"
        eyebrow="التقويم الاقتصادي"
        title="متى يصدر مؤشر ثقة المستهلك الأمريكي؟"
      >
        <Paragraph>
          يصدر مؤشر Conference Board عادة في آخر
          يوم ثلاثاء من كل شهر عند الساعة العاشرة
          صباحاً بتوقيت نيويورك، مع إمكانية تعديل
          موعد الإعلان وفق العطلات وجدول النشر.
        </Paragraph>

        <Paragraph>
          أما مؤشر جامعة ميشيغان، فيصدر عادة على
          مرحلتين، الأولى قراءة أولية خلال منتصف
          الشهر، والثانية قراءة نهائية قرب نهايته.
        </Paragraph>

        <Panel
          title="توقيت صدور مؤشر Conference Board"
          icon={<CalendarDays size={21} />}
          footnote="الأوقات مبنية على موعد اعتيادي قدره 10 صباحاً بتوقيت نيويورك. قد تتغير المواعيد في أيام العطلات."
        >
          <DataTable
            headers={[
              "الدولة",
              "التوقيت الصيفي الأمريكي",
              "التوقيت الشتوي الأمريكي",
            ]}
            rows={[
              [
                "الولايات المتحدة – نيويورك",
                <bdi key="a" dir="ltr">10:00 صباحاً</bdi>,
                <bdi key="b" dir="ltr">10:00 صباحاً</bdi>,
              ],
              [
                "السعودية",
                <bdi key="a" dir="ltr">05:00 مساءً</bdi>,
                <bdi key="b" dir="ltr">06:00 مساءً</bdi>,
              ],
              [
                "الكويت وقطر والبحرين",
                <bdi key="a" dir="ltr">05:00 مساءً</bdi>,
                <bdi key="b" dir="ltr">06:00 مساءً</bdi>,
              ],
              [
                "الإمارات وعُمان",
                <bdi key="a" dir="ltr">06:00 مساءً</bdi>,
                <bdi key="b" dir="ltr">07:00 مساءً</bdi>,
              ],
              [
                "الأردن",
                <bdi key="a" dir="ltr">05:00 مساءً</bdi>,
                <bdi key="b" dir="ltr">06:00 مساءً</bdi>,
              ],
            ]}
          />
        </Panel>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf5fc] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <CalendarDays size={22} />
              </span>

              <div>
                <div className="text-sm font-black text-[#102747] sm:text-[16px]">
                  تابع مواعيد البيانات الاقتصادية
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  القراءات الفعلية والمتوقعة والسابقة
                  حسب توقيتك المحلي.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.calendar}
              className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-3 !text-[13px] font-black !text-white !no-underline"
            >
              التقويم الاقتصادي

              <ArrowLeft size={15} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =================================================
          READING THE INDEX
      ================================================= */}

      <ArticleSection
        id="reading-the-index"
        eyebrow="قراءة البيانات الاقتصادية"
        title="كيفية قراءة نتائج مؤشر ثقة المستهلك"
      >
        <Paragraph>
          عند صدور البيانات الاقتصادية، يهتم
          المستثمرون بالفرق بين النتيجة المعلنة
          وتوقعات المحللين السابقة للإعلان، وليس
          فقط بارتفاع القراءة أو انخفاضها مقارنة
          بالشهر الماضي.
        </Paragraph>

        <InformationCards
          items={[
            {
              icon: <HistoryIcon />,
              title: "القراءة السابقة",
              description:
                "نتيجة الشهر السابق، والتي قد تخضع للمراجعة عند نشر البيانات الجديدة.",
            },
            {
              icon: <Target size={19} />,
              title: "القراءة المتوقعة",
              description:
                "توقعات المحللين قبل صدور البيانات، وتعكس إجماعاً تقريبياً للسوق.",
            },
            {
              icon: <Activity size={19} />,
              title: "القراءة الفعلية",
              description:
                "القيمة الجديدة التي تعلنها الجهة المسؤولة عن إصدار المؤشر.",
            },
          ]}
        />

        <EconomicReleaseExample />

        <Paragraph>
          في المثال السابق، ارتفع المؤشر من 96
          إلى 103 نقاط، بينما كانت توقعات المحللين
          عند 98 نقطة. وبذلك تتجاوز القراءة الجديدة
          التوقعات بخمس نقاط.
        </Paragraph>

        <Paragraph>
          وقد يدفع هذا الاختلاف الأسواق إلى إعادة
          تقييم توقعات النمو والاستهلاك والسياسة
          النقدية. لكن اتجاه الأسعار النهائي يعتمد
          على تفسير المستثمرين للنتيجة ضمن السياق
          الاقتصادي السائد.
        </Paragraph>

        <SubHeading>
          هل يمكن أن ينخفض المؤشر ويتجاوز التوقعات؟
        </SubHeading>

        <Paragraph>
          نعم. إذا كانت القراءة السابقة عند 105
          نقاط، وتوقع المحللون انخفاض المؤشر إلى
          95 نقطة، ثم جاءت القراءة الفعلية عند 100
          نقطة، فإن الثقة تكون قد تراجعت بالفعل،
          لكن النتيجة تظل أفضل من توقعات السوق.
        </Paragraph>

        <Panel
          title="ارتفاع الثقة لا يعني دائماً مفاجأة إيجابية"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "السيناريو",
              "السابق",
              "المتوقع",
              "الفعلي",
              "المفاجأة",
            ]}
            rows={[
              [
                "ارتفاع يفوق التوقعات",
                "96",
                "98",
                "103",
                <NumberValue key="p" color="green">+5</NumberValue>,
              ],
              [
                "ارتفاع أقل من التوقعات",
                "96",
                "105",
                "100",
                <NumberValue key="p" color="red">-5</NumberValue>,
              ],
              [
                "انخفاض أفضل من التوقعات",
                "105",
                "95",
                "100",
                <NumberValue key="p" color="green">+5</NumberValue>,
              ],
              [
                "انخفاض أكبر من المتوقع",
                "105",
                "100",
                "94",
                <NumberValue key="p" color="red">-6</NumberValue>,
              ],
              [
                "قراءة مطابقة للتوقعات",
                "96",
                "100",
                "100",
                "0",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =================================================
          HISTORICAL EXAMPLE
      ================================================= */}

      <ArticleSection
        id="historical-example"
        eyebrow="دراسة حالة اقتصادية"
        title="مثال فعلي: نتائج ثقة المستهلك في ديسمبر 2026"
      >
        <Paragraph>
          تقدم بيانات ديسمبر 2026 مثالاً عملياً
          على إمكانية اختلاف اتجاه مؤشرات ثقة
          المستهلك الأمريكية خلال الفترة نفسها.
        </Paragraph>

        <Paragraph>
          تراجع مؤشر Conference Board من 102.4
          نقطة في نوفمبر إلى 92.2 نقطة في ديسمبر،
          وفق التقرير الصادر في 22 ديسمبر 2026.
        </Paragraph>

        <Paragraph>
          وفي المقابل، ارتفع مؤشر معنويات المستهلك
          بجامعة ميشيغان من 51.5 نقطة في نوفمبر
          إلى 56.4 نقطة في القراءة النهائية لديسمبر.
        </Paragraph>

        <HistoricalExample />

        <Panel
          title="تفاصيل مكونات المؤشرين في ديسمبر 2026"
          icon={<Activity size={21} />}
          footnote="قيم المؤشرات الفرعية كما وردت في التقارير الرسمية لديسمبر 2026."
        >
          <DataTable
            headers={[
              "المؤشر",
              "الوضع الحالي",
              "التوقعات المستقبلية",
              "المؤشر العام",
            ]}
            rows={[
              [
                "Conference Board",
                "119.9",
                "73.8",
                "92.2",
              ],
              [
                "جامعة ميشيغان",
                "52.9",
                "58.7",
                "56.4",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          ماذا نستفيد من هذه المقارنة؟
        </SubHeading>

        <Paragraph>
          توضح البيانات أن الاعتماد على مؤشر واحد
          قد يقدم صورة غير مكتملة عن معنويات
          المستهلك الأمريكي. فقد تتحسن بعض أبعاد
          النظرة المستقبلية لدى الأسر، بينما تتراجع
          أبعاد أخرى مرتبطة بسوق العمل أو ظروف
          النشاط الاقتصادي.
        </Paragraph>

        <Paragraph>
          كما أن المقارنة المباشرة بين مستوى 92.2
          ومستوى 56.4 لا تصلح للحكم على أن أحد
          المؤشرين يعكس ثقة أعلى من الآخر، بسبب
          اختلاف مقياسهما ومنهجيتهما.
        </Paragraph>

        <Note title="حدود المقارنة" tone="blue">
          توضح هذه الدراسة اختلاف اتجاه المؤشرين
          فقط، ولا تتضمن قياساً للعلاقة السببية بين
          صدور البيانات وحركة الأسعار في الأسواق
          خلال ديسمبر 2026.
        </Note>
      </ArticleSection>

      {/* =================================================
          USD IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-dollar"
        eyebrow="أسواق العملات"
        title="تأثير مؤشر ثقة المستهلك على الدولار الأمريكي"
      >
        <Paragraph>
          يتأثر الدولار الأمريكي بعدة عوامل تشمل
          توقعات النمو والفائدة والتضخم وفروق
          العوائد بين الولايات المتحدة والاقتصادات
          الأخرى.
        </Paragraph>

        <Paragraph>
          عندما تأتي نتائج ثقة المستهلك أقوى من
          المتوقع، قد تتزايد التقديرات بشأن قوة
          الاستهلاك والنشاط الاقتصادي. وإذا دفعت
          هذه النتائج الأسواق إلى توقع تأجيل خفض
          الفائدة أو استمرار ارتفاعها، فقد يحصل
          الدولار على دعم إضافي.
        </Paragraph>

        <Panel
          title="قنوات تأثير ثقة المستهلك على الدولار"
          icon={<DollarSign size={21} />}
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            <div className="flex h-full flex-col rounded-xl border border-emerald-100 bg-white p-4">
              <div className="flex items-center gap-2 font-black text-emerald-700">
                <TrendingUp size={19} />

                نتيجة أقوى من المتوقع
              </div>

              <BulletList
                items={[
                  "تحسن محتمل في توقعات النمو.",
                  "تراجع محتمل في احتمالات خفض الفائدة.",
                  "ارتفاع محتمل في عوائد الأصول الدولارية.",
                  "دعم محتمل لقيمة الدولار.",
                ]}
              />
            </div>

            <div className="flex h-full flex-col rounded-xl border border-red-100 bg-white p-4">
              <div className="flex items-center gap-2 font-black text-red-700">
                <TrendingDown size={19} />

                نتيجة أضعف من المتوقع
              </div>

              <BulletList
                items={[
                  "تزايد مخاوف تباطؤ الاستهلاك.",
                  "ارتفاع محتمل في توقعات خفض الفائدة.",
                  "انخفاض محتمل في عوائد السندات.",
                  "ضغط محتمل على قيمة الدولار.",
                ]}
              />
            </div>
          </div>
        </Panel>

        <Paragraph>
          لكن قد يرتفع الدولار رغم ضعف ثقة
          المستهلك إذا أدت البيانات إلى موجة
          عزوف عن المخاطر وزيادة الطلب العالمي
          على السيولة الدولارية.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة الاتجاه العام للعملة
          الأمريكية من خلال{" "}
          <ArticleLink href={LINKS.dollarIndex}>
            مؤشر الدولار DXY
          </ArticleLink>
          ، مع الأخذ في الاعتبار أن استجابة
          أزواج العملات تتأثر أيضاً بأوضاع
          الاقتصاد الآخر وسياسة بنكه المركزي.
        </Paragraph>

        <Paragraph>
          اقرأ أيضاً{" "}
          <ArticleLink href={LINKS.eurusdForecast}>
            توقعات اليورو مقابل الدولار
          </ArticleLink>{" "}
          لفهم أثر الفروق في توقعات النمو والسياسة
          النقدية بين الولايات المتحدة ومنطقة اليورو.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          GOLD IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-gold"
        eyebrow="أسواق المعادن الثمينة"
        title="تأثير مؤشر ثقة المستهلك على أسعار الذهب"
      >
        <Paragraph>
          لا يرتبط الذهب بثقة المستهلك بعلاقة
          مباشرة وثابتة، وإنما ينتقل التأثير
          بصورة رئيسية من خلال الدولار الأمريكي
          وعوائد السندات الحقيقية وتوقعات أسعار
          الفائدة والطلب الاستثماري.
        </Paragraph>

        <Paragraph>
          فإذا جاءت الثقة أعلى من المتوقع،
          وتزامن ذلك مع ارتفاع العوائد الحقيقية
          وقوة الدولار، فقد يؤدي إلى زيادة تكلفة
          الفرصة البديلة للاحتفاظ بالذهب الذي لا
          يقدم عائداً دورياً.
        </Paragraph>

        <Paragraph>
          أما ضعف الثقة، فقد يؤدي في بعض الظروف
          إلى ارتفاع توقعات خفض الفائدة أو زيادة
          المخاوف الاقتصادية، وهو ما قد يدعم
          الطلب على الذهب.
        </Paragraph>

        <Panel
          title="كيف تؤثر ثقة المستهلك على الذهب؟"
          icon={<Coins size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <DollarSign size={19} />,
                title: "قوة الدولار",
                description:
                  "ارتفاع الدولار قد يزيد تكلفة الذهب لحائزي العملات الأخرى ويضغط على الطلب.",
              },
              {
                icon: <Landmark size={19} />,
                title: "العوائد الحقيقية",
                description:
                  "ارتفاع العوائد بعد مراعاة التضخم قد يزيد جاذبية بعض الأصول البديلة للذهب.",
              },
              {
                icon: <ShieldCheck size={19} />,
                title: "الملاذات الآمنة",
                description:
                  "قد تدعم المخاوف الاقتصادية الطلب الاستثماري على الذهب في بعض الظروف.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          وقد تتحرك هذه العوامل في اتجاهات متعارضة.
          على سبيل المثال، يمكن أن يؤدي ضعف الثقة
          إلى ارتفاع الطلب على الذهب والدولار
          معاً خلال فترات اضطراب الأسواق.
        </Paragraph>

        <Paragraph>
          وللتوسع في فهم هذه العلاقات، يمكن الاطلاع
          على مقالات{" "}
          <ArticleLink href={LINKS.goldDollar}>
            العلاقة بين الذهب والدولار الأمريكي
          </ArticleLink>
          ، و{" "}
          <ArticleLink href={LINKS.goldFed}>
            تأثير قرارات الفيدرالي على الذهب
          </ArticleLink>
          ، و{" "}
          <ArticleLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب 2027
          </ArticleLink>
          .
        </Paragraph>

        <FeaturedBrokerCard broker={featuredBroker} />
      </ArticleSection>

      {/* =================================================
          STOCKS AND BONDS
      ================================================= */}

      <ArticleSection
        id="impact-on-stocks-bonds"
        eyebrow="أسواق الأسهم والدخل الثابت"
        title="تأثير مؤشر ثقة المستهلك على الأسهم والسندات"
      >
        <SubHeading>
          تأثير ثقة المستهلك على أسواق الأسهم
        </SubHeading>

        <Paragraph>
          يمثل الإنفاق الاستهلاكي مصدراً مهماً
          لإيرادات كثير من الشركات، خصوصاً في
          قطاعات التجزئة والسيارات والسفر والترفيه
          والسلع الاستهلاكية الاختيارية.
        </Paragraph>

        <Paragraph>
          وقد يؤدي تحسن ثقة المستهلك إلى رفع
          توقعات الطلب المستقبلي والأرباح، لكن
          تحسن النمو قد يدفع أيضاً إلى ارتفاع
          توقعات أسعار الفائدة، مما يؤثر سلباً
          في تقييم بعض الأسهم مرتفعة النمو.
        </Paragraph>

        <Panel
          title="حساسية قطاعات الأسهم لتغير ثقة المستهلك"
          icon={<TrendingUp size={21} />}
        >
          <DataTable
            headers={[
              "القطاع",
              "الحساسية المحتملة",
              "قناة التأثير",
            ]}
            rows={[
              [
                "التجزئة",
                "مرتفعة",
                "مستويات الإنفاق والمشتريات",
              ],
              [
                "السيارات",
                "مرتفعة",
                "الطلب على السلع المعمرة وتكاليف التمويل",
              ],
              [
                "السفر والترفيه",
                "مرتفعة نسبياً",
                "الإنفاق الاختياري",
              ],
              [
                "التكنولوجيا",
                "متفاوتة",
                "توقعات الأرباح ومعدلات الخصم والفائدة",
              ],
              [
                "السلع الأساسية",
                "أقل نسبياً",
                "الحاجة المستمرة للسلع الضرورية",
              ],
              [
                "الخدمات المالية",
                "متفاوتة",
                "الائتمان والطلب على القروض والفائدة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتختلف حساسية المؤشرات الأمريكية باختلاف
          وزن القطاعات المكونة لها، كما يتضح عند
          مقارنة{" "}
          <ArticleLink href={LINKS.sp500}>
            مؤشر S&P 500
          </ArticleLink>{" "}
          مع{" "}
          <ArticleLink href={LINKS.nasdaq}>
            مؤشر ناسداك 100
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          تأثير ثقة المستهلك على السندات الأمريكية
        </SubHeading>

        <Paragraph>
          قد تؤدي نتائج الثقة القوية إلى ارتفاع
          توقعات النمو والفائدة، مما يرفع عوائد
          بعض السندات ويضغط على أسعارها.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد تؤدي النتائج الضعيفة إلى
          توقع خفض أسعار الفائدة أو زيادة الطلب
          على سندات الخزانة، مما يدعم أسعار
          السندات ويخفض عوائدها.
        </Paragraph>

        <Note title="الفرق بين سعر السند وعائده" tone="blue">
          تتحرك أسعار السندات ذات التدفقات النقدية
          الثابتة وعوائدها عادة في اتجاهين متعاكسين
          عند ثبات العوامل الأخرى. لذلك لا ينبغي
          الخلط بين ارتفاع أسعار السندات وارتفاع
          عوائدها.
        </Note>
      </ArticleSection>

      {/* =================================================
          OIL IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-oil"
        eyebrow="أسواق الطاقة"
        title="كيف تؤثر ثقة المستهلك على أسعار النفط؟"
      >
        <Paragraph>
          يمكن أن يرتبط تحسن ثقة المستهلك بزيادة
          متوقعة في التنقل والسفر واستهلاك الوقود
          والنشاط الاقتصادي، مما يدعم توقعات
          الطلب على الطاقة.
        </Paragraph>

        <Paragraph>
          إلا أن أسعار النفط تعتمد بصورة أكبر
          على التوازن العالمي بين العرض والطلب،
          وإنتاج الدول المصدرة، والمخزونات
          التجارية والاضطرابات الجيوسياسية.
        </Paragraph>

        <Paragraph>
          كما قد تتعارض آثار الثقة القوية مع
          ارتفاع الدولار الأمريكي، وهو ما
          ناقشناه بالتفصيل في مقالة{" "}
          <ArticleLink href={LINKS.oilDollar}>
            العلاقة بين أسعار النفط والدولار الأمريكي
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          INFLATION AND INTEREST RATES
      ================================================= */}

      <ArticleSection
        id="inflation-interest-rates"
        eyebrow="السياسة النقدية"
        title="العلاقة بين ثقة المستهلك والتضخم وأسعار الفائدة"
      >
        <Paragraph>
          تتفاعل ثقة المستهلك مع التضخم وأسعار
          الفائدة في اتجاهين. فقد يؤدي ارتفاع
          الأسعار وتكاليف الاقتراض إلى تراجع
          القوة الشرائية للأسر وإضعاف الثقة
          الاقتصادية.
        </Paragraph>

        <Paragraph>
          ومن ناحية أخرى، قد يساعد تحسن الثقة
          على دعم الطلب الاستهلاكي، مما يساهم
          في استمرار الضغوط السعرية إذا لم
          تواكبها زيادة مناسبة في المعروض.
        </Paragraph>

        <Panel
          title="حالات اقتصادية مختلفة لثقة المستهلك والتضخم"
          icon={<Landmark size={21} />}
        >
          <DataTable
            headers={[
              "ثقة المستهلك",
              "التضخم",
              "الدلالة المحتملة",
            ]}
            rows={[
              [
                "مرتفعة",
                "منخفض أو مستقر",
                "نمو مدعوم بطلب استهلاكي مع استقرار نسبي للأسعار",
              ],
              [
                "مرتفعة",
                "مرتفع",
                "طلب قوي قد يعقد مسار خفض الفائدة",
              ],
              [
                "منخفضة",
                "منخفض",
                "احتمال تباطؤ الطلب وارتفاع توقعات التيسير النقدي",
              ],
              [
                "منخفضة",
                "مرتفع",
                "ضغوط على القدرة الشرائية ومخاطر ركود تضخمي",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          هل يعتمد الفيدرالي على مؤشر ثقة المستهلك؟
        </SubHeading>

        <Paragraph>
          تعد استطلاعات الثقة وتوقعات التضخم من
          المعلومات التي يمكن أن تدخل في تقييم
          الأوضاع الاقتصادية. لكن قرارات الاحتياطي
          الفيدرالي لا تعتمد على هذا المؤشر وحده.
        </Paragraph>

        <Paragraph>
          يركز الفيدرالي على مجموعة واسعة من
          البيانات، خصوصاً المتعلقة بالتضخم وسوق
          العمل والنشاط الاقتصادي والأوضاع المالية.
          ويمكن متابعة القرارات الرسمية من خلال{" "}
          <ArticleLink href={LINKS.interestRates}>
            صفحة أسعار الفائدة الأمريكية
          </ArticleLink>
          .
        </Paragraph>

        <Paragraph>
          وتكتسب هذه العلاقة أهمية إضافية عند
          تحليل{" "}
          <ArticleLink href={LINKS.goldInflation}>
            تأثير التضخم الأمريكي على الذهب
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.goldJobs}>
            تأثير تقرير الوظائف الأمريكي على الأسواق
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          RECESSION
      ================================================= */}

      <ArticleSection
        id="recession"
        eyebrow="دورة النشاط الاقتصادي"
        title="هل يتنبأ مؤشر ثقة المستهلك بالركود الاقتصادي؟"
      >
        <Paragraph>
          يمكن أن يمثل التراجع المستمر في ثقة
          المستهلك إشارة إلى زيادة المخاوف بشأن
          الوظائف والدخل والنشاط الاقتصادي، لكنه
          لا يكفي بمفرده لإثبات اقتراب الركود.
        </Paragraph>

        <Paragraph>
          ويهتم المحللون بمؤشر التوقعات المستقبلية
          لأنه يعكس نظرة المستهلكين إلى الظروف
          المتوقع مواجهتها خلال الفترة المقبلة،
          بدلاً من تقييم الوضع الحالي فقط.
        </Paragraph>

        <Paragraph>
          وفي بعض الحالات، قد يسبق تدهور التوقعات
          تباطؤاً في الإنفاق. وفي حالات أخرى، قد
          تتراجع الثقة بشدة دون حدوث انكماش
          اقتصادي نتيجة استمرار تحسن الأجور أو
          استقرار سوق العمل.
        </Paragraph>

        <Panel
          title="بيانات تساعد على تقييم مخاطر التباطؤ"
          icon={<AlertTriangle size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <Users size={19} />,
                title: "سوق العمل",
                description:
                  "مراقبة البطالة ونمو التوظيف وطلبات إعانة البطالة.",
              },
              {
                icon: <ShoppingCart size={19} />,
                title: "الإنفاق الفعلي",
                description:
                  "متابعة مبيعات التجزئة ونفقات الاستهلاك الشخصي.",
              },
              {
                icon: <BarChart3 size={19} />,
                title: "النشاط الاقتصادي",
                description:
                  "دراسة النمو الحقيقي والإنتاج والاستثمار.",
              },
              {
                icon: <Wallet size={19} />,
                title: "الأوضاع المالية للأسر",
                description:
                  "تطور الدخل الحقيقي والمدخرات والديون.",
              },
              {
                icon: <Landmark size={19} />,
                title: "أسعار الفائدة",
                description:
                  "تقييم تكاليف الاقتراض وتوافر الائتمان.",
              },
              {
                icon: <Activity size={19} />,
                title: "تقلبات الأسواق",
                description:
                  "متابعة تغير توقعات المخاطر في الأسواق المالية.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          وقد تتزامن مخاوف الركود مع ارتفاع{" "}
          <ArticleLink href={LINKS.vix}>
            مؤشر الخوف VIX
          </ArticleLink>
          . ومع ذلك، يقيس VIX التقلبات المتوقعة
          المستنبطة من أسعار خيارات مؤشر S&P 500،
          وليس ثقة الأسر في الاقتصاد، ولذلك يجب
          التمييز بين المقياسين.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MARKET SCENARIOS
      ================================================= */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="تحليل رد فعل الأسواق"
        title="سيناريوهات تأثير نتائج ثقة المستهلك على الأسواق"
      >
        <MarketImpactCards />

        <SubHeading>
          لماذا ترتفع الثقة وتنخفض الأسهم أحياناً؟
        </SubHeading>

        <Paragraph>
          قد يعتبر المستثمرون بعض البيانات الاقتصادية
          القوية سبباً لتأجيل خفض أسعار الفائدة.
          وفي هذه الحالة، يمكن أن تتراجع أسعار
          الأسهم نتيجة ارتفاع العائد المطلوب لتقييم
          الأرباح المستقبلية، رغم تحسن النظرة إلى
          النمو الاقتصادي.
        </Paragraph>

        <SubHeading>
          لماذا قد يرتفع الدولار عند ضعف الثقة؟
        </SubHeading>

        <Paragraph>
          عندما تؤدي البيانات الضعيفة إلى زيادة
          المخاوف العالمية، قد يرتفع الطلب على
          الدولار والسيولة الدولارية، حتى إذا
          تراجعت توقعات الفائدة الأمريكية.
        </Paragraph>

        <SubHeading>
          لماذا لا يتحرك السوق أحياناً بعد الإعلان؟
        </SubHeading>

        <Paragraph>
          إذا كانت النتائج قريبة من التوقعات،
          فقد تكون المعلومات مسعرة مسبقاً إلى حد
          كبير. وقد يتزامن الإعلان أيضاً مع بيانات
          اقتصادية أكثر أهمية أو أخبار تؤثر في
          الأسواق بصورة أقوى.
        </Paragraph>

        <Panel
          title="سيناريوهات الثقة والفائدة ورد فعل الأسواق"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "السيناريو",
              "الدولار",
              "الذهب",
              "الأسهم",
            ]}
            rows={[
              [
                "ثقة قوية وتوقعات فائدة أعلى",
                "دعم محتمل",
                "ضغط محتمل",
                "استجابة مختلطة",
              ],
              [
                "ثقة ضعيفة وتوقعات خفض الفائدة",
                "ضغط محتمل",
                "دعم محتمل",
                "استجابة مختلطة",
              ],
              [
                "ضعف الثقة مع مخاوف ركود",
                "قد يستفيد من طلب السيولة",
                "قد يستفيد من الطلب الدفاعي",
                "ضغط محتمل",
              ],
              [
                "ثقة قوية وتضخم مستقر",
                "متفاوت",
                "متفاوت",
                "دعم محتمل من توقعات الأرباح",
              ],
              [
                "قراءة مطابقة للتوقعات",
                "أثر محدود محتمل",
                "أثر محدود محتمل",
                "أثر محدود محتمل",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =================================================
          OTHER ECONOMIC INDICATORS
      ================================================= */}

      <ArticleSection
        id="other-economic-indicators"
        eyebrow="البيانات الاقتصادية"
        title="الفرق بين مؤشر ثقة المستهلك والمؤشرات الاقتصادية الأخرى"
      >
        <Paragraph>
          تختلف المؤشرات الاقتصادية في طبيعة
          البيانات التي تجمعها والغرض من استخدامها.
          فبعضها يقيس توقعات الأسر، وبعضها يقيس
          الإنفاق الفعلي أو تغير الأسعار أو نشاط
          الشركات.
        </Paragraph>

        <Panel
          title="مقارنة مؤشر الثقة بالمؤشرات الاقتصادية الرئيسية"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "المؤشر",
              "ما الذي يقيسه؟",
              "طبيعة البيانات",
            ]}
            rows={[
              [
                "Consumer Confidence",
                "تقييم المستهلكين وتوقعاتهم",
                "استطلاع رأي",
              ],
              [
                "Retail Sales",
                "مبيعات التجزئة",
                "نشاط فعلي مقدر إحصائياً",
              ],
              [
                "PCE",
                "نفقات الاستهلاك الشخصي",
                "الإنفاق الاستهلاكي",
              ],
              [
                "CPI",
                "تغير أسعار سلة استهلاكية",
                "بيانات الأسعار",
              ],
              [
                "GDP",
                "حجم الناتج الاقتصادي",
                "النشاط الاقتصادي الكلي",
              ],
              [
                "NFP",
                "التغير في الوظائف غير الزراعية",
                "بيانات سوق العمل",
              ],
              [
                "PMI",
                "ظروف النشاط لدى الشركات",
                "استطلاع مديري المشتريات",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتساعد المقارنة بين ثقة المستهلك
          ومبيعات التجزئة خصوصاً على تقييم ما إذا
          كان تغير المعنويات قد ترافق مع تغير
          فعلي في سلوك الإنفاق.
        </Paragraph>

        <Note title="لا تخلط بين مؤشري CCI" tone="blue">
          يشير اختصار CCI في التقويم الاقتصادي
          عادة إلى Consumer Confidence Index،
          بينما يشير في منصات الرسوم البيانية
          إلى مؤشر Commodity Channel Index
          المستخدم في التحليل الفني. وهما
          مؤشّران مختلفان تماماً.
        </Note>
      </ArticleSection>

      {/* =================================================
          COMMON MISTAKES
      ================================================= */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء التحليل الاقتصادي"
        title="أخطاء شائعة عند تحليل مؤشر ثقة المستهلك"
      >
        <Panel
          title="ستة أخطاء تؤثر في تفسير نتائج المؤشر"
          icon={<AlertTriangle size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <AlertTriangle size={18} />,
                title: "تجاهل توقعات السوق",
                description:
                  "ارتفاع المؤشر عن الشهر السابق لا يعني بالضرورة أن البيانات أفضل من توقعات المحللين.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "اعتبار 100 مستوى فاصلاً",
                description:
                  "مستوى سنة الأساس ليس حداً ثابتاً بين النمو الاقتصادي والركود.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "الخلط بين المؤشرين",
                description:
                  "تختلف منهجية Conference Board عن جامعة ميشيغان، ولا تصح المقارنة المباشرة بين مستوياتهما.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "تجاهل البيانات الفعلية",
                description:
                  "قد يختلف سلوك المستهلك الفعلي عن إجاباته وتوقعاته في استطلاعات الرأي.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "افتراض اتجاه سعري ثابت",
                description:
                  "لا يضمن ارتفاع الثقة صعود الدولار أو انخفاض الذهب في جميع الحالات.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "إهمال مخاطر التنفيذ",
                description:
                  "قد تتسع فروق الأسعار وتزداد احتمالات الانزلاق السعري خلال الإعلانات الاقتصادية.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          وقد تتزايد تقلبات الأسعار خلال الإعلانات
          الاقتصادية، مما يجعل فهم{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد الثابت والمتغير
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          مهماً لفهم مخاطر التعامل مع الأسواق
          أثناء فترات التقلب.
        </Paragraph>

        <Paragraph>
          ويختلف أثر الإعلان الواحد عن الاتجاه
          الأوسع للسوق، والذي يمكن دراسته من
          خلال الجمع بين التحليل الاقتصادي و{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="كيف نفهم أهمية مؤشر ثقة المستهلك في الأسواق؟"
      >
        <Paragraph>
          يوفر مؤشر ثقة المستهلك نظرة مهمة إلى
          تقييم الأسر للظروف الاقتصادية وتوقعاتها
          المستقبلية، وقد يساعد على فهم اتجاهات
          الطلب والاستهلاك والنشاط الاقتصادي.
        </Paragraph>

        <BulletList
          items={[
            "يقيس المؤشر المعنويات والتوقعات وليس الإنفاق الفعلي.",
            "يختلف مؤشر Conference Board عن مؤشر جامعة ميشيغان في المنهجية.",
            "تعد مقارنة القراءة الفعلية بتوقعات السوق عنصراً أساسياً في تفسير النتائج.",
            "ينتقل تأثير المؤشر إلى الأصول عبر النمو والفائدة والتضخم وعوائد السندات.",
            "لا يمثل ارتفاع الثقة أو انخفاضها إشارة سعرية مؤكدة.",
          ]}
        />

        <Paragraph>
          وتظهر أهمية المؤشر بصورة أفضل عند
          تحليله ضمن مجموعة من البيانات الاقتصادية
          ومراقبة كيفية تغير توقعات الأسواق، بدلاً
          من الاعتماد على قاعدة واحدة لتوقع
          اتجاه الدولار أو الذهب أو الأسهم.
        </Paragraph>

        <Paragraph>
          يمكنك متابعة الإصدارات الاقتصادية بصورة
          مستمرة عبر{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي لبروكر العرب
          </ArticleLink>
          ، وقراءة أحدث مقالات{" "}
          <ArticleLink href={CATEGORY_HREF}>
            الأسواق والاقتصاد
          </ArticleLink>
          {" "}
          لفهم العوامل المؤثرة في الأسواق العالمية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول مؤشر ثقة المستهلك"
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

        <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-black text-[#102747]">
            <BookOpen
              size={17}
              className="shrink-0 text-[#176ac8]"
            />

            المصادر والمراجع
          </div>

          <div className="space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 !text-[12px] font-medium !text-[#176ac8] !no-underline hover:border-blue-300 sm:!text-[13px]"
              >
                <span>{source.title}</span>

                <ExternalLink
                  size={13}
                  className="shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        <Note title="تنبيه المخاطر" tone="amber">
          يقدم هذا المقال معلومات تعليمية وتحليلية
          عامة حول المؤشرات الاقتصادية والأسواق
          المالية، ولا يتضمن توصيات شخصية بالشراء
          أو البيع. السيناريوهات السعرية المحتملة
          لا تمثل توقعات مؤكدة. ينطوي تداول الفوركس
          وعقود الفروقات والأدوات المالية ذات
          الرافعة المالية على مخاطر مرتفعة قد
          تؤدي إلى خسارة جزء من رأس المال أو
          كامله.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   SMALL HISTORY ICON
========================================================= */

function HistoryIcon() {
  return <CalendarDays size={19} />;
}