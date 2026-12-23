import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calculator,
  CircleDollarSign,
  Wallet,
  Clock3,
  Activity,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Star,
  Info,
  CheckCircle2,
  Scale,
  Monitor,
  CalendarDays,
  Layers3,
  BookOpen,
  ChartNoAxesCombined,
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

const SLUG = "gold-spread-trading-costs";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "سبريد الذهب XAUUSD وتكاليف التداول",

  seoTitle: "سبريد الذهب XAUUSD وكيفية حساب تكاليف التداول",

  shortTitle: "سبريد الذهب وتكاليف التداول",

  description:
    "تعرف على سبريد الذهب XAUUSD وكيفية حساب تكلفته بالنقاط والدولار، والفرق بين حسابات Standard وRaw Spread، وعمولات الذهب ورسوم التبييت وكيفية مقارنة تكاليف شركات التداول.",

  subcategory: CATEGORY,

  articleType: "دليل تكاليف تداول الذهب",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "شرح سبريد الذهب XAUUSD والفرق بين سعر الشراء والبيع وحساب تكاليف تداول الذهب والعمولات",

  heroCaption:
    "تعتمد التكلفة الفعلية لتداول الذهب على السبريد وحجم العقد والعمولات ورسوم التبييت وجودة تنفيذ الأوامر.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers:
    "/best-brokers/gold",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  fixedVariable:
    "/articles/fixed-vs-variable-spread",

  swap:
    "/articles/forex-swap-fees-calculation",

  leverage:
    "/articles/high-leverage-trading-risks",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  calendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  profitCalculator:
    "/tools/profit-calculator",

  spread:
    "/learn-trading/spread",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "MetaTrader 5 – مواصفات أدوات التداول",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },

  {
    title: "Exness – مواصفات عقود السلع والذهب",

    url:
      "https://get.exness.help/hc/en-us/articles/17854173039388-Commodities",
  },

  {
    title: "IC Markets – مواصفات عقود الذهب والسلع",

    url:
      "https://cdn.icmarkets.com/uploads/Commodity-Specification-Sheet.pdf",
  },

  {
    title: "PU Prime – تأثير السبريد على تكلفة التداول",

    url:
      "https://helpcenter.puprime.com/hc/en-001/articles/18341400458383-How-does-the-spread-affect-my-trading-costs",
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
    "سبريد الذهب",
    "تداول الذهب",
    "تكاليف التداول",
    "XAUUSD",
    "عمولات الذهب",
    "رسوم التبييت",
    "Raw Spread",
    "Standard",
    "Gold Spread",
    "Gold Trading Costs",
  ],

  keywords: [
    "سبريد الذهب",
    "سبريد الذهب XAUUSD",
    "كم سبريد الذهب",
    "كيفية حساب سبريد الذهب",
    "تكاليف تداول الذهب",
    "عمولة تداول الذهب",
    "كم قيمة النقطة في الذهب",
    "حساب نقاط الذهب",
    "تكلفة لوت الذهب",
    "أفضل سبريد للذهب",
    "أقل سبريد للذهب",
    "سبريد الذهب في الميتاتريدر",
    "سبريد الذهب في حساب Raw Spread",
    "سبريد الذهب والعمولات",
    "رسوم تبييت الذهب",
    "Gold Spread XAUUSD",
    "Gold Trading Costs",
    "XAUUSD Spread Calculation",
  ],

  about: [
    {
      "@type": "Thing",
      name: "تداول الذهب",
    },
    {
      "@type": "Thing",
      name: "XAUUSD",
    },
    {
      "@type": "Thing",
      name: "فروق أسعار التداول",
    },
    {
      "@type": "Thing",
      name: "تكاليف التداول",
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
    id: "what-is-gold-spread",
    label: "ما هو سبريد الذهب XAUUSD؟",
  },
  {
    id: "gold-points-and-pips",
    label: "الفرق بين النقطة والبيب في الذهب",
  },
  {
    id: "gold-spread-calculation",
    label: "كيفية حساب سبريد الذهب بالدولار",
  },
  {
    id: "standard-vs-raw",
    label: "الفرق بين حساب Standard وRaw Spread",
  },
  {
    id: "gold-brokers-comparison",
    label: "مقارنة شركات تداول الذهب",
  },
  {
    id: "gold-trading-costs",
    label: "جميع تكاليف تداول الذهب",
  },
  {
    id: "spread-volatility",
    label: "متى يرتفع سبريد الذهب؟",
  },
  {
    id: "metatrader-gold-spread",
    label: "كيفية معرفة السبريد على الميتاتريدر",
  },
  {
    id: "compare-gold-costs",
    label: "كيفية مقارنة تكاليف تداول الذهب",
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
  "exness",
  "icmarkets",
  "equiti",
];

type GoldBroker = {
  id: number | string;

  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | string | null;

  real_account_url: string | null;
};

async function getGoldBrokers(): Promise<
  GoldBroker[]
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

    const brokers = data as GoldBroker[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error(
      "Unable to load gold brokers:",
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
        className={`mt-2 text-xl font-black tabular-nums sm:text-2xl lg:text-[30px] ${colors[color]}`}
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
   GOLD SPREAD SUMMARY
========================================================= */

function GoldSpreadSummary() {
  return (
    <Panel
      title="سبريد الذهب بالأرقام"
      icon={<BarChart3 size={22} />}
      footnote="الأرقام مثال افتراضي للتوضيح، على أساس أن حجم العقد القياسي للذهب يساوي 100 أونصة وأن قيمة البيب وفق مواصفات الأداة تساوي 0.01 دولار."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="رمز الذهب"
          value="XAUUSD"
          description="الذهب مقابل الدولار"
          color="gold"
        />

        <StatCard
          label="فرق السعر"
          value="$0.30"
          description="لكل أونصة"
        />

        <StatCard
          label="السبريد بالبيب"
          value="30"
          description="عند Pip Size = 0.01"
        />

        <StatCard
          label="تكلفة 1 لوت"
          value="$30"
          description="قبل العمولات الأخرى"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   BID AND ASK VISUAL
========================================================= */

function BidAskPanel() {
  return (
    <Panel
      title="كيف يظهر سبريد الذهب في منصة التداول؟"
      icon={<ArrowLeftRight size={22} />}
      footnote="أسعار افتراضية للتوضيح وليست أسعار الذهب الحالية."
    >
      <div className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="text-sm font-black text-[#102747] sm:text-lg">
              XAUUSD
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-xs">
              الذهب مقابل الدولار الأمريكي
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-700">
            Gold
          </div>
        </div>

        <div
          dir="ltr"
          className="grid grid-cols-2 gap-2 sm:gap-4"
        >
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
            <div className="text-[11px] font-black text-red-600 sm:text-sm">
              SELL / BID
            </div>

            <div className="mt-3 text-xl font-black tabular-nums text-red-700 sm:text-3xl">
              4,200.00
            </div>

            <div className="mt-2 text-[11px] text-red-600">
              سعر البيع
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
            <div className="text-[11px] font-black text-[#14876b] sm:text-sm">
              BUY / ASK
            </div>

            <div className="mt-3 text-xl font-black tabular-nums text-[#14876b] sm:text-3xl">
              4,200.30
            </div>

            <div className="mt-2 text-[11px] text-[#14876b]">
              سعر الشراء
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-[#edf4fc] p-4">
          <ArrowLeftRight
            size={22}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-base">
            السبريد
          </span>

          <NumberValue className="text-xl font-black text-[#176ac8] sm:text-2xl">
            $0.30
          </NumberValue>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   POINTS VS PIPS
========================================================= */

function GoldPointsPanel() {
  return (
    <Panel
      title="الفرق بين Point وPip في الذهب"
      icon={<Calculator size={22} />}
      footnote="نفترض أن Pip Size يساوي 0.01 دولار. قد تختلف طريقة تعريف البيب وحجم الحركة السعرية حسب الوسيط والأداة."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] font-black text-[#176ac8]">
              2
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                تسعير بمنزلتين عشريتين
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                Digits = 2
              </div>
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-xl font-black tabular-nums text-[#102747] sm:text-2xl"
          >
            4200.00
          </div>

          <div className="mt-4 space-y-2.5 text-[12px] sm:text-sm">
            <div className="flex justify-between gap-2">
              <span>قيمة Point</span>
              <NumberValue className="font-bold">
                0.01
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2">
              <span>فرق السعر</span>
              <NumberValue className="font-bold">
                $0.30
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2 border-t border-slate-100 pt-3">
              <span>السبريد بالنقاط</span>
              <NumberValue className="font-black text-[#176ac8]">
                30 Points
              </NumberValue>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 font-black text-amber-700">
              3
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                تسعير بثلاث منازل عشرية
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                Digits = 3
              </div>
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-xl font-black tabular-nums text-[#102747] sm:text-2xl"
          >
            4200.000
          </div>

          <div className="mt-4 space-y-2.5 text-[12px] sm:text-sm">
            <div className="flex justify-between gap-2">
              <span>قيمة Point</span>
              <NumberValue className="font-bold">
                0.001
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2">
              <span>فرق السعر</span>
              <NumberValue className="font-bold">
                $0.30
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2 border-t border-slate-100 pt-3">
              <span>السبريد بالنقاط</span>
              <NumberValue className="font-black text-[#176ac8]">
                300 Points
              </NumberValue>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <CheckCircle2
          size={19}
          className="mt-0.5 shrink-0 text-[#14876b]"
        />

        <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
          في الحالتين فرق السعر الحقيقي هو
          0.30 دولار للأونصة، والتكلفة
          المالية متساوية عند ثبات حجم
          العقد والصفقة.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITION SIZE AND SPREAD COST
========================================================= */

function GoldLotCostTable() {
  const volumes = [
    0.01,
    0.05,
    0.1,
    0.5,
    1,
    2,
  ];

  return (
    <Panel
      title="تكلفة سبريد الذهب حسب حجم اللوت"
      icon={<Layers3 size={22} />}
      footnote="على أساس حجم عقد قياسي يبلغ 100 أونصة وسبريد افتراضي قدره 0.30 دولار للأونصة، دون عمولات أو رسوم إضافية."
    >
      <DataTable
        headers={[
          "حجم اللوت",
          "عدد الأونصات",
          "تكلفة السبريد",
        ]}
        rows={volumes.map((lot) => [
          <NumberValue
            key="lot"
            className="font-bold text-[#102747]"
          >
            {lot.toFixed(2)}
          </NumberValue>,

          <NumberValue key="ounces">
            {(lot * 100).toFixed(0)}
          </NumberValue>,

          <NumberValue
            key="cost"
            className="font-black text-[#b94c4c]"
          >
            ${(lot * 100 * 0.3).toFixed(2)}
          </NumberValue>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   SPREAD COST MATRIX
========================================================= */

function SpreadCostMatrix() {
  const spreads = [
    0.1,
    0.2,
    0.3,
    0.5,
    1,
  ];

  return (
    <Panel
      title="مقارنة تكلفة مستويات سبريد الذهب"
      icon={<BarChart3 size={22} />}
      footnote="جميع مستويات السبريد افتراضية ولا تمثل متوسطات السوق أو أسعار وسيط معين. حجم العقد المفترض 100 أونصة."
    >
      <DataTable
        headers={[
          "فرق السعر",
          "0.10 لوت",
          "1.00 لوت",
        ]}
        rows={spreads.map((spread) => [
          <NumberValue
            key="spread"
            className="font-black text-[#176ac8]"
          >
            ${spread.toFixed(2)}
          </NumberValue>,

          <NumberValue key="small">
            ${(spread * 10).toFixed(2)}
          </NumberValue>,

          <NumberValue
            key="standard"
            className="font-black text-[#b94c4c]"
          >
            ${(spread * 100).toFixed(2)}
          </NumberValue>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   STANDARD VS RAW ACCOUNTS
========================================================= */

const ACCOUNT_EXAMPLES = [
  {
    name: "Standard",

    label: "الحساب القياسي",

    spread: 0.3,

    spreadCost: 30,

    commission: 0,

    total: 30,

    color: "text-[#176ac8]",

    background: "bg-[#edf4fc]",

    barColor: "bg-[#176ac8]",
  },

  {
    name: "Raw Spread",

    label: "حساب السبريد الخام",

    spread: 0.12,

    spreadCost: 12,

    commission: 7,

    total: 19,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    barColor: "bg-[#14876b]",
  },
];

function AccountCostComparison() {
  return (
    <Panel
      title="مقارنة تكلفة 1 لوت ذهب بين نوعين من الحسابات"
      icon={<Scale size={22} />}
      footnote="المقارنة افتراضية، وعمولة Raw Spread البالغة 7 دولارات تشمل فتح وإغلاق الصفقة. لا تشمل المقارنة رسوم التبييت أو الانزلاق السعري."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {ACCOUNT_EXAMPLES.map((account) => (
          <div
            key={account.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div
              className={`p-3 text-center sm:p-5 ${account.background}`}
            >
              <div
                className={`text-[15px] font-black sm:text-xl ${account.color}`}
              >
                {account.name}
              </div>

              <div className="mt-1 text-[10px] text-slate-600 sm:text-xs">
                {account.label}
              </div>
            </div>

            <div className="space-y-3 p-2.5 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  السبريد
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.spread.toFixed(2)}
                </NumberValue>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  تكلفة السبريد
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.spreadCost.toFixed(2)}
                </NumberValue>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  العمولة
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.commission.toFixed(2)}
                </NumberValue>
              </div>

              <div
                className={`rounded-lg p-3 text-center sm:p-5 ${account.background}`}
              >
                <div className="text-[11px] font-bold text-slate-600 sm:text-xs">
                  التكلفة الإجمالية
                </div>

                <NumberValue
                  className={`mt-2 text-2xl font-black sm:text-3xl ${account.color}`}
                >
                  ${account.total.toFixed(2)}
                </NumberValue>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-4 rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-6">
        {ACCOUNT_EXAMPLES.map((account) => (
          <div key={account.name}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-black text-[#102747] sm:text-sm">
                {account.name}
              </span>

              <NumberValue className="text-sm font-black text-[#102747]">
                ${account.total}
              </NumberValue>
            </div>

            <div className="flex h-6 overflow-hidden rounded-md bg-slate-100 sm:h-8">
              <div
                className={`h-full ${account.barColor}`}
                style={{
                  width: `${(account.spreadCost / 35) * 100}%`,
                }}
              />

              {account.commission > 0 && (
                <div
                  className="h-full bg-[#e8bd64]"
                  style={{
                    width: `${(account.commission / 35) * 100}%`,
                  }}
                />
              )}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-center gap-4 border-t border-slate-100 pt-4 text-[11px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />
            سبريد Standard
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#14876b]" />
            سبريد Raw
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#e8bd64]" />
            العمولة
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <div className="text-[12px] font-black leading-6 text-[#14876b] sm:text-sm">
          الفرق في التكلفة في هذا المثال
        </div>

        <NumberValue className="text-xl font-black text-[#14876b] sm:text-2xl">
          $11.00
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   BREAK EVEN SPREAD COMPARISON
========================================================= */

function AccountBreakEvenPanel() {
  return (
    <Panel
      title="متى تتساوى تكلفة الحسابين؟"
      icon={<Calculator size={22} />}
      footnote="نفترض أن الحساب القياسي لا يفرض عمولة منفصلة على الذهب، وأن عمولة Raw Spread تبلغ 7 دولارات كاملة لكل لوت."
    >
      <FormulaBox
        label="الفرق المطلوب في السبريد لتعويض العمولة = العمولة ÷ حجم العقد"
        formula="$7 ÷ 100"
        result="$0.07"
      />

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="Standard Spread"
          value="$0.30"
          description="تكلفة 30 دولاراً للوت"
        />

        <StatCard
          label="Raw Spread"
          value="$0.23"
          description="23 دولاراً + 7 عمولة"
          color="gold"
        />
      </div>

      <div className="mt-3 rounded-lg bg-white p-3 text-center text-[12px] font-bold leading-6 text-[#102747] sm:p-4 sm:text-sm">
        التكلفة في الحالتين تساوي{" "}
        <NumberValue className="text-[#176ac8]">
          $30
        </NumberValue>{" "}
        لكل لوت، قبل الرسوم الأخرى.
      </div>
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
   GOLD BROKER CARDS
========================================================= */

function GoldBrokerCards({
  brokers,
}: {
  brokers: GoldBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  

  return (
    <Panel
      title="شركات تداول الذهب ومقارنة تكاليف الحسابات"
      icon={<ShieldCheck size={23} />}
      footnote={
        <>
          الشركات المعروضة أمثلة لوسطاء
          يتيحون تداول الذهب، وليست ترتيباً
          حسب أقل سبريد. تختلف التكاليف
          حسب الحساب والكيان القانوني والدولة.
          قد يحصل بروكر العرب على عمولة
          من روابط الإحالة.

          

          {" "}ينطوي تداول عقود الفروقات
          على مخاطر مرتفعة.
        </>
      }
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

              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-amber-50 px-1 py-2 text-[10px] font-black text-amber-700 sm:gap-2 sm:text-xs">
                <CheckCircle2
                  size={14}
                  className="shrink-0"
                />

                XAUUSD
              </div>

              <div className="mt-2 hidden flex-1 rounded-lg bg-[#f5f8fc] p-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                اطلع على حسابات تداول الذهب
                والسبريد والعمولات وشروط
                التداول لدى الشركة.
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
   BROKER COMPARISON LINKS
========================================================= */

function GoldComparisonCTA() {
  return (
    <div className="my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
      <Link
        href={LINKS.goldBrokers}
        className="flex min-w-0 items-center gap-3 rounded-xl border border-amber-200 bg-[#fffaf0] p-3 !no-underline transition hover:border-amber-400 sm:p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#a7812d] sm:h-12 sm:w-12">
          <ShieldCheck size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            أفضل شركات تداول الذهب
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
            قارن الشركات والتراخيص
          </div>
        </div>

        <ArrowLeft
          size={16}
          className="shrink-0 text-[#a7812d]"
        />
      </Link>

      <Link
        href={LINKS.compareAccounts}
        className="flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <Scale size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            مقارنة حسابات التداول
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
            قارن الحسابات وشروطها
          </div>
        </div>

        <ArrowLeft
          size={16}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>
    </div>
  );
}

/* =========================================================
   GOLD TRADING COSTS
========================================================= */

const TRADING_COSTS = [
  {
    title: "السبريد Spread",

    description:
      "الفرق بين سعر شراء الذهب وسعر بيعه.",

    icon: ArrowLeftRight,
  },

  {
    title: "العمولة Commission",

    description:
      "رسوم منفصلة قد تُحتسب على فتح وإغلاق الصفقة.",

    icon: CircleDollarSign,
  },

  {
    title: "التبييت Swap",

    description:
      "تكلفة أو إضافة مالية مرتبطة بالاحتفاظ بالمركز.",

    icon: Clock3,
  },

  {
    title: "الانزلاق السعري",

    description:
      "الفرق بين السعر المطلوب وسعر التنفيذ الفعلي.",

    icon: Activity,
  },

  {
    title: "تحويل العملات",

    description:
      "تكلفة محتملة عند اختلاف عملة الحساب عن الدولار.",

    icon: Wallet,
  },

  {
    title: "رسوم أخرى",

    description:
      "قد تشمل رسوماً إدارية أو شروطاً خاصة بالحساب.",

    icon: Calculator,
  },
];

function TradingCostsPanel() {
  return (
    <Panel
      title="مكونات التكلفة الفعلية لتداول الذهب"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {TRADING_COSTS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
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
   TOTAL COST EXAMPLE
========================================================= */

function TotalCostExample() {
  const items = [
    {
      title: "تكلفة السبريد",

      value: "$18.00",

      description: "فرق سعر افتراضي 0.18 دولار",

      color: "bg-[#176ac8]",
    },

    {
      title: "عمولة فتح وإغلاق الصفقة",

      value: "$7.00",

      description: "عمولة كاملة لكل لوت",

      color: "bg-[#e8bd64]",
    },

    {
      title: "رسوم التبييت",

      value: "$4.00",

      description: "رسوم افتراضية لفترة الاحتفاظ",

      color: "bg-[#14876b]",
    },

    {
      title: "انزلاق سعري سلبي",

      value: "$3.00",

      description: "تكلفة تنفيذ إضافية مفترضة",

      color: "bg-[#b94c4c]",
    },
  ];

  return (
    <Panel
      title="مثال شامل لحساب تكلفة صفقة ذهب"
      icon={<Calculator size={22} />}
      footnote="مثال تعليمي لصفقة بحجم 1 لوت مع عقد يبلغ 100 أونصة، وليس عرض أسعار أو جدول رسوم حقيقي لأحد الوسطاء."
    >
      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <span
              className={`h-9 w-1 shrink-0 rounded-full ${item.color}`}
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <NumberValue className="shrink-0 text-[15px] font-black text-[#102747] sm:text-lg">
              {item.value}
            </NumberValue>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#102747] p-4 sm:p-5">
        <div>
          <div className="text-[13px] font-black text-white sm:text-base">
            إجمالي تكلفة الصفقة
          </div>

          <div className="mt-1 text-[11px] text-white/70 sm:text-xs">
            قبل احتساب تحرك سعر الذهب
          </div>
        </div>

        <NumberValue className="text-2xl font-black text-[#e8bd64] sm:text-3xl">
          $32.00
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD BREAK EVEN EXAMPLE
========================================================= */

function GoldBreakEvenExample() {
  return (
    <Panel
      title="متى تبدأ صفقة شراء الذهب بتحقيق نتيجة موجبة؟"
      icon={<TrendingUp size={22} />}
      footnote="مثال افتراضي لحجم 1 لوت يساوي 100 أونصة، وعمولة إجمالية 7 دولارات، بافتراض عدم وجود تبييت أو انزلاق أو رسوم أخرى."
    >
      <DataTable
        headers={[
          "البيان",
          "القيمة",
        ]}
        rows={[
          [
            "سعر شراء الذهب Ask",
            <NumberValue key="ask">
              $4,200.30
            </NumberValue>,
          ],

          [
            "سعر البيع Bid عند فتح الصفقة",
            <NumberValue key="bid">
              $4,200.00
            </NumberValue>,
          ],

          [
            "العمولة الكاملة",
            <NumberValue
              key="commission"
              className="font-bold text-[#b94c4c]"
            >
              $7.00
            </NumberValue>,
          ],

          [
            "سعر البيع اللازم للتعادل",
            <NumberValue
              key="break-even"
              className="font-black text-[#14876b]"
            >
              $4,200.37
            </NumberValue>,
          ],
        ]}
      />

      <FormulaBox
        label="سعر التعادل = سعر الشراء + العمولة ÷ عدد الأونصات"
        formula="4200.30 + (7 ÷ 100)"
        result="$4,200.37"
      />
    </Panel>
  );
}

/* =========================================================
   SPREAD VOLATILITY
========================================================= */

function SpreadVolatilityChart() {
  const examples = [
    {
      title: "سيولة جيدة",

      spread: 0.15,

      color: "bg-[#14876b]",
    },

    {
      title: "ظروف تداول اعتيادية",

      spread: 0.3,

      color: "bg-[#176ac8]",
    },

    {
      title: "تقلبات مرتفعة",

      spread: 0.7,

      color: "bg-[#d4a64b]",
    },

    {
      title: "ظروف سيولة ضعيفة",

      spread: 1.2,

      color: "bg-[#b94c4c]",
    },
  ];

  return (
    <Panel
      title="كيف يمكن أن تتغير تكلفة سبريد الذهب؟"
      icon={<Activity size={22} />}
      footnote="رسم توضيحي افتراضي، وليس قياساً فعلياً لسبريد الشركات خلال جلسات السوق أو الأخبار."
    >
      <div className="space-y-5 rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-6">
        {examples.map((item) => (
          <div key={item.title}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[12px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </span>

              <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                ${item.spread.toFixed(2)}
              </NumberValue>
            </div>

            <div className="h-6 overflow-hidden rounded-lg bg-slate-100 sm:h-7">
              <div
                className={`h-full rounded-lg ${item.color}`}
                style={{
                  width: `${(item.spread / 1.5) * 100}%`,
                }}
              />
            </div>

            <div className="mt-1.5 text-[10px] text-slate-500 sm:text-xs">
              تكلفة اللوت الافتراضية:{" "}
              <NumberValue>
                ${(item.spread * 100).toFixed(2)}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD SPREAD DRIVERS
========================================================= */

const SPREAD_DRIVERS = [
  {
    title: "الأخبار الاقتصادية",

    description:
      "قد تتسع الفروقات عند صدور بيانات التضخم والوظائف وقرارات الفائدة.",

    icon: CalendarDays,
  },

  {
    title: "انخفاض السيولة",

    description:
      "قد تؤدي قلة الأسعار المتاحة في السوق إلى اتساع السبريد.",

    icon: TrendingDown,
  },

  {
    title: "تقلبات الأسعار",

    description:
      "يمكن للتحركات السعرية السريعة أن تزيد تكلفة التنفيذ.",

    icon: Activity,
  },

  {
    title: "افتتاح وإغلاق الأسواق",

    description:
      "تختلف ظروف السيولة خلال انتقال جلسات التداول وفترات التوقف.",

    icon: Clock3,
  },

  {
    title: "نوع حساب التداول",

    description:
      "يختلف نموذج التسعير والعمولات بين الحسابات.",

    icon: Layers3,
  },

  {
    title: "مصادر السيولة والتنفيذ",

    description:
      "قد تختلف جودة التسعير والتنفيذ بين الوسطاء والكيانات.",

    icon: ChartNoAxesCombined,
  },
];

function SpreadDriversPanel() {
  return (
    <Panel
      title="أبرز العوامل المؤثرة في سبريد الذهب"
      icon={<Activity size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {SPREAD_DRIVERS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={20} />
                </div>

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
   METATRADER SPECIFICATIONS
========================================================= */

function MetaTraderSpreadPanel() {
  const steps = [
    {
      title: "افتح نافذة Market Watch",

      description:
        "ابحث عن أداة الذهب XAUUSD في قائمة أسعار التداول.",
    },

    {
      title: "أظهر عمود Spread",

      description:
        "اضغط بزر الفأرة الأيمن على قائمة الأسعار وأظهر عمود السبريد إذا لم يكن ظاهراً.",
    },

    {
      title: "افتح Specification",

      description:
        "اضغط على رمز الذهب بزر الفأرة الأيمن وافتح مواصفات الأداة.",
    },

    {
      title: "تحقق من حجم العقد والتسعير",

      description:
        "راجع Contract Size وDigits وTick Size وTick Value.",
    },

    {
      title: "احسب التكلفة الكاملة",

      description:
        "حوّل فرق السعر إلى تكلفة بالدولار باستخدام حجم الصفقة، ثم أضف الرسوم الأخرى.",
    },
  ];

  return (
    <Panel
      title="خطوات معرفة سبريد الذهب في الميتاتريدر"
      icon={<Monitor size={22} />}
      footnote="قد يختلف اسم القوائم وطريقة الوصول إلى مواصفات الأداة بحسب المنصة وإصدار التطبيق والجهاز."
    >
      <div className="space-y-2.5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8] sm:h-10 sm:w-10">
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                {step.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COST COMPARISON CHECKLIST
========================================================= */

function CostComparisonChecklist() {
  const items = [
    "مقارنة أداة الذهب نفسها لدى الشركات",

    "التأكد من عدد الأونصات التي يمثلها اللوت",

    "تحويل السبريد إلى فرق سعري بالدولار",

    "احتساب عمولة فتح وإغلاق الصفقة",

    "الاطلاع على رسوم التبييت للشراء والبيع",

    "مراقبة متوسط السبريد لا أقل قيمة معلنة",

    "مراعاة الانزلاق السعري وجودة التنفيذ",

    "التحقق من التراخيص والكيان القانوني",
  ];

  return (
    <Panel
      title="قائمة التحقق قبل مقارنة تكاليف الذهب"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-lg border border-[#dce6ef] bg-white p-3 sm:p-4"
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
    title: "كيفية تداول الذهب للمبتدئين",

    href: LINKS.goldBeginners,

    icon: BookOpen,
  },

  {
    title: "حساب أرباح وخسائر تداول الذهب",

    href: LINKS.goldProfit,

    icon: Calculator,
  },

  {
    title: "الفرق بين Standard وRaw Spread",

    href: LINKS.standardRaw,

    icon: Scale,
  },

  {
    title: "رسوم تبييت صفقات الفوركس",

    href: LINKS.swap,

    icon: Clock3,
  },

  {
    title: "توقعات أسعار الذهب 2027",

    href: LINKS.goldForecast,

    icon: TrendingUp,
  },

  {
    title: "مخاطر الرافعة المالية العالية",

    href: LINKS.leverage,

    icon: ShieldCheck,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="أدلة ومقالات مرتبطة بتداول الذهب"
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
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={20} />
              </div>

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
      footnote="تم الاستعانة بهذه المراجع للتحقق من مواصفات العقود وفروق الأسعار وطريقة قراءة بيانات أدوات التداول، بينما تظل الأمثلة الحسابية الواردة في المقالة افتراضية."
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
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={18} />
            </div>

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

export default async function GoldSpreadTradingCostsPage() {
  const brokers = await getGoldBrokers();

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
            يمثل{" "}
            <Strong>
              سبريد الذهب XAUUSD
            </Strong>{" "}
            إحدى أهم التكاليف التي يدفعها
            المتداول عند فتح وإغلاق صفقات
            الذهب عبر الإنترنت، وقد تختلف
            هذه التكلفة بصورة ملحوظة بين
            شركات التداول والحسابات المختلفة.
          </Paragraph>

          <Paragraph>
            لكن مقارنة تكاليف تداول الذهب
            لا تعتمد على عدد النقاط الظاهر
            في منصة التداول وحده، فقد تعرض
            إحدى الشركات سبريداً أقل بينما
            تفرض عمولة إضافية تجعل التكلفة
            الإجمالية للصفقة أعلى.
          </Paragraph>

          <Paragraph>
            كما أن اختلاف عدد المنازل
            العشرية وحجم العقد بين الوسطاء
            قد يجعل سبريداً مقداره 30 نقطة
            لدى شركة مساوياً فعلياً لسبريد
            مقداره 300 نقطة لدى شركة أخرى.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح كيفية حساب سبريد الذهب
            بالدولار، والفرق بين النقطة
            والبيب، ومقارنة تكاليف حسابات
            التداول والعمولات ورسوم التبييت
            المرتبطة بصفقات XAUUSD.
          </Paragraph>

          <GoldSpreadSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-gold-spread"
        eyebrow="أساسيات تكاليف الذهب"
        title="ما هو سبريد الذهب XAUUSD؟"
      >
        <Paragraph>
          سبريد الذهب هو الفرق بين السعر
          الذي يستطيع المتداول شراء الذهب
          عنده، المعروف باسم{" "}
          <Strong>Ask</Strong>، والسعر
          الذي يستطيع بيعه عنده، المعروف
          باسم <Strong>Bid</Strong>.
        </Paragraph>

        <Paragraph>
          عندما تظهر أسعار الذهب في منصة
          التداول، لا يعرض الوسيط بالضرورة
          سعراً واحداً لتنفيذ صفقات الشراء
          والبيع، وإنما سعرين يرتبط الفرق
          بينهما بظروف السوق ونموذج تسعير
          الحساب.
        </Paragraph>

        <BidAskPanel />

        <Paragraph>
          في المثال السابق، يبلغ سعر شراء
          الذهب 4,200.30 دولار، بينما يبلغ
          سعر البيع 4,200.00 دولار. وبالتالي
          فإن الفرق بين السعرين يساوي
          0.30 دولار لكل أونصة.
        </Paragraph>

        <FormulaBox
          label="سبريد الذهب = سعر الشراء − سعر البيع"
          formula="4200.30 − 4200.00"
          result="$0.30"
        />

        <SubHeading>
          لماذا تبدأ صفقة الذهب بخسارة؟
        </SubHeading>

        <Paragraph>
          عند فتح صفقة شراء بسعر Ask،
          يتم تقييم إمكانية إغلاقها بسعر
          Bid. وبما أن هناك فرقاً بين
          السعرين، فقد تظهر الصفقة بنتيجة
          سالبة فور فتحها، حتى لو لم
          يتحرك السعر المرجعي للذهب.
        </Paragraph>

        <Paragraph>
          وينطبق المبدأ نفسه على صفقة
          البيع بصورة معاكسة، إذ تُفتح
          على سعر Bid ويكون إغلاقها على
          سعر Ask.
        </Paragraph>

        <Paragraph>
          يمكنك مراجعة شرح{" "}
          <InternalLink href={LINKS.spread}>
            مفهوم السبريد في التداول
          </InternalLink>{" "}
          لمعرفة آلية فرق السعر بصورة
          عامة في الأسواق المالية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="gold-points-and-pips"
        eyebrow="النقاط والبيب في الذهب"
        title="ما الفرق بين النقطة Point والبيب Pip في الذهب؟"
      >
        <Paragraph>
          يُعد الاختلاف بين النقطة والبيب
          من أكثر الأمور التي تسبب الالتباس
          عند مقارنة سبريد الذهب بين
          شركات التداول.
        </Paragraph>

        <Paragraph>
          تشير Point في منصات الميتاتريدر
          عادة إلى وحدة آخر منزلة عشرية
          في السعر المعروض، بينما قد تستخدم
          الشركة وحدة Pip مختلفة وفق
          مواصفات أداة التداول.
        </Paragraph>

        <Paragraph>
          في كثير من عقود الذهب يكون
          حجم البيب 0.01 دولار، لكن بعض
          الوسطاء يعرضون السعر بمنزلتين
          عشريتين، بينما يعرضه آخرون
          بثلاث منازل عشرية.
        </Paragraph>

        <GoldPointsPanel />

        <Paragraph>
          لذلك لا يعني ظهور سبريد 300 نقطة
          لدى شركة أن تكلفته أعلى بعشرة
          أضعاف من شركة تعرض 30 نقطة.
          فقد يكون الفرق ناتجاً فقط عن
          طريقة عرض سعر الذهب.
        </Paragraph>

        <SubHeading>
          كم تبلغ قيمة البيب في الذهب؟
        </SubHeading>

        <Paragraph>
          إذا كان حجم عقد الذهب القياسي
          100 أونصة، وكان حجم البيب
          0.01 دولار، فإن قيمة الحركة
          الواحدة بهذا المقدار تساوي
          دولاراً واحداً لصفقة بحجم
          1 لوت.
        </Paragraph>

        <FormulaBox
          label="قيمة البيب للوت القياسي"
          formula="100 × 0.01"
          result="$1.00"
        />

        <Note
          title="تحقق من مواصفات العقد"
          tone="blue"
        >
          لا تفترض أن مصطلح النقطة أو
          البيب يحمل المعنى نفسه لدى جميع
          الوسطاء. الأفضل مقارنة فرق سعر
          الذهب بالدولار أولاً، ثم احتساب
          قيمته المالية بحسب حجم العقد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="gold-spread-calculation"
        eyebrow="الحسابات والأمثلة العملية"
        title="كيفية حساب سبريد الذهب بالدولار"
      >
        <Paragraph>
          لحساب تكلفة السبريد بصورة
          صحيحة، يجب معرفة فرق السعر
          بين Bid وAsk وعدد الأونصات
          التي يمثلها حجم الصفقة.
        </Paragraph>

        <Paragraph>
          في كثير من عقود الذهب القياسية
          يمثل اللوت الواحد 100 أونصة
          ترويسية، ولذلك يمكن حساب تكلفة
          السبريد من خلال ضرب فرق السعر
          في حجم العقد وعدد اللوتات.
        </Paragraph>

        <FormulaBox
          label="تكلفة السبريد = فرق السعر × حجم العقد × عدد اللوتات"
          formula="0.30 × 100 × 1"
          result="$30.00"
        />

        <GoldLotCostTable />

        <SubHeading>
          مثال عند تداول 0.10 لوت ذهب
        </SubHeading>

        <Paragraph>
          إذا كان حجم عقد الذهب 100
          أونصة، فإن صفقة بحجم 0.10
          لوت تمثل 10 أونصات. وعند
          سبريد يبلغ 0.30 دولار للأونصة،
          تصبح التكلفة التقريبية لفرق
          السعر 3 دولارات.
        </Paragraph>

        <FormulaBox
          label="حساب تكلفة 0.10 لوت"
          formula="0.30 × 100 × 0.10"
          result="$3.00"
        />

        <SpreadCostMatrix />

        <Paragraph>
          توضح هذه الأمثلة أن زيادة فرق
          السعر أو حجم الصفقة تؤدي مباشرة
          إلى ارتفاع تكلفة السبريد.
        </Paragraph>

        <Paragraph>
          تمثل الحسابات تكلفة فرق سعر
          كاملة في حالة بقاء السبريد
          والسعر المرجعي ثابتين عند الفتح
          والإغلاق. قد تختلف التكلفة
          الفعلية إذا تغير السبريد أثناء
          الاحتفاظ بالصفقة.
        </Paragraph>

        <SubHeading>
          هل تدفع السبريد مرتين؟
        </SubHeading>

        <Paragraph>
          لا ينبغي مضاعفة فرق السعر
          الكامل آلياً لمجرد أن الصفقة
          تتضمن فتحاً وإغلاقاً. فإذا
          بقي سعر المنتصف والسبريد ثابتين،
          فإن الفرق بين سعري التنفيذ
          يساوي سبريداً كاملاً واحداً.
        </Paragraph>

        <Paragraph>
          أما إذا اختلف السبريد بين الفتح
          والإغلاق، فيمكن قياس تكلفة فرق
          السعر مقارنة بسعر المنتصف عند
          كل عملية تنفيذ، بحيث تعكس
          التكلفة نصف سبريد الدخول ونصف
          سبريد الخروج، بافتراض التنفيذ
          عند الأسعار المعلنة.
        </Paragraph>

        <Paragraph>
          لمعرفة تأثير حركة سعر الذهب
          وحجم اللوت على نتيجة الصفقة،
          راجع دليل{" "}
          <InternalLink href={LINKS.goldProfit}>
            كيفية حساب أرباح وخسائر تداول الذهب
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="standard-vs-raw"
        eyebrow="مقارنة حسابات الذهب"
        title="هل حساب Standard أم Raw Spread أقل تكلفة لتداول الذهب؟"
      >
        <Paragraph>
          توفر العديد من شركات التداول
          حسابات تختلف في طريقة احتساب
          فروق الأسعار والعمولات.
          ويعتمد الحساب القياسي Standard
          غالباً على فرق سعري يتضمن
          تكلفة الوسيط، بينما قد يوفر
          حساب Raw Spread فروق أسعار
          أقل مع احتساب عمولة منفصلة.
        </Paragraph>

        <Paragraph>
          لكن انخفاض سبريد الذهب في
          الحساب الخام لا يعني بالضرورة
          أن تكلفته الإجمالية أقل.
          يجب أن تشمل المقارنة العمولة
          الكاملة للصفقة على أداة
          XAUUSD تحديداً.
        </Paragraph>

        <AccountCostComparison />

        <Paragraph>
          في المثال السابق، بلغت تكلفة
          السبريد في الحساب القياسي
          30 دولاراً للوت، بينما بلغت
          تكلفة الحساب الخام 19 دولاراً
          بعد إضافة العمولة.
        </Paragraph>

        <Paragraph>
          قد تختلف النتيجة تماماً إذا
          ارتفع سبريد الحساب الخام أو
          كانت العمولة المطبقة على
          الذهب أعلى من عمولة أزواج
          العملات.
        </Paragraph>

        <SubHeading>
          ما مقدار انخفاض السبريد المطلوب لتعويض العمولة؟
        </SubHeading>

        <Paragraph>
          إذا فرض الحساب الخام عمولة
          تبلغ 7 دولارات للوت الكامل،
          وكان حجم العقد 100 أونصة،
          فإنه يحتاج إلى فرق سعري أقل
          بمقدار 0.07 دولار للأونصة
          حتى يعوض العمولة، بافتراض
          ثبات التكاليف الأخرى.
        </Paragraph>

        <AccountBreakEvenPanel />

        <Paragraph>
          لهذا السبب يجب مقارنة تكلفة
          تنفيذ الصفقة بالدولار، بدلاً
          من الاكتفاء بمقارنة عدد النقاط
          الظاهر في عروض الحسابات.
        </Paragraph>

        <Paragraph>
          تناولنا الفروق الأوسع بين
          أنواع الحسابات في مقالة{" "}
          <InternalLink href={LINKS.standardRaw}>
            الفرق بين Standard وRaw Spread
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          COMMERCIAL BROKER PLACEMENT
========================================================= */}

      <ArticleSection
        id="gold-brokers-comparison"
        eyebrow="مقارنة شركات التداول"
        title="كيفية مقارنة سبريد الذهب لدى شركات التداول"
      >
        <Paragraph>
          تختلف تكلفة تداول الذهب من
          شركة إلى أخرى، وقد تختلف أيضاً
          بين الحسابات التابعة للشركة
          نفسها. ولذلك فإن المقارنة على
          أساس أقل سبريد معلن قد لا
          تعكس التكلفة التي يدفعها
          المتداول فعلياً.
        </Paragraph>

        <Paragraph>
          عند دراسة عروض شركات تداول
          الذهب، ينبغي مراجعة السبريد
          المعتاد والعمولات وحجم العقد
          ورسوم الاحتفاظ بالصفقات وجودة
          تنفيذ أوامر XAUUSD.
        </Paragraph>

        <GoldBrokerCards brokers={brokers} />

        <GoldComparisonCTA />

        <SubHeading>
          هل يمكن الاعتماد على التقييم العام وحده؟
        </SubHeading>

        <Paragraph>
          يعكس تقييم الشركة مجموعة من
          العوامل، ولا يمثل بالضرورة
          قياساً لأقل تكلفة تداول الذهب.
          فقد تحصل شركة على تقييم مرتفع
          بفضل تراخيصها وخدماتها ومنصاتها،
          بينما تختلف رسوم الذهب لديها
          بين أنواع الحسابات المتاحة.
        </Paragraph>

        <Paragraph>
          من المهم أيضاً التحقق من
          الكيان القانوني الذي يقدم
          الحساب والجهة الرقابية المعنية
          بالحماية التنظيمية للعميل،
          من خلال{" "}
          <InternalLink href={LINKS.licenses}>
            دليل تراخيص شركات التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
========================================================= */}

      <ArticleSection
        id="gold-trading-costs"
        eyebrow="التكلفة الإجمالية"
        title="ما هي جميع تكاليف تداول الذهب بخلاف السبريد؟"
      >
        <Paragraph>
          يمثل السبريد جزءاً من التكلفة
          الإجمالية لتداول الذهب. وقد
          تتضمن الصفقة رسوماً أخرى تؤثر
          على صافي نتيجة التداول، سواء
          كانت الصفقة قصيرة الأجل أو
          استمرت لعدة أيام.
        </Paragraph>

        <TradingCostsPanel />

        <SubHeading>
          عمولات تداول الذهب
        </SubHeading>

        <Paragraph>
          قد تفرض بعض الحسابات عمولة
          ثابتة لكل لوت أو لكل جانب
          من الصفقة. فإذا كانت عمولة
          الذهب 3.50 دولار لكل جانب،
          فإن العمولة الإجمالية لفتح
          وإغلاق لوت واحد تبلغ 7 دولارات.
        </Paragraph>

        <SubHeading>
          رسوم تبييت الذهب
        </SubHeading>

        <Paragraph>
          عند إبقاء صفقة الذهب مفتوحة
          بعد موعد التبييت المحدد لدى
          الوسيط، قد تُخصم أو تُضاف
          مبالغ مالية بحسب اتجاه
          الصفقة ومواصفات الأداة وشروط
          الحساب.
        </Paragraph>

        <Paragraph>
          يجب التحقق من قيمة Swap Long
          وSwap Short وآلية احتساب
          التبييت متعدد الأيام، إذ
          لا يلزم أن يكون موعد الرسوم
          المركبة أو قيمتها متطابقاً
          بين جميع الأدوات والوسطاء.
        </Paragraph>

        <Paragraph>
          للمزيد، اقرأ{" "}
          <InternalLink href={LINKS.swap}>
            كيفية حساب رسوم تبييت صفقات التداول
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          الانزلاق السعري في الذهب
        </SubHeading>

        <Paragraph>
          قد يحدث فرق بين السعر الذي
          طلب المتداول تنفيذ الصفقة عنده
          والسعر الفعلي الذي تم التنفيذ
          به، خصوصاً خلال فترات التقلب
          السعري المرتفع.
        </Paragraph>

        <Paragraph>
          يمكن أن يكون الانزلاق في صالح
          المتداول أو ضده، وقد يجعل تكلفة
          الصفقة الفعلية مختلفة عن
          التكلفة التي توقعها قبل إرسال
          الأمر.
        </Paragraph>

        <TotalCostExample />

        <Paragraph>
          عند تحليل نتيجة الصفقة، يجب
          عدم احتساب السبريد أو الانزلاق
          مرة إضافية إذا كانت نتيجة الربح
          والخسارة محسوبة بالفعل باستخدام
          أسعار التنفيذ الفعلية. تُضاف
          أو تُخصم الرسوم المنفصلة وفق
          طريقة تسجيلها في كشف الحساب.
        </Paragraph>

        <GoldBreakEvenExample />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
========================================================= */}

      <ArticleSection
        id="spread-volatility"
        eyebrow="ظروف السوق والسيولة"
        title="متى يرتفع سبريد الذهب XAUUSD ومتى ينخفض؟"
      >
        <Paragraph>
          يتأثر سبريد الذهب بظروف
          السيولة والتقلبات السعرية
          وآلية التسعير لدى شركة التداول.
          وفي الحسابات التي تعتمد على
          السبريد المتغير، قد يتغير
          فرق السعر خلال اليوم نفسه.
        </Paragraph>

        <SpreadDriversPanel />

        <SubHeading>
          سبريد الذهب أثناء الأخبار الاقتصادية
        </SubHeading>

        <Paragraph>
          عادة ما يحظى الذهب باهتمام
          المتداولين خلال صدور بيانات
          التضخم الأمريكية والوظائف
          غير الزراعية وقرارات الاحتياطي
          الفيدرالي.
        </Paragraph>

        <Paragraph>
          وقد تؤدي التحركات السعرية
          السريعة خلال هذه الأحداث
          إلى اتساع السبريد أو حدوث
          انزلاق سعري بصورة أكبر من
          بعض الفترات الاعتيادية.
        </Paragraph>

        <Paragraph>
          يمكن متابعة مواعيد هذه البيانات
          باستخدام{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>
          .
        </Paragraph>

        <SpreadVolatilityChart />

        <SubHeading>
          هل يكون سبريد الذهب أقل خلال جلسة نيويورك؟
        </SubHeading>

        <Paragraph>
          قد تتحسن السيولة خلال الفترات
          التي يتزامن فيها نشاط أسواق
          لندن ونيويورك، لكن ذلك لا
          يضمن انخفاض السبريد بصورة
          مستمرة، خاصة إذا تزامنت تلك
          الفترات مع صدور أخبار اقتصادية
          مؤثرة.
        </Paragraph>

        <Paragraph>
          تختلف ساعات التداول وفترات
          التوقف اليومية بحسب الوسيط،
          ويمكن استخدام{" "}
          <InternalLink href={LINKS.marketHours}>
            أداة ساعات الأسواق المالية
          </InternalLink>{" "}
          لمتابعة الجلسات الرئيسية.
        </Paragraph>

        <Note
          title="السبريد المنخفض ليس ضماناً لجودة التنفيذ"
          tone="blue"
        >
          قد يعرض الوسيط فرق سعر منخفضاً
          في لحظة معينة، بينما تختلف
          أسعار التنفيذ الفعلية عند إرسال
          الأوامر. لذلك يجب دراسة السبريد
          والانزلاق السعري معاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
========================================================= */}

      <ArticleSection
        id="metatrader-gold-spread"
        eyebrow="منصات التداول"
        title="كيفية معرفة سبريد الذهب في MT4 وMT5"
      >
        <Paragraph>
          يمكن معرفة سبريد الذهب مباشرة
          من خلال أسعار Bid وAsk الظاهرة
          في منصة التداول، أو من خلال
          عمود Spread المتاح في نافذة
          مراقبة السوق.
        </Paragraph>

        <MetaTraderSpreadPanel />

        <SubHeading>
          أهم البيانات التي يجب مراجعتها
        </SubHeading>

        <Panel
          title="مواصفات أداة XAUUSD"
          icon={<Monitor size={21} />}
        >
          <DataTable
            headers={[
              "المصطلح",
              "المعنى",
            ]}
            rows={[
              [
                <NumberValue
                  key="contract"
                  className="font-black text-[#176ac8]"
                >
                  Contract Size
                </NumberValue>,
                "عدد الأونصات التي يمثلها اللوت.",
              ],

              [
                <NumberValue
                  key="digits"
                  className="font-black text-[#176ac8]"
                >
                  Digits
                </NumberValue>,
                "عدد المنازل العشرية للسعر.",
              ],

              [
                <NumberValue
                  key="spread"
                  className="font-black text-[#176ac8]"
                >
                  Spread
                </NumberValue>,
                "فرق سعر الشراء والبيع.",
              ],

              [
                <NumberValue
                  key="tick"
                  className="font-black text-[#176ac8]"
                >
                  Tick Size
                </NumberValue>,
                "أصغر زيادة سعرية قابلة للتداول وفق المواصفات.",
              ],

              [
                <NumberValue
                  key="tick-value"
                  className="font-black text-[#176ac8]"
                >
                  Tick Value
                </NumberValue>,
                "القيمة المالية للحركة السعرية المحددة.",
              ],

              [
                <NumberValue
                  key="swap"
                  className="font-black text-[#176ac8]"
                >
                  Swap
                </NumberValue>,
                "مواصفات ورسوم التبييت.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يجب التأكد أيضاً من اختيار رمز
          الذهب الصحيح، لأن بعض الشركات
          تعرض رموزاً مختلفة بحسب الحساب
          أو بيئة التداول، وقد تختلف
          المواصفات بين هذه الرموز.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
========================================================= */}

      <ArticleSection
        id="compare-gold-costs"
        eyebrow="اختيار الحساب المناسب"
        title="كيف تقارن تكاليف تداول الذهب بين الشركات؟"
      >
        <Paragraph>
          لا توجد قيمة واحدة يمكن اعتمادها
          باعتبارها أفضل سبريد للذهب لدى
          جميع المتداولين، لأن التكلفة
          المناسبة تختلف بحسب نوع الحساب
          وحجم الصفقة ومدتها وعدد مرات
          تنفيذ الأوامر.
        </Paragraph>

        <CostComparisonChecklist />

        <SubHeading>
          أقل سبريد أم متوسط السبريد؟
        </SubHeading>

        <Paragraph>
          يشير الحد الأدنى للسبريد إلى
          أقل فرق سعري قد يتوفر وفق
          ظروف الحساب والسوق، لكنه لا
          يعني أن جميع الصفقات ستنفذ
          بهذه التكلفة.
        </Paragraph>

        <Paragraph>
          يقدم متوسط السبريد خلال فترة
          محددة صورة أكثر فائدة، بشرط
          معرفة فترة القياس وأداة التداول
          والحساب وظروف السيولة التي
          شملتها البيانات.
        </Paragraph>

        <SubHeading>
          تأثير السبريد على التداول قصير الأجل
        </SubHeading>

        <Paragraph>
          عند تكرار تنفيذ الصفقات خلال
          فترات قصيرة، قد يصبح الفرق
          البسيط في تكلفة الصفقة مؤثراً
          بصورة كبيرة في إجمالي التكاليف.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا بلغ الفرق
          بين تكلفة صفقتين متماثلتين
          دولارين لكل صفقة، فإن تكرار
          50 صفقة بالحجم نفسه ينتج عنه
          فرق افتراضي قدره 100 دولار
          في التكاليف الإجمالية.
        </Paragraph>

        <FormulaBox
          label="أثر فرق التكلفة عند تكرار التداول"
          formula="$2 × 50"
          result="$100"
        />

        <Paragraph>
          هذا المثال يوضح أثر التكاليف
          المتراكمة، وليس توصية بزيادة
          عدد الصفقات.
        </Paragraph>

        <SubHeading>
          التداول قصير الأجل مقابل الاحتفاظ بالصفقات
        </SubHeading>

        <Paragraph>
          في الصفقات قصيرة الأجل قد
          يشكل السبريد والعمولة نسبة أكبر
          من التكلفة، بينما تصبح رسوم
          التبييت أكثر أهمية عند الاحتفاظ
          بالمراكز لفترات أطول.
        </Paragraph>

        <Paragraph>
          ويمكن مراجعة{" "}
          <InternalLink href={LINKS.compareAccounts}>
            نظام مقارنة حسابات التداول
          </InternalLink>{" "}
          والاطلاع على الشروط المطبقة
          لدى شركات التداول قبل تقييم
          التكلفة الإجمالية.
        </Paragraph>

        <Note
          title="الرافعة المالية لا تخفض تكلفة السبريد"
          tone="blue"
        >
          عند ثبات حجم العقد والصفقة،
          لا يؤدي رفع الرافعة المالية
          إلى خفض قيمة السبريد بالدولار،
          وإنما يغير مقدار الهامش المطلوب
          وفق مواصفات الأداة. وقد يؤدي
          رفع حجم التعرض للسوق إلى زيادة
          مخاطر الخسارة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
========================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول سبريد الذهب وتكاليف التداول"
      >
        <FAQItem question="ما هو سبريد الذهب XAUUSD؟">
          هو الفرق بين سعر الشراء Ask
          وسعر البيع Bid لأداة الذهب
          مقابل الدولار. وتتحول قيمة
          هذا الفرق إلى تكلفة مالية
          وفق حجم العقد والصفقة.
        </FAQItem>

        <FAQItem question="كم يبلغ سبريد الذهب الطبيعي؟">
          لا يوجد سبريد موحد للذهب.
          تختلف فروق الأسعار بحسب شركة
          التداول ونوع الحساب والسيولة
          ووقت التداول وطريقة التسعير.
          ينبغي الرجوع إلى الأسعار
          الفعلية ومتوسطات السبريد
          المعلنة للحساب نفسه.
        </FAQItem>

        <FAQItem question="كم تساوي 30 نقطة في الذهب؟">
          إذا كانت قيمة Point تساوي
          0.01 دولار، فإن 30 نقطة
          تساوي 0.30 دولار للأونصة.
          وعند تداول لوت قياسي يمثل
          100 أونصة، تبلغ تكلفة هذا
          الفرق 30 دولاراً.
        </FAQItem>

        <FAQItem question="لماذا يظهر سبريد الذهب 300 نقطة لدى بعض الشركات؟">
          قد تعرض الشركة سعر الذهب
          بثلاث منازل عشرية، بحيث تكون
          قيمة Point مقدارها 0.001
          دولار. في هذه الحالة، يساوي
          300 Point فرقاً سعرياً قدره
          0.30 دولار للأونصة.
        </FAQItem>

        <FAQItem question="كم تكلفة سبريد الذهب عند تداول 0.01 لوت؟">
          إذا كان حجم العقد القياسي
          100 أونصة وفرق السعر 0.30
          دولار، فإن 0.01 لوت يمثل
          أونصة واحدة، وتبلغ تكلفة
          السبريد التقريبية 0.30 دولار
          قبل الرسوم الأخرى.
        </FAQItem>

        <FAQItem question="هل حساب Raw Spread أفضل لتداول الذهب؟">
          قد يكون الحساب الخام أقل
          تكلفة إذا كان انخفاض السبريد
          كافياً لتعويض العمولة المفروضة.
          لكن يجب مقارنة التكلفة الكاملة،
          بما يشمل السبريد والعمولات
          والتبييت وجودة التنفيذ.
        </FAQItem>

        <FAQItem question="هل يوجد حساب تداول ذهب بدون سبريد؟">
          قد تعرض بعض الحسابات سبريداً
          يبدأ من الصفر خلال ظروف
          معينة، لكن ذلك لا يعني أن
          جميع الصفقات ستنفذ دون
          سبريد أو دون عمولات ورسوم
          إضافية.
        </FAQItem>

        <FAQItem question="متى يرتفع سبريد الذهب؟">
          قد يرتفع خلال فترات ضعف
          السيولة والتقلبات السعرية
          والأخبار الاقتصادية المهمة،
          وكذلك أثناء بعض فترات افتتاح
          الأسواق وإغلاقها.
        </FAQItem>

        <FAQItem question="هل تشمل عمولة تداول الذهب فتح وإغلاق الصفقة؟">
          يعتمد ذلك على سياسة الحساب.
          قد يعلن الوسيط عمولة لكل جانب
          من الصفقة أو إجمالي العمولة
          لعمليتي الفتح والإغلاق.
          لذلك ينبغي التحقق من وحدة
          احتساب العمولة.
        </FAQItem>

        <FAQItem question="هل تؤثر الرافعة المالية على سبريد الذهب؟">
          لا تؤدي الرافعة المالية
          وحدها إلى تغيير القيمة
          المالية للسبريد عند ثبات
          حجم الصفقة والعقد وفرق السعر.
          لكنها قد تتيح فتح مراكز أكبر،
          مما قد يزيد تكاليف الصفقة
          ومخاطرها.
        </FAQItem>

        <FAQItem question="كيف أعرف أقل شركات تداول الذهب تكلفة؟">
          يجب مقارنة متوسط السبريد
          الفعلي والعمولة الكاملة ورسوم
          التبييت وحجم العقد وجودة
          التنفيذ لنفس الأداة والحساب،
          بدلاً من الاكتفاء بأقل سبريد
          معلن. ويمكن الاطلاع على{" "}
          <InternalLink href={LINKS.goldBrokers}>
            مقارنة شركات تداول الذهب
          </InternalLink>
          .
        </FAQItem>

        <div className="my-7 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-6">
          <div className="flex items-center gap-2.5">
            <Calculator
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-lg">
              خلاصة تكاليف تداول الذهب
            </h3>
          </div>

          <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-[14px] sm:leading-8">
            تعتمد تكلفة تداول الذهب
            الحقيقية على أكثر من مجرد
            السبريد الظاهر في منصة
            التداول. ويجب فهم حجم العقد
            وطريقة التسعير والعمولات
            ورسوم التبييت وجودة التنفيذ
            قبل مقارنة الحسابات. ويعد
            تحويل السبريد إلى تكلفة
            مالية بالدولار من أكثر الطرق
            وضوحاً لمقارنة صفقات XAUUSD
            المتماثلة.
          </p>
        </div>

        <div className="my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <div className="text-[13px] font-black text-amber-900">
              تنبيه بشأن مخاطر تداول الذهب
            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
              ينطوي تداول الذهب عبر
              عقود الفروقات والرافعة
              المالية على مخاطر مرتفعة.
              ولا يضمن انخفاض السبريد
              أو عمولات التداول تحقيق
              الأرباح أو الحماية من
              الخسائر. جميع الأمثلة
              الواردة في هذه المقالة
              لأغراض تعليمية وتوضيحية.
            </p>
          </div>
        </div>

        <RelatedArticles />

        <SourcesPanel />
      </ArticleSection>
    </ArticleLayout>
  );
}