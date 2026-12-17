import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  Wallet,
  Calculator,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Building2,
  Star,
  Info,
  Layers3,
  Monitor,
  CircleDollarSign,
  BookOpen,
  Gauge,
  LockKeyhole,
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
   BROKER ALARAB
   FOREX ACCOUNT BALANCE VS FREE MARGIN
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-balance-vs-free-margin";

const HERO_IMAGE =
  "/articles/forex-balance-vs-free-margin.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const ARTICLE = {
  title:
    "الفرق بين الرصيد والهامش المتاح في الفوركس",

  seoTitle:
    "الفرق بين الرصيد والهامش المتاح في الفوركس",

  shortTitle:
    "الرصيد والهامش المتاح في الفوركس",

  titleMain:
    "الفرق بين الرصيد",

  titleHighlight:
    "والهامش المتاح في الفوركس",

  description:
    "تعرف على الفرق بين رصيد حساب الفوركس وحقوق الملكية والهامش المستخدم والمتاح، وكيفية حساب مستوى الهامش وتأثير الأرباح والخسائر على حساب التداول.",

  subcategory: CATEGORY,

  articleType:
    "دليل حسابات الفوركس وإدارة الهامش",

  breadcrumb:
    "الرصيد والهامش المتاح",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "الفرق بين رصيد حساب تداول الفوركس وحقوق الملكية والهامش المستخدم والهامش المتاح ومستوى الهامش",

  heroCaption:
    "يعكس رصيد الحساب نتائج المعاملات المسجلة، بينما يتغير الهامش المتاح تبعاً لحقوق الملكية ومتطلبات الهامش الخاصة بالصفقات.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/brokers",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  marginCalculator:
    "/tools/margin-calculator",

  leverageCalculator:
    "/tools/leverage-calculator",

  profitCalculator:
    "/tools/profit-calculator",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  platforms:
    "/articles/mt4-vs-mt5",

  standardVsRaw:
    "/articles/standard-vs-raw-spread",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  withdrawal:
    "/articles/how-to-withdraw-money-from-trading-account",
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
    "رصيد حساب التداول",
    "الهامش المتاح",
    "الهامش المستخدم",
    "حقوق الملكية",
    "مستوى الهامش",
    "تداول الفوركس",
  ],

  keywords: [
    "الفرق بين الرصيد والهامش المتاح في الفوركس",
    "الفرق بين رصيد الحساب والهامش المتاح",
    "ما هو الهامش المتاح في الفوركس",
    "ما هو الهامش المستخدم",
    "الهامش الحر في التداول",
    "كيفية حساب الهامش المتاح",
    "كيفية حساب مستوى الهامش",
    "الفرق بين Balance وEquity",
    "الفرق بين Equity وFree Margin",
    "حقوق الملكية في الفوركس",
    "الهامش المحجوز في التداول",
    "ما معنى Margin Level",
    "ماذا يحدث عندما يصبح الهامش المتاح صفرا",
    "نداء الهامش في الفوركس",
    "الإغلاق الإجباري للصفقات",
    "الهامش المتاح للسحب",
    "Free Margin Forex",
    "Account Balance",
    "Equity in Forex",
    "Used Margin",
    "Margin Call",
    "Stop Out",
  ],

  about: [
    {
      "@type": "Thing",
      name: "رصيد حساب الفوركس",
    },
    {
      "@type": "Thing",
      name: "حقوق الملكية في حساب التداول",
    },
    {
      "@type": "Thing",
      name: "الهامش المتاح",
    },
    {
      "@type": "Thing",
      name: "الهامش المستخدم",
    },
    {
      "@type": "Thing",
      name: "مستوى الهامش",
    },
    {
      "@type": "Thing",
      name: "إدارة مخاطر الفوركس",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "balance-vs-free-margin",
    label: "الفرق بين الرصيد والهامش المتاح في الفوركس",
  },
  {
    id: "account-balance",
    label: "ما هو رصيد حساب التداول Balance؟",
  },
  {
    id: "account-equity",
    label: "ما هي حقوق الملكية Equity؟",
  },
  {
    id: "used-vs-free-margin",
    label: "الفرق بين الهامش المستخدم والهامش المتاح",
  },
  {
    id: "margin-level",
    label: "ما هو مستوى الهامش وكيف يتم حسابه؟",
  },
  {
    id: "practical-examples",
    label: "أمثلة عملية على تغير الرصيد والهامش",
  },
  {
    id: "zero-free-margin",
    label: "ماذا يحدث عندما يصل الهامش المتاح إلى الصفر؟",
  },
  {
    id: "margin-management",
    label: "إدارة الهامش واختيار حساب التداول",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",

    nameEn: "Exness",

    aliases: ["exness"],

    platforms: "MT4 / MT5",

    accounts: "Standard / Professional",

    description:
      "توفر إكسنس مجموعة من الحسابات القياسية والاحترافية، مع إمكانية متابعة الرصيد وحقوق الملكية والهامش من منصات التداول المتاحة.",

  },
  {
    name: "إيكويتي",

    nameEn: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],

    platforms: "MT4 / MT5",

    accounts: "Standard / Premier",

    description:
      "توفر إيكويتي خيارات حسابات تداول مختلفة ومنصات MetaTrader، وتخضع متطلبات الهامش والرافعة المالية للكيان ونوع الحساب والأداة المالية.",
  },
  {
    name: "ألتيما ماركتس",

    nameEn: "Ultima Markets",

    aliases: [
      "ultima",
      "ultimamarkets",
      "ultima-markets",
    ],

    platforms: "MT4 / MT5",

    accounts: "Standard / ECN",

    description:
      "تقدم Ultima Markets حسابات Standard وECN ضمن خياراتها المتاحة، مع اختلاف شروط التداول والهامش وفق مواصفات الحساب والأداة المالية.",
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
  platforms: string;
  accounts: string;
  description: string;
};

/* =========================================================
   BROKER DATA HELPERS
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
        "Balance margin AR broker query:",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
      const broker = brokers.find((broker) => {
        const slug =
          normalizeName(broker.slug);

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
            nameEn ===
              normalizeName(item.nameEn) ||
            name ===
              normalizeName(item.nameEn)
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

        platforms: item.platforms,

        accounts: item.accounts,

        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Balance margin AR broker data:",
      error
    );

    return [];
  }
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
      className="font-bold !text-[#176ac8] !no-underline hover:underline"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  icon,
  children,
  footer,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1 text-[13px] font-black leading-6 !text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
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
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        {title}
      </div>

      <div className="mt-2 text-[12px] leading-6 text-amber-900 sm:text-[13px] sm:leading-7">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

type TableRow = {
  label: string;
  values: ReactNode[];
};

function CompactTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: TableRow[];
}) {
  const firstWidth =
    headers.length === 4 ? 31 : 34;

  const otherWidth =
    (100 - firstWidth) / (headers.length - 1);

  return (
    <div
      dir="rtl"
      className="w-full overflow-hidden"
    >
      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
        <colgroup>
          <col
            style={{
              width: `${firstWidth}%`,
            }}
          />

          {headers.slice(1).map((_, index) => (
            <col
              key={index}
              style={{
                width: `${otherWidth}%`,
              }}
            />
          ))}
        </colgroup>

        <thead>
          <tr className="bg-[#edf3f9]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words border-b border-[#dce6ef] px-1.5 py-2.5 text-center text-[10px] font-black leading-5 text-[#102747] sm:px-3 sm:py-3 sm:text-[12px]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f8fafc]"
              }
            >
              <th
                scope="row"
                className="break-words border-b border-slate-100 px-1.5 py-2.5 text-right text-[10px] font-black leading-5 text-[#102747] sm:px-3 sm:py-3 sm:text-[13px]"
              >
                {row.label}
              </th>

              {row.values.map((value, i) => (
                <td
                  key={i}
                  className="break-words border-b border-slate-100 px-1 py-2.5 text-center text-[11px] leading-5 text-slate-600 sm:px-3 sm:py-3 sm:text-[12px] sm:leading-6"
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================================================
   ACCOUNT METRICS OVERVIEW
========================================================= */

const accountMetrics = [
  {
    title: "رصيد الحساب",

    term: "Balance",

    description:
      "المبلغ المسجل دون احتساب نتائج الصفقات المفتوحة.",

    icon: Wallet,

    color: "text-[#176ac8]",

    background: "bg-blue-50",

    border: "border-blue-200",
  },
  {
    title: "حقوق الملكية",

    term: "Equity",

    description:
      "صافي قيمة الحساب بعد احتساب الأرباح والخسائر العائمة.",

    icon: CircleDollarSign,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },
  {
    title: "الهامش المستخدم",

    term: "Used Margin",

    description:
      "المبلغ المطلوب لتغطية الصفقات والأوامر بحسب شروط الحساب.",

    icon: LockKeyhole,

    color: "text-amber-700",

    background: "bg-amber-50",

    border: "border-amber-200",
  },
  {
    title: "الهامش المتاح",

    term: "Free Margin",

    description:
      "الجزء غير المستخدم من حقوق الملكية وفق متطلبات الهامش.",

    icon: Layers3,

    color: "text-[#176ac8]",

    background: "bg-blue-50",

    border: "border-blue-200",
  },
  {
    title: "الربح والخسارة",

    term: "Floating P/L",

    description:
      "النتيجة المتغيرة للصفقات المفتوحة قبل إغلاقها.",

    icon: BarChart3,

    color: "text-slate-700",

    background: "bg-slate-50",

    border: "border-slate-200",
  },
  {
    title: "مستوى الهامش",

    term: "Margin Level",

    description:
      "نسبة حقوق الملكية إلى الهامش المستخدم.",

    icon: Gauge,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },
];

function AccountMetricsOverview() {
  return (
    <Panel
      title="أهم البيانات المالية في حساب الفوركس"
      icon={<Monitor size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {accountMetrics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.term}
              className={`min-w-0 rounded-xl border p-3 sm:p-4 ${item.background} ${item.border}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={22}
                  className={`shrink-0 ${item.color}`}
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-1.5 text-right text-[10px] font-bold sm:text-[12px] ${item.color}`}
              >
                {item.term}
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   ACCOUNT DASHBOARD EXAMPLE
========================================================= */

function AccountDashboard() {
  const metrics = [
    {
      label: "رصيد الحساب",

      term: "Balance",

      value: "$1,000",

      color: "!text-white",
    },
    {
      label: "حقوق الملكية",

      term: "Equity",

      value: "$900",

      color: "!text-white",
    },
    {
      label: "الهامش المستخدم",

      term: "Margin",

      value: "$200",

      color: "text-[#e8bd64]",
    },
    {
      label: "الهامش المتاح",

      term: "Free Margin",

      value: "$700",

      color: "text-emerald-400",
    },
    {
      label: "الخسارة العائمة",

      term: "Floating P/L",

      value: "-$100",

      color: "text-red-400",
    },
    {
      label: "مستوى الهامش",

      term: "Margin Level",

      value: "450%",

      color: "text-emerald-400",
    },
  ];

  return (
    <Panel
      title="مثال توضيحي لبيانات حساب تداول الفوركس"
      icon={<Monitor size={25} />}
      footer="محاكاة تعليمية لبيانات حساب تداول، وليست صورة لمنصة فعلية. يفترض المثال عدم وجود رصيد ائتماني أو تعديلات مالية إضافية."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-[#294361] bg-[#102747]">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-3 sm:px-4">
            <div className="flex items-center gap-2 text-[12px] font-black !text-white sm:text-[14px]">
              <Monitor
                size={21}
                className="shrink-0 text-[#e8bd64]"
              />

              بيانات حساب التداول
            </div>

            <span
              dir="ltr"
              className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold !text-slate-200"
            >
              USD
            </span>
          </div>

          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
            {metrics.map((item) => (
              <div
                key={item.term}
                className="min-w-0 bg-[#102747] p-3 text-center sm:p-5"
              >
                <div className="text-[11px] font-black leading-5 !text-slate-200 sm:text-[13px]">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-[9px] !text-slate-400 sm:text-[11px]"
                >
                  {item.term}
                </div>

                <div
                  dir="ltr"
                  className={`mt-2 text-[25px] font-black leading-none sm:text-[32px] ${item.color}`}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FORMULA BOX
========================================================= */

function FormulaBox({
  title,
  formulaAr,
  formulaEn,
  example,
}: {
  title: string;
  formulaAr: string;
  formulaEn: string;
  example?: string;
}) {
  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3.5 text-center sm:p-5">
      <div className="flex items-center justify-center gap-2 text-[12px] font-black text-[#102747] sm:text-[15px]">
        <Calculator
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        {title}
      </div>

      <div className="mt-3 text-[12px] font-black leading-6 text-[#176ac8] sm:text-[17px]">
        {formulaAr}
      </div>

      <div
        dir="ltr"
        className="mt-1.5 break-words text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]"
      >
        {formulaEn}
      </div>

      {example && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg border border-[#dce6ef] bg-white px-2 py-3 text-[20px] font-black leading-7 text-[#102747] sm:text-[27px]"
        >
          {example}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   BALANCE AND EQUITY EXAMPLE
========================================================= */

function BalanceEquityExample() {
  return (
    <Panel
      title="تأثير الصفقة المفتوحة والمغلقة على الرصيد"
      icon={<ArrowLeftRight size={25} />}
      footer="يفترض المثال ربحاً عائماً قدره 100 دولار، ثم إغلاق الصفقة على الربح نفسه، دون رسوم إضافية."
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-blue-200 bg-white p-3 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#176ac8] sm:text-[15px]">
            قبل إغلاق الصفقة
          </div>

          <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
            رصيد الحساب
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[27px] font-black text-[#102747] sm:text-[36px]"
          >
            $1,000
          </div>

          <div className="mt-3 rounded-lg bg-emerald-50 px-2 py-2 text-[11px] font-black text-[#14876b] sm:text-[13px]">
            ربح عائم{" "}
            <span dir="ltr">+$100</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-white p-3 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#14876b] sm:text-[15px]">
            بعد إغلاق الصفقة
          </div>

          <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
            رصيد الحساب
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[27px] font-black text-[#14876b] sm:text-[36px]"
          >
            $1,100
          </div>

          <div className="mt-3 rounded-lg bg-emerald-50 px-2 py-2 text-[11px] font-black text-[#14876b] sm:text-[13px]">
            ربح محقق{" "}
            <span dir="ltr">+$100</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN ALLOCATION DIAGRAM
========================================================= */

function MarginAllocation() {
  return (
    <Panel
      title="كيف يتم توزيع حقوق الملكية داخل حساب التداول؟"
      icon={<Layers3 size={25} />}
      footer="مثال افتراضي لحقوق ملكية بقيمة 1,000 دولار وهامش مستخدم بقيمة 200 دولار."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-5">
        <div className="rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-5">
          <div className="text-center">
            <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
              إجمالي حقوق الملكية
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[32px] font-black text-[#102747] sm:text-[42px]"
            >
              $1,000
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 flex h-11 overflow-hidden rounded-lg sm:h-14"
          >
            <div className="flex h-full w-1/5 items-center justify-center bg-[#d79b31] text-[11px] font-black !text-white sm:text-[14px]">
              20%
            </div>

            <div className="flex h-full w-4/5 items-center justify-center bg-[#14876b] text-[13px] font-black !text-white sm:text-[16px]">
              80%
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-3 grid grid-cols-2 gap-3"
          >
            <div
              dir="rtl"
              className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-center"
            >
              <div className="text-[10px] font-black text-amber-800 sm:text-[13px]">
                الهامش المستخدم
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[24px] font-black text-amber-700 sm:text-[30px]"
              >
                $200
              </div>
            </div>

            <div
              dir="rtl"
              className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center"
            >
              <div className="text-[10px] font-black text-[#14876b] sm:text-[13px]">
                الهامش المتاح
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[24px] font-black text-[#14876b] sm:text-[30px]"
              >
                $800
              </div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGE AND MARGIN EXAMPLE
========================================================= */

function LeverageMarginComparison() {
  return (
    <Panel
      title="تأثير الرافعة المالية على الهامش المطلوب"
      icon={<Calculator size={25} />}
      footer="مثال لصفقة قيمتها الاسمية 10,000 دولار، مع افتراض ثبات القيمة الاسمية واستخدام طريقة الحساب المبسطة للهامش."
    >
      <CompactTable
        headers={[
          "الرافعة المالية",
          "قيمة الصفقة",
          "الهامش المطلوب",
        ]}
        rows={[
          {
            label: "1:10",

            values: [
              "$10,000",
              "$1,000",
            ],
          },
          {
            label: "1:20",

            values: [
              "$10,000",
              "$500",
            ],
          },
          {
            label: "1:50",

            values: [
              "$10,000",
              "$200",
            ],
          },
          {
            label: "1:100",

            values: [
              "$10,000",
              "$100",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   MARGIN LEVEL EXAMPLE
========================================================= */

const marginLevelScenarios = [
  {
    equity: "$1,000",

    margin: "$200",

    level: "500%",

    width: "100%",

    color: "bg-[#14876b]",
  },
  {
    equity: "$600",

    margin: "$200",

    level: "300%",

    width: "60%",

    color: "bg-[#176ac8]",
  },
  {
    equity: "$300",

    margin: "$200",

    level: "150%",

    width: "30%",

    color: "bg-[#d79b31]",
  },
  {
    equity: "$200",

    margin: "$200",

    level: "100%",

    width: "20%",

    color: "bg-red-500",
  },
];

function MarginLevelExample() {
  return (
    <Panel
      title="تأثير انخفاض حقوق الملكية على مستوى الهامش"
      icon={<Gauge size={25} />}
      footer="هذه المستويات أمثلة حسابية وليست حدوداً موحدة للأمان أو نداء الهامش. تختلف مستويات الإغلاق الإجباري حسب شروط الحساب والوسيط."
    >
      <div className="space-y-3 bg-[#f3f7fb] p-3 sm:space-y-4 sm:p-5">
        {marginLevelScenarios.map((item) => (
          <div
            key={item.level}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="mb-2.5 grid grid-cols-3 items-center gap-2">
              <div>
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  حقوق الملكية
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[15px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.equity}
                </div>
              </div>

              <div className="text-center">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  الهامش المستخدم
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[15px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.margin}
                </div>
              </div>

              <div className="text-left">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  مستوى الهامش
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[20px] font-black text-[#102747] sm:text-[25px]"
                >
                  {item.level}
                </div>
              </div>
            </div>

            <div
              dir="ltr"
              className="h-2.5 overflow-hidden rounded-full bg-slate-100 sm:h-3"
            >
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS SCENARIOS
========================================================= */

function AccountScenarios() {
  return (
    <Panel
      title="مقارنة حالة الحساب قبل وبعد فتح صفقة"
      icon={<BarChart3 size={25} />}
      footer="أمثلة افتراضية لحساب بالدولار الأمريكي، دون أرصدة ائتمانية أو رسوم إضافية، ومع افتراض ثبات الهامش المطلوب عند 200 دولار للصفقة المفتوحة."
    >
      <CompactTable
        headers={[
          "بيانات الحساب",
          "دون صفقات",
          "صفقة رابحة",
          "صفقة خاسرة",
        ]}
        rows={[
          {
            label: "الرصيد",

            values: [
              "$1,000",
              "$1,000",
              "$1,000",
            ],
          },
          {
            label: "الربح / الخسارة",

            values: [
              "$0",

              <b
                key="profit"
                dir="ltr"
                className="text-[#14876b]"
              >
                +$100
              </b>,

              <b
                key="loss"
                dir="ltr"
                className="text-red-600"
              >
                -$200
              </b>,
            ],
          },
          {
            label: "حقوق الملكية",

            values: [
              "$1,000",
              "$1,100",
              "$800",
            ],
          },
          {
            label: "الهامش المستخدم",

            values: [
              "$0",
              "$200",
              "$200",
            ],
          },
          {
            label: "الهامش المتاح",

            values: [
              <b
                key="a"
                dir="ltr"
                className="text-[#176ac8]"
              >
                $1,000
              </b>,

              <b
                key="b"
                dir="ltr"
                className="text-[#14876b]"
              >
                $900
              </b>,

              <b
                key="c"
                dir="ltr"
                className="text-red-600"
              >
                $600
              </b>,
            ],
          },
          {
            label: "مستوى الهامش",

            values: [
              "—",
              "550%",
              "400%",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS AFTER CLOSING
========================================================= */

function ClosedTradeComparison() {
  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-4">
      <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[12px] font-black text-[#14876b] sm:text-[15px]">
          <TrendingUp
            size={21}
            className="shrink-0"
          />

          إغلاق صفقة رابحة
        </div>

        <div className="mt-3 text-center">
          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            الرصيد الجديد
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-[#14876b] sm:text-[36px]"
          >
            $1,100
          </div>
        </div>

        <div className="mt-3 space-y-2 border-t border-emerald-200 pt-2.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
          <div className="flex items-center justify-between gap-1">
            <span>حقوق الملكية</span>

            <b dir="ltr">$1,100</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>الهامش المستخدم</span>

            <b dir="ltr">$0</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>الهامش المتاح</span>

            <b
              dir="ltr"
              className="text-[#14876b]"
            >
              $1,100
            </b>
          </div>
        </div>
      </div>

      <div className="min-w-0 rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[12px] font-black text-red-600 sm:text-[15px]">
          <TrendingDown
            size={21}
            className="shrink-0"
          />

          إغلاق صفقة خاسرة
        </div>

        <div className="mt-3 text-center">
          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            الرصيد الجديد
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-red-600 sm:text-[36px]"
          >
            $800
          </div>
        </div>

        <div className="mt-3 space-y-2 border-t border-red-200 pt-2.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
          <div className="flex items-center justify-between gap-1">
            <span>حقوق الملكية</span>

            <b dir="ltr">$800</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>الهامش المستخدم</span>

            <b dir="ltr">$0</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>الهامش المتاح</span>

            <b
              dir="ltr"
              className="text-red-600"
            >
              $800
            </b>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ZERO FREE MARGIN EXAMPLE
========================================================= */

function ZeroMarginExample() {
  return (
    <Panel
      title="مثال على استنفاد الهامش المتاح"
      icon={<AlertTriangle size={25} />}
      footer="يفترض المثال استمرار الصفقة مفتوحة وعدم تطبيق إغلاق إجباري عند مستوى أعلى. الحد الفعلي للإغلاق يعتمد على شروط الوسيط والتنظيم المطبق."
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-4 sm:gap-3 sm:p-4">
        {[
          {
            label: "الرصيد",
            value: "$1,000",
            color: "text-[#102747]",
          },
          {
            label: "الخسارة العائمة",
            value: "-$800",
            color: "text-red-600",
          },
          {
            label: "حقوق الملكية",
            value: "$200",
            color: "text-amber-700",
          },
          {
            label: "الهامش المتاح",
            value: "$0",
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[24px] font-black sm:text-[28px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 border-t border-slate-200">
        <div className="border-l border-slate-200 p-3 text-center sm:p-4">
          <div className="text-[11px] text-slate-500">
            الهامش المستخدم
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[22px] font-black text-[#102747] sm:text-[28px]"
          >
            $200
          </div>
        </div>

        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] text-slate-500">
            مستوى الهامش
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[22px] font-black text-red-600 sm:text-[28px]"
          >
            100%
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN CALL AND STOP OUT
========================================================= */

function MarginCallComparison() {
  return (
    <Panel
      title="الفرق بين Margin Call وStop Out"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-4">
        <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle
              size={22}
              className="shrink-0 text-amber-700"
            />

            <span
              dir="ltr"
              className="text-[14px] font-black text-amber-800 sm:text-[18px]"
            >
              Margin Call
            </span>
          </div>

          <div className="mt-2 text-[12px] font-black text-[#102747] sm:text-[14px]">
            نداء الهامش
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
            حالة تحذيرية أو قيود تفرض
            عند انخفاض مستوى الهامش
            إلى حد تحدده شروط الحساب.
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <Layers3
              size={22}
              className="shrink-0 text-red-600"
            />

            <span
              dir="ltr"
              className="text-[14px] font-black text-red-600 sm:text-[18px]"
            >
              Stop Out
            </span>
          </div>

          <div className="mt-2 text-[12px] font-black text-[#102747] sm:text-[14px]">
            الإغلاق الإجباري
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
            إغلاق صفقة أو أكثر آلياً
            وفق آلية الإغلاق ومستوى
            الهامش المطبق لدى الوسيط.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN MANAGEMENT CHECKLIST
========================================================= */

const managementTips = [
  {
    title: "احسب الهامش قبل فتح الصفقة",

    description:
      "راجع القيمة الاسمية للصفقة ومتطلبات الهامش وفق مواصفات الأداة.",

    icon: Calculator,
  },
  {
    title: "راقب حقوق الملكية",

    description:
      "تابع تأثير الصفقات المفتوحة بدلاً من الاكتفاء بالنظر إلى الرصيد.",

    icon: Wallet,
  },
  {
    title: "تجنب استنفاد الهامش المتاح",

    description:
      "اترك مساحة كافية لمراعاة تقلبات الأسعار وتغير متطلبات الهامش.",

    icon: ShieldCheck,
  },
  {
    title: "راجع شروط الإغلاق الإجباري",

    description:
      "تعرف على مستويات Margin Call وStop Out الخاصة بحسابك.",

    icon: Gauge,
  },
];

function MarginManagementTips() {
  return (
    <Panel
      title="أساسيات إدارة الهامش في حساب التداول"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {managementTips.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   MARGIN CALCULATOR CTA
========================================================= */

function MarginCalculatorCTA() {
  return (
    <div className="!my-5 rounded-2xl bg-[#102747] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <Calculator
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[14px] font-black leading-6 !text-white sm:text-[17px]">
          احسب الهامش المطلوب قبل فتح الصفقة
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
        استخدم أدوات بروكر العرب للتعرف
        على الهامش التقريبي المطلوب
        وعلاقته بحجم الصفقة والرافعة
        المالية قبل اتخاذ قرار التداول.
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.marginCalculator}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          حاسبة الهامش

          <ArrowLeft
            size={14}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.leverageCalculator}
          className="!flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/10 sm:text-[13px]"
        >
          حاسبة الرافعة
        </Link>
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
    <div className="flex h-[76px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[92px]">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayNameEn} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[220px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-lg font-black text-[#102747]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   COMMERCIAL BROKER PLACEMENT
========================================================= */

function SelectedBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return (
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
        <InternalLink href={LINKS.brokers}>
          استعرض شركات الفوركس وحسابات التداول
        </InternalLink>
      </div>
    );
  }

  return (
    <Panel
      title="شركات توفر خيارات متنوعة لحسابات الفوركس"
      icon={<Building2 size={25} />}
      footer="الشركات مختارة مع مراعاة اعتبارات تجارية، وقد يحصل بروكر العرب على مقابل عن بعض الإحالات. تختلف المنصات والحسابات ومتطلبات الهامش حسب الكيان القانوني وبلد الإقامة."
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 lg:grid-cols-3">

        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 lg:flex-col lg:gap-1">
              <div className="w-[53%] min-w-0 shrink-0 lg:w-full">
                <BrokerLogo broker={broker} />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div className="text-[10px] text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <Star
                    size={19}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[27px] font-black leading-none text-[#102747]"
                  >
                    {formatRating(broker.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 rounded-lg bg-[#102747] px-2 py-2 text-center">
              <div
                dir="ltr"
                className="text-[12px] font-black !text-white"
              >
                {broker.platforms}
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-2 text-center text-[11px] font-black leading-5 text-[#14876b]"
            >
              {broker.accounts}
            </div>

            <div className="mt-2.5 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-1.5 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
              >
                تقييم الشركة

                <ArrowLeft
                  size={13}
                  className="shrink-0"
                />
              </Link>

              {hasValidReferral(broker) ? (
                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`فتح حساب مع ${broker.displayName}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-1.5 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-[#10735b]"
                >
                  فتح حساب

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />
                </a>
              ) : (
                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-1 text-center text-[10px] font-bold text-slate-500">
                  الرابط غير متاح
                </span>
              )}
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
      title:
        "مخاطر التداول بالرافعة المالية العالية",

      href: LINKS.leverageRisk,

      icon: AlertTriangle,
    },
    {
      title:
        "كم تحتاج من المال لبدء تداول الفوركس؟",

      href: LINKS.startingCapital,

      icon: Wallet,
    },
    {
      title:
        "الفرق بين MT4 وMT5",

      href: LINKS.platforms,

      icon: Monitor,
    },
    {
      title:
        "كيف تحمي شركات التداول أموال العملاء؟",

      href: LINKS.clientFunds,

      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="أدلة مرتبطة بإدارة حساب الفوركس"
      icon={<BookOpen size={24} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="group !flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <Icon size={19} />
              </div>

              <span className="min-w-0 flex-1 text-[11px] font-black leading-5 !text-[#102747] sm:text-[13px]">
                {article.title}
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
   TECHNICAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "MetaTrader 5 – بيانات حساب التداول",

      description:
        "التعريفات والمعادلات الخاصة برصيد الحساب وحقوق الملكية والهامش المتاح ومستوى الهامش.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
    },
    {
      name:
        "MetaTrader 5 – حساب الهامش",

      description:
        "شرح آليات حساب الهامش ومتطلبات الضمان لأدوات الفوركس والأدوات المالية الأخرى.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading_advanced/margin_forex",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        مراجع فنية
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما الفرق بين الرصيد والهامش المتاح في الفوركس؟",

    answer:
      "رصيد الحساب هو المبلغ المسجل في حساب التداول بعد احتساب الإيداعات والسحوبات ونتائج المعاملات المحققة، دون الأرباح والخسائر العائمة. أما الهامش المتاح فهو المبلغ الناتج عادة عن طرح الهامش المستخدم من حقوق الملكية، وفق قواعد الحساب.",
  },
  {
    question:
      "كيف يتم حساب الهامش المتاح في الفوركس؟",

    answer:
      "يتم حساب الهامش المتاح عادة بطرح الهامش المستخدم من حقوق الملكية. فإذا بلغت حقوق الملكية 1,000 دولار وكان الهامش المستخدم 200 دولار، فإن الهامش المتاح يساوي 800 دولار، بافتراض تطبيق طريقة الحساب المعتادة.",
  },
  {
    question:
      "لماذا يكون الهامش المتاح أقل من رصيد الحساب؟",

    answer:
      "قد يكون الهامش المتاح أقل من الرصيد بسبب وجود هامش محجوز لتغطية الصفقات أو الأوامر، أو خسائر عائمة تؤدي إلى انخفاض حقوق الملكية. وقد يكون أعلى من الرصيد إذا كانت الأرباح العائمة المؤهلة تتجاوز الهامش المستخدم.",
  },
  {
    question:
      "هل الهامش المتاح هو المبلغ الذي يمكن سحبه؟",

    answer:
      "ليس بالضرورة. يوضح الهامش المتاح القدرة المالية غير المستخدمة لتغطية متطلبات التداول، بينما يخضع المبلغ القابل للسحب لشروط الوسيط والصفقات المفتوحة والأرباح المحققة والرصيد الائتماني ومتطلبات الهامش وأي قيود أخرى.",
  },
  {
    question:
      "ماذا يحدث إذا وصل الهامش المتاح إلى الصفر؟",

    answer:
      "يعني وصول الهامش المتاح إلى الصفر، وفق طريقة الحساب المعتادة، أن حقوق الملكية تساوي الهامش المستخدم. وقد يرفض الوسيط فتح صفقات إضافية تتطلب هامشاً جديداً. ولا يعني ذلك بالضرورة إغلاق الصفقات فوراً، لأن الإغلاق يعتمد على مستوى Stop Out وشروط الحساب.",
  },
  {
    question:
      "هل يمكن أن يصبح الهامش المتاح سالباً؟",

    answer:
      "نعم. قد يصبح الهامش المتاح سالباً إذا انخفضت حقوق الملكية إلى أقل من الهامش المستخدم واستمرت الصفقات مفتوحة وفق شروط الحساب. وقد تفرض الشركة قيوداً أو تطبق الإغلاق الإجباري عند بلوغ الحد المحدد لذلك.",
  },
  {
    question:
      "هل يعود الهامش المستخدم إلى الحساب بعد إغلاق الصفقة؟",

    answer:
      "عند إغلاق الصفقة يتحرر الهامش المخصص لها، وفق متطلبات الهامش المتبقية. لكن رصيد الحساب يتغير أيضاً بنتيجة الصفقة المحققة والرسوم المرتبطة بها، ولذلك لا يعني تحرير الهامش استرداد خسائر التداول.",
  },
  {
    question:
      "ما هو مستوى الهامش الآمن في الفوركس؟",

    answer:
      "لا توجد نسبة موحدة تضمن أمان حساب التداول. يعتمد مستوى المخاطر على قيمة الصفقات والرافعة المالية والتقلبات والسيولة ومسافة وقف الخسارة ومتطلبات الهامش. وتعبر حدود Margin Call وStop Out عن شروط الوسيط، وليس عن مستوى مخاطرة مناسب لجميع المتداولين.",
  },
];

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

export default async function ForexBalanceMarginPage() {
  const brokers =
    await getSelectedBrokers();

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
            عند فتح حساب تداول الفوركس
            واستخدام منصات مثل MetaTrader
            4 أو MetaTrader 5، تظهر
            مجموعة من البيانات المالية
            أسفل منصة التداول، من بينها
            رصيد الحساب وحقوق الملكية
            والهامش المستخدم والهامش
            المتاح ومستوى الهامش.
          </Paragraph>

          <Paragraph>
            وقد يلاحظ المتداول أن رصيد
            حسابه يبقى ثابتاً، بينما
            تتغير قيمة حقوق الملكية
            والهامش المتاح بصورة مستمرة
            مع تحركات أسعار الصفقات
            المفتوحة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب
            نشرح{" "}
            <Strong>
              الفرق بين الرصيد والهامش المتاح في الفوركس
            </Strong>
            ، وكيفية حساب كل منهما،
            وتأثير الأرباح والخسائر
            على الحساب، وماذا يحدث
            عندما ينخفض الهامش المتاح
            إلى الصفر.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="balance-vs-free-margin"
        eyebrow="بيانات حساب الفوركس"
        title="الفرق بين الرصيد والهامش المتاح في الفوركس"
      >
        <Paragraph>
          يمثل رصيد الحساب المبلغ المالي
          المسجل في حساب التداول دون
          احتساب الأرباح والخسائر
          العائمة للصفقات المفتوحة،
          بينما يمثل الهامش المتاح
          الجزء غير المستخدم من حقوق
          الملكية بعد خصم متطلبات الهامش.
        </Paragraph>

        <AccountMetricsOverview />

        <Paragraph>
          فإذا كان رصيد حسابك 1,000
          دولار وفتحت صفقة تتطلب
          هامشاً قدره 200 دولار،
          فإن الهامش المتاح يصبح
          800 دولار، بافتراض عدم
          وجود أرباح أو خسائر عائمة
          أو تعديلات مالية أخرى.
        </Paragraph>

        <AccountDashboard />

        <Paragraph>
          في المثال الموضح، لا يزال
          رصيد الحساب 1,000 دولار،
          لكن وجود خسارة عائمة بقيمة
          100 دولار أدى إلى انخفاض
          حقوق الملكية إلى 900 دولار،
          والهامش المتاح إلى 700 دولار.
        </Paragraph>

        <Note title="الرصيد وحده لا يعكس الوضع المالي الحالي للحساب">
          قد يكون رصيد الحساب مرتفعاً
          رغم وجود خسائر عائمة كبيرة
          أو انخفاض ملحوظ في الهامش
          المتاح. ولذلك تعد متابعة
          حقوق الملكية ومستوى الهامش
          ضرورية عند وجود صفقات مفتوحة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="account-balance"
        eyebrow="Account Balance"
        title="ما هو رصيد حساب التداول Balance؟"
      >
        <Paragraph>
          رصيد الحساب{" "}
          <Strong>Balance</Strong>{" "}
          هو القيمة المالية المسجلة
          في الحساب بعد احتساب
          الإيداعات والسحوبات
          والأرباح والخسائر المحققة
          والرسوم التي يتم تسجيلها
          على الرصيد.
        </Paragraph>

        <Paragraph>
          لا يتغير الرصيد عادة بسبب
          ارتفاع أو انخفاض قيمة
          الصفقة المفتوحة بحد ذاته،
          لأن نتيجتها المالية تظل
          عائمة حتى يتم إغلاقها
          أو تسجيل تسوية محققة.
          وقد تتغير قيمة الرصيد بسبب
          عمليات مالية أو رسوم مسجلة
          أثناء استمرار الصفقات.
        </Paragraph>

        <BalanceEquityExample />

        <Paragraph>
          يوضح المثال أن ربح الصفقة
          المفتوحة لا يضاف بالضرورة
          إلى الرصيد مباشرة، إلا أنه
          يؤثر في حقوق الملكية.
          وعند إغلاق الصفقة وتحقيق
          الربح، تتم إضافته إلى
          رصيد الحساب وفق آلية التسوية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="account-equity"
        eyebrow="Equity"
        title="ما هي حقوق الملكية في حساب الفوركس؟"
      >
        <Paragraph>
          حقوق الملكية، والمعروفة
          باسم{" "}
          <Strong>Equity</Strong>
          ، تعبر عن صافي قيمة حساب
          التداول بعد احتساب نتائج
          الصفقات المفتوحة وأي تعديلات
          مالية أخرى تؤثر في الحساب.
        </Paragraph>

        <FormulaBox
          title="المعادلة المبسطة لحساب حقوق الملكية"
          formulaAr="حقوق الملكية = الرصيد + الربح أو الخسارة العائمة"
          formulaEn="Equity = Balance + Floating P/L"
          example="$1,000 - $100 = $900"
        />

        <Panel
          title="كيف تتغير حقوق الملكية مع حركة السوق؟"
          icon={<BarChart3 size={25} />}
        >
          <CompactTable
            headers={[
              "حالة الحساب",
              "الرصيد",
              "حقوق الملكية",
            ]}
            rows={[
              {
                label: "دون صفقات",

                values: [
                  "$1,000",
                  "$1,000",
                ],
              },
              {
                label: "ربح $250",

                values: [
                  "$1,000",

                  <b
                    key="profit"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $1,250
                  </b>,
                ],
              },
              {
                label: "خسارة $250",

                values: [
                  "$1,000",

                  <b
                    key="loss"
                    dir="ltr"
                    className="text-red-600"
                  >
                    $750
                  </b>,
                ],
              },
            ]}
          />
        </Panel>

        <Paragraph>
          تستخدم حقوق الملكية في
          حساب الهامش المتاح ومستوى
          الهامش، ولذلك تعتبر من أهم
          الأرقام التي يجب متابعتها
          أثناء التداول.
        </Paragraph>

        <Note title="المعادلة السابقة مبسطة">
          قد تدخل الأرصدة الائتمانية
          والعمولات والمبالغ المحجوزة
          أو تعديلات أخرى في حساب
          حقوق الملكية، وفق آلية
          المحاسبة وشروط منصة التداول
          والوسيط.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="used-vs-free-margin"
        eyebrow="Used Margin & Free Margin"
        title="الفرق بين الهامش المستخدم والهامش المتاح"
      >
        <Paragraph>
          الهامش المستخدم{" "}
          <Strong>Used Margin</Strong>{" "}
          هو المبلغ المطلوب لتغطية
          المراكز المالية المفتوحة
          وبعض الأوامر المعلقة، وفق
          متطلبات الهامش المطبقة
          على الأداة والحساب.
        </Paragraph>

        <Paragraph>
          أما الهامش المتاح، أو الهامش
          الحر{" "}
          <Strong>Free Margin</Strong>
          ، فهو المبلغ غير المستخدم
          من حقوق الملكية الذي يؤثر
          في إمكانية فتح صفقات
          إضافية تتطلب هامشاً.
        </Paragraph>

        <FormulaBox
          title="كيفية حساب الهامش المتاح"
          formulaAr="الهامش المتاح = حقوق الملكية − الهامش المستخدم"
          formulaEn="Free Margin = Equity - Used Margin"
          example="$1,000 - $200 = $800"
        />

        <MarginAllocation />

        <SubHeading>
          ما علاقة الرافعة المالية بالهامش المستخدم؟
        </SubHeading>

        <Paragraph>
          تؤثر الرافعة المالية في مقدار
          الهامش المطلوب لفتح صفقة
          معينة. ففي حساب الفوركس
          الذي يعتمد طريقة الهامش
          المرتبطة بالرافعة، يؤدي
          ارتفاع الرافعة إلى انخفاض
          الهامش المطلوب لنفس القيمة
          الاسمية للصفقة.
        </Paragraph>

        <LeverageMarginComparison />

        <Paragraph>
          لكن تغير الهامش المطلوب لا
          يعني أن الخسائر المحتملة
          للصفقة نفسها أصبحت أقل،
          طالما بقي حجم التعرض للسوق
          دون تغيير.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام{" "}
          <InternalLink href={LINKS.marginCalculator}>
            حاسبة الهامش في الفوركس والذهب
          </InternalLink>{" "}
          لتقدير الهامش المطلوب وفق
          حجم الصفقة والسعر والرافعة
          المالية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="margin-level"
        eyebrow="Margin Level"
        title="ما هو مستوى الهامش وكيف يتم حسابه؟"
      >
        <Paragraph>
          مستوى الهامش، المعروف باسم{" "}
          <Strong>Margin Level</Strong>
          ، هو النسبة المئوية لحقوق
          الملكية مقارنة بالهامش
          المستخدم في حساب التداول.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب مستوى الهامش"
          formulaAr="مستوى الهامش = (حقوق الملكية ÷ الهامش المستخدم) × 100"
          formulaEn="Margin Level = (Equity / Used Margin) × 100"
          example="($900 / $200) × 100 = 450%"
        />

        <MarginLevelExample />

        <Paragraph>
          كلما انخفضت حقوق الملكية
          نتيجة الخسائر العائمة،
          انخفض مستوى الهامش إذا
          بقي الهامش المستخدم ثابتاً.
          كما قد يتغير المستوى عند
          فتح أو إغلاق صفقات أو تغير
          متطلبات الهامش.
        </Paragraph>

        <SubHeading>
          ماذا يعني عدم ظهور مستوى الهامش؟
        </SubHeading>

        <Paragraph>
          إذا لم يكن هناك هامش مستخدم،
          فإن معادلة مستوى الهامش
          تتضمن القسمة على صفر.
          لذلك قد تعرض المنصة قيمة
          فارغة أو شرطة أو قيمة
          افتراضية بدلاً من نسبة
          مئوية فعلية قابلة للحساب.
        </Paragraph>

        <WarningBox title="مستوى الهامش المرتفع لا يضمن سلامة الحساب">
          لا توجد نسبة واحدة تضمن
          أمان المتداول من الخسائر.
          فقد يتغير مستوى الهامش
          بسرعة أثناء التقلبات الحادة،
          خاصة مع الصفقات الكبيرة
          والرافعة المالية العالية.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="practical-examples"
        eyebrow="أمثلة حسابية"
        title="أمثلة عملية على تغير الرصيد والهامش المتاح"
      >
        <Paragraph>
          لفهم العلاقة بين الأرقام
          المختلفة في حساب التداول،
          نفترض وجود حساب برصيد
          1,000 دولار، وفتح صفقة
          تتطلب هامشاً قدره 200 دولار.
        </Paragraph>

        <AccountScenarios />

        <SubHeading>
          ماذا يحدث عند إغلاق الصفقة؟
        </SubHeading>

        <Paragraph>
          عند إغلاق الصفقة تتحول
          نتيجتها المالية من ربح
          أو خسارة عائمة إلى نتيجة
          محققة تسجل في الرصيد،
          ويتحرر الهامش المطلوب
          لتغطية الصفقة وفق شروط الحساب.
        </Paragraph>

        <ClosedTradeComparison />

        <Paragraph>
          إذا تم إغلاق الصفقة الرابحة
          عند ربح 100 دولار، يصبح
          الرصيد 1,100 دولار.
          أما إذا تم إغلاق الصفقة
          الخاسرة عند خسارة 200 دولار،
          فيصبح الرصيد 800 دولار.
        </Paragraph>

        <Paragraph>
          وإذا لم تتبق صفقات أو أوامر
          تتطلب هامشاً، ولم توجد
          رسوم أو تعديلات أخرى،
          يتساوى رصيد الحساب مع حقوق
          الملكية والهامش المتاح
          في الحالتين.
        </Paragraph>

        <Note title="الهامش ليس رسماً يتم خصمه بصورة نهائية">
          الهامش المستخدم يمثل مبلغ
          الضمان المطلوب للصفقات،
          وليس عمولة التداول. وعند
          تحرير الهامش بعد إغلاق
          الصفقة، تظل الأرباح والخسائر
          والرسوم المحققة مؤثرة في
          القيمة النهائية للحساب.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="zero-free-margin"
        eyebrow="Margin Call & Stop Out"
        title="ماذا يحدث عندما يصل الهامش المتاح إلى الصفر؟"
      >
        <Paragraph>
          عندما يصل الهامش المتاح
          إلى الصفر، فهذا يعني وفق
          طريقة الحساب المعتادة أن
          حقوق الملكية أصبحت مساوية
          للهامش المستخدم، أي أن
          مستوى الهامش أصبح 100%.
        </Paragraph>

        <ZeroMarginExample />

        <Paragraph>
          في هذه الحالة قد لا يستطيع
          المتداول فتح صفقات إضافية
          تتطلب هامشاً جديداً، ولكن
          الصفقات الحالية لا يتم
          إغلاقها بالضرورة فوراً
          لمجرد وصول الهامش المتاح
          إلى الصفر.
        </Paragraph>

        <MarginCallComparison />

        <Paragraph>
          على سبيل المثال، إذا كان
          مستوى الإغلاق الإجباري
          المحدد للحساب هو 50%،
          وكان الهامش المستخدم
          ثابتاً عند 200 دولار،
          فإن بلوغ حقوق الملكية
          مستوى 100 دولار يعني أن
          مستوى الهامش أصبح 50%.
        </Paragraph>

        <Paragraph>
          هذا مثال حسابي فقط، فقد
          تطبق شركة التداول مستويات
          مختلفة أو تغلق الصفقات
          وفق قواعد أخرى تبعاً
          للترخيص والكيان القانوني
          ونوع الحساب.
        </Paragraph>

        <SubHeading>
          هل يمكن أن يصبح الهامش المتاح سالباً؟
        </SubHeading>

        <Paragraph>
          نعم، قد يصبح الهامش المتاح
          سالباً إذا أصبحت حقوق
          الملكية أقل من قيمة الهامش
          المستخدم واستمرت الصفقات
          مفتوحة. ويعتمد استمرارها
          على شروط الإغلاق الإجباري
          المطبقة.
        </Paragraph>

        <WarningBox title="عدم الخلط بين الهامش السلبي والرصيد السلبي">
          يمكن أن يصبح الهامش المتاح
          سالباً بينما تظل حقوق
          الملكية موجبة. أما الرصيد
          السلبي فهو حالة مالية
          مختلفة قد تنتج عن خسائر
          محققة تتجاوز الأموال المسجلة
          في الحساب.
          راجع دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="margin-management"
        eyebrow="إدارة حساب التداول"
        title="كيفية إدارة الهامش واختيار حساب الفوركس المناسب"
      >
        <Paragraph>
          تبدأ إدارة الهامش بفهم العلاقة
          بين رأس المال والقيمة الاسمية
          للصفقات والرافعة المالية،
          وعدم التعامل مع الحد الأقصى
          للصفقات المسموح بفتحها على
          أنه حجم التداول المناسب.
        </Paragraph>

        <MarginManagementTips />

        <MarginCalculatorCTA />

        <SubHeading>
          شركات تداول توفر خيارات حسابات متعددة
        </SubHeading>

        <Paragraph>
          تختلف متطلبات الهامش وحدود
          الرافعة المالية ومستويات
          الإغلاق الإجباري بين شركات
          الفوركس والكيانات القانونية.
          فيما يلي بعض الشركات التي
          توفر خيارات متعددة لحسابات
          التداول والمنصات.
        </Paragraph>

        <SelectedBrokers brokers={brokers} />

        <Paragraph>
          يمكنك استخدام قسم{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>{" "}
          لمراجعة شروط الحسابات، إلى
          جانب التحقق من التراخيص
          وسياسات حماية الأموال
          والعمولات ومتطلبات الهامش
          قبل فتح حساب حقيقي.
        </Paragraph>

        <SubHeading>
          هل الهامش المتاح هو المبلغ القابل للسحب؟
        </SubHeading>

        <Paragraph>
          لا يعبر الهامش المتاح
          بالضرورة عن المبلغ الذي
          يستطيع العميل سحبه.
          فقد تتضمن حقوق الملكية
          أرباحاً عائمة أو أرصدة
          ائتمانية، وقد يفرض الوسيط
          قيوداً على السحب لحماية
          متطلبات الهامش للصفقات
          المفتوحة.
        </Paragraph>

        <Paragraph>
          لذلك ينبغي التأكد من المبلغ
          المتاح للسحب داخل منطقة
          العميل ومراجعة دليل{" "}
          <InternalLink href={LINKS.withdrawal}>
            كيفية سحب الأموال من حساب التداول
          </InternalLink>{" "}
          قبل إجراء أي عملية سحب.
        </Paragraph>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          يعبر رصيد الحساب عن الأموال
          المسجلة ونتائج المعاملات
          المحققة، بينما تعكس حقوق
          الملكية صافي قيمة الحساب
          بعد احتساب نتائج الصفقات
          المفتوحة.
        </Paragraph>

        <Paragraph>
          أما الهامش المتاح فيوضح
          مقدار الأموال غير المستخدمة
          لتغطية متطلبات الهامش،
          ويعبر مستوى الهامش عن
          نسبة حقوق الملكية إلى
          الهامش المستخدم.
        </Paragraph>

        <Paragraph>
          ويساعد فهم هذه الأرقام
          على تقييم الوضع المالي
          لحساب التداول بصورة أفضل،
          وتجنب الاعتماد على رصيد
          الحساب وحده عند إدارة
          المخاطر والصفقات المفتوحة.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول الرصيد والهامش المتاح في الفوركس"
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

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">
            <div className="text-[13px] font-black leading-6 text-amber-900">
              تنبيه المخاطر
            </div>

            <div className="mt-1 text-[11px] leading-6 text-amber-900 sm:text-[12px]">
              ينطوي تداول الفوركس وعقود
              الفروقات باستخدام الرافعة
              المالية على مخاطر مرتفعة
              وقد يؤدي إلى خسارة كامل
              رأس المال. جميع الأمثلة
              الحسابية الواردة لأغراض
              تعليمية ولا تمثل توصيات
              بفتح صفقات تداول.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}