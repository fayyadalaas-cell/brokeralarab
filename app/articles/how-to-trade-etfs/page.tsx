import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowUpLeft,
  ExternalLink,
  Layers3,
  PieChart,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  Scale,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Globe2,
  BookOpen,
  Search,
  Target,
  Landmark,
  ArrowDown,
  Activity,
  ListChecks,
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

export const dynamic = "force-dynamic";

/* =========================================================
   ARTICLE CONFIGURATION
========================================================= */

const SLUG = "how-to-trade-etfs";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "كيفية تداول صناديق المؤشرات ETF",

  shortTitle: "تداول صناديق المؤشرات ETF",

  seoTitle: "كيفية تداول صناديق المؤشرات ETF",

  description:
    "تعرف على كيفية تداول صناديق المؤشرات ETF وأنواعها وأشهر الصناديق العالمية، والفرق بين شراء وحدات الصندوق وتداول عقود الفروقات، مع شرح التكاليف والمخاطر وأمثلة عملية.",

  subcategory: "أدلة التداول",

  articleType: "دليل تداول صناديق المؤشرات",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "تداول صناديق المؤشرات ETF والاستثمار في الأسهم والمؤشرات العالمية باستخدام صناديق الاستثمار المتداولة",

  heroCaption:
    "تتيح صناديق ETF الوصول إلى مجموعة من الأصول والأسواق المالية من خلال أداة واحدة قابلة للتداول في البورصة.",
};

const SOURCES = [
  {
    title:
      "هيئة الأوراق المالية والبورصات الأمريكية SEC – دليل صناديق ETF",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24",
  },
  {
    title:
      "BlackRock – آلية تداول صناديق المؤشرات المتداولة",
    url: "https://www.blackrock.com/ca/investors/en/learning-centre/etf-education/how-etfs-trade",
  },
];

