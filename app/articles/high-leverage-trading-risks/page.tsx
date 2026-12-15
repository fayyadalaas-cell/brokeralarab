import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowDown,
  BarChart3,
  Calculator,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  Gauge,
  Layers3,
  ShieldCheck,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Wallet,
  Clock3,
  Info,
  Scale,
  Target,
  Coins,
  Star,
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

export const revalidate = 3600;

const SLUG = "high-leverage-trading-risks";

const HERO_IMAGE =
  "/articles/high-leverage-trading-risks.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "مخاطر التداول بالرافعة المالية المرتفعة",

  seoTitle:
    "مخاطر التداول بالرافعة المالية المرتفعة",

  shortTitle:
    "مخاطر الرافعة المالية",

  titleMain:
    "مخاطر التداول",

  titleHighlight:
    "بالرافعة المالية المرتفعة",

  description:
    "تعرف على مخاطر الرافعة المالية المرتفعة في الفوركس والذهب، وكيف تؤدي إلى تضاعف الخسائر وتصفير الحساب، مع أمثلة حسابية وطرق إدارة المخاطر واختيار حجم الصفقة المناسب.",

  subcategory: CATEGORY,

  articleType:
    "دليل إدارة المخاطر في التداول",

  breadcrumb:
    "مخاطر الرافعة المالية",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "مخاطر التداول بالرافعة المالية المرتفعة وتأثيرها على رأس المال والهامش والخسائر في الفوركس والذهب",

  heroCaption:
    "تزيد الرافعة المالية القدرة على فتح صفقات أكبر من رأس المال، لكن ارتفاع التعرض الفعلي للسوق قد يؤدي إلى خسائر سريعة وإغلاق الصفقات إجبارياً.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  licenses: "/licenses",

  leverage:
    "/learn-trading/leverage",

  marginCall:
    "/learn-trading/margin-call",

  leverageCalculator:
    "/tools/leverage-calculator",

  marginCalculator:
    "/tools/margin-calculator",

  riskCalculator:
    "/tools/risk-calculator",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  marketHours:
    "/tools/market-hours",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",

    nameEn: "Exness",

    aliases: ["exness"],
  },
  {
    name: "إكس إس",

    nameEn: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
  {
    name: "ألتيما ماركتس",

    nameEn: "Ultima Markets",

    aliases: [
      "ultima",
      "ultima-markets",
      "ultimamarkets",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  displayNameEn: string;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function formatUSD(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

/* =========================================================
   FETCH SELECTED BROKERS
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "High leverage article: brokers query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);

        const nameEn =
          normalizeName(broker.name_en);

        const name =
          normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.nameEn) ||
            name === normalizeName(item.nameEn)
          )
        );
      });

      if (!broker) {
        return null;
      }

      return {
        ...broker,
        displayName: item.name,
        displayNameEn: item.nameEn,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "High leverage article: broker data error",
      error
    );

    return [];
  }
}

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
    "الرافعة المالية",
    "مخاطر التداول",
    "إدارة رأس المال",
    "تداول الفوركس",
    "تداول الذهب",
    "نداء الهامش",
    "الإغلاق الإجباري",
    "حماية حساب التداول",
  ],

  keywords: [
    "مخاطر الرافعة المالية",
    "مخاطر التداول بالرافعة المالية المرتفعة",
    "مخاطر الرافعة المالية في الفوركس",
    "مخاطر الرافعة المالية في الذهب",
    "هل الرافعة المالية تسبب الخسارة",
    "هل الرافعة المالية تصفر الحساب",
    "كيف تعمل الرافعة المالية",
    "مخاطر الرافعة المالية 1:500",
    "مخاطر الرافعة المالية 1:1000",
    "الرافعة المالية 1:100 أم 1:500",
    "أفضل رافعة مالية للمبتدئين",
    "الرافعة المالية المناسبة للحساب الصغير",
    "هل يمكن خسارة أكثر من رأس المال",
    "حساب مخاطر الرافعة المالية",
    "الرافعة المالية الفعلية",
    "الفرق بين الرافعة والهامش",
    "نداء الهامش في الفوركس",
    "تصفير حساب التداول",
    "إدارة المخاطر في الفوركس",
    "كيفية تقليل مخاطر الرافعة المالية",
    "الإغلاق الإجباري للصفقات",
    "حماية رأس المال في التداول",
  ],

  about: [
    {
      "@type": "Thing",
      name: "الرافعة المالية",
    },
    {
      "@type": "Thing",
      name: "إدارة المخاطر المالية",
    },
    {
      "@type": "Thing",
      name: "تداول العملات الأجنبية",
    },
    {
      "@type": "Thing",
      name: "عقود الفروقات",
    },
    {
      "@type": "Thing",
      name: "الهامش المالي",
    },
    {
      "@type": "Thing",
      name: "حماية رأس المال",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "high-leverage-risks",
    label: "لماذا تعتبر الرافعة المرتفعة خطيرة؟",
  },
  {
    id: "actual-vs-available-leverage",
    label: "الرافعة المتاحة والرافعة الفعلية",
  },
  {
    id: "profit-loss-impact",
    label: "تأثير الرافعة على الأرباح والخسائر",
  },
  {
    id: "leverage-comparison",
    label: "مقارنة الرافعة 1:10 و1:100 و1:500",
  },
  {
    id: "account-liquidation",
    label: "كيف تؤدي الرافعة إلى تصفير الحساب؟",
  },
  {
    id: "margin-call-stop-out",
    label: "نداء الهامش والإغلاق الإجباري",
  },
  {
    id: "gold-forex-news",
    label: "مخاطر الرافعة في الذهب والفوركس والأخبار",
  },
  {
    id: "risk-management",
    label: "كيفية تقليل مخاطر الرافعة المالية",
  },
  {
    id: "broker-leverage-conditions",
    label: "شروط الرافعة لدى شركات التداول",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 bg-[#102747] px-3.5 py-3 text-white sm:px-4 sm:py-3.5">
      {children}

      <span className="text-[13px] font-black leading-6 sm:text-[16px]">
        {title}
      </span>
    </div>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[14px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        {title}
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN RISK CARDS
========================================================= */

function MainRiskCards() {
  const items = [
    {
      icon: TrendingDown,

      title: "تضاعف الخسائر",

      text:
        "كلما زادت قيمة الصفقات مقارنة برأس المال، ارتفع تأثير تحركات السعر على الحساب.",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      icon: Gauge,

      title: "انخفاض مستوى الهامش",

      text:
        "قد تؤدي الخسائر العائمة إلى انخفاض مستوى الهامش والوصول إلى الإغلاق الإجباري.",

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      icon: Wallet,

      title: "استنزاف رأس المال",

      text:
        "قد تستنزف حركة سعرية محدودة جزءاً كبيراً من حقوق ملكية الحساب.",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      icon: Clock3,

      title: "تقليص هامش تحمل التقلبات",

      text:
        "الصفقات الكبيرة تجعل الحساب أقل قدرة على تحمل التحركات المؤقتة في الأسعار.",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${item.background} ${item.color}`}>
              <Icon size={23} />
            </div>

            <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   AVAILABLE VS EFFECTIVE LEVERAGE
========================================================= */

function EffectiveLeverageExample() {
  const cards = [
    {
      title: "الرافعة المتاحة",

      value: "1:500",

      text:
        "الحد الذي تسمح به شروط الحساب في هذا المثال.",

      icon: Layers3,

      color: "#176ac8",
    },
    {
      title: "الرافعة المستخدمة فعلياً",

      value: "1:10",

      text:
        "صفقة بقيمة 10,000 دولار مقابل حقوق ملكية قدرها 1,000 دولار.",

      icon: Gauge,

      color: "#14876b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="الرافعة المتاحة لا تساوي الرافعة الفعلية">
        <Scale
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
            >
              <Icon
                size={26}
                className="mx-auto mb-2"
                style={{ color: card.color }}
              />

              <div className="text-[11px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {card.title}
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[26px] font-black leading-none sm:text-[38px]"
                style={{ color: card.color }}
              >
                {card.value}
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {card.text}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#edf4fb] p-3 text-center sm:mx-4 sm:mb-4 sm:p-4">
        <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
          معادلة الرافعة المالية الفعلية
        </div>

        <div className="mt-2 text-[12px] font-bold leading-7 text-[#176ac8] sm:text-[15px]">
          القيمة الاسمية للصفقات ÷ حقوق ملكية الحساب
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[19px] font-black text-[#102747] sm:text-[24px]"
        >
          $10,000 ÷ $1,000 = 10x
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
        المثال يفترض صفقة واحدة ولا يشمل المراكز
        الأخرى المفتوحة أو تغير حقوق الملكية بسبب
        الأرباح والخسائر العائمة.
      </div>
    </div>
  );
}

/* =========================================================
   LEVERAGE LOSS CHART
========================================================= */

const LOSS_SCENARIOS = [
  {
    leverage: 5,
    exposure: 5000,
    loss: 50,
    percent: 5,
  },
  {
    leverage: 10,
    exposure: 10000,
    loss: 100,
    percent: 10,
  },
  {
    leverage: 20,
    exposure: 20000,
    loss: 200,
    percent: 20,
  },
  {
    leverage: 50,
    exposure: 50000,
    loss: 500,
    percent: 50,
  },
  {
    leverage: 100,
    exposure: 100000,
    loss: 1000,
    percent: 100,
  },
];

function getRiskColor(percent: number) {
  if (percent <= 5) {
    return "#c5a04a";
  }

  if (percent <= 10) {
    return "#dc9c35";
  }

  if (percent <= 20) {
    return "#df8739";
  }

  if (percent <= 50) {
    return "#dd6250";
  }

  return "#b73535";
}

function LeverageLossChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="تأثير الرافعة الفعلية على خسارة الحساب">
        <BarChart3
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
            حقوق الملكية قبل الصفقة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-[#102747] sm:text-[29px]"
          >
            $1,000
          </div>
        </div>

        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
            تحرك السعر ضد الصفقة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-[#c34b45] sm:text-[29px]"
          >
            1%
          </div>
        </div>
      </div>

      <div className="space-y-4 p-3 sm:space-y-5 sm:p-5">
        {LOSS_SCENARIOS.map((row) => (
          <div
            key={row.leverage}
            className="min-w-0"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  dir="ltr"
                  className="text-[13px] font-black text-[#102747] sm:text-[15px]"
                >
                  1:{row.leverage}
                </span>

                <span
                  dir="ltr"
                  className="text-[10px] text-slate-500 sm:text-[12px]"
                >
                  {formatUSD(row.exposure)}
                </span>
              </div>

              <span
                dir="ltr"
                className="shrink-0 text-[12px] font-black text-[#c34b45] sm:text-[14px]"
              >
                -{formatUSD(row.loss)} ({row.percent}%)
              </span>
            </div>

            <div className="h-5 overflow-hidden rounded-md bg-[#edf1f5] sm:h-7">
              <div
                className="h-full rounded-md"
                style={{
                  width: `${row.percent}%`,
                  backgroundColor: getRiskColor(
                    row.percent
                  ),
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
        خسائر نظرية عند تحرك السوق بنسبة 1%،
        دون احتساب الرسوم أو تغير الهامش.
        قد يحدث الإغلاق الإجباري قبل الوصول
        إلى الخسارة المبينة في المثال.
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type TableColumn = {
  key: string;
  label: string;
  numeric?: boolean;
};

type TableRow = Record<string, string>;

function ResponsiveTable({
  title,
  columns,
  rows,
  footnote,
}: {
  title: string;
  columns: TableColumn[];
  rows: TableRow[];
  footnote?: string;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title={title}>
        <BarChart3
          size={21}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      {/* Desktop and Tablet */}

      <div className="hidden md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-center">
          <thead>
            <tr className="bg-[#edf3f9]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    dir={column.numeric ? "ltr" : "rtl"}
                    className={`border-l border-slate-100 px-2 py-3.5 text-center text-[13px] leading-6 ${
                      column.key === "loss"
                        ? "font-black text-[#c34b45]"
                        : column.key === "leverage"
                          ? "font-black text-[#176ac8]"
                          : "font-bold text-[#102747]"
                    }`}
                  >
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, index) => (
          <div
            key={index}
            className={`p-2.5 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f8fafc]"
            }`}
          >
            <div className="mb-2 flex items-center justify-between rounded-md bg-[#edf3f9] px-3 py-2">
              <span className="text-[11px] font-bold text-slate-600">
                {columns[0].label}
              </span>

              <span
                dir={columns[0].numeric ? "ltr" : "rtl"}
                className="text-[14px] font-black text-[#176ac8]"
              >
                {row[columns[0].key]}
              </span>
            </div>

            <div
              className={`grid gap-2 ${
                columns.length === 4
                  ? "grid-cols-3"
                  : columns.length === 3
                    ? "grid-cols-2"
                    : "grid-cols-1"
              }`}
            >
              {columns.slice(1).map((column) => (
                <div
                  key={column.key}
                  className="min-w-0 rounded-lg border border-slate-200 bg-white px-1.5 py-2 text-center"
                >
                  <div className="text-[10px] leading-5 text-slate-500">
                    {column.label}
                  </div>

                  <div
                    dir={column.numeric ? "ltr" : "rtl"}
                    className={`mt-1 break-words text-[12px] font-black leading-6 ${
                      column.key === "loss"
                        ? "text-[#c34b45]"
                        : "text-[#102747]"
                    }`}
                  >
                    {row[column.key]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   FIXED POSITION SIZE COMPARISON
========================================================= */

function FixedPositionTable() {
  const levels = [
    10,
    20,
    50,
    100,
    500,
    1000,
  ];

  return (
    <ResponsiveTable
      title="مقارنة الرافعة المالية عند ثبات حجم الصفقة"
      columns={[
        {
          key: "leverage",
          label: "الرافعة",
          numeric: true,
        },
        {
          key: "position",
          label: "قيمة الصفقة",
          numeric: true,
        },
        {
          key: "margin",
          label: "الهامش المطلوب",
          numeric: true,
        },
        {
          key: "loss",
          label: "الخسارة عند 1%",
          numeric: true,
        },
      ]}
      rows={levels.map((level) => ({
        leverage: `1:${level}`,

        position: "$10,000",

        margin: formatUSD(10000 / level),

        loss: "-$100",
      }))}
      footnote="مثال لحساب بقيمة 1,000 دولار وصفقة اسمية بقيمة 10,000 دولار. تغيير الرافعة المتاحة يغير الهامش المطلوب، لكنه لا يغير قيمة الربح أو الخسارة عند ثبات حجم الصفقة وتحرك السعر."
    />
  );
}

/* =========================================================
   FULL LEVERAGE EXPOSURE COMPARISON
========================================================= */

function HighExposureTable() {
  const levels = [
    {
      leverage: "1:10",
      exposure: "$10,000",
      loss: "-$100",
      percent: "10%",
    },
    {
      leverage: "1:50",
      exposure: "$50,000",
      loss: "-$500",
      percent: "50%",
    },
    {
      leverage: "1:100",
      exposure: "$100,000",
      loss: "-$1,000",
      percent: "100%",
    },
    {
      leverage: "1:500",
      exposure: "$500,000",
      loss: "-$5,000",
      percent: "500%",
    },
  ];

  return (
    <ResponsiveTable
      title="الخسائر النظرية عند استخدام كامل الرافعة"
      columns={[
        {
          key: "leverage",
          label: "الرافعة الفعلية",
          numeric: true,
        },
        {
          key: "exposure",
          label: "التعرض للسوق",
          numeric: true,
        },
        {
          key: "loss",
          label: "خسارة عند 1%",
          numeric: true,
        },
        {
          key: "percent",
          label: "نسبة رأس المال",
          numeric: true,
        },
      ]}
      rows={levels}
      footnote="حساب افتراضي بقيمة 1,000 دولار. الأرقام توضح التعرض النظري قبل تطبيق الإغلاق الإجباري أو الحماية من الرصيد السلبي. ليست توقعاً لخسارة فعلية يمكن أن يستمر الحساب في تحملها."
    />
  );
}

/* =========================================================
   LOSS RECOVERY CHART
========================================================= */

const RECOVERY_LEVELS = [
  {
    loss: 10,
    gain: 11.11,
  },
  {
    loss: 20,
    gain: 25,
  },
  {
    loss: 30,
    gain: 42.86,
  },
  {
    loss: 50,
    gain: 100,
  },
  {
    loss: 75,
    gain: 300,
  },
  {
    loss: 90,
    gain: 900,
  },
];

function LossRecoveryChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="كم تحتاج من الأرباح لتعويض خسائرك؟">
        <TrendingUp
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        <div className="p-3 text-center">
          <div className="text-[11px] text-slate-500">
            الخسارة من رأس المال
          </div>

          <div className="mt-1 text-[28px] font-black text-[#c34b45] sm:text-[36px]">
            50%
          </div>
        </div>

        <div className="p-3 text-center">
          <div className="text-[11px] text-slate-500">
            الربح المطلوب للتعويض
          </div>

          <div className="mt-1 text-[28px] font-black text-[#176ac8] sm:text-[36px]">
            100%
          </div>
        </div>
      </div>

      <div className="space-y-4 p-3 sm:p-5">
        {RECOVERY_LEVELS.map((row) => (
          <div key={row.loss}>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[12px] font-black text-[#c34b45] sm:text-[13px]">
                خسارة {row.loss}%
              </span>

              <span className="text-[12px] font-black text-[#176ac8] sm:text-[13px]">
                ربح {row.gain}%
              </span>
            </div>

            <div className="h-4 overflow-hidden rounded-md bg-[#edf1f5] sm:h-5">
              <div
                className="h-full rounded-md bg-[#176ac8]"
                style={{
                  width: `${row.gain / 9}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
        تحسب نسبة الربح المطلوبة على رأس المال
        المتبقي بعد الخسارة، وليس على الرصيد الأصلي.
        المثال لا يشمل الرسوم أو الإيداعات الجديدة.
      </div>
    </div>
  );
}

/* =========================================================
   MARGIN LEVEL EXAMPLE
========================================================= */

function MarginLevelExample() {
  const stages = [
    {
      label: "عند فتح الصفقة",

      equity: "$1,000",

      margin: "$500",

      level: "200%",

      status: "بداية المثال",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      bar: "#14876b",

      width: "100%",
    },
    {
      label: "بعد خسارة 500 دولار",

      equity: "$500",

      margin: "$500",

      level: "100%",

      status: "انخفاض مستوى الهامش",

      color: "text-amber-700",

      background:
        "border-amber-200 bg-amber-50",

      bar: "#d6a23c",

      width: "50%",
    },
    {
      label: "بعد خسارة 750 دولار",

      equity: "$250",

      margin: "$500",

      level: "50%",

      status: "بلوغ حد Stop Out المفترض",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      bar: "#c34b45",

      width: "25%",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="كيف ينخفض مستوى الهامش مع الخسائر؟">
        <Gauge
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        {[
          {
            label: "رأس المال",
            value: "$1,000",
          },
          {
            label: "قيمة الصفقة",
            value: "$50,000",
          },
          {
            label: "رافعة الحساب",
            value: "1:100",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[14px] font-black text-[#102747] sm:text-[23px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 sm:p-4">
        {stages.map((stage, index) => (
          <div key={stage.label}>
            <div className={`rounded-xl border p-3 sm:p-4 ${stage.background}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                    {stage.label}
                  </div>

                  <div className={`mt-1 text-[10px] font-bold leading-5 sm:text-[12px] ${stage.color}`}>
                    {stage.status}
                  </div>
                </div>

                <div
                  dir="ltr"
                  className={`shrink-0 text-[25px] font-black sm:text-[34px] ${stage.color}`}
                >
                  {stage.level}
                </div>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/80 sm:h-4">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: stage.width,
                    backgroundColor: stage.bar,
                  }}
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/80 px-2 py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    حقوق الملكية
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[15px] font-black text-[#102747] sm:text-[19px]"
                  >
                    {stage.equity}
                  </div>
                </div>

                <div className="rounded-lg bg-white/80 px-2 py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    الهامش المستخدم
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[15px] font-black text-[#102747] sm:text-[19px]"
                  >
                    {stage.margin}
                  </div>
                </div>
              </div>
            </div>

            {index !== stages.length - 1 && (
              <div className="flex justify-center py-1.5">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#edf3f9] p-3 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
          معادلة مستوى الهامش
        </div>

        <div className="mt-1 text-[12px] font-bold leading-7 text-[#176ac8] sm:text-[14px]">
          حقوق الملكية ÷ الهامش المستخدم × 100
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600">
        يفترض المثال ثبات الهامش المستخدم عند
        500 دولار وحد إغلاق إجباري عند 50%.
        تختلف مستويات الإغلاق وطريقة احتساب الهامش
        حسب الوسيط والحساب والأصل المالي.
      </div>
    </div>
  );
}

/* =========================================================
   GOLD AND FOREX RISK EXAMPLES
========================================================= */

function MarketRiskExamples() {
  const markets = [
    {
      name: "الذهب",

      symbol: "XAU/USD",

      icon: Coins,

      iconColor: "text-amber-700",

      iconBackground: "bg-amber-100",

      size: "0.10 Lot",

      movement: "$10",

      loss: "-$100",

      description:
        "إذا كان اللوت القياسي يساوي 100 أونصة، فإن 0.10 لوت يمثل 10 أونصات. تحرك الذهب 10 دولارات ضد الصفقة ينتج عنه خسارة قدرها 100 دولار قبل التكاليف.",
    },
    {
      name: "اليورو مقابل الدولار",

      symbol: "EUR/USD",

      icon: CircleDollarSign,

      iconColor: "text-[#176ac8]",

      iconBackground: "bg-blue-100",

      size: "0.10 Lot",

      movement: "50 Pips",

      loss: "-$50",

      description:
        "عند تداول 0.10 لوت وفق حجم العقد القياسي، تبلغ قيمة النقطة دولاراً واحداً تقريباً في حساب بالدولار. تحرك 50 نقطة ضد الصفقة ينتج عنه خسارة قدرها 50 دولاراً قبل التكاليف.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-2">
      {markets.map((market) => {
        const Icon = market.icon;

        return (
          <div
            key={market.symbol}
            className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center gap-3 bg-[#102747] px-3 py-3 text-white sm:p-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${market.iconBackground} ${market.iconColor}`}>
                <Icon size={25} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black sm:text-[15px]">
                  {market.name}
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-right text-[11px] text-slate-300"
                >
                  {market.symbol}
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f3f7fb] p-2.5 text-center">
                  <div className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    حجم الصفقة
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[15px] font-black text-[#102747] sm:text-[17px]"
                  >
                    {market.size}
                  </div>
                </div>

                <div className="rounded-lg bg-[#f3f7fb] p-2.5 text-center">
                  <div className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    تحرك السعر
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[15px] font-black text-[#102747] sm:text-[17px]"
                  >
                    {market.movement}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
                {market.description}
              </div>

              <div className="mt-auto pt-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
                  <span className="text-[12px] font-bold text-red-800">
                    الخسارة المحتملة
                  </span>

                  <span
                    dir="ltr"
                    className="text-[23px] font-black text-[#c34b45] sm:text-[28px]"
                  >
                    {market.loss}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   RISK MANAGEMENT CHECKLIST
========================================================= */

function RiskManagementChecklist() {
  const items = [
    {
      title: "حدد خسارة الصفقة قبل فتحها",

      text:
        "حدد المبلغ الذي يمكنك تحمل خسارته بدلاً من الاعتماد على الأرباح المتوقعة.",
    },
    {
      title: "احسب حجم اللوت المناسب",

      text:
        "اربط حجم الصفقة برأس المال ومسافة وقف الخسارة وقيمة النقطة.",
    },
    {
      title: "راقب الرافعة الفعلية",

      text:
        "احسب إجمالي التعرض للسوق مقارنة بحقوق ملكية الحساب.",
    },
    {
      title: "اترك هامشاً حراً كافياً",

      text:
        "تجنب استهلاك كامل الهامش المتاح عند فتح الصفقات.",
    },
    {
      title: "استخدم وقف الخسارة بوعي",

      text:
        "حدد مستوى الخروج مسبقاً مع الانتباه إلى احتمالية الانزلاق والفجوات السعرية.",
    },
    {
      title: "انتبه للصفقات المترابطة",

      text:
        "قد تزيد عدة صفقات مرتبطة بالدولار أو الذهب من التعرض للمخاطر نفسها.",
    },
    {
      title: "لا تضاعف الصفقات لتعويض الخسائر",

      text:
        "زيادة حجم اللوت بعد الخسارة قد تؤدي إلى استنزاف الحساب بصورة أسرع.",
    },
    {
      title: "راجع شروط الهامش لدى الوسيط",

      text:
        "تحقق من Stop Out ومتطلبات الهامش المتغيرة والحماية من الرصيد السلبي.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="8 قواعد لتقليل مخاطر الرافعة المالية">
        <ShieldCheck
          size={23}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:p-4">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {index + 1}. {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   STATIC POSITION SIZE EXAMPLE
========================================================= */

function PositionSizeExample() {
  const data = [
    {
      label: "رأس المال",

      value: "$1,000",
    },
    {
      label: "نسبة المخاطرة المفترضة",

      value: "1%",
    },
    {
      label: "الخسارة المخططة",

      value: "$10",
    },
    {
      label: "مسافة وقف الخسارة",

      value: "50 Pips",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="مثال عملي لحساب حجم الصفقة">
        <Target
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:p-4">
        {data.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
          >
            <div className="text-[10px] font-bold leading-6 text-slate-500 sm:text-[11px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[18px] font-black text-[#102747] sm:text-[22px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-bold text-[#14876b] sm:text-[14px]">
          حجم الصفقة الناتج في المثال
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[33px] font-black leading-none text-[#14876b] sm:text-[43px]"
        >
          0.02 Lot
        </div>

        <div className="mt-3 text-[11px] leading-6 text-slate-700 sm:text-[12px]">
          بافتراض تداول EUR/USD وحساب بالدولار،
          وقيمة نقطة تبلغ 10 دولارات للوت القياسي.
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[13px] font-bold text-[#102747] sm:text-[15px]"
        >
          $10 ÷ (50 × $10) = 0.02 Lot
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600">
        نسبة 1% افتراض تعليمي وليست توصية شخصية.
        الخسارة الفعلية قد تختلف بسبب السبريد والعمولات
        والانزلاق السعري وعدم ضمان تنفيذ وقف الخسارة
        عند السعر المحدد.
      </div>
    </div>
  );
}

/* =========================================================
   TRADING TOOLS CTA
========================================================= */

function RiskToolsCTA() {
  const tools = [
    {
      name: "حاسبة الرافعة المالية",

      description:
        "احسب الرافعة الفعلية والتعرض للسوق.",

      href: LINKS.leverageCalculator,

      icon: Gauge,
    },
    {
      name: "حاسبة الهامش",

      description:
        "تعرف على الهامش المطلوب لفتح الصفقة.",

      href: LINKS.marginCalculator,

      icon: Calculator,
    },
    {
      name: "حاسبة إدارة المخاطر",

      description:
        "احسب حجم اللوت والخسارة المخططة.",

      href: LINKS.riskCalculator,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-3 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#b8d8ff] sm:h-12 sm:w-12">
          <Calculator size={27} />
        </span>

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[20px]">
            احسب مخاطر صفقتك قبل التداول
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[12px]">
            استخدم أدوات بروكر العرب المجانية
            لحساب الهامش والرافعة وحجم الصفقة.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 !no-underline transition hover:bg-blue-50 md:flex-col md:items-start"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
                <Icon size={23} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                  {tool.name}
                </span>

                <span className="mt-0.5 block text-[11px] leading-5 text-slate-600">
                  {tool.description}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#176ac8] md:mt-auto">
                <span className="hidden md:inline">
                  استخدم الحاسبة
                </span>

                <ArrowLeft size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[65px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[82px] sm:px-3">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayNameEn} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[190px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[16px] font-black text-[#102747]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   FEATURED BROKERS
========================================================= */

function FeaturedBrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 text-white sm:p-5">
        <Layers3
          size={25}
          className="mt-0.5 shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[19px]">
            قارن شروط التداول والرافعة المالية
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            استعرض أنواع الحسابات والهامش
            والتراخيص لدى شركات تداول مختارة.
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 md:gap-3 md:p-4 ${
          brokers.length === 3
            ? "md:grid-cols-3"
            : brokers.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
        }`}
      >
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            {/* Mobile: Logo and rating side by side */}

            <div className="flex min-w-0 items-center gap-3 md:flex-col md:gap-2">
              <div className="w-[46%] min-w-0 shrink-0 md:w-full">
                <BrokerLogo broker={broker} />
              </div>

              <div className="min-w-0 flex-1 text-center md:w-full">
                <div
                  dir="ltr"
                  className="text-[15px] font-black leading-6 text-[#102747] sm:text-[16px]"
                >
                  {broker.displayNameEn}
                </div>

                <div className="mt-1 text-[11px] leading-5 text-slate-500">
                  تقييم بروكر العرب
                </div>

                <div className="mt-1 flex items-center justify-center gap-1.5">
                  <Star
                    size={18}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[23px] font-black leading-none text-[#102747] sm:text-[27px]"
                  >
                    {formatRating(broker.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1 xl:grid-cols-2">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {hasValidReferral(broker) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`فتح حساب مع ${broker.displayName}`}
                    className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[40px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    الرابط غير متاح
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-white p-3 sm:p-4">
        <Link
          href={LINKS.compare}
          className="flex min-h-[43px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[13px]"
        >
          <Scale
            size={18}
            className="shrink-0"
          />

          مقارنة شركات التداول

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>

        <div className="mt-3 flex items-start gap-2">
          <Info
            size={15}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            عرض تجاري لشركات مختارة وقد تتضمن
            روابط فتح الحساب روابط إحالة.
            لا يمثل ترتيب الشركات توصية باستخدام
            رافعة مالية مرتفعة. تختلف شروط التداول
            حسب الكيان القانوني وبلد الإقامة ونوع الحساب.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   BROKER CONDITIONS CHECKLIST
========================================================= */

function BrokerConditionsChecklist() {
  const items = [
    {
      title: "الحد الأقصى للرافعة المالية",

      text:
        "تحقق من الرافعة المتاحة لحسابك والأداة المالية التي تتداولها.",
    },
    {
      title: "مستوى الإغلاق الإجباري",

      text:
        "راجع النسبة التي يبدأ عندها الوسيط بإغلاق الصفقات.",
    },
    {
      title: "متطلبات الهامش المتغيرة",

      text:
        "تحقق مما إذا كانت متطلبات الهامش تتغير أثناء الأخبار أو قبل إغلاق الأسواق.",
    },
    {
      title: "الحماية من الرصيد السلبي",

      text:
        "راجع شروط الحماية والأهلية والكيان القانوني المسؤول عن حسابك.",
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
        >
          <CheckCircle2
            size={20}
            className="mb-2 text-[#176ac8]"
          />

          <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
            {item.title}
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            {item.text}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "هل الرافعة المالية المرتفعة تسبب الخسارة؟",

    answer:
      "لا تسبب الرافعة المتاحة الخسارة بحد ذاتها، لكنها تسمح بفتح صفقات أكبر من رأس المال. عندما يزيد حجم التعرض الفعلي للسوق، ترتفع قيمة الخسائر المحتملة عند تحرك السعر في الاتجاه المعاكس.",
  },
  {
    question:
      "ما مخاطر الرافعة المالية 1:500؟",

    answer:
      "تسمح رافعة 1:500 نظرياً بفتح صفقات تعادل 500 ضعف الهامش المطلوب وفق شروط الحساب. عند استخدام حجم صفقة كبير مقارنة برأس المال، قد يؤدي تحرك سعري محدود إلى خسارة كبيرة أو إغلاق إجباري للصفقات. أما عند ثبات حجم الصفقة فلا تتضاعف الخسارة لمجرد تغيير الرافعة المتاحة.",
  },
  {
    question:
      "أيهما أفضل الرافعة المالية 1:100 أم 1:500؟",

    answer:
      "لا توجد رافعة مناسبة لجميع المتداولين. رافعة 1:500 تتطلب هامشاً أقل من رافعة 1:100 للصفقة نفسها، لكنها تتيح أيضاً فتح صفقات أكبر. يعتمد مستوى المخاطر على حجم التعرض الفعلي ورأس المال وشروط الحساب.",
  },
  {
    question:
      "ما أفضل رافعة مالية للمبتدئين؟",

    answer:
      "لا توجد نسبة آمنة أو مثالية للجميع. يساعد الحد من الرافعة الفعلية وحجم الصفقات على تقليل التعرض للسوق. ينبغي للمبتدئ فهم الهامش وحساب الخسائر المحتملة والتدرب على الحساب التجريبي قبل التعامل بأموال حقيقية.",
  },
  {
    question:
      "هل يمكن أن تؤدي الرافعة المالية إلى تصفير الحساب؟",

    answer:
      "نعم. قد تؤدي الخسائر الكبيرة الناتجة عن الصفقات ذات التعرض المرتفع إلى استنزاف معظم رأس المال أو جميعه. وقد يغلق الوسيط الصفقات إجبارياً عند بلوغ مستوى Stop Out قبل أن يصل الرصيد إلى الصفر.",
  },
  {
    question:
      "هل يمكن خسارة أكثر من رأس المال بسبب الرافعة المالية؟",

    answer:
      "قد يحدث ذلك في بعض الحسابات أو الظروف الاستثنائية، خصوصاً أثناء الفجوات السعرية والتحركات الحادة. تعتمد المسؤولية عن الرصيد السلبي على شروط الحساب والكيان القانوني والقواعد المطبقة ومدى توفر الحماية من الرصيد السلبي.",
  },
  {
    question:
      "هل الرافعة المرتفعة أكثر خطورة عند تداول الذهب؟",

    answer:
      "يمكن أن تؤدي تحركات الذهب إلى خسائر كبيرة إذا كان حجم العقد مرتفعاً مقارنة برأس المال. يعتمد الخطر على حجم الصفقة وقيمة العقد والتقلبات ومسافة وقف الخسارة، وليس على رقم الرافعة المتاحة وحده.",
  },
  {
    question:
      "كيف أحسب مخاطر الرافعة المالية قبل فتح الصفقة؟",

    answer:
      "احسب القيمة الاسمية للصفقة مقارنة بحقوق ملكية الحساب لتحديد الرافعة الفعلية. ثم قدر الخسارة الناتجة عن تحرك السعر أو الوصول إلى وقف الخسارة. يمكن استخدام حاسبات الرافعة والهامش وإدارة المخاطر، مع مراعاة التكاليف واحتمالية الانزلاق السعري.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function HighLeverageRisksPage() {
  const brokers = await getSelectedBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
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

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            قد تبدو الرافعة المالية المرتفعة فرصة
            للتحكم في صفقات كبيرة باستخدام رأس
            مال صغير، لكنها في الوقت نفسه قد
            تجعل حساب التداول أكثر عرضة للخسائر
            السريعة والإغلاق الإجباري للصفقات.
            فالقدرة على فتح صفقة بقيمة عشرات
            الآلاف من الدولارات لا تعني أن رأس
            المال قادر على تحمل مخاطرها.
          </Paragraph>

          <Paragraph>
            تكمن إحدى أبرز المشكلات في أن كثيراً
            من المتداولين يركزون على مقدار الأرباح
            التي يمكن تحقيقها باستخدام رافعة مالية
            مرتفعة، دون حساب الخسائر التي يمكن أن
            تنتج عن تحرك السوق في الاتجاه المعاكس.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نستعرض
            <Strong>
              {" "}مخاطر التداول بالرافعة المالية المرتفعة
            </Strong>
            ، والفرق بين الرافعة المتاحة والمستخدمة
            فعلياً، وكيف يمكن لصفقة واحدة أن تستنزف
            جزءاً كبيراً من الحساب، مع أمثلة عملية
            لتداول الفوركس والذهب وإدارة المخاطر.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="high-leverage-risks"
        eyebrow="فهم مخاطر التداول"
        title="لماذا تعتبر الرافعة المالية المرتفعة خطيرة؟"
      >
        <Paragraph>
          تكمن خطورة الرافعة المالية في قدرتها على
          زيادة حجم الصفقات التي يمكن للمتداول
          فتحها مقارنة بالأموال الموجودة في حسابه.
          ونتيجة لذلك، قد يصبح تأثير حركة السعر
          على رأس المال أكبر بكثير من نسبة تحرك
          الأصل المالي نفسه.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا كانت حقوق ملكية
          حساب التداول تبلغ 1,000 دولار، وفتح
          المتداول صفقة بقيمة 20,000 دولار، فإن
          تحرك السعر بنسبة 1% ضد الصفقة قد
          ينتج عنه خسارة قدرها 200 دولار،
          أي ما يعادل 20% من رأس المال قبل
          احتساب تكاليف التداول.
        </Paragraph>

        <MainRiskCards />

        <Paragraph>
          لا تعني الرافعة المالية أن المتداول يحصل
          على مبلغ نقدي إضافي يمكن سحبه من الحساب.
          وإنما تتيح له فتح مراكز مالية أكبر مقابل
          هامش محدد، وفق آلية التداول وشروط
          الوسيط والأصل المالي.
        </Paragraph>

        <Paragraph>
          إذا كنت غير familiar بمفهوم الرافعة،
          يمكنك مراجعة دليل{" "}
          <InternalLink href={LINKS.leverage}>
            ما هي الرافعة المالية في التداول؟
          </InternalLink>{" "}
          لفهم آلية عملها وعلاقتها بالهامش
          وحجم العقود قبل الانتقال إلى حساب
          المخاطر.
        </Paragraph>

        <Note title="حجم الصفقة هو العنصر الأساسي في المخاطرة">
          ارتفاع الرافعة المتاحة لا يضاعف خسائر
          الصفقة نفسها تلقائياً. تزداد المخاطر
          عندما يستخدم المتداول هذه الإمكانية
          لزيادة حجم مراكزه المالية مقارنة
          بحقوق ملكية حسابه.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="actual-vs-available-leverage"
        eyebrow="الرافعة الفعلية"
        title="الفرق بين الرافعة المالية المتاحة والرافعة المستخدمة فعلياً"
      >
        <Paragraph>
          من أكثر الأخطاء شيوعاً الاعتقاد بأن
          المتداول الذي يمتلك حساباً برافعة
          1:500 يستخدم بالضرورة رافعة مالية
          تبلغ 500 ضعف رأس ماله في كل صفقة.
          لكن الرافعة المتاحة تختلف عن الرافعة
          الفعلية الناتجة عن المراكز المفتوحة.
        </Paragraph>

        <EffectiveLeverageExample />

        <SubHeading>
          ما المقصود بالرافعة المتاحة؟
        </SubHeading>

        <Paragraph>
          الرافعة المتاحة هي النسبة التي يسمح بها
          الوسيط وفق شروط الحساب. وهي تؤثر في
          مقدار الهامش المطلوب لفتح الصفقة،
          وقد تختلف حسب الأداة المالية أو حجم
          المراكز أو ظروف السوق.
        </Paragraph>

        <SubHeading>
          ما المقصود بالرافعة الفعلية؟
        </SubHeading>

        <Paragraph>
          الرافعة الفعلية تقيس حجم التعرض للسوق
          مقارنة بحقوق ملكية الحساب. فإذا بلغت
          القيمة الاسمية لصفقاتك 30,000 دولار،
          وكانت حقوق ملكية حسابك 1,000 دولار،
          فإن الرافعة الفعلية الإجمالية تبلغ
          30 ضعفاً في هذا المثال المبسط.
        </Paragraph>

        <Paragraph>
          وقد ترتفع الرافعة الفعلية حتى دون فتح
          صفقة جديدة. فإذا انخفضت حقوق ملكية
          الحساب بسبب الخسائر العائمة، بينما بقي
          حجم التعرض ثابتاً تقريباً، ترتفع نسبة
          التعرض مقارنة بالأموال المتبقية.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام{" "}
          <InternalLink href={LINKS.leverageCalculator}>
            حاسبة الرافعة المالية
          </InternalLink>{" "}
          لمعرفة حجم التعرض والهامش والرافعة
          الفعلية قبل فتح صفقة جديدة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="profit-loss-impact"
        eyebrow="أمثلة حسابية"
        title="كيف تضاعف الرافعة المالية الأرباح والخسائر؟"
      >
        <Paragraph>
          تعتمد قيمة الربح أو الخسارة في الصفقة
          على حجم المركز المالي ومقدار تحرك
          السعر. وعندما تسمح الرافعة بفتح مركز
          أكبر من رأس المال، يصبح تأثير الحركة
          السعرية على الحساب أكثر وضوحاً.
        </Paragraph>

        <Paragraph>
          إذا بلغت القيمة الاسمية للصفقة
          10,000 دولار وتحرك السعر بنسبة 1%
          في اتجاهها، فإن الربح النظري يبلغ
          100 دولار. وإذا تحرك السعر بنسبة
          1% في الاتجاه المعاكس، تبلغ الخسارة
          النظرية 100 دولار، قبل احتساب الرسوم.
        </Paragraph>

        <LeverageLossChart />

        <SubHeading>
          لماذا تكون الرافعة أكثر خطورة على الحسابات الصغيرة؟
        </SubHeading>

        <Paragraph>
          قد يفتح متداول يمتلك حساباً صغيراً
          صفقة كبيرة سعياً لتحقيق عائد مرتفع،
          مستفيداً من انخفاض الهامش المطلوب.
          لكن هذا لا يمنحه قدرة إضافية على
          تحمل الخسائر.
        </Paragraph>

        <Paragraph>
          خسارة 100 دولار في حساب تبلغ قيمته
          10,000 دولار تمثل 1% فقط من رأس المال،
          بينما تمثل الخسارة نفسها 50% من حساب
          تبلغ قيمته 200 دولار.
        </Paragraph>

        <Paragraph>
          لذلك يجب التمييز بين المبلغ الكافي
          لفتح الصفقة والمبلغ القادر على تحمل
          مخاطرها. ويمكن الاطلاع على دليل{" "}
          <InternalLink href={LINKS.startingCapital}>
            كم تحتاج من المال لبدء تداول الفوركس؟
          </InternalLink>{" "}
          لفهم العلاقة بين رأس المال وحجم العقود.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="leverage-comparison"
        eyebrow="مقارنة مستويات الرافعة"
        title="مقارنة مخاطر الرافعة المالية 1:10 و1:100 و1:500"
      >
        <Paragraph>
          لمعرفة الفرق الحقيقي بين مستويات
          الرافعة المالية، يجب مقارنة حالتين:
          الحالة الأولى عند ثبات حجم الصفقة،
          والثانية عندما يستخدم المتداول الرافعة
          لزيادة قيمة الصفقات المفتوحة.
        </Paragraph>

        <SubHeading>
          الحالة الأولى: ثبات حجم الصفقة
        </SubHeading>

        <Paragraph>
          نفترض حساباً بقيمة 1,000 دولار وصفقة
          اسمية بقيمة 10,000 دولار، مع تغيير
          الرافعة المتاحة فقط. يوضح الجدول
          التالي مقدار الهامش المطلوب والخسارة
          النظرية عند تحرك السوق بنسبة 1%
          ضد الصفقة.
        </Paragraph>

        <FixedPositionTable />

        <Paragraph>
          نلاحظ أن الانتقال من رافعة 1:100
          إلى 1:500 يخفض الهامش المطلوب من
          100 دولار إلى 20 دولاراً، بينما تبقى
          الخسارة النظرية 100 دولار لأن قيمة
          الصفقة لم تتغير.
        </Paragraph>

        <SubHeading>
          الحالة الثانية: استخدام كامل الرافعة لزيادة التعرض
        </SubHeading>

        <Paragraph>
          تختلف النتيجة تماماً إذا استخدم
          المتداول الهامش المتاح لفتح صفقات
          أكبر. عندها تزداد قيمة التعرض للسوق،
          وقد يصبح تحرك سعري بسيط كافياً
          لاستنزاف رأس المال.
        </Paragraph>

        <HighExposureTable />

        <WarningBox title="الرافعة 1:500 لا تجعل الحساب يتحمل خسارة أكبر">
          عند تعرض نظري بقيمة 500,000 دولار
          وحساب بقيمة 1,000 دولار، فإن حركة
          سعرية معاكسة بنسبة 0.2% تعادل كامل
          رأس المال حسابياً قبل التكاليف.
          وقد يبدأ الإغلاق الإجباري قبل ذلك،
          كما قد يتعذر تنفيذ الإغلاق بالسعر
          المتوقع أثناء الفجوات السعرية.
        </WarningBox>

        <Paragraph>
          لا يمكن وصف رافعة مالية محددة بأنها
          آمنة في جميع الظروف. فقد يستخدم
          متداول حساباً برافعة مرتفعة مع صفقات
          صغيرة، بينما يتحمل متداول آخر مخاطر
          كبيرة باستخدام رافعة متاحة أقل.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="account-liquidation"
        eyebrow="خسارة رأس المال"
        title="كيف تؤدي الرافعة المالية المرتفعة إلى تصفير الحساب؟"
      >
        <Paragraph>
          لا يتطلب استنزاف حساب التداول دائماً
          حدوث انهيار كبير في الأسواق. فعندما
          تكون الصفقات المفتوحة كبيرة مقارنة
          برأس المال، قد تؤدي سلسلة من التحركات
          المعاكسة أو صفقة واحدة كبيرة إلى
          انخفاض حاد في حقوق الملكية.
        </Paragraph>

        <Paragraph>
          تبدأ المشكلة غالباً بفتح صفقات أكبر
          من قدرة الحساب على التحمل، ثم تتفاقم
          مع تراكم الخسائر العائمة أو إضافة
          صفقات جديدة بهدف تعويض الخسائر،
          مما قد يقرب الحساب من مستوى
          الإغلاق الإجباري.
        </Paragraph>

        <LossRecoveryChart />

        <Paragraph>
          إذا خسر المتداول 50% من حساب تبلغ
          قيمته 1,000 دولار، يتبقى لديه
          500 دولار. وللعودة إلى الرصيد الأصلي
          يحتاج إلى تحقيق 500 دولار من الأرباح،
          أي عائد بنسبة 100% على رأس المال
          المتبقي، دون احتساب التكاليف.
        </Paragraph>

        <SubHeading>
          هل يمكن خسارة أكثر من رأس المال؟
        </SubHeading>

        <Paragraph>
          قد تتجاوز الخسائر الرصيد المتاح في
          ظروف معينة، خصوصاً عندما تحدث فجوة
          سعرية أو حركة سوقية حادة لا تسمح
          بتنفيذ الإغلاق عند السعر المتوقع.
        </Paragraph>

        <Paragraph>
          توفر بعض الحسابات حماية من الرصيد
          السلبي وفق شروط محددة، لكن هذه الحماية
          ليست متاحة بصورة موحدة لدى جميع
          الشركات والكيانات القانونية، ولا تعني
          حماية رأس المال من خسائر التداول.
        </Paragraph>

        <Paragraph>
          ينبغي مراجعة اتفاقية العميل ونطاق
          الحماية المتاحة للكيان القانوني الذي
          يتبع له الحساب، ويمكن الاستعانة
          بدليل{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          للتعرف على الجهات الرقابية المختلفة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="margin-call-stop-out"
        eyebrow="الهامش والإغلاق الإجباري"
        title="كيف تؤثر الرافعة المرتفعة على نداء الهامش والإغلاق الإجباري؟"
      >
        <Paragraph>
          الهامش هو المبلغ المطلوب لتغطية
          فتح الصفقة وفق شروط الوسيط.
          ومع تراكم الخسائر العائمة، تنخفض
          حقوق ملكية الحساب وقد يتراجع مستوى
          الهامش إلى الحدود التي تحددها
          شركة التداول.
        </Paragraph>

        <Paragraph>
          قد تستخدم الشركات مفهوم نداء الهامش
          Margin Call لتنبيه المتداول أو للإشارة
          إلى انخفاض مستوى الهامش. أما الإغلاق
          الإجباري Stop Out فيعني بلوغ الحد
          الذي يسمح للوسيط بإغلاق بعض الصفقات
          أو جميعها وفق شروط الحساب.
        </Paragraph>

        <MarginLevelExample />

        <Paragraph>
          في المثال السابق، تبلغ قيمة الصفقة
          50,000 دولار مع رافعة متاحة تبلغ
          1:100 وهامش مستخدم قدره 500 دولار.
          بعد خسارة 750 دولاراً تصبح حقوق
          الملكية 250 دولاراً، ويبلغ مستوى
          الهامش 50% بافتراض ثبات الهامش المستخدم.
        </Paragraph>

        <Paragraph>
          إذا كان حد الإغلاق الإجباري المحدد
          لهذا الحساب هو 50%، فقد تبدأ عملية
          إغلاق الصفقات عند هذه المرحلة،
          دون انتظار وصول حقوق الملكية إلى الصفر.
        </Paragraph>

        <Note title="نداء الهامش ليس ضماناً للحصول على وقت إضافي">
          قد تتغير الأسعار بسرعة تؤدي إلى
          بلوغ حد الإغلاق الإجباري دون أن
          تتاح للمتداول فرصة عملية لإضافة
          أموال أو تعديل الصفقات. وتختلف
          آلية التنبيه والإغلاق حسب الوسيط.
        </Note>

        <Paragraph>
          لمزيد من التفاصيل، يمكنك قراءة{" "}
          <InternalLink href={LINKS.marginCall}>
            شرح نداء الهامش والإغلاق الإجباري
          </InternalLink>{" "}
          واستخدام{" "}
          <InternalLink href={LINKS.marginCalculator}>
            حاسبة الهامش
          </InternalLink>{" "}
          لحساب المبلغ المطلوب قبل فتح الصفقة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-forex-news"
        eyebrow="تداول الذهب والفوركس"
        title="مخاطر الرافعة المالية المرتفعة عند تداول الذهب والفوركس والأخبار"
      >
        <Paragraph>
          يختلف تأثير الرافعة المالية باختلاف
          الأصل المالي وحجم العقد وقيمة النقطة
          والتقلبات السعرية. لذلك لا يمكن
          الاعتماد على حجم اللوت وحده لمقارنة
          المخاطر بين الذهب والعملات والمؤشرات.
        </Paragraph>

        <MarketRiskExamples />

        <SubHeading>
          مخاطر التداول بالرافعة المرتفعة أثناء الأخبار الاقتصادية
        </SubHeading>

        <Paragraph>
          قد تتسارع تحركات الأسعار عند صدور
          بيانات التضخم والوظائف الأمريكية
          وقرارات أسعار الفائدة. وقد يصاحب
          ذلك اتساع فروق الأسعار أو انخفاض
          السيولة أو زيادة الانزلاق السعري.
        </Paragraph>

        <Paragraph>
          تصبح هذه الظروف أكثر تأثيراً عندما
          يمتلك المتداول صفقات كبيرة مقارنة
          بحجم حسابه. وقد يكون السعر الفعلي
          لتنفيذ أمر وقف الخسارة مختلفاً عن
          المستوى المحدد مسبقاً.
        </Paragraph>

        <SubHeading>
          مخاطر الرافعة المالية قبل إغلاق الأسواق
        </SubHeading>

        <Paragraph>
          يمكن أن تظهر فجوات سعرية عند إعادة
          افتتاح الأسواق، خصوصاً إذا حدثت
          تطورات اقتصادية أو سياسية أثناء فترة
          الإغلاق. وقد تؤثر هذه الفجوات بشكل
          كبير على الحسابات ذات التعرض المرتفع.
        </Paragraph>

        <Paragraph>
          كذلك قد تتغير متطلبات الهامش لدى
          بعض الوسطاء قبل الأخبار أو خلال
          فترات الإغلاق وفق شروط التداول.
          ويمكن متابعة{" "}
          <InternalLink href={LINKS.marketHours}>
            أوقات عمل الأسواق المالية
          </InternalLink>{" "}
          لمعرفة مواعيد جلسات التداول.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة رأس المال"
        title="كيف تختار الرافعة المالية المناسبة وتقلل مخاطر التداول؟"
      >
        <Paragraph>
          لا يعتمد اختيار الرافعة المالية
          المناسبة على رقم محدد يصلح لجميع
          المتداولين. بل ينبغي أن يرتبط بحجم
          رأس المال، وطبيعة الأصل المالي،
          وطريقة التداول، والحد الأقصى للخسارة
          التي يمكن تحملها.
        </Paragraph>

        <Paragraph>
          من المهم البدء بتحديد مقدار الخسارة
          المحتملة في الصفقة، ثم حساب حجم
          العقد المناسب، بدلاً من تحديد اللوت
          بناءً على أقصى مبلغ يسمح به الهامش
          المتاح.
        </Paragraph>

        <PositionSizeExample />

        <Paragraph>
          في هذا المثال التعليمي، افترضنا أن
          المتداول حدد خسارة مخططة تعادل
          10 دولارات من حساب بقيمة 1,000 دولار.
          وباستخدام وقف خسارة يبعد 50 نقطة
          على EUR/USD، بلغ حجم الصفقة
          الحسابي 0.02 لوت قبل التكاليف.
        </Paragraph>

        <RiskManagementChecklist />

        <SubHeading>
          هل الرافعة المالية المنخفضة تمنع الخسائر؟
        </SubHeading>

        <Paragraph>
          لا تمنع الرافعة المنخفضة خسائر التداول،
          لكنها قد تحد من القدرة على فتح مراكز
          كبيرة جداً مقارنة برأس المال. ويظل
          المتداول معرضاً للخسائر الناتجة عن
          تحركات السوق والتكاليف والقرارات
          غير المناسبة.
        </Paragraph>

        <Paragraph>
          كما أن فتح عدة صفقات صغيرة لا يعني
          بالضرورة انخفاض المخاطر، لأن مجموع
          المراكز قد يشكل تعرضاً مالياً كبيراً،
          خصوصاً إذا كانت الصفقات مرتبطة
          بالأصل المالي نفسه أو تتحرك بفعل
          عوامل اقتصادية مشتركة.
        </Paragraph>

        <RiskToolsCTA />

        <WarningBox title="لا تعتمد على وقف الخسارة وحده">
          أمر وقف الخسارة التقليدي ليس ضماناً
          لتنفيذ الصفقة عند السعر المحدد.
          قد تحدث فجوات سعرية أو انزلاقات،
          لذلك يجب مراعاة حجم التعرض الكلي
          وعدم استخدام أموال لا يمكنك تحمل
          خسارتها.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="broker-leverage-conditions"
        eyebrow="مقارنة شروط شركات التداول"
        title="ما الذي يجب مراجعته في شروط الرافعة المالية لدى شركات التداول؟"
      >
        <Paragraph>
          تختلف الرافعة المالية ومتطلبات الهامش
          بين شركات التداول، كما قد تختلف داخل
          الشركة نفسها بحسب نوع الحساب والكيان
          القانوني وبلد إقامة العميل والأداة
          المالية التي يتداولها.
        </Paragraph>

        <Paragraph>
          لذلك، لا ينبغي أن يكون الحد الأقصى
          للرافعة المالية هو المعيار الوحيد
          للمقارنة بين الوسطاء. فمن المهم
          مراجعة شروط الهامش والإغلاق الإجباري
          والتكاليف والتراخيص وآليات حماية
          أموال العملاء.
        </Paragraph>

        <BrokerConditionsChecklist />

        <FeaturedBrokerCards brokers={brokers} />

        <Paragraph>
          يمكن الاطلاع على تفاصيل حسابات
          الشركات المعروضة ومراجعة الشروط
          التي تنطبق على حسابك قبل اتخاذ قرار
          فتحه، بدلاً من الاعتماد على رقم
          الرافعة المعلن بصورة عامة.
        </Paragraph>

        <Paragraph>
          يوفر بروكر العرب أيضاً إمكانية{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات شركات التداول
          </InternalLink>{" "}
          ومراجعة الاختلافات بين شروط الحسابات،
          بالإضافة إلى دليل{" "}
          <InternalLink href={LINKS.chooseBroker}>
            كيفية اختيار أفضل وسيط فوركس
          </InternalLink>
          .
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
          <PanelHeader title="خلاصة بروكر العرب">
            <ShieldCheck
              size={23}
              className="shrink-0 text-[#b8d8ff]"
            />
          </PanelHeader>

          <div className="p-3.5 sm:p-5">
            <div className="text-[13px] font-black leading-7 text-[#102747] sm:text-[16px]">
              الرافعة المالية أداة لتحديد الهامش،
              وليست وسيلة لضمان الأرباح.
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              تكمن المخاطر الأساسية في حجم
              الصفقات المفتوحة مقارنة بحقوق
              ملكية الحساب. وكلما ارتفع التعرض
              الفعلي للسوق، ازدادت حساسية رأس
              المال للتحركات السعرية والخسائر.
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              يساعد فهم الرافعة والهامش وحجم
              العقود وإدارة المخاطر على اتخاذ
              قرارات أكثر وعياً، دون الانجراف
              وراء إمكانية فتح صفقات كبيرة
              باستخدام رأس مال محدود.
            </div>

            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="flex items-start gap-2">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#14876b]"
                />

                <div className="text-[12px] font-bold leading-7 text-emerald-900 sm:text-[13px]">
                  المحافظة على رأس المال وفهم
                  الخسارة المحتملة أهم من البحث
                  عن أعلى رافعة مالية متاحة.
                </div>
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة حول الرافعة المالية"
        title="الأسئلة الشائعة حول مخاطر الرافعة المالية المرتفعة"
      >
        <div className="space-y-3">
          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <ShieldAlert
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>تحذير المخاطر: </strong>

            ينطوي تداول الفوركس وعقود الفروقات
            باستخدام الرافعة المالية على مخاطر
            مرتفعة، وقد يؤدي إلى خسارة جزء كبير
            من رأس المال أو كامله. جميع الأمثلة
            الحسابية الواردة في هذا المقال
            افتراضية ولأغراض تعليمية، ولا تمثل
            توصية استثمارية أو ضماناً لنتائج
            التداول المستقبلية.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */