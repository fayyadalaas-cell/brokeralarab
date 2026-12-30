import type { ReactNode } from "react";
import Link from "next/link";

import {
  Calculator,
  Hash,
  Scale,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Coins,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Layers3,
  Target,
  Monitor,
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

const SLUG = "what-is-pip-in-forex";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "ما هي النقطة (Pip) في الفوركس وكيف يتم حساب قيمتها؟",

  seoTitle: "النقطة (Pip) في الفوركس وكيفية حسابها",

  shortTitle: "النقطة Pip في الفوركس",

  description:
    "تعرف على معنى النقطة Pip في الفوركس وكيفية حساب قيمتها حسب حجم اللوت وزوج العملات، والفرق بين Pip وPoint، مع أمثلة عملية على اليورو دولار والين الياباني والذهب.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في أساسيات التداول",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "شرح النقطة Pip في الفوركس وكيفية حساب قيمة النقطة وحركة أسعار العملات والأرباح والخسائر في التداول",

  heroCaption:
    "تستخدم النقطة Pip لقياس حركة أسعار العملات، بينما تعتمد قيمتها المالية على حجم الصفقة وزوج العملات وعملة الحساب.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",

  pipCalculator: "/tools/pip-calculator",

  lotCalculator: "/tools/lot-size-calculator",

  riskCalculator: "/tools/risk-calculator",

  profitCalculator: "/tools/profit-calculator",

  riskManagement:
    "/articles/forex-risk-money-management",

  leverage:
    "/articles/high-leverage-trading-risks",

  spread:
    "/articles/fixed-vs-variable-spread",

  slippage:
    "/articles/forex-slippage",

  balanceMargin:
    "/articles/forex-balance-vs-free-margin",

  centAccounts:
    "/articles/forex-cent-accounts",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  technicalAnalysis:
    "/articles/what-is-technical-analysis",

  platforms:
    "/articles/mt5-vs-ctrader",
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
    "النقطة في الفوركس",
    "البيب",
    "حساب قيمة النقطة",
    "الفوركس",
    "حجم اللوت",
    "أساسيات التداول",
    "Pip",
    "Pipette",
    "Point",
    "Pip Value",
    "Lot Size",
  ],

  keywords: [
    "ما هي النقطة في الفوركس",
    "ما هو البيب Pip",
    "معنى pip في التداول",
    "حساب قيمة النقطة في الفوركس",
    "كيفية حساب النقاط في التداول",
    "كم تساوي النقطة بالدولار",
    "كم تساوي 100 نقطة في الفوركس",
    "قيمة النقطة حسب حجم اللوت",
    "حاسبة قيمة النقطة",
    "الفرق بين pip و point",
    "الفرق بين النقطة والبيب",
    "حساب النقاط في الذهب",
    "حساب قيمة النقطة في الذهب",
    "النقطة في الدولار ين",
    "حساب أرباح الفوركس",
    "قيمة النقطة في اليورو دولار",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Pip",
    },
    {
      "@type": "Thing",
      name: "Pip Value",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Lot Size",
    },
    {
      "@type": "Thing",
      name: "Trading Risk Management",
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
    id: "what-is-pip",
    label: "ما هي النقطة Pip في الفوركس؟",
  },
  {
    id: "reading-pips",
    label: "كيفية قراءة النقاط في أسعار العملات",
  },
  {
    id: "pip-vs-point",
    label: "الفرق بين Pip وPipette وPoint وTick",
  },
  {
    id: "calculate-pips",
    label: "كيفية حساب عدد النقاط",
  },
  {
    id: "pip-value",
    label: "كيفية حساب القيمة المالية للنقطة",
  },
  {
    id: "pip-value-by-lot",
    label: "جدول قيمة النقطة حسب حجم اللوت",
  },
  {
    id: "currency-pair-examples",
    label: "حساب قيمة النقطة لأزواج العملات",
  },
  {
    id: "gold-pips",
    label: "كيفية حساب النقاط في الذهب",
  },
  {
    id: "spread-and-leverage",
    label: "علاقة النقطة بالسبريد والرافعة المالية",
  },
  {
    id: "profit-loss",
    label: "حساب الأرباح والخسائر باستخدام النقاط",
  },
  {
    id: "risk-management",
    label: "استخدام النقاط في إدارة المخاطر",
  },
  {
    id: "common-mistakes",
    label: "الأخطاء الشائعة عند حساب النقاط",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question: "كم تساوي النقطة الواحدة في الفوركس بالدولار؟",
    answer:
      "تساوي النقطة 10 دولارات عند تداول لوت قياسي من زوج EUR/USD في حساب بالدولار، ودولاراً واحداً عند تداول 0.10 لوت، و0.10 دولار عند تداول 0.01 لوت. وتختلف القيمة في الأزواج الأخرى بحسب عملة التسعير وسعر التحويل وحجم العقد.",
  },
  {
    question: "كم تساوي 100 نقطة في الفوركس؟",
    answer:
      "تعادل حركة 100 نقطة مبلغ 1,000 دولار عند تداول لوت قياسي من EUR/USD، و100 دولار عند تداول 0.10 لوت، و10 دولارات عند تداول 0.01 لوت، قبل احتساب تكاليف التداول.",
  },
  {
    question: "هل قيمة النقطة ثابتة في جميع أزواج العملات؟",
    answer:
      "لا، تعتمد قيمة النقطة على حجم الصفقة وحجم النقطة وعملة التسعير وعملة حساب التداول. وقد تتغير قيمتها مع تغير أسعار صرف العملات المستخدمة في التحويل.",
  },
  {
    question: "ما الفرق بين Pip وPoint في منصة ميتاتريدر؟",
    answer:
      "في زوج EUR/USD المسعر بخمس منازل عشرية، تساوي النقطة القياسية Pip مقدار 0.0001، بينما يساوي Point مقدار 0.00001، وبالتالي فإن 10 Points تعادل Pip واحدة. وقد تختلف العلاقة باختلاف عدد المنازل العشرية ومواصفات الأداة.",
  },
  {
    question: "هل النقطة في الذهب تساوي النقطة في الفوركس؟",
    answer:
      "لا توجد قاعدة موحدة لجميع شركات التداول بشأن تسمية النقطة في الذهب. لذلك يجب الرجوع إلى حجم العقد وحجم حركة السعر وقيمة Tick ومواصفات الرمز قبل حساب الأرباح والخسائر.",
  },
  {
    question: "هل الرافعة المالية تزيد قيمة النقطة؟",
    answer:
      "لا تتغير قيمة النقطة بسبب تغيير الرافعة المالية وحدها عند ثبات حجم الصفقة. لكن الرافعة قد تسمح بفتح صفقات أكبر، وهو ما يؤدي إلى ارتفاع القيمة المالية للنقطة وزيادة التعرض للمخاطر.",
  },
  {
    question: "هل تختلف قيمة النقطة بين الحساب العادي وحساب السنت؟",
    answer:
      "قد تختلف باختلاف حجم العقد المستخدم في حساب السنت وطريقة عرض الرصيد والأرباح. يجب مراجعة مواصفات العقد وعدم افتراض أن اللوت في حساب السنت يعادل دائماً اللوت القياسي.",
  },
  {
    question: "كيف أعرف قيمة النقطة على MT4 أو MT5؟",
    answer:
      "يمكن مراجعة مواصفات الرمز من نافذة Market Watch بالضغط بزر الفأرة الأيمن واختيار Specification. وتساعد معرفة حجم العقد وحجم Tick وقيمته وعملة الحساب على تحديد القيمة المالية للحركة السعرية.",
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
   REUSABLE COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Num({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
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
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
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
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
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
              className="border-t border-slate-200 even:bg-slate-50/80"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-right font-bold"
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

function Formula({
  title,
  expression,
  example,
}: {
  title: string;
  expression: string;
  example?: string;
}) {
  return (
    <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#edf4fb] p-4 text-center sm:p-6">
      <div className="text-[12px] font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div className="mt-3 text-[15px] font-black leading-8 text-[#102747] sm:text-xl">
        {expression}
      </div>

      {example && (
        <div className="mt-4 rounded-lg border border-[#dce5ed] bg-white px-3 py-3">
          <div
            dir="ltr"
            className="break-words text-[15px] font-black leading-7 text-emerald-700 tabular-nums sm:text-xl"
          >
            {example}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PIP DECIMAL VISUAL
========================================================= */

function DecimalCard({
  pair,
  prefix,
  pipDigit,
  fractionalDigit,
  pipSize,
  example,
}: {
  pair: string;
  prefix: string;
  pipDigit: string;
  fractionalDigit: string;
  pipSize: string;
  example: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="text-center">
        <span
          dir="ltr"
          className="rounded-md bg-[#eaf2fb] px-3 py-1.5 text-sm font-black text-[#176ac8]"
        >
          {pair}
        </span>
      </div>

      <div
        dir="ltr"
        className="mt-7 flex items-baseline justify-center gap-[2px] whitespace-nowrap text-[30px] font-black tracking-tight text-[#102747] tabular-nums sm:text-[46px]"
      >
        <span>{prefix}</span>

        <span className="rounded-md bg-emerald-50 px-1.5 text-emerald-700">
          {pipDigit}
        </span>

        <span className="rounded-md bg-amber-50 px-1.5 text-amber-600">
          {fractionalDigit}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-emerald-50 px-2 py-3 text-center">
          <div className="text-xs font-bold text-emerald-700">
            النقطة Pip
          </div>

          <div className="mt-1 text-base font-black text-emerald-800">
            <Num>{pipSize}</Num>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50 px-2 py-3 text-center">
          <div className="text-xs font-bold text-amber-700">
            Pipette
          </div>

          <div className="mt-1 text-sm font-black text-amber-800">
            عُشر نقطة
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4 text-center">
        <div
          dir="ltr"
          className="text-sm font-bold text-[#102747] sm:text-base"
        >
          {example}
        </div>

        <div className="mt-1 text-xs text-slate-500">
          حركة بمقدار نقطة واحدة كاملة
        </div>
      </div>
    </div>
  );
}

function PipDecimalVisual() {
  return (
    <Panel
      title="تحديد موضع النقطة في أسعار العملات"
      icon={<Hash size={22} />}
      footnote="الرقم الأخضر يمثل النقطة القياسية، بينما يمثل الرقم الذهبي عُشر النقطة في التسعير الجزئي."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <DecimalCard
          pair="EUR/USD"
          prefix="1.084"
          pipDigit="5"
          fractionalDigit="7"
          pipSize="0.0001"
          example="1.08457 → 1.08467"
        />

        <DecimalCard
          pair="USD/JPY"
          prefix="150.2"
          pipDigit="5"
          fractionalDigit="4"
          pipSize="0.01"
          example="150.254 → 150.264"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600 sm:text-sm">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-emerald-600" />
          النقطة القياسية
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-amber-500" />
          النقطة الجزئية
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      label: "حجم النقطة في معظم العملات",
      value: "0.0001",
      color: "text-[#176ac8]",
    },
    {
      label: "حجم النقطة في أزواج الين",
      value: "0.01",
      color: "text-[#176ac8]",
    },
    {
      label: "النقاط الجزئية في Pip واحدة",
      value: "10",
      color: "text-amber-600",
    },
    {
      label: "قيمة النقطة في لوت EUR/USD",
      value: "$10",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="النقطة في الفوركس باختصار"
      icon={<CheckCircle2 size={22} />}
      footnote="القيمة المالية المعروضة تفترض حساباً بالدولار ولوتاً قياسياً بحجم 100,000 وحدة."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-2 py-4 text-center"
          >
            <div
              dir="ltr"
              className={`text-2xl font-black tabular-nums sm:text-[30px] ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-[13px]">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE MOVEMENT EXAMPLES
========================================================= */

function MovementExamples() {
  return (
    <Panel
      title="أمثلة على قياس الحركة السعرية بالنقاط"
      icon={<TrendingUp size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-emerald-700">
            <TrendingUp size={20} />
            حركة سعرية صاعدة
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <div className="text-xs text-slate-500">
                السعر الأول
              </div>

              <div className="mt-2 font-black text-[#102747]">
                <Num>1.0850</Num>
              </div>
            </div>

            <div className="rounded-lg bg-emerald-50 p-3 text-center">
              <div className="text-xs text-emerald-700">
                السعر الثاني
              </div>

              <div className="mt-2 font-black text-emerald-700">
                <Num>1.0900</Num>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-emerald-100">
            <div className="h-full w-[85%] rounded-full bg-emerald-600" />
          </div>

          <div
            dir="ltr"
            className="mt-4 text-center text-2xl font-black text-emerald-700"
          >
            +50 Pips
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-red-600">
            <TrendingDown size={20} />
            حركة سعرية هابطة
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <div className="text-xs text-slate-500">
                السعر الأول
              </div>

              <div className="mt-2 font-black text-[#102747]">
                <Num>1.0850</Num>
              </div>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-center">
              <div className="text-xs text-red-600">
                السعر الثاني
              </div>

              <div className="mt-2 font-black text-red-600">
                <Num>1.0800</Num>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-red-100">
            <div className="h-full w-[85%] rounded-full bg-red-500" />
          </div>

          <div
            dir="ltr"
            className="mt-4 text-center text-2xl font-black text-red-600"
          >
            -50 Pips
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PIP VALUE BY LOT
========================================================= */

function PipValueTable() {
  return (
    <Panel
      title="قيمة النقطة حسب حجم اللوت في EUR/USD"
      icon={<DollarSign size={22} />}
      footnote="يفترض الجدول أن حجم اللوت القياسي 100,000 وحدة من العملة الأساسية وأن عملة الحساب هي الدولار الأمريكي."
    >
      <DataTable
        headers={[
          "حجم اللوت",
          "حجم الصفقة بالوحدات",
          "قيمة النقطة",
        ]}
        rows={[
          [
            <Num key="lot">0.01</Num>,
            <Num key="units">1,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $0.10
            </Num>,
          ],
          [
            <Num key="lot">0.05</Num>,
            <Num key="units">5,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $0.50
            </Num>,
          ],
          [
            <Num key="lot">0.10</Num>,
            <Num key="units">10,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $1.00
            </Num>,
          ],
          [
            <Num key="lot">0.20</Num>,
            <Num key="units">20,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $2.00
            </Num>,
          ],
          [
            <Num key="lot">0.50</Num>,
            <Num key="units">50,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $5.00
            </Num>,
          ],
          [
            <Num key="lot">1.00</Num>,
            <Num key="units">100,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $10.00
            </Num>,
          ],
          [
            <Num key="lot">2.00</Num>,
            <Num key="units">200,000</Num>,
            <Num
              key="value"
              className="font-black text-emerald-700"
            >
              $20.00
            </Num>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIR COMPARISON
========================================================= */

function CurrencyPairTable() {
  return (
    <Panel
      title="مقارنة قيمة النقطة بين أزواج العملات"
      icon={<Scale size={22} />}
      footnote="القيم تقريبية وتعتمد على أسعار صرف افتراضية لأغراض تعليمية، وليست أسعار السوق الحالية. حجم الصفقة لوت قياسي واحد، وعملة الحساب الدولار."
    >
      <DataTable
        headers={[
          "زوج العملات",
          "حجم النقطة",
          "القيمة بعملة التسعير",
          "القيمة بالدولار",
        ]}
        rows={[
          [
            <Num key="pair">EUR/USD</Num>,
            <Num key="pip">0.0001</Num>,
            <Num key="quote">10 USD</Num>,
            <Num
              key="usd"
              className="font-black text-emerald-700"
            >
              $10.00
            </Num>,
          ],
          [
            <Num key="pair">GBP/USD</Num>,
            <Num key="pip">0.0001</Num>,
            <Num key="quote">10 USD</Num>,
            <Num
              key="usd"
              className="font-black text-emerald-700"
            >
              $10.00
            </Num>,
          ],
          [
            <Num key="pair">USD/JPY</Num>,
            <Num key="pip">0.01</Num>,
            <Num key="quote">1,000 JPY</Num>,
            <Num
              key="usd"
              className="font-black text-[#176ac8]"
            >
              $6.67
            </Num>,
          ],
          [
            <Num key="pair">USD/CAD</Num>,
            <Num key="pip">0.0001</Num>,
            <Num key="quote">10 CAD</Num>,
            <Num
              key="usd"
              className="font-black text-[#176ac8]"
            >
              $7.41
            </Num>,
          ],
          [
            <Num key="pair">EUR/GBP</Num>,
            <Num key="pip">0.0001</Num>,
            <Num key="quote">10 GBP</Num>,
            <Num
              key="usd"
              className="font-black text-[#176ac8]"
            >
              $12.50
            </Num>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   CALCULATOR LINKS
========================================================= */

function TradingTools() {
  const tools = [
    {
      title: "حاسبة قيمة النقطة",
      description:
        "حساب القيمة المالية للنقطة وفق زوج العملات وحجم الصفقة.",
      href: LINKS.pipCalculator,
      icon: <Calculator size={23} />,
    },
    {
      title: "حاسبة حجم اللوت",
      description:
        "حساب حجم الصفقة بناءً على المخاطرة والمسافة السعرية.",
      href: LINKS.lotCalculator,
      icon: <Layers3 size={23} />,
    },
    {
      title: "حاسبة الأرباح والخسائر",
      description:
        "حساب النتيجة المالية المحتملة للصفقة.",
      href: LINKS.profitCalculator,
      icon: <DollarSign size={23} />,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لحساب صفقات التداول"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8] hover:shadow-sm lg:flex-col lg:items-start"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
              {tool.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black text-[#102747] sm:text-base">
                {tool.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {tool.description}
              </div>
            </div>

            <div className="shrink-0 text-[#176ac8]">
              <ArrowLeft
                size={18}
                className="transition group-hover:-translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD EXAMPLE
========================================================= */

function GoldExample() {
  const stats = [
    {
      label: "حجم العقد",
      value: "100 oz",
    },
    {
      label: "حجم الصفقة",
      value: "0.10 Lot",
    },
    {
      label: "الكمية المتداولة",
      value: "10 oz",
    },
    {
      label: "الفرق السعري",
      value: "$2.00",
    },
  ];

  return (
    <Panel
      title="مثال عملي على حساب حركة سعر الذهب"
      icon={<Coins size={22} />}
      footnote="المثال يفترض عقد ذهب خطياً بحجم 100 أونصة للوت القياسي وحساباً بالدولار، ولا يشمل السبريد والعمولات والتمويل."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className="text-lg font-black text-[#102747] sm:text-2xl"
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-xs text-slate-500">
            سعر الشراء
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-[#102747] sm:text-2xl"
          >
            2600.00
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-emerald-700">
            سعر الإغلاق
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-emerald-700 sm:text-2xl"
          >
            2602.00
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
        <div className="text-sm font-bold text-emerald-700">
          الربح الإجمالي الافتراضي
        </div>

        <div
          dir="ltr"
          className="mt-2 text-2xl font-black text-emerald-700 sm:text-3xl"
        >
          $2 × 10 = $20
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

function ProfitLossExample() {
  return (
    <Panel
      title="تأثير حجم اللوت على نتيجة حركة 100 نقطة"
      icon={<DollarSign size={22} />}
      footnote="المثال على زوج EUR/USD بحساب دولاري وقبل تكاليف التداول. تفترض الأرباح والخسائر تحرك السعر مع اتجاه الصفقة أو عكسه."
    >
      <DataTable
        headers={[
          "حجم اللوت",
          "قيمة النقطة",
          "ربح 100 نقطة",
          "خسارة 100 نقطة",
        ]}
        rows={[
          [
            <Num key="lot">0.01</Num>,
            <Num key="pip">$0.10</Num>,
            <Num
              key="profit"
              className="font-black text-emerald-700"
            >
              +$10
            </Num>,
            <Num
              key="loss"
              className="font-black text-red-600"
            >
              -$10
            </Num>,
          ],
          [
            <Num key="lot">0.10</Num>,
            <Num key="pip">$1.00</Num>,
            <Num
              key="profit"
              className="font-black text-emerald-700"
            >
              +$100
            </Num>,
            <Num
              key="loss"
              className="font-black text-red-600"
            >
              -$100
            </Num>,
          ],
          [
            <Num key="lot">0.50</Num>,
            <Num key="pip">$5.00</Num>,
            <Num
              key="profit"
              className="font-black text-emerald-700"
            >
              +$500
            </Num>,
            <Num
              key="loss"
              className="font-black text-red-600"
            >
              -$500
            </Num>,
          ],
          [
            <Num key="lot">1.00</Num>,
            <Num key="pip">$10.00</Num>,
            <Num
              key="profit"
              className="font-black text-emerald-700"
            >
              +$1,000
            </Num>,
            <Num
              key="loss"
              className="font-black text-red-600"
            >
              -$1,000
            </Num>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT EXAMPLE
========================================================= */

function RiskExample() {
  const items = [
    {
      label: "رصيد افتراضي",
      value: "$5,000",
    },
    {
      label: "نسبة المخاطرة المفترضة",
      value: "1%",
    },
    {
      label: "المبلغ المحدد للمخاطرة",
      value: "$50",
    },
    {
      label: "مسافة وقف الخسارة",
      value: "25 Pips",
    },
  ];

  return (
    <Panel
      title="مثال على حساب حجم الصفقة باستخدام قيمة النقطة"
      icon={<ShieldCheck size={22} />}
      footnote="مثال تعليمي على EUR/USD بحساب دولاري. نسبة المخاطرة افتراضية وليست توصية، وقد تزيد الخسارة الفعلية بسبب الانزلاق السعري أو تكاليف التنفيذ."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className="text-lg font-black text-[#102747] sm:text-2xl"
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[#dce5ed] bg-[#eaf2fb] p-4 text-center">
          <div className="text-sm font-bold text-[#176ac8]">
            قيمة النقطة المطلوبة
          </div>

          <div
            dir="ltr"
            className="mt-3 text-xl font-black text-[#102747] sm:text-2xl"
          >
            $50 ÷ 25 = $2
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-sm font-bold text-emerald-700">
            حجم اللوت النظري
          </div>

          <div
            dir="ltr"
            className="mt-3 text-xl font-black text-emerald-700 sm:text-2xl"
          >
            $2 ÷ $10 = 0.20 Lot
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "الخلط بين Pip وPoint",
      description:
        "اعتبار كل تغير في الخانة العشرية الأخيرة نقطة كاملة، رغم أن الحركات الجزئية قد تمثل عُشر النقطة فقط.",
    },
    {
      title: "اعتبار جميع أزواج العملات متساوية",
      description:
        "افتراض أن اللوت القياسي يعادل دائماً 10 دولارات للنقطة، دون الانتباه إلى عملة التسعير والتحويل.",
    },
    {
      title: "تجاهل عملة حساب التداول",
      description:
        "حساب القيمة بعملة التسعير دون تحويلها إلى العملة التي يظهر بها الرصيد والأرباح في الحساب.",
    },
    {
      title: "تطبيق قواعد العملات على الذهب",
      description:
        "استخدام حجم النقطة المعتاد في EUR/USD عند تداول الذهب أو المؤشرات دون الرجوع إلى مواصفات العقود.",
    },
    {
      title: "ربط قيمة النقطة بالرافعة المالية مباشرة",
      description:
        "الاعتقاد أن الرافعة الأعلى تغير قيمة النقطة عند ثبات حجم الصفقة، بينما تؤثر الرافعة أساساً في الهامش المطلوب.",
    },
    {
      title: "تجاهل تكاليف التنفيذ",
      description:
        "حساب الأرباح والخسائر دون مراعاة أسعار التنفيذ الفعلية والعمولات ورسوم التبييت والانزلاق السعري.",
    },
  ];

  return (
    <Panel
      title="أخطاء تؤثر على دقة حساب النقاط"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <AlertTriangle size={19} />
            </div>

            <div className="min-w-0">
              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
                {item.title}
              </div>

              <div className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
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
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "إدارة المخاطر ورأس المال في الفوركس",
      description:
        "العلاقة بين حجم الصفقة ووقف الخسارة والمخاطرة.",
      href: LINKS.riskManagement,
    },
    {
      title: "مخاطر استخدام الرافعة المالية العالية",
      description:
        "كيف تؤثر الرافعة على الهامش والتعرض للسوق.",
      href: LINKS.leverage,
    },
    {
      title: "الفرق بين السبريد الثابت والمتغير",
      description:
        "فهم فروق الأسعار وتكاليف تنفيذ الصفقات.",
      href: LINKS.spread,
    },
    {
      title: "كيفية حساب أرباح وخسائر تداول الذهب",
      description:
        "أمثلة على حساب النتائج المالية لصفقات الذهب.",
      href: LINKS.goldProfit,
    },
  ];

  return (
    <Panel
      title="مقالات تعليمية ذات صلة"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {item.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {item.description}
              </div>
            </div>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function PipInForexArabicPage() {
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
            تعد <Strong>النقطة Pip في الفوركس</Strong>{" "}
            الوحدة القياسية المستخدمة لقياس تغير أسعار
            أزواج العملات. وتعادل النقطة الواحدة مقدار
            <Num>0.0001</Num> في معظم أزواج العملات،
            بينما تعادل <Num>0.01</Num> في الأزواج
            التي يكون فيها الين الياباني عملة التسعير.
          </Paragraph>

          <Paragraph>
            فإذا ارتفع سعر اليورو مقابل الدولار من{" "}
            <Num>1.0850</Num> إلى <Num>1.0900</Num>،
            فهذا يعني أن الزوج ارتفع بمقدار 50 نقطة.
            لكن القيمة المالية لهذه الحركة تختلف بحسب
            حجم الصفقة وزوج العملات وعملة حساب التداول.
          </Paragraph>

          <Paragraph>
            يساعد فهم النقاط على حساب الأرباح والخسائر
            وتحديد تكلفة السبريد وقياس المسافة بين سعر
            الدخول ووقف الخسارة. وفي هذا الدليل نتعرف
            على طريقة حساب عدد النقاط وقيمتها المالية،
            مع أمثلة توضيحية على الفوركس والذهب.
          </Paragraph>
        </>
      }
    >
      <QuickSummary />

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-pip"
        eyebrow="أساسيات الفوركس"
        title="ما هي النقطة Pip في الفوركس؟"
      >
        <Paragraph>
          النقطة أو البيب (Pip) هي وحدة قياس الحركة
          السعرية في سوق العملات الأجنبية، وهي اختصار
          يرتبط عادة بمصطلح Percentage in Point.
          وتتيح هذه الوحدة التعبير عن تغيرات الأسعار
          الصغيرة بطريقة موحدة يسهل فهمها ومقارنتها.
        </Paragraph>

        <Paragraph>
          بدلاً من وصف حركة زوج اليورو دولار بأنها
          ارتفاع بمقدار <Num>0.0030</Num>، يمكن
          القول إن السعر ارتفع 30 نقطة. ويستخدم
          المتداولون هذه الطريقة عند الحديث عن حركة
          الأسعار والسبريد وأهداف الصفقات وأوامر
          وقف الخسارة.
        </Paragraph>

        <Paragraph>
          ويجب التمييز بين{" "}
          <Strong>حجم النقطة Pip Size</Strong>، الذي
          يحدد مقدار الحركة السعرية، وبين{" "}
          <Strong>قيمة النقطة Pip Value</Strong>،
          التي تعبر عن القيمة المالية لهذه الحركة
          بالنسبة إلى صفقة محددة.
        </Paragraph>

        <Note
          title="الفرق بين عدد النقاط وقيمتها المالية"
          tone="blue"
        >
          قد يحقق متداولان حركة قدرها 50 نقطة في
          الصفقة نفسها، لكن تختلف النتيجة المالية
          لكل منهما بسبب اختلاف حجم الصفقة.
          فعدد النقاط يقيس حركة السعر، وليس مبلغ
          الربح أو الخسارة بصورة مباشرة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="reading-pips"
        eyebrow="قراءة أسعار العملات"
        title="كيفية قراءة النقاط في أسعار أزواج العملات"
      >
        <Paragraph>
          تقع النقطة القياسية في الخانة العشرية
          الرابعة في معظم أزواج الفوركس، ومنها
          EUR/USD وGBP/USD وAUD/USD، وفي الخانة
          العشرية الثانية في أزواج الين الياباني
          مثل USD/JPY وEUR/JPY.
        </Paragraph>

        <Paragraph>
          تعرض العديد من منصات التداول الحديثة
          الأسعار بخمس منازل عشرية لمعظم العملات،
          وثلاث منازل عشرية لأزواج الين. ويتيح
          الرقم الإضافي عرض أجزاء النقطة بدقة أكبر.
        </Paragraph>

        <PipDecimalVisual />

        <Paragraph>
          عند قراءة سعر اليورو دولار البالغ{" "}
          <Num>1.08457</Num>، يمثل الرقم 5
          الموجود في الخانة العشرية الرابعة موضع
          النقطة، بينما يعبر الرقم 7 الموجود في
          الخانة الخامسة عن الجزء العشري منها.
        </Paragraph>

        <Paragraph>
          أما في زوج الدولار ين عند سعر{" "}
          <Num>150.254</Num>، فيمثل الرقم 5
          الموجود في الخانة العشرية الثانية موضع
          النقطة القياسية، بينما يمثل الرقم الأخير
          النقطة الجزئية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="pip-vs-point"
        eyebrow="مصطلحات منصات التداول"
        title="ما الفرق بين Pip وPipette وPoint وTick؟"
      >
        <Paragraph>
          تظهر هذه المصطلحات في منصات التداول
          ومواصفات العقود وأدوات قياس الأسعار.
          وعلى الرغم من ارتباطها جميعاً بالحركة
          السعرية، فإنها لا تشير بالضرورة إلى
          المقدار نفسه.
        </Paragraph>

        <Panel
          title="مقارنة وحدات الحركة السعرية"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "المصطلح",
              "المعنى",
              "مثال EUR/USD",
            ]}
            rows={[
              [
                "Pip",
                "النقطة القياسية",
                <Num key="value">0.0001</Num>,
              ],
              [
                "Pipette",
                "عُشر النقطة",
                <Num key="value">0.00001</Num>,
              ],
              [
                "Point",
                "وحدة السعر المحددة في المنصة",
                <Num key="value">0.00001</Num>,
              ],
              [
                "Tick Size",
                "أصغر تغير سعري مسموح به",
                "حسب مواصفات الرمز",
              ],
              [
                "Tick Value",
                "القيمة المالية لحركة Tick",
                "حسب العقد وعملة الحساب",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          في الأزواج التي تعرض خمس منازل عشرية،
          تكون النقطة القياسية عادة مساوية لعشر
          وحدات Point في ميتاتريدر. أما الرمز
          المعروض بأربع منازل عشرية فقد يكون
          مقدار Point فيه مساوياً لمقدار Pip.
        </Paragraph>

        <Formula
          title="العلاقة في التسعير بخمس منازل عشرية"
          expression="النقطة القياسية = 10 نقاط جزئية"
          example="1 Pip = 10 Pipettes"
        />

        <Paragraph>
          ولا ينبغي افتراض أن Point وTick Size
          متساويان في جميع الأدوات. إذ يمكن أن
          تحدد مواصفات العقد حركة سعرية مسموحة
          تختلف عن أصغر منزلة عشرية يعرضها السعر.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="calculate-pips"
        eyebrow="الحسابات الأساسية"
        title="كيفية حساب عدد النقاط في الفوركس"
      >
        <Paragraph>
          يمكن حساب عدد النقاط بين سعرين من خلال
          قسمة الفرق السعري بينهما على حجم النقطة
          القياسية للزوج المتداول.
        </Paragraph>

        <Formula
          title="معادلة حساب مقدار الحركة بالنقاط"
          expression="عدد النقاط = القيمة المطلقة للفرق السعري ÷ حجم النقطة"
        />

        <MovementExamples />

        <SubHeading>
          مثال حساب عدد النقاط في زوج اليورو دولار
        </SubHeading>

        <Paragraph>
          إذا تحرك EUR/USD من <Num>1.0850</Num>{" "}
          إلى <Num>1.0900</Num>، فإن الفرق السعري
          يساوي <Num>0.0050</Num>. وبقسمة هذا
          الفرق على حجم النقطة نحصل على 50 نقطة.
        </Paragraph>

        <Formula
          title="حساب حركة اليورو دولار"
          expression="الفرق السعري ÷ حجم النقطة"
          example="0.0050 ÷ 0.0001 = 50 Pips"
        />

        <SubHeading>
          مثال حساب عدد النقاط في أزواج الين الياباني
        </SubHeading>

        <Paragraph>
          إذا ارتفع USD/JPY من <Num>150.20</Num>{" "}
          إلى <Num>150.80</Num>، فإن الحركة
          السعرية تساوي <Num>0.60</Num>. وبما
          أن حجم النقطة في هذا الزوج هو{" "}
          <Num>0.01</Num>، فإن الحركة تبلغ
          60 نقطة.
        </Paragraph>

        <Formula
          title="حساب حركة الدولار ين"
          expression="الفرق السعري ÷ حجم النقطة"
          example="0.60 ÷ 0.01 = 60 Pips"
        />

        <Paragraph>
          ولحساب اتجاه الحركة بدلاً من مقدارها فقط،
          يمكن طرح السعر الأول من السعر الأخير.
          أما تحديد كون الحركة ربحاً أو خسارة
          فيعتمد أيضاً على اتجاه الصفقة، سواء
          كانت شراءً أو بيعاً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="pip-value"
        eyebrow="القيمة المالية للحركة"
        title="كيفية حساب قيمة النقطة في الفوركس"
      >
        <Paragraph>
          تعتمد القيمة المالية للنقطة على ثلاثة
          عوامل رئيسية: حجم الصفقة بالوحدات،
          وحجم النقطة، وعملة حساب التداول.
          وتنتج القيمة أولاً بعملة التسعير،
          أي العملة الثانية في زوج العملات.
        </Paragraph>

        <Formula
          title="معادلة حساب قيمة النقطة"
          expression="قيمة النقطة بعملة التسعير = حجم الصفقة بالوحدات × حجم النقطة"
          example="100,000 × 0.0001 = 10 USD"
        />

        <Paragraph>
          في زوج EUR/USD، يعادل اللوت القياسي
          عادة 100,000 وحدة من اليورو.
          وعند ضرب هذا الحجم في مقدار النقطة
          البالغ <Num>0.0001</Num>، تصبح
          قيمة النقطة 10 دولارات أمريكية.
        </Paragraph>

        <Paragraph>
          إذا كانت عملة الحساب هي نفسها عملة
          التسعير، فلا يلزم أي تحويل إضافي.
          أما إذا كانت مختلفة، فيجب تحويل
          القيمة الناتجة إلى عملة الحساب
          باستخدام سعر الصرف المناسب.
        </Paragraph>

        <Formula
          title="تحويل قيمة النقطة إلى عملة الحساب"
          expression="القيمة بعملة الحساب = قيمة النقطة بعملة التسعير × معدل التحويل إليها"
        />

        <Note
          title="متى تتغير قيمة النقطة؟"
          tone="blue"
        >
          في حساب دولاري، تبقى قيمة النقطة في
          EUR/USD وGBP/USD ثابتة عند ثبات حجم
          الصفقة ومواصفات العقد. أما في الأزواج
          التي تحتاج إلى تحويل عملة التسعير إلى
          الدولار، فقد تتغير القيمة مع تغير
          سعر الصرف.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="pip-value-by-lot"
        eyebrow="أحجام العقود"
        title="جدول قيمة النقطة حسب حجم اللوت"
      >
        <Paragraph>
          يرتبط حجم اللوت مباشرة بالقيمة المالية
          للنقطة. فمضاعفة حجم الصفقة تؤدي إلى
          مضاعفة قيمة النقطة مع ثبات بقية
          العوامل.
        </Paragraph>

        <Paragraph>
          في الفوركس، يعادل اللوت القياسي
          Standard Lot عادة 100,000 وحدة،
          بينما يعادل الميني لوت Mini Lot
          مقدار 10,000 وحدة، والمايكرو لوت
          Micro Lot مقدار 1,000 وحدة.
        </Paragraph>

        <PipValueTable />

        <Paragraph>
          ومن المهم التأكد من حجم العقد لدى
          شركة التداول، خصوصاً عند استخدام{" "}
          <ArticleLink href={LINKS.centAccounts}>
            حسابات السنت
          </ArticleLink>{" "}
          أو أنواع الحسابات ذات المواصفات
          غير القياسية.
        </Paragraph>

        <TradingTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="currency-pair-examples"
        eyebrow="أمثلة حسابية"
        title="حساب قيمة النقطة في أزواج العملات المختلفة"
      >
        <SubHeading>
          أولاً: عندما يكون الدولار عملة التسعير
        </SubHeading>

        <Paragraph>
          في أزواج مثل EUR/USD وGBP/USD،
          تظهر القيمة الناتجة لحركة السعر
          بالدولار الأمريكي مباشرة. لذلك تبلغ
          قيمة النقطة 10 دولارات للوت القياسي
          في الحساب الدولاري.
        </Paragraph>

        <SubHeading>
          ثانياً: عندما يكون الدولار العملة الأساسية
        </SubHeading>

        <Paragraph>
          عند تداول USD/CAD، تبلغ قيمة النقطة
          للوت القياسي 10 دولارات كندية.
          ولتحويل هذه القيمة إلى الدولار
          الأمريكي، نقسمها على سعر USD/CAD.
        </Paragraph>

        <Formula
          title="بافتراض أن USD/CAD يساوي 1.3500"
          expression="قيمة النقطة بالدولار = القيمة بالدولار الكندي ÷ سعر الصرف"
          example="10 CAD ÷ 1.3500 ≈ $7.41"
        />

        <SubHeading>
          ثالثاً: حساب قيمة النقطة في الدولار ين
        </SubHeading>

        <Paragraph>
          عند تداول لوت قياسي من USD/JPY،
          تكون قيمة النقطة 1,000 ين ياباني،
          لأن مقدار النقطة في الزوج يساوي
          <Num>0.01</Num>. وعند افتراض سعر
          صرف يبلغ 150 يناً للدولار، تكون
          القيمة بالدولار حوالي 6.67 دولار.
        </Paragraph>

        <Formula
          title="حساب قيمة النقطة في USD/JPY"
          expression="القيمة بالين ÷ سعر الدولار مقابل الين"
          example="1,000 JPY ÷ 150 ≈ $6.67"
        />

        <SubHeading>
          رابعاً: الأزواج التقاطعية Cross Pairs
        </SubHeading>

        <Paragraph>
          لا تحتوي الأزواج التقاطعية على
          الدولار الأمريكي، مثل EUR/GBP.
          وتساوي قيمة النقطة للوت القياسي
          في هذا الزوج 10 جنيهات إسترلينية،
          ثم تحول إلى الدولار باستخدام سعر
          GBP/USD إذا كانت عملة الحساب
          الدولار الأمريكي.
        </Paragraph>

        <Formula
          title="بافتراض أن GBP/USD يساوي 1.2500"
          expression="قيمة النقطة بالدولار = القيمة بالجنيه × سعر التحويل"
          example="10 GBP × 1.2500 = $12.50"
        />

        <CurrencyPairTable />

        <SubHeading>
          ماذا لو كانت عملة الحساب اليورو؟
        </SubHeading>

        <Paragraph>
          إذا كانت قيمة النقطة 10 دولارات
          وعملة الحساب اليورو، مع افتراض
          سعر EUR/USD يبلغ 1.1000، فإن
          القيمة تصبح حوالي 9.09 يورو.
          وبالتالي فإن اختيار عملة الحساب
          يؤثر في طريقة عرض القيمة المالية
          للنقاط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gold-pips"
        eyebrow="المعادن الثمينة"
        title="كيفية حساب النقاط في تداول الذهب XAUUSD"
      >
        <Paragraph>
          يختلف تداول الذهب عن تداول أزواج
          العملات، لأن حجم العقد يعتمد عادة على
          عدد الأونصات، كما تختلف المنازل
          العشرية وحجم الحركة السعرية المعتمدة
          بين شركات التداول.
        </Paragraph>

        <Paragraph>
          قد تستخدم بعض الشركات مقدار{" "}
          <Num>0.01</Num> كوحدة للحركة
          السعرية في الذهب، بينما يستخدم بعض
          المتداولين اصطلاح النقطة للدلالة على
          حركة مقدارها <Num>0.10</Num>.
          ولذلك لا يكفي مصطلح 100 نقطة وحده
          لتحديد النتيجة المالية لصفقة الذهب.
        </Paragraph>

        <Formula
          title="حساب الربح الإجمالي لصفقة شراء الذهب"
          expression="الربح = الفرق السعري × حجم العقد × عدد اللوتات"
          example="2.00 × 100 × 0.10 = $20"
        />

        <GoldExample />

        <Paragraph>
          في المثال السابق، يعادل تحرك السعر
          بمقدار دولارين حركة 200 وحدة سعرية
          إذا كان مقدار الوحدة{" "}
          <Num>0.01</Num>، أو 20 وحدة إذا
          كان مقدارها <Num>0.10</Num>.
          لكن النتيجة المالية لا تتغير، طالما
          بقي حجم الصفقة والفرق السعري
          كما هما.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على مزيد من الأمثلة
          في دليل{" "}
          <ArticleLink href={LINKS.goldProfit}>
            كيفية حساب أرباح وخسائر تداول الذهب
          </ArticleLink>{" "}
          وشرح{" "}
          <ArticleLink href={LINKS.goldSpread}>
            السبريد وتكاليف تداول الذهب
          </ArticleLink>.
        </Paragraph>

        <Note
          title="لا توجد قيمة موحدة لنقطة الذهب"
          tone="amber"
        >
          يجب مراجعة حجم العقد وحجم Tick
          والقيمة المالية للحركة السعرية في
          مواصفات الرمز لدى شركة التداول،
          بدلاً من تطبيق قواعد أزواج العملات
          على الذهب بصورة تلقائية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="spread-and-leverage"
        eyebrow="تكاليف التداول والهامش"
        title="علاقة النقطة بالسبريد والرافعة المالية"
      >
        <SubHeading>
          حساب السبريد بالنقاط
        </SubHeading>

        <Paragraph>
          يقاس السبريد Spread بالفرق بين
          سعر الشراء Ask وسعر البيع Bid.
          ويمكن تحويل هذا الفرق إلى نقاط
          باستخدام حجم النقطة للزوج.
        </Paragraph>

        <Panel
          title="مثال على حساب السبريد في EUR/USD"
          icon={<Scale size={22} />}
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
              <div className="text-xs font-bold text-red-600 sm:text-sm">
                سعر البيع Bid
              </div>

              <div
                dir="ltr"
                className="mt-2 text-xl font-black text-red-600 sm:text-3xl"
              >
                1.08500
              </div>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
              <div className="text-xs font-bold text-emerald-700 sm:text-sm">
                سعر الشراء Ask
              </div>

              <div
                dir="ltr"
                className="mt-2 text-xl font-black text-emerald-700 sm:text-3xl"
              >
                1.08515
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-sm text-slate-600">
              فرق السعر
            </div>

            <div
              dir="ltr"
              className="mt-2 text-xl font-black text-[#102747] sm:text-2xl"
            >
              0.00015 = 1.5 Pips
            </div>

            <div className="mt-3 text-sm font-bold text-[#176ac8]">
              تكلفة السبريد للوت القياسي:{" "}
              <Num>$15</Num>
            </div>
          </div>
        </Panel>

        <Paragraph>
          عند ثبات الأسعار لحظة فتح صفقة
          وإغلاقها مباشرة، يعادل هذا السبريد
          تكلفة سعرية مقدارها 15 دولاراً
          للوت القياسي. وقد تضاف إليها
          العمولات وغيرها من التكاليف.
          تعرف على المزيد في مقال{" "}
          <ArticleLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          هل تؤثر الرافعة المالية في قيمة النقطة؟
        </SubHeading>

        <Paragraph>
          لا تؤثر الرافعة المالية في قيمة
          النقطة بصورة مباشرة عند ثبات حجم
          الصفقة. فإذا كان المتداول يمتلك
          صفقة بحجم 0.10 لوت من EUR/USD،
          تكون قيمة النقطة دولاراً واحداً
          في الحساب الدولاري، سواء كانت
          الرافعة 1:30 أو 1:100 أو 1:500.
        </Paragraph>

        <Paragraph>
          ويتمثل الفرق في مقدار الهامش المطلوب
          لفتح الصفقة. وقد تسمح الرافعة الأعلى
          بفتح حجم أكبر، مما يزيد قيمة النقطة
          والأرباح والخسائر المحتملة.
          ويمكن مراجعة مقال{" "}
          <ArticleLink href={LINKS.leverage}>
            مخاطر الرافعة المالية العالية
          </ArticleLink>{" "}
          ودليل{" "}
          <ArticleLink href={LINKS.balanceMargin}>
            الرصيد والهامش الحر في الفوركس
          </ArticleLink>{" "}
          لفهم هذه العلاقة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="نتائج الصفقات"
        title="كيفية حساب الأرباح والخسائر باستخدام النقاط"
      >
        <Paragraph>
          بعد معرفة عدد النقاط وقيمة النقطة
          في الصفقة، يمكن حساب النتيجة
          المالية الإجمالية بضرب القيمتين.
          وتكون النتيجة موجبة إذا تحرك السعر
          لصالح الصفقة، وسالبة إذا تحرك
          عكس اتجاهها.
        </Paragraph>

        <Formula
          title="معادلة الربح أو الخسارة الإجمالية"
          expression="النتيجة المالية = عدد النقاط الصافي الاتجاه × قيمة النقطة"
          example="50 × $2 = $100"
        />

        <Paragraph>
          على سبيل المثال، إذا ارتفع EUR/USD
          بمقدار 50 نقطة بعد فتح صفقة
          شراء بحجم 0.20 لوت، فإن الربح
          الإجمالي يعادل 100 دولار قبل
          العمولات والرسوم الأخرى، بافتراض أن
          الحركة محسوبة بين سعري التنفيذ
          الفعليين.
        </Paragraph>

        <SubHeading>
          كم تساوي 100 نقطة بالدولار؟
        </SubHeading>

        <ProfitLossExample />

        <Paragraph>
          يوضح المثال أن تحرك السوق بمقدار
          100 نقطة لا يؤدي إلى النتيجة
          المالية نفسها لدى جميع المتداولين.
          فحجم الصفقة هو أحد أهم العوامل
          التي تحدد تأثير الحركة السعرية
          على الحساب.
        </Paragraph>

        <Note
          title="الربح الإجمالي والربح الصافي"
          tone="blue"
        >
          عندما يستخدم الحساب سعري التنفيذ
          الفعليين، يكون أثر السبريد منعكساً
          فيهما عادة. ويجب عدم خصمه مرة
          ثانية. أما العمولات ورسوم التمويل
          وغيرها فتدخل في حساب النتيجة
          الصافية بحسب شروط الحساب.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة المخاطر ورأس المال"
        title="كيف تستخدم قيمة النقطة في إدارة المخاطر؟"
      >
        <Paragraph>
          تمثل معرفة قيمة النقطة خطوة أساسية
          لفهم مقدار الخسارة المالية المحتملة
          عندما يصل السعر إلى مستوى وقف
          الخسارة. ويتم حساب المخاطرة النظرية
          من خلال ضرب مسافة وقف الخسارة
          بالنقاط في القيمة المالية للنقطة.
        </Paragraph>

        <Formula
          title="حساب المخاطرة النظرية للصفقة"
          expression="المخاطرة المالية = مسافة وقف الخسارة × قيمة النقطة"
          example="25 Pips × $2 = $50"
        />

        <RiskExample />

        <Paragraph>
          يوضح المثال العلاقة بين حجم الصفقة
          والمسافة السعرية والمبلغ المحدد
          للمخاطرة. وإذا تضاعفت مسافة
          وقف الخسارة مع بقاء مبلغ المخاطرة
          ثابتاً، فإن القيمة المطلوبة للنقطة
          تنخفض إلى النصف.
        </Paragraph>

        <Paragraph>
          ويمكن استخدام أدوات{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            حاسبة المخاطر
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.lotCalculator}>
            حاسبة حجم اللوت
          </ArticleLink>{" "}
          لفهم هذه العلاقة، مع مراجعة دليل{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال في الفوركس
          </ArticleLink>.
        </Paragraph>

        <Note
          title="وقف الخسارة لا يضمن مبلغ الخسارة"
          tone="amber"
        >
          قد يتأثر تنفيذ وقف الخسارة بالفجوات
          السعرية والسيولة وظروف السوق،
          وقد يحدث{" "}
          <ArticleLink href={LINKS.slippage}>
            انزلاق سعري
          </ArticleLink>{" "}
          يؤدي إلى تنفيذ الصفقة بسعر مختلف
          عن المستوى المحدد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="تجنب أخطاء الحساب"
        title="الأخطاء الشائعة عند حساب النقاط في التداول"
      >
        <Paragraph>
          تحدث أخطاء حساب النقاط غالباً بسبب
          الخلط بين وحدات السعر، أو عدم
          مراعاة اختلاف مواصفات العقود
          وعملة حساب التداول. وقد يؤدي
          الخطأ في القيمة المالية للنقطة
          إلى سوء تقدير المخاطر بصورة كبيرة.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          كيف أعرف مواصفات النقطة على منصة التداول؟
        </SubHeading>

        <Panel
          title="التحقق من مواصفات الرمز في MetaTrader"
          icon={<Monitor size={22} />}
        >
          <div className="space-y-3">
            {[
              "افتح نافذة Market Watch في المنصة.",
              "اضغط بزر الفأرة الأيمن على زوج العملات أو الأصل المالي.",
              "اختر Specification لعرض مواصفات الرمز.",
              "تحقق من عدد المنازل العشرية وحجم العقد.",
              "راجع Tick Size وTick Value إذا كانت هذه البيانات متاحة.",
            ].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-sm font-black text-[#176ac8]">
                  {index + 1}
                </span>

                <span className="text-sm leading-7 text-slate-700">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          تختلف بعض الحقول المعروضة بحسب
          المنصة وشركة التداول ونوع الأداة.
          لذلك فإن الرجوع إلى مواصفات العقد
          يوفر أساساً أدق للحسابات من الاعتماد
          على قواعد عامة لا تشمل جميع
          الأصول المالية.
        </Paragraph>

        <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-[#102747]">
            <BookOpen
              size={19}
              className="text-[#176ac8]"
            />

            مرجع تقني
          </div>

          <a
            href="https://www.mql5.com/en/docs/constants/environment_state/marketinfoconstants"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#176ac8] hover:border-[#176ac8]"
          >
            <span>
              MetaQuotes — مواصفات أدوات التداول
            </span>

            <ArrowLeft
              size={17}
              className="shrink-0"
            />
          </a>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول النقطة Pip في الفوركس"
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

        <Panel
          title="خلاصة حساب النقطة في الفوركس"
          icon={<Target size={22} />}
        >
          <div className="space-y-4 text-[13px] leading-8 text-slate-700 sm:text-[15px]">
            <p className="!m-0">
              تمثل النقطة Pip وحدة قياس
              الحركة السعرية في سوق الفوركس،
              وتعادل <Num>0.0001</Num> في
              معظم أزواج العملات و
              <Num>0.01</Num> في أزواج الين
              الياباني.
            </p>

            <p className="!m-0">
              أما القيمة المالية للنقطة، فتعتمد
              على حجم الصفقة وحجم النقطة
              وعملة الحساب. ويساعد فهم هذه
              العلاقة على حساب الأرباح والخسائر
              وتكاليف التداول والمخاطر المحتملة.
            </p>

            <p className="!m-0">
              وعند تداول الذهب أو المؤشرات
              وغيرها من عقود الفروقات، يجب
              الاعتماد على مواصفات العقد
              الفعلية، لأن وحدات الحركة السعرية
              قد تختلف عن القواعد المعتادة
              في سوق العملات.
            </p>

            <p className="!m-0">
              ويمكن الاستفادة من{" "}
              <ArticleLink href={LINKS.pipCalculator}>
                حاسبة قيمة النقطة في بروكر العرب
              </ArticleLink>{" "}
              والمقالات المتوفرة ضمن قسم{" "}
              <ArticleLink href={LINKS.learnTrading}>
                تعلم التداول
              </ArticleLink>{" "}
              لفهم الحسابات الأساسية بصورة
              أوضح.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          جميع الأسعار والأمثلة الحسابية الواردة
          في هذه المقالة افتراضية ولأغراض تعليمية،
          ولا تمثل توصيات استثمارية أو نتائج
          تداول فعلية. تختلف مواصفات العقود
          وتكاليف التداول بحسب شركة التداول
          ونوع الحساب والكيان القانوني.

          ينطوي تداول الفوركس وعقود الفروقات
          باستخدام الرافعة المالية على مخاطر
          مرتفعة قد تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}