const LINKS = {
  exness: "/brokers/exness",

  brokers: "/brokers",

  compare: "/compare",

  indicesBrokers: "/best-brokers/indices",

  risk: "/articles/forex-risk-money-management",

  technical: "/articles/what-is-technical-analysis",

  fundamental: "/articles/what-is-fundamental-analysis",

  stocksCFDs: "/articles/stocks-vs-cfds",

  sp500: "/articles/sp500-trading-guide",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  us30: "/articles/how-to-trade-us30",

  leverage: "/articles/high-leverage-trading-risks",

  spread: "/articles/fixed-vs-variable-spread",

  swap: "/articles/forex-swap-fees-calculation",

  commission: "/articles/trading-commissions",

  slippage: "/articles/forex-slippage",

  islamic: "/articles/islamic-trading-accounts",

  licenses: "/articles/how-to-verify-forex-broker-license",

  marketHours: "/tools/market-hours",

  riskCalculator: "/tools/risk-calculator",

  education: "/learn-trading",
};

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
    "صناديق المؤشرات",
    "صناديق الاستثمار المتداولة",
    "تداول ETF",
    "الاستثمار في المؤشرات",
    "الأسهم الأمريكية",
    "صناديق الاستثمار",
    "ETF",
    "Exchange Traded Funds",
  ],

  keywords: [
    "كيفية تداول صناديق المؤشرات ETF",
    "ما هي صناديق المؤشرات المتداولة",
    "صناديق الاستثمار المتداولة",
    "شرح ETF",
    "كيفية شراء صناديق ETF",
    "الاستثمار في صناديق المؤشرات",
    "أفضل صناديق المؤشرات",
    "تداول صناديق ETFs",
    "الفرق بين ETF و CFD",
    "صناديق المؤشرات الأمريكية",
    "صناديق S&P 500",
    "صناديق ناسداك",
    "صناديق الذهب المتداولة",
    "صناديق ETF الإسلامية",
    "رسوم صناديق المؤشرات",
    "ETF Trading",
    "ETF Investing",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Exchange-Traded Funds",
    },
    {
      "@type": "Thing",
      name: "Index Funds",
    },
    {
      "@type": "Thing",
      name: "Stock Market",
    },
    {
      "@type": "Thing",
      name: "Investment Funds",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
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
    id: "what-are-etfs",
    label: "ما هي صناديق المؤشرات ETF؟",
  },
  {
    id: "how-etfs-work",
    label: "كيف تعمل صناديق ETF؟",
  },
  {
    id: "etf-types",
    label: "أنواع صناديق ETF",
  },
  {
    id: "popular-etfs",
    label: "أشهر صناديق المؤشرات العالمية",
  },
  {
    id: "etf-comparison",
    label: "الفرق بين ETF والأسهم والمؤشرات",
  },
  {
    id: "etf-vs-cfd",
    label: "شراء ETF أم تداول CFD؟",
  },
  {
    id: "how-to-trade",
    label: "كيفية تداول ETF خطوة بخطوة",
  },
  {
    id: "choose-etf",
    label: "كيفية اختيار صندوق ETF",
  },
  {
    id: "trading-hours",
    label: "أوقات تداول صناديق المؤشرات",
  },
  {
    id: "etf-costs",
    label: "رسوم وتكاليف تداول ETF",
  },
  {
    id: "profit-loss",
    label: "حساب الأرباح والخسائر",
  },
  {
    id: "dividends",
    label: "توزيعات أرباح صناديق ETF",
  },
  {
    id: "trading-strategies",
    label: "استراتيجيات تداول ETF",
  },
  {
    id: "leveraged-etfs",
    label: "الصناديق ذات الرافعة والعكسية",
  },
  {
    id: "islamic-etfs",
    label: "صناديق ETF الإسلامية",
  },
  {
    id: "advantages-risks",
    label: "المميزات والمخاطر",
  },
  {
    id: "common-mistakes",
    label: "الأخطاء الشائعة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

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

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "exness")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[ETF Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[ETF Featured Broker]", error);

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
   REUSABLE UI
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
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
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
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-[14px] font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth = 440,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table
        dir="rtl"
        style={{ minWidth }}
        className="!m-0 w-full border-collapse text-[12px] leading-6 sm:text-[14px]"
      >
        <thead>
          <tr className="bg-[#e8eef6]">
            {headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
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
                  : "bg-[#f8fafc]"
              }
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                    cellIndex === 0
                      ? "text-right font-semibold text-[#102747]"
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

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="my-4 !list-none space-y-2.5 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-[14px] leading-8 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={16}
            className="mt-2 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   ETF OVERVIEW
========================================================= */

function ETFQuickOverview() {
  const items = [
    {
      icon: <Layers3 size={21} />,
      title: "أداة واحدة",
      description:
        "التعرض لمجموعة من الأصول من خلال صندوق واحد.",
    },
    {
      icon: <BarChart3 size={21} />,
      title: "تداول في البورصة",
      description:
        "شراء وبيع الوحدات خلال ساعات السوق.",
    },
    {
      icon: <PieChart size={21} />,
      title: "تنويع الاستثمار",
      description:
        "توزيع التعرض بحسب مكونات الصندوق.",
    },
    {
      icon: <Wallet size={21} />,
      title: "تكاليف متعددة",
      description:
        "رسوم الإدارة والسبريد وتكاليف التنفيذ.",
    },
  ];

  return (
    <div className="my-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
        >
          <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
            {item.icon}
          </div>

          <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
            {item.title}
          </div>

          <div className="mt-1.5 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   ETF MECHANISM
========================================================= */

function ETFMechanism() {
  const assets = [
    {
      name: "أسهم تقنية",
      weight: 35,
      color: "bg-[#176ac8]",
    },
    {
      name: "قطاع مالي",
      weight: 25,
      color: "bg-[#2d9eae]",
    },
    {
      name: "قطاع صحي",
      weight: 20,
      color: "bg-[#d4ae53]",
    },
    {
      name: "قطاعات أخرى",
      weight: 20,
      color: "bg-[#8294ad]",
    },
  ];

  return (
    <Panel
      title="كيف يجمع صندوق ETF مجموعة من الأصول؟"
      icon={<Layers3 size={22} />}
      footnote="مثال توضيحي افتراضي لتوزيع أصول صندوق، ولا يمثل المكونات الفعلية لأي صندوق محدد."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {assets.map((asset) => (
          <div
            key={asset.name}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className={`mx-auto mb-2 h-2 w-10 rounded-full ${asset.color}`}
            />

            <div className="text-xs font-bold text-slate-600 sm:text-sm">
              {asset.name}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[21px] font-black text-[#102747] sm:text-2xl"
            >
              {asset.weight}%
            </div>
          </div>
        ))}
      </div>

      <div className="my-3 flex justify-center text-slate-400">
        <ArrowDown size={24} />
      </div>

      <div className="mx-auto max-w-[620px] rounded-xl border border-blue-100 bg-white p-4 sm:p-6">
        <div className="mb-3 text-center">
          <div className="text-xl font-black text-[#102747]">
            ETF
          </div>

          <div className="mt-1 text-sm text-slate-500">
            صندوق استثماري واحد
          </div>
        </div>

        <div
          dir="ltr"
          className="flex h-9 overflow-hidden rounded-lg"
        >
          {assets.map((asset) => (
            <div
              key={asset.name}
              style={{ width: `${asset.weight}%` }}
              className={`flex items-center justify-center text-[11px] font-bold text-white ${asset.color}`}
            >
              {asset.weight}%
            </div>
          ))}
        </div>
      </div>

      <div className="my-3 flex justify-center text-slate-400">
        <ArrowDown size={24} />
      </div>

      <div className="mx-auto max-w-[360px] rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
        <div className="font-black text-emerald-800">
          شراء وحدات الصندوق
        </div>

        <div className="mt-1.5 text-xs leading-6 text-emerald-700">
          يحصل المستثمر على تعرض غير مباشر
          للأصول التي يحتفظ بها الصندوق.
        </div>
      </div>
    </Panel>
  );
}

function NAVExample() {
  return (
    <Panel
      title="مثال على القيمة الصافية للأصول NAV"
      icon={<Calculator size={22} />}
      footnote="جميع الأرقام افتراضية لأغراض الشرح."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          ["قيمة الأصول", "$10,200,000"],
          ["الالتزامات", "$200,000"],
          ["عدد الوحدات", "100,000"],
          ["صافي قيمة الوحدة", "$100"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className="text-[17px] font-black text-[#102747] sm:text-xl"
            >
              {value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-sm font-bold text-emerald-800">
            التداول بعلاوة Premium
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-emerald-700"
          >
            $102
          </div>

          <div className="mt-1 text-xs text-emerald-700">
            أعلى من صافي قيمة الوحدة بنسبة 2%
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
          <div className="text-sm font-bold text-[#176ac8]">
            التداول بخصم Discount
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-[#176ac8]"
          >
            $98
          </div>

          <div className="mt-1 text-xs text-blue-700">
            أقل من صافي قيمة الوحدة بنسبة 2%
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ETF TYPES
========================================================= */

function ETFTypes() {
  const types = [
    {
      icon: <BarChart3 size={22} />,
      title: "صناديق مؤشرات الأسهم",
      english: "Equity Index ETFs",
      description:
        "تتبع مؤشرات الأسهم مثل S&P 500 وNasdaq-100.",
    },
    {
      icon: <Landmark size={22} />,
      title: "صناديق السندات",
      english: "Bond ETFs",
      description:
        "توفر التعرض للسندات الحكومية أو سندات الشركات.",
    },
    {
      icon: <Layers3 size={22} />,
      title: "منتجات السلع المتداولة",
      english: "Commodity ETPs",
      description:
        "توفر التعرض للذهب أو السلع بطرق تختلف بحسب الهيكل.",
    },
    {
      icon: <Globe2 size={22} />,
      title: "الصناديق الجغرافية",
      english: "Regional ETFs",
      description:
        "تستهدف أسواق دولة أو منطقة جغرافية معينة.",
    },
    {
      icon: <Target size={22} />,
      title: "صناديق القطاعات",
      english: "Sector ETFs",
      description:
        "تركز على قطاع محدد مثل التكنولوجيا أو الطاقة.",
    },
    {
      icon: <Activity size={22} />,
      title: "الصناديق ذات الإدارة النشطة",
      english: "Active ETFs",
      description:
        "تستخدم استراتيجية اختيار أصول بدلاً من الاكتفاء بتتبع مؤشر.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "الصناديق ذات الرافعة",
      english: "Leveraged ETFs",
      description:
        "تستهدف مضاعفة الأداء اليومي لمؤشر معين.",
    },
    {
      icon: <TrendingDown size={22} />,
      title: "الصناديق العكسية",
      english: "Inverse ETFs",
      description:
        "تستهدف التعرض المعاكس للأداء اليومي للمؤشر.",
    },
  ];

  return (
    <Panel
      title="أهم أنواع صناديق الاستثمار المتداولة"
      icon={<PieChart size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {types.map((type) => (
          <div
            key={type.english}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              {type.icon}
            </div>

            <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-sm">
              {type.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[10px] font-semibold text-[#176ac8] sm:text-xs"
            >
              {type.english}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {type.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   POPULAR ETFs
========================================================= */

const POPULAR_ETFS = [
  {
    symbol: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    market: "S&P 500",
    type: "أسهم أمريكية",
  },
  {
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    market: "S&P 500",
    type: "أسهم أمريكية",
  },
  {
    symbol: "IVV",
    name: "iShares Core S&P 500 ETF",
    market: "S&P 500",
    type: "أسهم أمريكية",
  },
  {
    symbol: "QQQ",
    name: "Invesco QQQ",
    market: "Nasdaq-100",
    type: "أسهم أمريكية",
  },
  {
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    market: "سوق الأسهم الأمريكية الواسع",
    type: "أسهم أمريكية",
  },
  {
    symbol: "GLD",
    name: "SPDR Gold Shares",
    market: "الذهب",
    type: "منتج ذهب متداول",
  },
];

function PopularETFsTable() {
  return (
    <Panel
      title="أمثلة على أشهر صناديق ومنتجات ETF العالمية"
      icon={<Globe2 size={22} />}
      footnote="الأسماء والرموز أمثلة تعليمية وليست ترتيباً للأفضل أو توصيات استثمارية. تختلف هياكل المنتجات ورسومها وتوافرها بحسب السوق والوسيط."
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {POPULAR_ETFS.map((fund) => (
          <div
            key={fund.symbol}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#eaf2fc]">
              <span
                dir="ltr"
                className="text-xs font-black text-[#176ac8] sm:text-sm"
              >
                {fund.symbol}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div
                dir="ltr"
                className="text-right text-[12px] font-black leading-5 text-[#102747] sm:text-sm"
              >
                {fund.name}
              </div>

              <div className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                {fund.type}
              </div>

              <div className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-700 sm:text-xs">
                {fund.market}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   INVESTMENT INSTRUMENTS COMPARISON
========================================================= */

function InvestmentComparison() {
  return (
    <Panel
      title="الفرق بين صناديق ETF والأدوات الاستثمارية الأخرى"
      icon={<Scale size={22} />}
    >
      <DataTable
        minWidth={480}
        headers={[
          "الأداة",
          "طبيعة التعرض",
          "التداول",
          "التنويع",
        ]}
        rows={[
          [
            "صندوق ETF",
            "محفظة أصول أو استراتيجية",
            "خلال جلسة البورصة",
            "بحسب مكونات الصندوق",
          ],
          [
            "السهم الفردي",
            "شركة واحدة",
            "خلال جلسة البورصة",
            "محدود بالشركة",
          ],
          [
            "المؤشر المالي",
            "مقياس لأداء مجموعة أصول",
            "لا يشترى مباشرة",
            "بحسب المؤشر",
          ],
          [
            "الصندوق التقليدي",
            "محفظة استثمارية",
            "غالباً وفق قيمة نهاية اليوم",
            "بحسب الصندوق",
          ],
          [
            "عقود الفروقات",
            "التغير في سعر أصل مرجعي",
            "وفق شروط الوسيط",
            "بحسب الأصل المرجعي",
          ],
        ]}
      />
    </Panel>
  );
}

function ETFCFDComparison() {
  return (
    <Panel
      title="شراء وحدات ETF الحقيقية مقابل عقود الفروقات"
      icon={<Scale size={22} />}
    >
      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center sm:p-4">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700">
            <PieChart size={22} />
          </div>

          <div className="text-sm font-black text-emerald-800 sm:text-base">
            شراء ETF حقيقي
          </div>

          <div className="mt-1 text-[11px] leading-6 text-emerald-700 sm:text-xs">
            امتلاك وحدات في الصندوق
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#176ac8]">
            <Activity size={22} />
          </div>

          <div className="text-sm font-black text-[#102747] sm:text-base">
            تداول CFD
          </div>

          <div className="mt-1 text-[11px] leading-6 text-blue-700 sm:text-xs">
            عقد على تغير السعر دون امتلاك الوحدات
          </div>
        </div>
      </div>

      <DataTable
        minWidth={450}
        headers={[
          "وجه المقارنة",
          "ETF حقيقي",
          "ETF CFD",
        ]}
        rows={[
          [
            "الملكية",
            "امتلاك وحدات الصندوق",
            "لا توجد ملكية للوحدات",
          ],
          [
            "الرافعة المالية",
            "لا توجد عند الشراء النقدي",
            "متاحة بحسب شروط العقد",
          ],
          [
            "توزيعات الأرباح",
            "بحسب سياسة الصندوق",
            "تعديلات نقدية وفق العقد",
          ],
          [
            "رسوم الإدارة",
            "تنعكس على قيمة الصندوق",
            "قد تنعكس ضمن سعر الأصل المرجعي",
          ],
          [
            "رسوم التبييت",
            "لا توجد رسوم تمويل لمجرد الاحتفاظ النقدي",
            "قد تطبق رسوم تمويل",
          ],
          [
            "البيع على المكشوف",
            "يحتاج إلى ترتيبات اقتراض الوحدات",
            "قد يكون متاحاً مباشرة",
          ],
          [
            "الإغلاق الإجباري",
            "لا ينطبق على الشراء النقدي بسبب الهامش",
            "ممكن عند انخفاض الهامش",
          ],
          [
            "الغرض الشائع",
            "الاستثمار أو التداول",
            "المضاربة على تغير السعر",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   COMPACT FEATURED BROKER
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const name =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة إكسنس لتداول المؤشرات"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#1a466f] via-[#112c49] to-[#0c1d30] shadow-sm sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e6b94d] via-[#f6dd91] to-[#a27a31]" />

      <div className="grid grid-cols-[82px_minmax(0,1fr)] items-center gap-x-3 gap-y-3 p-3.5 md:grid-cols-[135px_minmax(0,1fr)_180px] md:gap-4 md:p-4 lg:grid-cols-[155px_minmax(0,1fr)_245px] lg:p-5">
        <Link
          href={LINKS.exness}
          className="flex h-[66px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-2 !no-underline md:h-[82px] md:px-3 lg:h-[90px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`شعار ${name}`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[48px] !w-[72px] !max-w-full !rounded-none object-contain md:!h-[68px] md:!w-[118px] lg:!h-[74px] lg:!w-[138px]"
            />
          ) : (
            <span className="text-sm font-black text-[#102747] md:text-xl">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0">
          <div className="text-[10px] font-bold text-[#efd487] md:text-[12px]">
            تعرف على شركة التداول
          </div>

          <div className="mt-0.5 text-[19px] font-black leading-7 text-white md:text-[23px] lg:text-[25px]">
            {name}
          </div>

          <div className="mt-1 text-[11px] leading-5 text-blue-100 md:text-[12px] md:leading-6 lg:text-[13px]">
            تعرف على حسابات إكسنس ومنصاتها
            وشروط تداول مؤشرات الأسهم
            عبر عقود الفروقات.
          </div>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-1 md:gap-2 lg:gap-2.5">
          <Link
            href={LINKS.exness}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-2 !text-[11px] font-bold !text-white !no-underline transition hover:bg-white/10 md:!text-xs ${
              accountUrl ? "" : "col-span-2"
            }`}
          >
            تقييم الشركة

            <ArrowUpLeft size={13} />
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-l from-[#f3d77a] to-[#e8b83e] px-2 !text-[11px] font-black !text-[#102747] !no-underline transition hover:brightness-105 md:!text-xs"
            >
              فتح حساب

              <ArrowLeft size={13} />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[9px] leading-4 text-slate-300 md:px-4 md:text-[10px] md:leading-5">
        تقدم إكسنس عقود فروقات على المؤشرات،
        وليس شراء وحدات ETF الحقيقية.
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        ينطوي تداول عقود الفروقات على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

function TradingSteps() {
  const steps = [
    {
      title: "تحديد نوع المنتج",
      description:
        "التمييز بين شراء وحدات الصندوق الحقيقية وتداول المشتقات على سعره.",
      icon: <Layers3 size={20} />,
    },
    {
      title: "دراسة الصندوق",
      description:
        "مراجعة أهداف الصندوق والأصول المكونة له والمؤشر المرجعي.",
      icon: <Search size={20} />,
    },
    {
      title: "اختيار الوسيط",
      description:
        "التحقق من الترخيص وإتاحة المنتج وطبيعة الملكية والتكاليف.",
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "البحث عن الرمز",
      description:
        "التأكد من رمز الصندوق والبورصة وعملة التداول ونوع الأداة.",
      icon: <BookOpen size={20} />,
    },
    {
      title: "تحديد حجم الصفقة",
      description:
        "حساب عدد الوحدات والتكلفة الكلية والمبلغ المعرض للمخاطر.",
      icon: <Calculator size={20} />,
    },
    {
      title: "اختيار نوع الأمر",
      description:
        "تحديد طريقة التنفيذ ومراجعة سعر العرض والطلب قبل إرسال الأمر.",
      icon: <Target size={20} />,
    },
    {
      title: "متابعة الاستثمار",
      description:
        "متابعة مكونات الصندوق والتغيرات في الأسواق والتكاليف.",
      icon: <Activity size={20} />,
    },
    {
      title: "إدارة الخروج",
      description:
        "تحديد طريقة إغلاق المركز وفق الهدف الاستثماري والمخاطر.",
      icon: <ListChecks size={20} />,
    },
  ];

  return (
    <Panel
      title="خطوات تداول صناديق المؤشرات ETF"
      icon={<ListChecks size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {index + 1}. {step.title}
              </div>

              <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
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
   ORDER TYPES
========================================================= */

function OrderTypes() {
  return (
    <Panel
      title="أنواع أوامر تداول صناديق ETF"
      icon={<Target size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="font-black text-[#102747]">
            أمر السوق
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-xs font-bold text-[#176ac8]"
          >
            Market Order
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            ينفذ بالسعر المتاح في السوق.
            يعطي الأولوية للتنفيذ، لكن السعر النهائي
            غير مضمون وقد يختلف عن السعر المعروض.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="font-black text-[#102747]">
            الأمر المحدد
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-xs font-bold text-[#176ac8]"
          >
            Limit Order
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            يحدد أقصى سعر للشراء أو أدنى سعر للبيع.
            يوفر تحكماً أكبر بالسعر، لكنه لا يضمن
            تنفيذ الصفقة.
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5 text-center sm:p-4">
        <div className="text-sm font-bold text-[#102747]">
          مثال على أمر شراء محدد
        </div>

        <div
          dir="ltr"
          className="mt-2 text-xl font-black text-[#176ac8]"
        >
          $100.00
        </div>

        <div className="mt-1 text-xs leading-6 text-slate-600">
          لا ينفذ أمر الشراء بسعر أعلى من السعر المحدد،
          وقد يبقى دون تنفيذ إذا لم يصل السوق إليه.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ETF SELECTION CHECKLIST
========================================================= */

function ETFSelectionChecklist() {
  return (
    <Panel
      title="المعلومات التي ينبغي فحصها في أي صندوق ETF"
      icon={<Search size={22} />}
    >
      <DataTable
        minWidth={400}
        headers={[
          "معيار المقارنة",
          "ما الذي يجب مراجعته؟",
        ]}
        rows={[
          [
            "المؤشر المرجعي",
            "السوق أو الأصول التي يستهدف الصندوق تتبعها",
          ],
          [
            "مكونات الصندوق",
            "الشركات والأوزان ونسبة التركيز في القطاعات",
          ],
          [
            "رسوم الإدارة",
            "نسبة المصروفات السنوية Expense Ratio",
          ],
          [
            "السيولة",
            "عمق السوق والسبريد وسيولة الأصول الأساسية",
          ],
          [
            "حجم الصندوق",
            "إجمالي الأصول تحت الإدارة AUM",
          ],
          [
            "فرق التتبع",
            "الفارق بين عائد الصندوق وعائد المؤشر",
          ],
          [
        "خطأ التتبع",
            "مدى تقلب الفارق بين العائدين عبر الزمن",
          ],
          [
            "توزيعات الأرباح",
            "توزيع نقدي أو إعادة استثمار داخل الصندوق",
          ],
          [
            "الهيكل القانوني",
            "بلد التأسيس وطبيعة المنتج وطريقة التتبع",
          ],
          [
            "العملة",
            "عملة التداول والتعرض للعملات والتحوط",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ETF TRADING HOURS
========================================================= */

function TradingHoursTable() {
  return (
    <Panel
      title="ساعات الجلسة الرئيسية للبورصة الأمريكية"
      icon={<Clock3 size={22} />}
      footnote="الأوقات تخص الجلسة الأمريكية الاعتيادية. قد تختلف في أيام العطلات والجلسات المختصرة. يشير الصيف والشتاء إلى التوقيت الأمريكي."
    >
      <DataTable
        minWidth={310}
        headers={[
          "الدولة أو المدينة",
          "التوقيت الصيفي",
          "التوقيت الشتوي",
        ]}
        rows={[
          [
            "نيويورك",
            <NumberValue key="ny-s">09:30 – 16:00</NumberValue>,
            <NumberValue key="ny-w">09:30 – 16:00</NumberValue>,
          ],
          [
            "السعودية",
            <NumberValue key="sa-s">16:30 – 23:00</NumberValue>,
            <div key="sa-w">
              <NumberValue>17:30 – 00:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
          ],
          [
            "الإمارات",
            <div key="ae-s">
              <NumberValue>17:30 – 00:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
            <div key="ae-w">
              <NumberValue>18:30 – 01:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
          ],
          [
            "الكويت",
            <NumberValue key="kw-s">16:30 – 23:00</NumberValue>,
            <div key="kw-w">
              <NumberValue>17:30 – 00:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
          ],
          [
            "قطر",
            <NumberValue key="qa-s">16:30 – 23:00</NumberValue>,
            <div key="qa-w">
              <NumberValue>17:30 – 00:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
          ],
          [
            "الأردن",
            <NumberValue key="jo-s">16:30 – 23:00</NumberValue>,
            <div key="jo-w">
              <NumberValue>17:30 – 00:00</NumberValue>

              <div className="text-[9px] font-normal text-slate-400">
                الإغلاق في اليوم التالي
              </div>
            </div>,
          ],
        ]}
      />

      <div className="mt-3 text-center">
        <Link
          href={LINKS.marketHours}
          className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
        >
          تابع ساعات تداول الأسواق العالمية

          <ArrowLeft size={14} />
        </Link>
      </div>
    </Panel>
  );
}

/* =========================================================
   COSTS
========================================================= */

function ETFCostComparison() {
  return (
    <Panel
      title="تكاليف صناديق ETF الحقيقية وعقود الفروقات"
      icon={<Wallet size={22} />}
    >
      <DataTable
        minWidth={450}
        headers={[
          "نوع التكلفة",
          "ETF حقيقي",
          "ETF CFD",
        ]}
        rows={[
          [
            "نسبة المصروفات السنوية",
            "تخصم ضمن أصول الصندوق",
            "قد تنعكس في السعر المرجعي",
          ],
          [
            "السبريد",
            "فرق العرض والطلب في البورصة",
            "وفق تسعير الوسيط",
          ],
          [
            "عمولة التداول",
            "بحسب الوسيط",
            "بحسب الحساب والعقد",
          ],
          [
            "رسوم التبييت",
            "لا تطبق على الاحتفاظ النقدي المعتاد",
            "قد تطبق",
          ],
          [
            "تحويل العملات",
            "قد يطبق",
            "قد يطبق",
          ],
          [
            "الضرائب",
            "بحسب الصندوق والإقامة والقوانين",
            "بحسب المعاملة الضريبية المحلية",
          ],
        ]}
      />
    </Panel>
  );
}

function ExpenseRatioExample() {
  const choices = [
    {
      name: "الصندوق A",
      ratio: "0.05%",
      fee: "$5",
      width: "10%",
      color: "bg-emerald-500",
    },
    {
      name: "الصندوق B",
      ratio: "0.25%",
      fee: "$25",
      width: "50%",
      color: "bg-[#176ac8]",
    },
    {
      name: "الصندوق C",
      ratio: "0.50%",
      fee: "$50",
      width: "100%",
      color: "bg-[#d4a947]",
    },
  ];

  return (
    <Panel
      title="تأثير نسبة المصروفات على استثمار بقيمة 10,000 دولار"
      icon={<Calculator size={22} />}
      footnote="مثال تقريبي بافتراض ثبات قيمة الاستثمار لمدة سنة. المصروفات الفعلية تنعكس في قيمة الصندوق، ولا تمثل عادة فاتورة سنوية منفصلة."
    >
      <div className="space-y-2.5">
        {choices.map((choice) => (
          <div
            key={choice.name}
            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="text-sm font-black text-[#102747]">
                {choice.name}
              </div>

              <div className="flex items-center gap-3 sm:gap-5">
                <NumberValue color="blue">
                  {choice.ratio}
                </NumberValue>

                <NumberValue>
                  {choice.fee}
                </NumberValue>
              </div>
            </div>

            <div
              dir="ltr"
              className="h-3 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                style={{ width: choice.width }}
                className={`h-full rounded-full ${choice.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS
========================================================= */

function ProfitLossExample() {
  return (
    <Panel
      title="مثال عملي على شراء 10 وحدات من صندوق ETF"
      icon={<Wallet size={22} />}
      footnote="مثال افتراضي قبل العمولات والضرائب وتحويل العملات وأي توزيعات أرباح."
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          ["عدد الوحدات", "10"],
          ["سعر الشراء", "$100"],
          ["قيمة الاستثمار", "$1,000"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className="text-[16px] font-black text-[#102747] sm:text-xl"
            >
              {value}
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:text-xs">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-emerald-800">
            <TrendingUp size={20} />

            سيناريو ارتفاع السعر
          </div>

          <div className="mt-4 space-y-3 text-[13px] sm:text-sm">
            <div className="flex justify-between">
              <span>سعر البيع</span>

              <NumberValue color="green">
                $110
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>قيمة الوحدات</span>

              <NumberValue>
                $1,100
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>نسبة العائد</span>

              <NumberValue color="green">
                +10%
              </NumberValue>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-white/80 p-3 text-center">
            <div className="text-xs text-emerald-700">
              الربح الإجمالي
            </div>

            <div
              dir="ltr"
              className="mt-1 text-2xl font-black text-emerald-700"
            >
              +$100
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-red-700">
            <TrendingDown size={20} />

            سيناريو انخفاض السعر
          </div>

          <div className="mt-4 space-y-3 text-[13px] sm:text-sm">
            <div className="flex justify-between">
              <span>سعر البيع</span>

              <NumberValue color="red">
                $90
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>قيمة الوحدات</span>

              <NumberValue>
                $900
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>نسبة العائد</span>

              <NumberValue color="red">
                -10%
              </NumberValue>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-white/80 p-3 text-center">
            <div className="text-xs text-red-600">
              الخسارة الإجمالية
            </div>

            <div
              dir="ltr"
              className="mt-1 text-2xl font-black text-red-600"
            >
              -$100
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function LeverageExample() {
  return (
    <Panel
      title="تأثير الرافعة المالية على رأس المال المستخدم"
      icon={<Scale size={22} />}
      footnote="مثال حسابي يفترض تعرضاً بقيمة 1,000 دولار ورافعة 1:5. لا يشمل تكاليف التداول أو الإغلاق الإجباري أو تغير الهامش."
    >
      <DataTable
        minWidth={400}
        headers={[
          "المقارنة",
          "شراء نقدي",
          "CFD برافعة 1:5",
        ]}
        rows={[
          [
            "التعرض للأصل",
            <NumberValue key="a">$1,000</NumberValue>,
            <NumberValue key="b">$1,000</NumberValue>,
          ],
          [
            "المبلغ المستخدم",
            <NumberValue key="c">$1,000</NumberValue>,
            <NumberValue key="d">$200</NumberValue>,
          ],
          [
            "ارتفاع السعر 5%",
            <NumberValue key="e" color="green">+$50</NumberValue>,
            <NumberValue key="f" color="green">+$50</NumberValue>,
          ],
          [
            "انخفاض السعر 5%",
            <NumberValue key="g" color="red">-$50</NumberValue>,
            <NumberValue key="h" color="red">-$50</NumberValue>,
          ],
          [
            "الخسارة نسبة إلى المبلغ المستخدم",
            <NumberValue key="i" color="red">5%</NumberValue>,
            <NumberValue key="j" color="red">25%</NumberValue>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   DISTRIBUTING VS ACCUMULATING
========================================================= */

function DividendComparison() {
  return (
    <Panel
      title="الصناديق الموزعة والصناديق التراكمية"
      icon={<Wallet size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="font-black text-[#102747]">
            الصندوق الموزع للأرباح
          </div>

          <div
            dir="ltr"
            className="mt-1 text-xs font-bold text-[#176ac8]"
          >
            Distributing
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-3 font-semibold text-[#102747]">
            دخل الصندوق
          </div>

          <div className="my-2 flex justify-center text-slate-400">
            <ArrowDown size={20} />
          </div>

          <div className="rounded-lg bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
            توزيعات نقدية للمستثمر
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="font-black text-[#102747]">
            الصندوق التراكمي
          </div>

          <div
            dir="ltr"
            className="mt-1 text-xs font-bold text-[#176ac8]"
          >
            Accumulating
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-3 font-semibold text-[#102747]">
            دخل الصندوق
          </div>

          <div className="my-2 flex justify-center text-slate-400">
            <ArrowDown size={20} />
          </div>

          <div className="rounded-lg bg-[#edf4fc] p-3 text-sm font-bold text-[#176ac8]">
            إعادة الاستثمار داخل الصندوق
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGED ETF EXAMPLE
========================================================= */

function LeveragedETFExample() {
  return (
    <Panel
      title="لماذا لا تساوي نتيجة صندوق برافعة 2x ضعف عائد المؤشر دائماً؟"
      icon={<AlertTriangle size={22} />}
      footnote="مثال افتراضي لصندوق يستهدف ضعف الأداء اليومي، قبل الرسوم وأخطاء التتبع."
    >
      <DataTable
        minWidth={350}
        headers={[
          "الفترة",
          "المؤشر",
          "صندوق 2x",
        ]}
        rows={[
          [
            "القيمة الابتدائية",
            <NumberValue key="p1">100</NumberValue>,
            <NumberValue key="p2">100</NumberValue>,
          ],
          [
            "اليوم الأول",
            <div key="d1a">
              <NumberValue>110</NumberValue>

              <div>
                <NumberValue color="green">
                  +10%
                </NumberValue>
              </div>
            </div>,
            <div key="d1b">
              <NumberValue>120</NumberValue>

              <div>
                <NumberValue color="green">
                  +20%
                </NumberValue>
              </div>
            </div>,
          ],
          [
            "اليوم الثاني",
            <div key="d2a">
              <NumberValue>100</NumberValue>

              <div>
                <NumberValue color="red">
                  -9.09%
                </NumberValue>
              </div>
            </div>,
            <div key="d2b">
              <NumberValue>98.18</NumberValue>

              <div>
                <NumberValue color="red">
                  -18.18%
                </NumberValue>
              </div>
            </div>,
          ],
          [
            "النتيجة التراكمية",
            <NumberValue key="r1">0%</NumberValue>,
            <NumberValue key="r2" color="red">
              -1.82%
            </NumberValue>,
          ],
        ]}
      />

      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-[12px] leading-7 text-amber-900 sm:text-sm">
        رغم عودة المؤشر إلى قيمته الابتدائية،
        سجل الصندوق ذو الرافعة خسارة نتيجة
        تراكم التغيرات اليومية.
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND RISKS
========================================================= */

function AdvantagesRisks() {
  const advantages = [
    "الوصول إلى مجموعة من الأصول عبر منتج واحد.",
    "إمكانية التداول خلال جلسات البورصة.",
    "تنوع الأسواق والاستراتيجيات المتاحة.",
    "سهولة مقارنة أداء العديد من الصناديق بالمؤشرات.",
    "انخفاض تكاليف بعض الصناديق مقارنة بالإدارة النشطة.",
    "إتاحة أدوات للاستثمار والتداول وإعادة التوازن.",
  ];

  const risks = [
    "خسارة رأس المال عند انخفاض قيمة الأصول.",
    "التركيز في شركات أو قطاعات محددة.",
    "اتساع السبريد وضعف السيولة في بعض المنتجات.",
    "مخاطر العملات وأسعار الفائدة.",
    "اختلاف عائد الصندوق عن المؤشر المرجعي.",
    "مخاطر إضافية عند استخدام المشتقات والرافعة.",
  ];

  return (
    <Panel
      title="مميزات ومخاطر صناديق المؤشرات المتداولة"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-emerald-700">
            <CheckCircle2 size={21} />

            المميزات
          </div>

          <div className="space-y-3">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-7 text-slate-700 sm:text-sm"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1.5 shrink-0 text-emerald-600"
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-red-600">
            <AlertTriangle size={21} />

            المخاطر
          </div>

          <div className="space-y-3">
            {risks.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-7 text-slate-700 sm:text-sm"
              >
                <AlertTriangle
                  size={16}
                  className="mt-1.5 shrink-0 text-red-500"
                />

                {item}
              </div>
            ))}
          </div>
        </div>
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
      title="مصادر ومراجع مختارة"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={14}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question: "ما معنى ETF في التداول؟",
    answer:
      "ETF اختصار Exchange-Traded Fund، أي صندوق استثماري متداول في البورصة. وتتيح وحداته للمستثمر التعرض لمجموعة من الأصول أو استراتيجية استثمارية من خلال منتج واحد.",
  },
  {
    question: "هل يمكن شراء صناديق ETF مثل الأسهم؟",
    answer:
      "نعم، يمكن شراء وبيع وحدات صناديق ETF المدرجة خلال ساعات التداول من خلال وسيط يتيح الوصول إلى البورصة المعنية وتملك الوحدات الفعلية.",
  },
  {
    question: "كم أحتاج من المال للبدء في تداول ETF؟",
    answer:
      "يعتمد المبلغ على سعر الوحدة والحد الأدنى للشراء لدى الوسيط والرسوم. ويتيح بعض الوسطاء شراء كسور الوحدات، بينما يتطلب آخرون شراء وحدة كاملة.",
  },
  {
    question: "ما الفرق بين SPY وVOO وIVV؟",
    answer:
      "تستهدف المنتجات الثلاثة تتبع مؤشر S&P 500، لكنها تختلف في الجهة المصدرة والهيكل القانوني ونسبة المصروفات والسيولة وبعض الخصائص التشغيلية.",
  },
  {
    question: "هل صناديق المؤشرات ETF توزع أرباحاً؟",
    answer:
      "توزع بعض الصناديق الدخل نقداً، بينما تعيد صناديق تراكمية استثمار الدخل داخلياً. وتعتمد قيمة التوزيعات وتوقيتها على مكونات الصندوق وسياسته، ولا تكون مضمونة.",
  },
  {
    question: "هل يمكن خسارة المال في صناديق ETF؟",
    answer:
      "نعم، يمكن أن تنخفض قيمة الوحدات نتيجة تراجع الأصول أو تغير أسعار الفائدة أو العملات أو غيرها من العوامل. ولا يضمن تنويع الصندوق تحقيق الأرباح أو منع الخسائر.",
  },
  {
    question: "هل تداول ETF هو نفسه تداول المؤشرات؟",
    answer:
      "لا. صندوق ETF منتج استثماري قابل للتداول قد يتتبع مؤشراً معيناً، بينما المؤشر نفسه مقياس إحصائي لأداء مجموعة من الأصول. ويمكن أيضاً التعرض للمؤشر عبر العقود المستقبلية أو عقود الفروقات.",
  },
  {
    question: "هل يمكن تداول ETF بالرافعة المالية؟",
    answer:
      "توجد صناديق ذات رافعة مدمجة، كما قد يتيح بعض الوسطاء تداول عقود فروقات على صناديق ETF أو شراء الوحدات بالهامش. وهذه طرق مختلفة تنطوي على مخاطر إضافية.",
  },
  {
    question: "هل توجد صناديق ETF متوافقة مع الشريعة الإسلامية؟",
    answer:
      "نعم، توجد صناديق تتبع منهجيات فرز شرعي للأصول، لكن التقييم يتطلب مراجعة مكونات الصندوق والرقابة الشرعية والهيكل وطريقة التداول، وليس الاعتماد على اسمه فقط.",
  },
  {
    question: "هل توفر إكسنس شراء وحدات ETF الحقيقية؟",
    answer:
      "تعرض إكسنس ضمن منتجاتها المعلنة تداول مؤشرات الأسهم عبر عقود الفروقات. وهذا يختلف عن شراء وحدات ETF الفعلية، ولا ينبغي اعتبار عقد المؤشر لدى الشركة ملكية في صندوق استثماري.",
  },
  {
    question: "ما أفضل وقت لتداول صناديق ETF الأمريكية؟",
    answer:
      "لا يوجد وقت مثالي لجميع الصناديق، لكن السيولة والسبريد يتأثران بتوقيت الجلسة وحالة الأصول الأساسية والأخبار الاقتصادية. وقد ترتفع تقلبات الأسعار عند الافتتاح والإغلاق.",
  },
  {
    question: "هل صناديق ETF مناسبة للاستثمار طويل الأجل؟",
    answer:
      "تستخدم بعض الصناديق ضمن استراتيجيات طويلة الأجل، لكن الملاءمة تعتمد على استراتيجية الصندوق وتكاليفه ومخاطره. وتختلف الصناديق التقليدية عن المنتجات ذات الرافعة اليومية والصناديق العكسية.",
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
   MAIN PAGE
========================================================= */

export default async function ETFTradingArabicPage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />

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
            تعد{" "}
            <Strong>
              صناديق المؤشرات المتداولة ETF
            </Strong>{" "}
            إحدى الأدوات المالية التي تتيح للمستثمرين
            والمتداولين الوصول إلى أسواق متعددة من
            خلال منتج واحد، بدلاً من شراء كل أصل
            بصورة منفصلة.
          </Paragraph>

          <Paragraph>
            ويمكن من خلال هذه الصناديق التعرض
            لأداء مؤشرات الأسهم الأمريكية والعالمية،
            والسندات والقطاعات الاقتصادية، إضافة إلى
            منتجات متداولة توفر التعرض للذهب
            والسلع وغيرها من الأسواق.
          </Paragraph>

          <Paragraph>
            لكن تداول صناديق ETF لا يعني دائماً
            شراء وحدات الصندوق الحقيقية. فقد يكون
            المنتج المتاح لدى شركة التداول عقد
            فروقات يعتمد على سعر الصندوق أو
            المؤشر المالي دون امتلاك الأصل.
            ويؤثر هذا الاختلاف بشكل مباشر على
            التكاليف والمخاطر وحقوق المستثمر.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نتعرف
            على كيفية تداول صناديق المؤشرات ETF،
            وآلية عملها وأنواعها وأشهر الصناديق
            العالمية، وكيفية تقييمها وحساب
            تكاليفها والأرباح والخسائر المحتملة.
          </Paragraph>

          <ETFQuickOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-etfs"
        eyebrow="أساسيات صناديق الاستثمار"
        title="ما هي صناديق المؤشرات المتداولة ETF؟"
      >
        <Paragraph>
          صندوق الاستثمار المتداول{" "}
          <Strong>
            Exchange-Traded Fund
          </Strong>{" "}
          هو منتج استثماري يجمع أموال المستثمرين
          ضمن محفظة أو استراتيجية استثمارية،
          وتدرج وحداته في البورصة بحيث يمكن
          شراؤها وبيعها خلال جلسات التداول.
        </Paragraph>

        <Paragraph>
          تستهدف العديد من صناديق ETF محاكاة
          أداء مؤشر مالي محدد، مثل مؤشر
          S&P 500 الذي يمثل مجموعة من الشركات
          الأمريكية الكبرى. وهناك أيضاً صناديق
          تستخدم الإدارة النشطة أو تستهدف
          السندات والقطاعات وأسواقاً جغرافية مختلفة.
        </Paragraph>

        <SubHeading>
          لماذا سميت بصناديق المؤشرات المتداولة؟
        </SubHeading>

        <Paragraph>
          يجمع الاسم بين طبيعة الصندوق
          الاستثماري وإمكانية تداوله في البورصة.
          ولذلك يستطيع المستثمر متابعة سعر وحداته
          وتنفيذ أوامر الشراء والبيع بطريقة تشبه
          تداول الأسهم الفردية.
        </Paragraph>

        <Paragraph>
          ومع ذلك، فإن مصطلح صندوق المؤشرات
          أضيق من مصطلح ETF، لأن بعض الصناديق
          المتداولة لا تتبع مؤشراً تقليدياً،
          بل تعتمد على استراتيجيات تديرها
          الجهة المصدرة بصورة نشطة.
        </Paragraph>

        <Note
          title="هل كل ETF صندوق مؤشرات؟"
          tone="blue"
        >
          ليست جميع صناديق ETF صناديق مؤشرات
          سلبية الإدارة، كما أن صندوق المؤشرات
          قد يكون متداولاً في البورصة أو صندوقاً
          استثمارياً تقليدياً.
          يستخدم مصطلح صناديق المؤشرات ETF
          بصورة شائعة، لكن طبيعة كل منتج تحددها
          وثائقه الاستثمارية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="how-etfs-work"
        eyebrow="آلية عمل الصندوق"
        title="كيف تعمل صناديق المؤشرات ETF؟"
      >
        <Paragraph>
          عندما يشتري المستثمر وحدة من صندوق
          يحتفظ بمحفظة أسهم، فإنه يمتلك حصة
          في الصندوق، وليس مجموعة من الأسهم
          الفردية المسجلة مباشرة باسمه.
          وتعتمد قيمة الوحدة على قيمة الأصول
          والالتزامات وظروف التداول في السوق.
        </Paragraph>

        <ETFMechanism />

        <SubHeading>
          كيف يتتبع الصندوق أداء المؤشر؟
        </SubHeading>

        <Paragraph>
          يمكن للصندوق شراء جميع الأصول الموجودة
          في المؤشر بالأوزان المستهدفة، أو استخدام
          عينة تمثيلية منها. كما تستخدم بعض
          الصناديق المشتقات المالية ضمن آلية
          التتبع، وهو ما يعرف بالتتبع الاصطناعي.
        </Paragraph>

        <Paragraph>
          تؤثر رسوم الإدارة وتكاليف تنفيذ
          الصفقات والتغيرات في مكونات المؤشر
          وأسلوب إدارة الصندوق على مدى تطابق
          عائده مع أداء المؤشر المرجعي.
        </Paragraph>

        <SubHeading>
          ما هي القيمة الصافية للأصول NAV؟
        </SubHeading>

        <Paragraph>
          تمثل القيمة الصافية للأصول
          Net Asset Value قيمة أصول الصندوق
          بعد خصم التزاماته.
          ويمكن حساب القيمة الصافية لكل وحدة
          بقسمة تلك القيمة على عدد الوحدات القائمة.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="text-sm font-black text-[#102747] sm:text-base">
            القيمة الصافية لكل وحدة
          </div>

          <div className="mt-3 rounded-lg bg-white p-3.5 text-[13px] font-bold leading-7 text-[#176ac8] sm:text-base">
            (إجمالي الأصول − الالتزامات) ÷ عدد الوحدات
          </div>
        </div>

        <NAVExample />

        <Paragraph>
          قد يتداول الصندوق بسعر أعلى أو أقل
          من صافي قيمة أصوله لكل وحدة.
          وتساعد عمليات إنشاء واسترداد الوحدات
          التي تنفذها الجهات المخولة على تقليل
          هذا الفرق، لكنها لا تضمن اختفاءه
          في جميع ظروف السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="etf-types"
        eyebrow="الأسواق والأصول المالية"
        title="أنواع صناديق المؤشرات والاستثمار المتداولة"
      >
        <Paragraph>
          لا تقتصر صناديق ETF على مؤشرات الأسهم.
          فقد يستهدف الصندوق قطاعاً اقتصادياً
          أو سوقاً جغرافية أو فئة معينة من الأصول.
          كما تختلف الصناديق من حيث طريقة الإدارة
          والتوزيع ومستوى المخاطر.
        </Paragraph>

        <ETFTypes />

        <Paragraph>
          توفر المنتجات الواسعة التعرض لعدد
          كبير من الشركات، بينما تركز الصناديق
          القطاعية على مجموعة أصغر من الأصول.
          ولذلك لا يعني شراء صندوق ETF
          بالضرورة الحصول على محفظة متنوعة
          بصورة كافية.
        </Paragraph>

        <Note
          title="صناديق الذهب والسلع"
          tone="blue"
        >
          تختلف بعض منتجات الذهب والسلع المتداولة
          عن صناديق الأسهم التقليدية من الناحية
          القانونية والتشغيلية. فقد تحتفظ بالسلعة
          الفعلية أو تستخدم عقوداً مستقبلية،
          ولكل هيكل تكاليف ومخاطر مختلفة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="popular-etfs"
        eyebrow="صناديق الأسواق العالمية"
        title="أشهر صناديق المؤشرات ETF في الأسواق العالمية"
      >
        <Paragraph>
          توجد صناديق ومنتجات متداولة عديدة
          تتبع المؤشرات الأمريكية والعالمية.
          ومن الأسماء المتداولة بين المستثمرين
          صناديق SPY وVOO وIVV المرتبطة
          بمؤشر S&P 500، وصندوق QQQ
          المرتبط بمؤشر Nasdaq-100.
        </Paragraph>

        <PopularETFsTable />

        <SubHeading>
          الفرق بين SPY وVOO وIVV
        </SubHeading>

        <Paragraph>
          تتشابه المنتجات الثلاثة في هدف التعرض
          لأداء مؤشر S&P 500، لكنها ليست
          متطابقة في هيكلها ورسومها وسيولتها.
          ولذلك قد تختلف تكلفة التداول والاحتفاظ
          بها، حتى عندما تتابع مؤشراً واحداً.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على{" "}
          <ArticleLink href={LINKS.sp500}>
            دليل تداول مؤشر S&P 500
          </ArticleLink>{" "}
          لفهم مكونات المؤشر والعوامل
          التي تؤثر على تحركاته.
        </Paragraph>

        <SubHeading>
          ما الفرق بين QQQ وVTI؟
        </SubHeading>

        <Paragraph>
          يستهدف QQQ مؤشر Nasdaq-100،
          بينما يوفر VTI تعرضاً أوسع لسوق
          الأسهم الأمريكية.
          ولهذا قد تختلف درجة التركيز القطاعي
          والأوزان والمخاطر بين الصندوقين،
          رغم وجود شركات مشتركة بين مكوناتهما.
        </Paragraph>

        <Paragraph>
          وللتعرف على المؤشر الذي يستهدفه QQQ،
          يمكنك قراءة{" "}
          <ArticleLink href={LINKS.nasdaq}>
            كيفية تداول مؤشر ناسداك 100
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="etf-comparison"
        eyebrow="مقارنة الأدوات المالية"
        title="الفرق بين صناديق ETF والأسهم والمؤشرات المالية"
      >
        <Paragraph>
          يمثل شراء سهم فردي استثماراً في
          شركة محددة، بينما يمثل شراء وحدة
          من صندوق ETF حصة في منتج استثماري
          قد يضم عدداً كبيراً من الشركات
          أو الأصول الأخرى.
        </Paragraph>

        <Paragraph>
          أما المؤشر المالي فهو مقياس إحصائي
          لأداء مجموعة من الأصول، ولا يمكن
          شراؤه مباشرة بوصفه أصلاً مستقلاً.
          لذلك تستخدم الصناديق والعقود المستقبلية
          وعقود الفروقات للوصول إلى أداء المؤشرات
          بطرق مختلفة.
        </Paragraph>

        <InvestmentComparison />

        <Paragraph>
          فعلى سبيل المثال، يختلف شراء صندوق
          يتتبع مؤشر داو جونز عن فتح صفقة
          على عقد مؤشر US30 لدى وسيط عقود فروقات.
          ويمكن التعرف على خصائص هذه الأداة
          من خلال{" "}
          <ArticleLink href={LINKS.us30}>
            دليل تداول مؤشر داو جونز US30
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="etf-vs-cfd"
        eyebrow="ملكية الأصول والمشتقات المالية"
        title="الفرق بين شراء صناديق ETF وتداولها عبر عقود الفروقات"
      >
        <Paragraph>
          يعد التمييز بين شراء وحدات الصندوق
          الحقيقية وتداول سعره من خلال عقد
          فروقات CFD من أهم الخطوات قبل
          فتح أي مركز في هذه الأسواق.
        </Paragraph>

        <SubHeading>
          شراء وحدات ETF الحقيقية
        </SubHeading>

        <Paragraph>
          يحصل المستثمر على وحدات من الصندوق
          المسجل في البورصة عبر وسيط يتيح
          التداول الفعلي للأوراق المالية.
          وتتأثر قيمة الاستثمار بأداء الصندوق،
          وقد يحصل المستثمر على توزيعات نقدية
          عندما تنص سياسة الصندوق على ذلك.
        </Paragraph>

        <SubHeading>
          تداول صندوق ETF عبر عقود الفروقات
        </SubHeading>

        <Paragraph>
          يعتمد عقد الفروقات على تغير سعر
          الصندوق المرجعي بين فتح الصفقة وإغلاقها.
          ولا يحصل المتداول على ملكية وحدات
          الصندوق، وقد تستخدم الرافعة المالية
          وتطبق رسوم تمويل لليلة واحدة أو أكثر.
        </Paragraph>

        <ETFCFDComparison />

        <Note
          title="الرمز المتشابه لا يعني المنتج نفسه"
          tone="amber"
        >
          قد يعرض بعض الوسطاء أسماء أو رموزاً
          مرتبطة بمؤشر أو صندوق معروف،
          لكن طبيعة المنتج القانونية تحددها
          مواصفات الأداة واتفاقية التداول.
          وجود رمز SPY أو US500 أو NAS100
          في المنصة لا يثبت وحده امتلاك صندوق
          ETF حقيقي.
        </Note>

        <Paragraph>
          ويمكن الرجوع إلى مقال{" "}
          <ArticleLink href={LINKS.stocksCFDs}>
            الفرق بين الأسهم الحقيقية وعقود الفروقات
          </ArticleLink>{" "}
          لفهم الاختلافات بين الملكية الفعلية
          والتداول باستخدام المشتقات المالية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        eyebrow="دليل التنفيذ"
        title="كيفية تداول صناديق المؤشرات ETF خطوة بخطوة"
      >
        <Paragraph>
          تبدأ عملية تداول ETF بتحديد السوق
          المطلوب وطبيعة المنتج المتاح، ثم
          دراسة الصندوق ومقارنة شركات الوساطة
          والتحقق من جميع تكاليف فتح المركز
          والاحتفاظ به وإغلاقه.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          اختيار شركة تداول توفر المنتج المطلوب
        </SubHeading>

        <Paragraph>
          ليست جميع شركات الفوركس وعقود الفروقات
          وسطاء لشراء صناديق ETF الفعلية.
          وبعض الشركات توفر تداول مؤشرات الأسهم
          مباشرة عبر CFD دون توفير عقود على
          صناديق ETF نفسها.
        </Paragraph>

        <Paragraph>
          لذلك يجب التحقق من نوع الترخيص
          والكيان القانوني والأدوات المتاحة
          للمقيمين في الدولة المعنية، وليس
          الاكتفاء باسم الشركة أو منصة التداول.
        </Paragraph>

        <BulletList
          items={[
            "التأكد من إتاحة الصندوق أو المؤشر المطلوب.",
            "التحقق من طبيعة التملك أو عقد التداول.",
            "مراجعة شروط حفظ الأصول وحماية أموال العملاء.",
            "مقارنة جميع الرسوم والتكاليف.",
            "التحقق من شروط الرافعة والهامش عند استخدام CFD.",
          ]}
        />

        <Paragraph>
          يمكنك الاستفادة من{" "}
          <ArticleLink href={LINKS.licenses}>
            دليل التحقق من ترخيص شركة التداول
          </ArticleLink>{" "}
          وأداة{" "}
          <ArticleLink href={LINKS.compare}>
            مقارنة شركات التداول
          </ArticleLink>{" "}
          لدراسة خصائص الوسطاء قبل فتح الحساب.
        </Paragraph>

        <OrderTypes />
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER PLACEMENT
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="choose-etf"
        eyebrow="تحليل المنتجات الاستثمارية"
        title="كيفية اختيار صندوق ETF ومقارنة الصناديق"
      >
        <Paragraph>
          لا توجد طريقة واحدة لتحديد أفضل
          صندوق مؤشرات لجميع المستثمرين.
          فقد يتشابه صندوقان في المؤشر المرجعي
          بينما يختلفان بصورة واضحة في
          التكاليف والهيكل القانوني والسيولة.
        </Paragraph>

        <ETFSelectionChecklist />

        <SubHeading>
          الفرق بين Tracking Difference وTracking Error
        </SubHeading>

        <Paragraph>
          يشير فرق التتبع Tracking Difference
          إلى الفرق بين عائد الصندوق وعائد
          المؤشر خلال فترة معينة.
          فإذا حقق المؤشر عائداً قدره 8% وحقق
          الصندوق 7.8%، فإن فرق عائد الصندوق
          عن المؤشر يبلغ سالب 0.2 نقطة مئوية.
        </Paragraph>

        <Paragraph>
          أما خطأ التتبع Tracking Error
          فيقيس مدى تقلب فروق العوائد الدورية
          بمرور الوقت، ولذلك يقدم معلومات تختلف
          عن مجرد مقارنة العائد النهائي.
        </Paragraph>

        <SubHeading>
          تأثير تداخل مكونات الصناديق
        </SubHeading>

        <Paragraph>
          لا يعني شراء عدة صناديق مختلفة زيادة
          التنويع بالضرورة.
          فإذا كانت هذه الصناديق تمتلك الشركات
          نفسها بأوزان متقاربة، فقد يؤدي جمعها
          إلى تكرار التعرض لتلك الشركات بدلاً
          من توزيع المخاطر على أسواق جديدة.
        </Paragraph>

        <Note
          title="التنويع يعتمد على المكونات وليس عدد الصناديق"
          tone="blue"
        >
          من المفيد مقارنة الشركات والقطاعات
          والأوزان داخل المحفظة ككل، لأن وجود
          عدة صناديق تحمل أسماء مختلفة لا يضمن
          اختلاف تعرضها الفعلي للمخاطر.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="جلسات البورصات العالمية"
        title="أوقات تداول صناديق المؤشرات ETF"
      >
        <Paragraph>
          تعتمد ساعات تداول صندوق ETF على
          البورصة التي أدرج فيها.
          وتتداول معظم الصناديق الأمريكية
          خلال الجلسة الرئيسية لسوق الأسهم،
          مع إمكانية وجود جلسات ممتدة وفق
          شروط البورصة والوسيط.
        </Paragraph>

        <TradingHoursTable />

        <SubHeading>
          كيف يؤثر توقيت التداول على التكلفة؟
        </SubHeading>

        <Paragraph>
          قد يتسع فرق سعر العرض والطلب عند
          افتتاح السوق أو إغلاقه، أو عندما
          تكون الأسواق التي تتداول فيها الأصول
          الأساسية للصندوق مغلقة.
        </Paragraph>

        <Paragraph>
          كما يمكن أن تتأثر السيولة بصدور
          البيانات الاقتصادية وقرارات أسعار
          الفائدة ونتائج الشركات، مما يزيد
          احتمال تغير السعر أثناء تنفيذ الأوامر.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="etf-costs"
        eyebrow="تكاليف الاستثمار والتداول"
        title="رسوم وتكاليف تداول صناديق المؤشرات ETF"
      >
        <Paragraph>
          يمكن أن تكون تكاليف بعض صناديق ETF
          منخفضة نسبياً، لكن ذلك لا يعني
          أن تداولها مجاني.
          فهناك رسوم مرتبطة بإدارة الصندوق،
          وأخرى مرتبطة بتنفيذ الصفقات والوسيط.
        </Paragraph>

        <ETFCostComparison />

        <SubHeading>
          نسبة المصروفات السنوية Expense Ratio
        </SubHeading>

        <Paragraph>
          تعبر نسبة المصروفات عن تكاليف تشغيل
          الصندوق السنوية نسبة إلى أصوله.
          وتنعكس هذه الرسوم تدريجياً في صافي
          قيمة الصندوق، وبالتالي تؤثر على
          العائد الذي يحصل عليه المستثمر.
        </Paragraph>

        <ExpenseRatioExample />

        <SubHeading>
          السبريد وعمولات التداول
        </SubHeading>

        <Paragraph>
          السبريد هو الفرق بين أفضل سعر
          شراء وأفضل سعر بيع متاحين.
          فإذا كان سعر العرض 99.95 دولار
          وسعر الطلب 100.05 دولار، فإن الفرق
          يبلغ عشرة سنتات لكل وحدة.
        </Paragraph>

        <Paragraph>
          وقد تفرض شركة الوساطة عمولات منفصلة
          إلى جانب السبريد، أو رسوماً على
          تحويل العملات والخدمات الأخرى.
          لذلك يجب مقارنة{" "}
          <ArticleLink href={LINKS.commission}>
            عمولات التداول
          </ArticleLink>{" "}
          وفرق الأسعار وطريقة التنفيذ مجتمعة.
        </Paragraph>

        <SubHeading>
          رسوم الاحتفاظ بعقود الفروقات
        </SubHeading>

        <Paragraph>
          عند تداول صندوق ETF أو مؤشر
          عبر عقود الفروقات، قد تطبق رسوم
          تمويل يومية عند الاحتفاظ بالمركز
          بعد موعد التبييت لدى الشركة.
          ويمكن أن تتراكم هذه التكاليف عند
          استمرار الصفقة لفترة طويلة.
        </Paragraph>

        <Paragraph>
          تعرف على آلية{" "}
          <ArticleLink href={LINKS.swap}>
            حساب رسوم تبييت صفقات التداول
          </ArticleLink>{" "}
          وأثرها على النتيجة الإجمالية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="الأمثلة الحسابية"
        title="كيفية حساب الأرباح والخسائر عند تداول ETF"
      >
        <Paragraph>
          يمكن حساب الربح أو الخسارة
          الإجمالية عند شراء وحدات ETF
          بصورة نقدية من خلال ضرب الفرق
          بين سعر البيع وسعر الشراء
          في عدد الوحدات.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="font-black text-[#102747]">
            الربح أو الخسارة الإجمالية
          </div>

          <div className="mt-3 rounded-lg bg-white p-3 text-[13px] font-bold leading-7 text-[#176ac8] sm:text-base">
            (سعر البيع − سعر الشراء) × عدد الوحدات
          </div>
        </div>

        <ProfitLossExample />

        <Paragraph>
          للحصول على النتيجة الصافية، يجب
          الأخذ في الاعتبار التكاليف الفعلية،
          وأي توزيعات نقدية مستحقة خلال فترة
          الاحتفاظ، والضرائب وتحويل العملات
          عند انطباقها.
        </Paragraph>

        <SubHeading>
          كيف تؤثر الرافعة المالية على النتيجة؟
        </SubHeading>

        <Paragraph>
          تتيح الرافعة المالية الحصول على
          تعرض أكبر من الهامش المستخدم.
          ولذلك فإن تغيراً صغيراً نسبياً في
          الأصل المرجعي قد يمثل نسبة كبيرة
          من رأس المال المستخدم كهامش.
        </Paragraph>

        <LeverageExample />

        <Note
          title="الهامش ليس الحد الأقصى للخسارة"
          tone="amber"
        >
          لا يقتصر مقدار الخسارة المحتملة
          بالضرورة على الهامش الأولي للصفقة.
          وقد تتأثر الحسابات بالإغلاق الإجباري
          والفجوات السعرية والانزلاق.
          وتختلف الحماية من الرصيد السلبي
          بحسب نوع الحساب والكيان القانوني.
        </Note>

        <Paragraph>
          للمزيد، يمكنك مراجعة{" "}
          <ArticleLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية
          </ArticleLink>{" "}
          ودليل{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="dividends"
        eyebrow="العائد الاستثماري"
        title="هل توزع صناديق ETF أرباحاً على المستثمرين؟"
      >
        <Paragraph>
          يعتمد حصول المستثمر على توزيعات
          نقدية على سياسة الصندوق ونوع الأصول
          التي يمتلكها.
          فقد تجمع بعض الصناديق توزيعات أرباح
          الشركات أو دخل السندات، ثم توزعه
          على مالكي الوحدات.
        </Paragraph>

        <DividendComparison />

        <Paragraph>
          في المقابل، تحتفظ الصناديق التراكمية
          بالدخل وتعيد استثماره داخلياً.
          وينعكس ذلك على قيمة الصندوق وفق
          أدائه وتكاليفه، بدلاً من دفع توزيع
          نقدي مباشر للمستثمر.
        </Paragraph>

        <Paragraph>
          قد تحمل بعض الصناديق أسماء متشابهة،
          لكنها تتوفر بفئات وحدات مختلفة
          من حيث التوزيعات والعملات والتحوط.
          ولذلك ينبغي التحقق من رمز المنتج
          ورقمه التعريفي ووثائقه الاستثمارية.
        </Paragraph>

        <Note
          title="التوزيعات عبر عقود الفروقات"
          tone="blue"
        >
          قد يجري وسيط CFD تعديلات نقدية
          على المراكز المفتوحة عند توزيعات
          الأرباح، وفق اتجاه الصفقة وشروط العقد.
          ولا تمثل هذه التعديلات ملكية
          في الصندوق أو حقاً مباشراً في توزيعاته.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="trading-strategies"
        eyebrow="أساليب التداول والاستثمار"
        title="استراتيجيات تداول صناديق المؤشرات ETF"
      >
        <Paragraph>
          تستخدم صناديق ETF ضمن استراتيجيات
          استثمارية وتداولية مختلفة، تتفاوت
          في مدة الاحتفاظ ومعدل تنفيذ الأوامر
          والتكاليف ومستويات المخاطر.
        </Paragraph>

        <SubHeading>
          الاستثمار طويل الأجل
        </SubHeading>

        <Paragraph>
          يعتمد هذا الأسلوب على الاحتفاظ
          بوحدات الصندوق لفترات ممتدة،
          وفق الهدف الاستثماري وتوزيع الأصول.
          ولا يلغي طول فترة الاحتفاظ احتمال
          حدوث خسائر كبيرة أو تراجع الأسواق
          لعدة سنوات.
        </Paragraph>

        <SubHeading>
          الاستثمار الدوري DCA
        </SubHeading>

        <Paragraph>
          يقوم الاستثمار الدوري على شراء
          وحدات بمبلغ محدد على فترات منتظمة.
          وقد يؤدي ذلك إلى شراء وحدات أكثر
          عند انخفاض الأسعار ووحدات أقل
          عند ارتفاعها، لكنه لا يضمن تحقيق
          عائد أفضل أو تجنب الخسائر.
        </Paragraph>

        <SubHeading>
          التداول المتأرجح Swing Trading
        </SubHeading>

        <Paragraph>
          يعتمد التداول المتأرجح على دراسة
          الحركات السعرية التي تمتد عادة
          لعدة أيام أو أسابيع، مع تحديد
          سيناريوهات الدخول والخروج والمخاطر.
          ويستخدم بعض المتداولين{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني
          </ArticleLink>{" "}
          لدراسة الاتجاهات ومستويات الدعم
          والمقاومة والزخم.
        </Paragraph>

        <SubHeading>
          التداول اليومي Day Trading
        </SubHeading>

        <Paragraph>
          يركز التداول اليومي على فتح وإغلاق
          المراكز خلال جلسة التداول.
          ويتأثر بنتائج التنفيذ والسبريد
          والانزلاق السعري ومعدل تكرار الصفقات،
          وهي عوامل قد تستهلك جزءاً كبيراً
          من العائد المحتمل.
        </Paragraph>

        <SubHeading>
          إعادة توازن المحفظة
        </SubHeading>

        <Paragraph>
          تهدف إعادة التوازن إلى إعادة الأصول
          إلى الأوزان المستهدفة بعد تغير أسعارها.
          وقد تستخدم الصناديق المتعددة لتوزيع
          التعرض بين الأسهم والسندات والأسواق
          الجغرافية وفق سياسة محددة مسبقاً.
        </Paragraph>

        <Panel
          title="مقارنة أساليب تداول واستثمار ETF"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            minWidth={400}
            headers={[
              "الأسلوب",
              "مدة الاحتفاظ المعتادة",
              "أبرز عوامل المخاطرة",
            ]}
            rows={[
              [
                "الاستثمار طويل الأجل",
                "سنوات",
                "تقلب الأسواق وتركيز المحفظة",
              ],
              [
                "الاستثمار الدوري",
                "فترات منتظمة",
                "انخفاض السوق واستمرار التراجع",
              ],
              [
                "التداول المتأرجح",
                "أيام إلى أسابيع",
                "الفجوات وتغير الاتجاه",
              ],
              [
                "التداول اليومي",
                "خلال الجلسة",
                "التنفيذ والتكاليف والتذبذب",
              ],
              [
                "إعادة التوازن",
                "وفق سياسة المحفظة",
                "تكاليف البيع والشراء والضرائب",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتختلف أهمية{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي
          </ArticleLink>{" "}
          بحسب نوع الصندوق، فقد تشمل دراسة
          أرباح الشركات وأسعار الفائدة والتضخم
          والعوامل المؤثرة على القطاعات
          الاقتصادية والأسواق المستهدفة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="leveraged-etfs"
        eyebrow="المنتجات الاستثمارية المعقدة"
        title="ما هي صناديق ETF ذات الرافعة المالية والصناديق العكسية؟"
      >
        <Paragraph>
          تستهدف صناديق Leveraged ETFs
          مضاعفة الأداء اليومي لمؤشر أو
          أصل مرجعي بنسبة محددة، مثل ضعفي
          الأداء اليومي أو ثلاثة أضعافه.
        </Paragraph>

        <Paragraph>
          أما الصناديق العكسية Inverse ETFs
          فتستهدف عادة تحقيق أداء معاكس
          للأداء اليومي للمؤشر.
          وتستخدم هذه المنتجات المشتقات
          وآليات إعادة التوازن لتحقيق أهدافها.
        </Paragraph>

        <LeveragedETFExample />

        <Paragraph>
          يوضح المثال أن الأداء التراكمي
          للصندوق ذي الرافعة قد يختلف بشكل
          كبير عن مضاعفة الأداء التراكمي
          للمؤشر خلال عدة أيام.
          ويرجع ذلك إلى تراكم العوائد اليومية
          وتأثير مسار الأسعار والتقلبات.
        </Paragraph>

        <Note
          title="مضاعفة العائد تعني زيادة المخاطر"
          tone="amber"
        >
          الصناديق ذات الرافعة اليومية
          والصناديق العكسية منتجات معقدة
          تختلف عن صناديق المؤشرات التقليدية.
          وقد تتعرض لخسائر كبيرة حتى إذا عاد
          المؤشر المرجعي إلى مستواه السابق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="islamic-etfs"
        eyebrow="الاستثمار المتوافق مع الشريعة"
        title="هل توجد صناديق مؤشرات ETF إسلامية؟"
      >
        <Paragraph>
          توجد صناديق متداولة تستخدم مؤشرات
          أو منهجيات استثمارية تهدف إلى
          الالتزام بضوابط شرعية محددة،
          من خلال استبعاد بعض الأنشطة
          الاقتصادية وتطبيق معايير مالية
          على الشركات المستثمَر فيها.
        </Paragraph>

        <Paragraph>
          تختلف منهجيات الفحص الشرعي
          والحدود المالية والرقابة بين
          الصناديق والجهات المعتمدة.
          ولذلك لا يكفي وجود كلمة إسلامي
          أو Shariah في اسم المنتج للحكم
          على جميع خصائصه ومعاملاته.
        </Paragraph>

        <Panel
          title="معايير دراسة الصناديق المتوافقة مع الشريعة"
          icon={<ShieldCheck size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "نشاط الشركات",
                "دراسة الأنشطة الرئيسية للشركات المكونة للصندوق.",
              ],
              [
                "المعايير المالية",
                "مراجعة ضوابط الديون والدخل غير المتوافق والمنهجية المستخدمة.",
              ],
              [
                "الرقابة الشرعية",
                "التحقق من الجهة المشرفة على المنهجية والمراجعات الدورية.",
              ],
              [
                "هيكل الاستثمار",
                "فهم الحفظ والملكية والمشتقات وطريقة تنفيذ التداول.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <ShieldCheck
                  size={21}
                  className="mt-0.5 shrink-0 text-[#176ac8]"
                />

                <div>
                  <div className="font-black text-[#102747]">
                    {title}
                  </div>

                  <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
                    {description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          ومن المهم التمييز بين شراء وحدات
          صندوق متوافق مع منهجية شرعية،
          وبين تداول عقد فروقات على سعره.
          فالحساب المعفى من رسوم التبييت
          لا يجعل كل الأدوات المالية المتاحة
          فيه متوافقة تلقائياً مع الشريعة.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على{" "}
          <ArticleLink href={LINKS.islamic}>
            شروط وخصائص الحسابات الإسلامية
          </ArticleLink>{" "}
          لفهم طبيعة الرسوم والإعفاءات التي
          تقدمها شركات التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="advantages-risks"
        eyebrow="تقييم المزايا والمخاطر"
        title="مميزات ومخاطر تداول صناديق المؤشرات ETF"
      >
        <Paragraph>
          توفر صناديق ETF مرونة في الوصول
          إلى مجموعة واسعة من الأسواق،
          لكنها لا تلغي المخاطر المرتبطة
          بتلك الأسواق.
          كما تختلف مستويات المخاطر بصورة
          كبيرة بين صندوق واسع التنويع
          وصندوق متخصص في قطاع واحد.
        </Paragraph>

        <AdvantagesRisks />

        <SubHeading>
          مخاطر العملات الأجنبية
        </SubHeading>

        <Paragraph>
          قد يتأثر العائد النهائي للمستثمر
          بالتغير في سعر الصرف بين عملته
          المحلية وعملة الاستثمار.
          وقد لا تكون عملة تداول الصندوق
          هي العملة التي يتعرض لها فعلياً
          من خلال أصوله الأساسية.
        </Paragraph>

        <Paragraph>
          فشراء صندوق مدرج بالدولار لا يعني
          بالضرورة أن جميع أصوله أمريكية.
          ويمكن لبعض الصناديق استخدام
          التحوط من مخاطر العملات، لكن
          التحوط نفسه قد يضيف تكاليف
          ولا يزيل جميع المخاطر.
        </Paragraph>

        <SubHeading>
          مخاطر إغلاق الصندوق
        </SubHeading>

        <Paragraph>
          قد تقرر الجهة المصدرة تصفية صندوق
          أو دمجه أو إلغاء إدراجه.
          وقد يؤدي ذلك إلى بيع الأصول
          وتوزيع العائدات أو اتخاذ إجراءات
          أخرى وفق الوثائق القانونية،
          وهو ما قد يفرض توقيتاً غير مناسب
          للخروج أو آثاراً ضريبية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء المستثمرين والمتداولين"
        title="الأخطاء الشائعة عند تداول صناديق ETF"
      >
        <Paragraph>
          تنشأ بعض أخطاء تداول ETF من عدم
          فهم طبيعة المنتج، أو الاعتماد
          على شعبية الصندوق وأدائه السابق
          دون مراجعة مكوناته.
        </Paragraph>

        <Panel
          title="أخطاء ينبغي الانتباه إليها"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "الخلط بين ETF وCFD",
                "الاعتقاد بأن امتلاك مركز على سعر الصندوق يعني امتلاك وحداته.",
              ],
              [
                "اختيار الصندوق بناءً على العائد السابق",
                "الأداء التاريخي لا يضمن تكرار الأرباح مستقبلاً.",
              ],
              [
                "تجاهل التكاليف",
                "عدم احتساب المصروفات والسبريد والعمولات وتحويل العملات.",
              ],
              [
                "الشراء دون مراجعة المكونات",
                "قد يحتوي الصندوق على تركيز مرتفع في عدد قليل من الشركات.",
              ],
              [
                "إهمال السيولة",
                "قد تتسع فروق الأسعار وتختلف نتيجة التنفيذ عن السعر المتوقع.",
              ],
              [
                "عدم فهم الرافعة اليومية",
                "قد يختلف أداء الصندوق المضاعف على المدى الطويل عن الهدف اليومي.",
              ],
              [
                "افتراض وجود توزيعات مضمونة",
                "تتغير التوزيعات بحسب الدخل وسياسات الصندوق.",
              ],
              [
                "إهمال المخاطر القانونية والضريبية",
                "تختلف معاملة الصناديق بحسب بلد التأسيس وإقامة المستثمر.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
              >
                <AlertTriangle
                  size={19}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div>
                  <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                    {title}
                  </div>

                  <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
                    {description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          لا ينبغي أن يعتمد تقييم صندوق ETF
          على سعر الوحدة وحده.
          فانخفاض السعر الاسمي مقارنة بصندوق آخر
          لا يعني أنه أرخص من الناحية الاستثمارية،
          أو أنه يملك فرص ارتفاع أكبر.
        </Paragraph>

        <Paragraph>
          ويظل فهم المنتج وإدارة رأس المال
          ومراجعة شروط التنفيذ عناصر أساسية
          عند استخدام الصناديق أو المشتقات
          المالية المرتبطة بالمؤشرات.
        </Paragraph>

        <Panel
          title="تابع التعرف على الأسواق وطرق التداول"
          icon={<BookOpen size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "كيفية تداول مؤشر S&P 500",
                LINKS.sp500,
              ],
              [
                "كيفية تداول مؤشر ناسداك 100",
                LINKS.nasdaq,
              ],
              [
                "كيفية تداول مؤشر داو جونز",
                LINKS.us30,
              ],
              [
                "الفرق بين الأسهم وعقود الفروقات",
                LINKS.stocksCFDs,
              ],
              [
                "إدارة المخاطر ورأس المال",
                LINKS.risk,
              ],
              [
                "مخاطر الرافعة المالية",
                LINKS.leverage,
              ],
            ].map(([title, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
              >
                {title}

                <ArrowLeft
                  size={15}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            ))}
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SOURCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="إجابات عن الأسئلة الشائعة"
        title="الأسئلة الشائعة حول تداول صناديق ETF"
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
          title="تنبيه بشأن مخاطر الاستثمار والتداول"
          tone="amber"
        >
          يقدم هذا الدليل معلومات تعليمية عامة
          حول صناديق ETF والمنتجات المرتبطة بها.
          جميع الأمثلة الحسابية افتراضية
          ولا تمثل توقعات للعوائد المستقبلية
          أو توصيات بشراء أو بيع صندوق معين.
          قد تتراجع قيمة الاستثمارات،
          وقد تؤدي الرافعة المالية والمشتقات
          إلى خسائر كبيرة.
          تختلف المنتجات وشروط التداول
          والحماية القانونية والضريبية
          بحسب الوسيط والكيان القانوني
          ودولة إقامة المستثمر.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}