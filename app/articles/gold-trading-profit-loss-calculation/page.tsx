
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Calculator,
  Coins,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  BarChart3,
  Scale,
  ShieldCheck,
  Monitor,
  ExternalLink,
  Info,
  Layers3,
  BookOpen,
  Wallet,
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

import GoldProfitCalculator from "./GoldProfitCalculator";

/* =========================================================
   BROKER ALARAB
   ARABIC ARTICLE — GOLD PROFIT AND LOSS CALCULATION
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-profit-loss-calculation";

const HERO_IMAGE =
  "/articles/gold-trading-profit-loss-calculation.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "كيفية حساب أرباح وخسائر تداول الذهب",

  seoTitle:
    "كيفية حساب أرباح وخسائر تداول الذهب XAUUSD – حاسبة وأمثلة",

  titleMain:
    "كيفية حساب أرباح وخسائر",

  titleHighlight:
    "تداول الذهب",

  description:
    "تعرف على كيفية حساب أرباح وخسائر تداول الذهب XAUUSD باستخدام حاسبة تفاعلية، مع شرح حجم اللوت وقيمة النقطة وحجم العقد والرافعة المالية وحساب المخاطرة عند وقف الخسارة.",

  subcategory:
    "الأسواق والاقتصاد",

  articleType:
    "دليل حسابات التداول",

  breadcrumb:
    "حساب أرباح وخسائر تداول الذهب",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-07",

  modified:
    "2026-12-07",

  heroAlt:
    "حاسبة أرباح وخسائر تداول الذهب XAUUSD وحساب حجم اللوت وقيمة حركة أسعار الذهب بالدولار الأمريكي",

  heroCaption:
    "دليل عملي لحساب أرباح وخسائر الذهب وقيمة حركة السعر حسب حجم صفقة التداول.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  lowestSpread: "/lowest-spread-brokers",

  bestBrokers: "/best-brokers",

  learnTrading: "/learn-trading",

  licenses: "/licenses",

  marketHours: "/tools/market-hours",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  bestGoldTime:
    "/articles/best-time-to-trade-gold",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  goldDollar:
    "/articles/gold-us-dollar-relationship",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  mt4Mt5:
    "/articles/mt4-vs-mt5",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "MetaTrader 5 – مواصفات الأدوات المالية وحجم العقد",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },
  {
    title:
      "MetaTrader 5 – عمليات التداول وحساب نتائج الصفقات",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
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
    "تداول الذهب",
    "XAUUSD",
    "حاسبة أرباح الذهب",
    "حجم اللوت",
    "قيمة النقطة",
    "إدارة المخاطر",
    "الرافعة المالية",
    "حجم العقد",
  ],

  keywords: [
    "كيفية حساب أرباح تداول الذهب",
    "حساب أرباح وخسائر الذهب",
    "حاسبة أرباح الذهب",
    "حاسبة تداول الذهب",
    "حاسبة XAUUSD",
    "حساب ربح صفقة الذهب",
    "حساب خسارة صفقة الذهب",
    "حساب اللوت في الذهب",
    "قيمة النقطة في الذهب",
    "كم يساوي لوت الذهب",
    "0.01 لوت ذهب كم دولار",
    "0.10 لوت ذهب كم دولار",
    "كم يساوي 100 نقطة في الذهب",
    "حجم عقد الذهب",
    "حساب أرباح الذهب على MT5",
    "حساب أرباح الذهب على MT4",
    "حساب هامش الذهب",
    "الرافعة المالية في تداول الذهب",
    "حساب المخاطرة في تداول الذهب",
    "حاسبة وقف الخسارة الذهب",
    "حساب صافي أرباح الذهب",
    "Gold Profit Calculator",
    "XAUUSD Profit Calculator",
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
      name: "حجم عقود التداول",
    },
    {
      "@type": "Thing",
      name: "إدارة المخاطر",
    },
    {
      "@type": "Thing",
      name: "الرافعة المالية",
    },
    {
      "@type": "Thing",
      name: "MetaTrader 5",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "gold-profit-calculator",
    label: "حاسبة أرباح وخسائر الذهب",
  },
  {
    id: "gold-profit-formula",
    label: "معادلة حساب أرباح وخسائر الذهب",
  },
  {
    id: "gold-contract-size",
    label: "ما هو حجم عقد الذهب؟",
  },
  {
    id: "gold-contract-metatrader",
    label: "كيفية معرفة حجم العقد في MT4 وMT5",
  },
  {
    id: "gold-lot-value",
    label: "جدول قيمة اللوت في تداول الذهب",
  },
  {
    id: "gold-trade-examples",
    label: "أمثلة عملية لحساب الأرباح والخسائر",
  },
  {
    id: "gold-pip-value",
    label: "كيفية حساب قيمة النقطة في الذهب",
  },
  {
    id: "gold-leverage",
    label: "تأثير الرافعة المالية على الأرباح",
  },
  {
    id: "gold-net-profit",
    label: "حساب صافي الأرباح بعد التكاليف",
  },
  {
    id: "gold-stop-loss",
    label: "حساب خسارة الذهب عند وقف الخسارة",
  },
  {
    id: "gold-trading-brokers",
    label: "شركات توفر تداول الذهب",
  },
  {
    id: "common-mistakes",
    label: "أخطاء شائعة عند حساب أرباح الذهب",
  },
  {
    id: "related-guides",
    label: "أدلة ومقالات متعلقة بتداول الذهب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر",
  },
];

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
    name: "إكس أس",
    nameEn: "XS",
    aliases: ["xs", "xs-com", "xs.com"],
  },
  {
    name: "آي سي ماركتس",
    nameEn: "IC Markets",
    aliases: ["ic-markets", "icmarkets", "ic-markets-global"],
  },
  {
    name: "فانتج",
    nameEn: "Vantage",
    aliases: ["vantage", "vantage-markets", "vantagemarkets"],
  },
  {
    name: "ون رويال",
    nameEn: "OneRoyal",
    aliases: ["oneroyal", "one-royal", "one-royal-markets"],
  },
];

type BrokerData = {
  id: number;
  slug: string | null;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  is_full_review: boolean | null;
  publication_status: string | null;
};

function normalizeBrokerName(value: string | null) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

async function getSelectedBrokers(): Promise<BrokerData[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        is_full_review,
        publication_status
      `)
      .eq("is_full_review", true)
      .eq("publication_status", "published");

    if (error) {
      console.error(
        "[Gold Profit Article] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as BrokerData[];
  } catch (error) {
    console.error(
      "[Gold Profit Article] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED FORMATTING
========================================================= */

function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

/* =========================================================
   FORMULA COMPARISON
========================================================= */

function GoldProfitFormulas() {
  const formulas = [
    {
      title: "حساب أرباح صفقة الشراء",

      direction: "BUY",

      formula:
        "(سعر الخروج − سعر الدخول) × اللوت × حجم العقد",

      example:
        "(4220 − 4200) × 0.10 × 100",

      result: "+$200",

      description:
        "تحقق صفقة الشراء ربحاً قبل التكاليف عندما يكون سعر الخروج أعلى من سعر الدخول.",

      color: "#14876b",

      icon: TrendingUp,

      background: "bg-emerald-50",

      border: "border-emerald-200",
    },
    {
      title: "حساب أرباح صفقة البيع",

      direction: "SELL",

      formula:
        "(سعر الدخول − سعر الخروج) × اللوت × حجم العقد",

      example:
        "(4200 − 4190) × 0.50 × 100",

      result: "+$500",

      description:
        "تحقق صفقة البيع ربحاً قبل التكاليف عندما يكون سعر الخروج أقل من سعر الدخول.",

      color: "#c34b45",

      icon: TrendingDown,

      background: "bg-red-50",

      border: "border-red-200",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {formulas.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.direction}
            className={`flex flex-col overflow-hidden rounded-[15px] border bg-white ${item.border}`}
          >
            <div
              className="flex items-center justify-between gap-2 px-4 py-3"
              style={{
                backgroundColor: item.color,
              }}
            >
              <span className="flex items-center gap-2 text-[12px] font-black text-white sm:text-[14px]">
                <Icon size={21} />
                {item.title}
              </span>

              <span
                dir="ltr"
                className="rounded-md bg-white/20 px-2 py-1 text-[11px] font-black text-white"
              >
                {item.direction}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div
                className={`rounded-lg p-3 text-center text-[12px] font-black leading-8 text-[#102747] sm:text-[14px] ${item.background}`}
              >
                {item.formula}
              </div>

              <div
                dir="ltr"
                className="mt-4 rounded-lg bg-slate-100 p-3 text-center text-[14px] font-bold text-[#102747] sm:text-[16px]"
              >
                {item.example}
              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[32px] font-black text-[#14876b]"
              >
                {item.result}
              </div>

              <p className="!mb-0 mt-auto pt-3 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   CONTRACT SIZE EXPLANATION
========================================================= */

function ContractSizeCards() {
  const items = [
    {
      lot: "0.01",

      ounces: "1",

      label: "0.01 لوت قياسي",

      value: 1,
    },
    {
      lot: "0.10",

      ounces: "10",

      label: "0.10 لوت قياسي",

      value: 10,
    },
    {
      lot: "0.50",

      ounces: "50",

      label: "نصف لوت قياسي",

      value: 50,
    },
    {
      lot: "1.00",

      ounces: "100",

      label: "لوت قياسي كامل",

      value: 100,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f5f8fc]">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Coins
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[20px]">
          كم أونصة يمثل حجم صفقتك؟
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.lot}
            className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center"
          >
            <Coins
              size={26}
              className="text-[#b58a34]"
            />

            <div
              dir="ltr"
              className="mt-2 text-[21px] font-black text-[#102747]"
            >
              {item.lot}
            </div>

            <div className="text-[10px] font-bold text-slate-500">
              Lot
            </div>

            <div className="my-3 h-px w-full bg-slate-100" />

            <div className="text-[28px] font-black text-[#176ac8]">
              {item.ounces}
            </div>

            <div className="text-[11px] font-bold text-slate-600">
              أونصة
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#c7a04d]"
                style={{
                  width: `${item.value}%`,
                }}
              />
            </div>

            <div className="mt-2 text-[10px] leading-6 text-slate-500">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        يفترض المثال أن حجم عقد الذهب يساوي
        100 أونصة تروي لكل لوت كامل.
      </div>
    </div>
  );
}

/* =========================================================
   CONTRACT SIZE DIFFERENCES
========================================================= */

function ContractSizeComparison() {
  const items = [
    {
      contract: 100,
      result: 1000,
    },
    {
      contract: 10,
      result: 100,
    },
    {
      contract: 1,
      result: 10,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4">
        <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">
          تأثير اختلاف حجم العقد على نتيجة الصفقة
        </h3>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          مثال: صفقة بحجم 1 لوت وحركة سعرية قدرها
          10 دولارات لصالح الصفقة.
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {items.map((item) => (
          <div key={item.contract}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold text-[#102747] sm:text-[13px]">
                حجم العقد: {item.contract} أونصة
              </span>

              <span
                dir="ltr"
                className="text-[20px] font-black text-[#14876b]"
              >
                +{usd(item.result)}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-md bg-slate-100">
              <div
                className="h-full rounded-md bg-[#176ac8]"
                style={{
                  width: `${item.result / 10}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500">
        أحجام العقود أمثلة افتراضية لتوضيح المعادلة،
        وليست مواصفات موحدة لدى جميع الشركات.
      </div>
    </div>
  );
}

/* =========================================================
   HOW TO FIND CONTRACT SIZE
========================================================= */

function ContractSpecificationGuide() {
  const steps = [
    {
      title: "افتح نافذة Market Watch",

      description:
        "في منصة ميتاتريدر على الكمبيوتر، اختر عرض View ثم Market Watch إذا لم تكن النافذة ظاهرة.",
    },
    {
      title: "اختر رمز الذهب في حسابك",

      description:
        "ابحث عن XAUUSD أو الرمز البديل المستخدم لدى الوسيط، فقد يتضمن اسم الرمز لاحقة خاصة بالحساب.",
    },
    {
      title: "افتح نافذة المواصفات",

      description:
        "اضغط بزر الفأرة الأيمن على رمز الذهب، ثم اختر Specification أو المواصفات.",
    },
    {
      title: "ابحث عن Contract Size",

      description:
        "تحقق من حجم العقد ووحدة اللوت، ثم استخدم القيمة المناسبة في حاسبة أرباح الذهب.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Monitor
          size={25}
          className="text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          خطوات معرفة حجم عقد الذهب
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc]"
          >
            <span
              dir="ltr"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[13px] font-black text-white"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="!m-0 text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                {step.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   ILLUSTRATIVE METATRADER SPECIFICATION
========================================================= */

function SpecificationExample() {
  const rows = [
    {
      label: "Symbol",
      value: "XAUUSD",
      highlighted: false,
    },
    {
      label: "Description",
      value: "Gold vs US Dollar",
      highlighted: false,
    },
    {
      label: "Contract Size",
      value: "100",
      highlighted: true,
    },
    {
      label: "Tick Size",
      value: "0.01",
      highlighted: false,
    },
    {
      label: "Profit Currency",
      value: "USD",
      highlighted: false,
    },
    {
      label: "Minimum Volume",
      value: "0.01",
      highlighted: false,
    },
    {
      label: "Volume Step",
      value: "0.01",
      highlighted: false,
    },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-[14px] border border-slate-300 bg-white shadow-sm">
      <div
        dir="ltr"
        className="flex items-center justify-between border-b border-slate-300 bg-[#edf1f5] px-4 py-3"
      >
        <span className="text-[13px] font-bold text-[#102747]">
          XAUUSD — Specification
        </span>

        <span className="text-[14px] text-slate-500">
          ×
        </span>
      </div>

      <div dir="ltr" className="p-3 sm:p-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`grid grid-cols-2 items-center gap-2 border-b px-3 py-3 text-[11px] sm:text-[13px] ${
              row.highlighted
                ? "rounded-md border-[#dab45d] bg-[#fff4d7] font-black text-[#805d15]"
                : "border-slate-100 text-slate-600"
            }`}
          >
            <span>{row.label}</span>

            <span className="text-right font-bold">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
        <Info
          size={18}
          className="mt-1 shrink-0 text-[#b58a34]"
        />

        <span className="text-[12px] font-bold leading-7 text-[#805d15]">
          قيمة Contract Size هي حجم العقد الذي
          يجب التحقق منه قبل حساب أرباح الذهب.
        </span>
      </div>

      <figcaption className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        نموذج توضيحي لمواصفات رمز الذهب، وليس
        لقطة شاشة فعلية من حساب تداول أو مواصفات
        مؤكدة لشركة بعينها.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD LOT VALUE TABLE
========================================================= */

const GOLD_LOTS = [
  0.01,
  0.02,
  0.05,
  0.10,
  0.20,
  0.50,
  1.00,
  2.00,
  5.00,
];

function GoldLotTable() {
  return (
    <figure className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <BarChart3
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[20px]">
          قيمة حركة الذهب حسب حجم اللوت
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead>
            <tr className="bg-[#edf4fc] text-[#102747]">
              <th className="px-1 py-3 !text-center">
                اللوت
              </th>

              <th className="px-1 py-3 !text-center">
                الأونصات
              </th>

              <th className="px-1 py-3 !text-center">
                حركة $1
              </th>

              <th className="px-1 py-3 !text-center">
                حركة $10
              </th>

              <th className="px-1 py-3 !text-center">
                حركة $50
              </th>
            </tr>
          </thead>

          <tbody>
            {GOLD_LOTS.map((lot) => {
              const ounces = lot * 100;

              return (
                <tr
                  key={lot}
                  className={`border-t border-slate-100 ${
                    lot === 1
                      ? "bg-[#fff7e3]"
                      : "odd:bg-white even:bg-[#f5f8fc]"
                  }`}
                >
                  <td
                    dir="ltr"
                    className="px-1 py-3 !text-center font-black text-[#102747]"
                  >
                    {lot.toFixed(2)}
                  </td>

                  <td
                    dir="ltr"
                    className="px-1 py-3 !text-center text-slate-600"
                  >
                    {ounces}
                  </td>

                  <td
                    dir="ltr"
                    className="px-1 py-3 !text-center font-bold text-[#176ac8]"
                  >
                    {usd(ounces)}
                  </td>

                  <td
                    dir="ltr"
                    className="px-1 py-3 !text-center font-bold text-[#176ac8]"
                  >
                    {usd(ounces * 10)}
                  </td>

                  <td
                    dir="ltr"
                    className="px-1 py-3 !text-center font-bold text-[#176ac8]"
                  >
                    {usd(ounces * 50)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        تمثل القيم مقدار الربح أو الخسارة قبل
        التكاليف، بافتراض أن حجم العقد 100 أونصة.
        لا تعني حركة السعر بالضرورة تحقيق ربح.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD LOT VALUE CHART
========================================================= */

function GoldLotChart() {
  const items = [
    { lot: "0.01", value: 10 },
    { lot: "0.05", value: 50 },
    { lot: "0.10", value: 100 },
    { lot: "0.20", value: 200 },
    { lot: "0.50", value: 500 },
    { lot: "1.00", value: 1000 },
    { lot: "2.00", value: 2000 },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4">
        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">
          قيمة الربح أو الخسارة عند تحرك الذهب 10 دولارات
        </h3>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          العلاقة بين حجم صفقة الذهب وقيمة الحركة السعرية.
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        {items.map((item) => (
          <div
            key={item.lot}
            dir="ltr"
            className="flex items-center gap-3"
          >
            <span className="w-[58px] shrink-0 text-[11px] font-black text-slate-600">
              {item.lot} Lot
            </span>

            <div className="h-5 min-w-0 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-6">
              <div
                className={`h-full rounded-md ${
                  item.lot === "1.00"
                    ? "bg-[#c7a04d]"
                    : "bg-[#176ac8]"
                }`}
                style={{
                  width: `${(item.value / 2000) * 100}%`,
                }}
              />
            </div>

            <span className="w-[58px] shrink-0 text-right text-[12px] font-black text-[#102747] sm:w-[70px] sm:text-[15px]">
              {usd(item.value)}
            </span>
          </div>
        ))}
      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] p-3 text-center text-[10px] leading-6 text-slate-500">
        حركة سعرية افتراضية مقدارها 10 دولارات
        للذهب، قبل احتساب تكاليف التداول.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   REALISTIC TRADE EXAMPLES
========================================================= */

const tradeExamples = [
  {
    title: "صفقة شراء رابحة",

    side: "BUY",

    entry: 4200,

    exit: 4220,

    lot: 0.10,
  },
  {
    title: "صفقة شراء خاسرة",

    side: "BUY",

    entry: 4200,

    exit: 4185,

    lot: 0.10,
  },
  {
    title: "صفقة بيع رابحة",

    side: "SELL",

    entry: 4200,

    exit: 4190,

    lot: 0.50,
  },
  {
    title: "صفقة بيع خاسرة",

    side: "SELL",

    entry: 4200,

    exit: 4210,

    lot: 0.50,
  },
];

function GoldTradeExamples() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4">
      {tradeExamples.map((trade) => {
        const result =
          (trade.side === "BUY"
            ? trade.exit - trade.entry
            : trade.entry - trade.exit) *
          trade.lot *
          100;

        const profit = result >= 0;

        return (
          <div
            key={trade.title}
            className={`overflow-hidden rounded-[14px] border bg-white ${
              profit
                ? "border-emerald-200"
                : "border-red-200"
            }`}
          >
            <div
              className={`px-3 py-3 text-center ${
                profit
                  ? "bg-emerald-50"
                  : "bg-red-50"
              }`}
            >
              <div
                className={`text-[12px] font-black sm:text-[15px] ${
                  profit
                    ? "text-[#14876b]"
                    : "text-[#c34b45]"
                }`}
              >
                {trade.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[10px] font-bold text-slate-500 sm:text-[11px]"
              >
                XAUUSD · {trade.side}
              </div>
            </div>

            <div className="space-y-3 p-3 sm:p-4">
              {[
                {
                  label: "سعر الدخول",
                  value: usd(trade.entry),
                },
                {
                  label: "سعر الخروج",
                  value: usd(trade.exit),
                },
                {
                  label: "حجم الصفقة",
                  value: `${trade.lot.toFixed(2)} Lot`,
                },
                {
                  label: "حجم العقد",
                  value: "100 oz",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-1"
                >
                  <span className="text-[10px] text-slate-500 sm:text-[12px]">
                    {row.label}
                  </span>

                  <span
                    dir="ltr"
                    className="text-[11px] font-black text-[#102747] sm:text-[13px]"
                  >
                    {row.value}
                  </span>
                </div>
              ))}

              <div className="border-t border-slate-100 pt-3 text-center">
                <div className="text-[10px] font-bold text-slate-500">
                  {profit
                    ? "الربح قبل التكاليف"
                    : "الخسارة قبل التكاليف"}
                </div>

                <div
                  dir="ltr"
                  className={`mt-1 text-[25px] font-black sm:text-[34px] ${
                    profit
                      ? "text-[#14876b]"
                      : "text-[#c34b45]"
                  }`}
                >
                  {profit ? "+" : "−"}
                  {usd(Math.abs(result))}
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
   GOLD PRICE MOVEMENT AND POINT VALUE
========================================================= */

function GoldPointTable() {
  const movements = [
    {
      movement: "0.01",
      exit: "4200.01",
      value: 0.01,
    },
    {
      movement: "0.10",
      exit: "4200.10",
      value: 0.10,
    },
    {
      movement: "1.00",
      exit: "4201.00",
      value: 1,
    },
    {
      movement: "10.00",
      exit: "4210.00",
      value: 10,
    },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Calculator
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          قيمة حركة سعر الذهب بالدولار
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="bg-[#edf4fc] text-[#102747]">
            <th className="px-1 py-3 !text-center">
              فرق السعر
            </th>

            <th className="px-1 py-3 !text-center">
              0.01 Lot
            </th>

            <th className="px-1 py-3 !text-center">
              0.10 Lot
            </th>

            <th className="px-1 py-3 !text-center">
              1.00 Lot
            </th>
          </tr>
        </thead>

        <tbody>
          {movements.map((row) => (
            <tr
              key={row.movement}
              className="border-t border-slate-100 odd:bg-white even:bg-[#f5f8fc]"
            >
              <td
                dir="ltr"
                className="px-1 py-3 !text-center font-black text-[#102747]"
              >
                ${row.movement}
              </td>

              {[1, 10, 100].map((ounces) => (
                <td
                  dir="ltr"
                  key={ounces}
                  className="px-1 py-3 !text-center font-bold text-[#176ac8]"
                >
                  {usd(row.value * ounces)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500">
        يفترض الحساب حجم عقد 100 أونصة لكل لوت،
        والقيم قبل خصم التكاليف.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   LEVERAGE AND MARGIN COMPARISON
========================================================= */

function GoldLeverageComparison() {
  const rows = [
    {
      label: "حجم الصفقة",
      first: "0.10 Lot",
      second: "0.10 Lot",
    },
    {
      label: "حجم العقد",
      first: "100 oz",
      second: "100 oz",
    },
    {
      label: "سعر الذهب",
      first: "$4,200",
      second: "$4,200",
    },
    {
      label: "القيمة الاسمية",
      first: "$42,000",
      second: "$42,000",
    },
    {
      label: "الهامش النظري المطلوب",
      first: "$420",
      second: "$84",
    },
    {
      label: "حركة $10 لصالح الصفقة",
      first: "+$100",
      second: "+$100",
    },
    {
      label: "حركة $10 ضد الصفقة",
      first: "−$100",
      second: "−$100",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Scale
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          مقارنة تأثير الرافعة المالية
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="bg-[#edf4fc] text-[#102747]">
            <th className="w-[44%] px-2 py-3 !text-right">
              البيان
            </th>

            <th
              dir="ltr"
              className="px-1 py-3 !text-center"
            >
              1:100
            </th>

            <th
              dir="ltr"
              className="px-1 py-3 !text-center"
            >
              1:500
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className={`border-t border-slate-100 ${
                row.label === "الهامش النظري المطلوب"
                  ? "bg-[#fff4d7]"
                  : "odd:bg-white even:bg-[#f5f8fc]"
              }`}
            >
              <td className="px-2 py-3 !text-right font-bold text-[#102747]">
                {row.label}
              </td>

              {[row.first, row.second].map((value, index) => (
                <td
                  key={index}
                  dir="ltr"
                  className={`px-1 py-3 !text-center font-black ${
                    value.startsWith("+")
                      ? "text-[#14876b]"
                      : value.startsWith("−")
                        ? "text-[#c34b45]"
                        : "text-[#176ac8]"
                  }`}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-slate-200 bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        المثال يفترض احتساب الهامش بقسمة القيمة
        الاسمية على الرافعة الفعلية المطبقة على الذهب.
        قد يستخدم الوسيط متطلبات هامش ثابتة أو متغيرة
        أو قواعد مختلفة حسب الأداة المالية.
      </div>
    </div>
  );
}

/* =========================================================
   NET PROFIT BREAKDOWN
========================================================= */

function NetProfitBreakdown() {
  const costs = [
    {
      label: "تكلفة السبريد",
      value: 3,
    },
    {
      label: "إجمالي عمولة الصفقة",
      value: 0.70,
    },
    {
      label: "رسوم التبييت",
      value: 2,
    },
  ];

  const gross = 150;

  const totalCosts = costs.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const net = gross - totalCosts;

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Wallet
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          حساب صافي أرباح صفقة الذهب
        </h3>
      </div>

      <div className="divide-y divide-slate-100 px-4">
        <div className="flex items-center justify-between gap-2 py-4">
          <span className="text-[13px] font-bold text-[#102747]">
            الربح النظري قبل التكاليف
          </span>

          <span
            dir="ltr"
            className="text-[21px] font-black text-[#14876b]"
          >
            +$150.00
          </span>
        </div>

        {costs.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 py-4"
          >
            <span className="text-[12px] text-slate-600 sm:text-[13px]">
              {item.label}
            </span>

            <span
              dir="ltr"
              className="text-[16px] font-black text-[#c34b45]"
            >
              −${item.value.toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between gap-2 py-4">
          <span className="text-[12px] font-bold text-slate-500">
            إجمالي تكاليف الصفقة
          </span>

          <span
            dir="ltr"
            className="text-[17px] font-black text-[#c34b45]"
          >
            −${totalCosts.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-emerald-100 bg-emerald-50 p-4 sm:p-5">
        <div>
          <div className="text-[13px] font-black text-[#14876b] sm:text-[16px]">
            صافي الربح النهائي
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            بعد خصم التكاليف المفترضة
          </div>
        </div>

        <div
          dir="ltr"
          className="text-[28px] font-black text-[#14876b] sm:text-[35px]"
        >
          ${net.toFixed(2)}
        </div>
      </div>

      <div className="p-3 text-[10px] leading-6 text-slate-500">
        التكاليف افتراضية وليست أسعاراً لدى شركة
        محددة. يفترض المثال أن الربح النظري لم
        يتضمن تكلفة السبريد مسبقاً.
      </div>
    </div>
  );
}

/* =========================================================
   STOP LOSS RISK EXAMPLE
========================================================= */

function GoldRiskExample() {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <ShieldCheck
          size={26}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          مثال على حساب مخاطرة صفقة الذهب
        </h3>
      </div>

      <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-100">
        {[
          {
            label: "رصيد الحساب",
            value: "$5,000",
          },
          {
            label: "نوع الصفقة",
            value: "BUY",
          },
          {
            label: "سعر الدخول",
            value: "$4,200",
          },
          {
            label: "وقف الخسارة",
            value: "$4,190",
          },
          {
            label: "حجم الصفقة",
            value: "0.10 Lot",
          },
          {
            label: "فرق السعر",
            value: "$10",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="border-b border-slate-100 p-4 text-center"
          >
            <div className="text-[11px] font-bold text-slate-500">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[18px] font-black text-[#102747] sm:text-[22px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 divide-x divide-x-reverse divide-red-100 border-t border-red-100 bg-red-50">
        <div className="p-4 text-center">
          <div className="text-[11px] font-bold text-slate-600">
            الخسارة المقدرة
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black text-[#c34b45]"
          >
            −$100
          </div>
        </div>

        <div className="p-4 text-center">
          <div className="text-[11px] font-bold text-slate-600">
            نسبة الخسارة من الرصيد
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black text-[#c34b45]"
          >
            2%
          </div>
        </div>
      </div>

      <div className="p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        مثال تعليمي قبل التكاليف والانزلاق السعري،
        بافتراض عقد حجمه 100 أونصة. نسبة المخاطرة
        المذكورة ليست توصية بمستوى مخاطرة محدد.
      </div>
    </div>
  );
}

/* =========================================================
   COMPACT BROKER SHOWCASE
========================================================= */



function BrokerShowcase({
  brokers,
}: {
  brokers: BrokerData[];
}) {
  const orderedBrokers = SELECTED_BROKERS
    .map((selected) => {
      const broker = brokers.find((item) => {
        const slug = normalizeBrokerName(item.slug);
        const name = normalizeBrokerName(item.name_en);

        return (
          Boolean(item.slug) &&
          (
            selected.aliases.some(
              (alias) =>
                normalizeBrokerName(alias) === slug
            ) ||
            name === normalizeBrokerName(selected.nameEn)
          )
        );
      });

      if (!broker) return null;

      return {
        ...broker,
        displayName: selected.name,
        displayNameEn: selected.nameEn,
      };
    })
    .filter(
      (broker): broker is NonNullable<typeof broker> =>
        broker !== null
    );

  if (!orderedBrokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >
      {/* BROKERS TABLE */}

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>
          <tr className="bg-[#102747]">
            <th className="w-[40%] !border-0 px-2 py-3 !text-center text-[12px] font-bold !text-white md:w-1/4 md:text-[15px]">
              شركة التداول
            </th>

            <th className="w-[25%] !border-0 px-2 py-3 !text-center text-[12px] font-bold !text-white md:w-1/4 md:text-[15px]">
              التقييم
            </th>

            <th className="hidden w-1/4 !border-0 px-2 py-3 !text-center text-[15px] font-bold !text-white md:table-cell">
              تداول الذهب
            </th>

            <th className="w-[35%] !border-0 px-2 py-3 !text-center text-[12px] font-bold !text-white md:w-1/4 md:text-[15px]">
              التفاصيل
            </th>
          </tr>
        </thead>

        <tbody>
          {orderedBrokers.map((broker, index) => {
            const reviewUrl =
              `/brokers/${broker.slug}`;

            const rating =
              broker.rating !== null &&
              Number.isFinite(Number(broker.rating))
                ? Number(broker.rating).toFixed(2)
                : "—";

            return (
              <tr
                key={broker.id}
                className={`border-b border-[#dce6ef] transition hover:bg-blue-50 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                {/* LOGO */}

                <td className="!border-0 px-2 py-2 !text-center align-middle">
                  <Link
                    href={reviewUrl}
                    aria-label={`تقييم شركة ${broker.displayName}`}
                    className="flex w-full items-center justify-center !no-underline"
                  >
                    {broker.logo ? (
                      <img
                        src={broker.logo}
                        alt={`شعار ${broker.displayName}`}
                        loading="lazy"
                        className="!m-0 !h-[55px] !w-[140px] !max-w-full !rounded-none object-contain md:!h-[75px] md:!w-[220px]"
                      />
                    ) : (
                      <span
                        dir="ltr"
                        className="text-[15px] font-black text-[#102747]"
                      >
                        {broker.displayNameEn}
                      </span>
                    )}
                  </Link>
                </td>

                {/* RATING */}

                <td className="!border-0 px-2 py-2 !text-center align-middle">
                  <div
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-1.5"
                  >
                    <span className="text-[19px] font-black text-[#176ac8] md:text-[25px]">
                      {rating}
                    </span>

                    <span className="text-[15px] text-amber-500 md:text-[18px]">
                      ★
                    </span>
                  </div>
                </td>

                {/* GOLD */}

                <td className="hidden !border-0 px-2 py-2 !text-center align-middle md:table-cell">
                  <div
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-2 text-[14px] font-bold text-[#14876b]"
                  >
                    <CheckCircle2 size={21} />

                    XAUUSD
                  </div>
                </td>

                {/* REVIEW BUTTON */}

                <td className="!border-0 px-2 py-2 !text-center align-middle">
                  <Link
                    href={reviewUrl}
                    className="mx-auto inline-flex min-h-[36px] w-full max-w-[160px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-[11px] font-bold !text-white !no-underline transition hover:bg-[#1058a9] md:min-h-[40px] md:text-[14px]"
                  >
                    <span className="hidden sm:inline">
                      تقييم الشركة
                    </span>

                    <span className="sm:hidden">
                      التقييم
                    </span>

                    <ArrowLeft
                      size={15}
                      className="shrink-0"
                    />
                  </Link>
                </td>

              </tr>
            );
          })}
        </tbody>

      </table>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-3 bg-[#edf4fc] p-3">

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 md:text-[13px]"
        >
          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة حسابات التداول
        </Link>

        <Link
          href={LINKS.lowestSpread}
          className="flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 md:text-[13px]"
        >
          أقل شركات التداول سبريد

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>

      </div>

      {/* DISCLAIMER */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-2.5 text-[11px] leading-6 text-slate-500">
        الشركات معروضة دون ترتيب تفضيلي. تختلف
        مواصفات الذهب وتكاليف التداول حسب نوع
        الحساب والكيان التنظيمي والدولة. قد يحصل
        بروكر العرب على مقابل مالي من بعض روابط
        الإحالة التجارية.
      </div>

    </aside>
  );
}



/* =========================================================
   COMMON CALCULATION MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "الخلط بين اللوت وحجم العقد",

      description:
        "إدخال 0.10 باعتباره عدد الأونصات يؤدي إلى حساب خاطئ إذا كان حجم العقد القياسي 100 أونصة.",
    },
    {
      title: "افتراض أن الرافعة تضاعف الأرباح مباشرة",

      description:
        "عند ثبات حجم الصفقة، لا تغير الرافعة قيمة حركة السعر، وإنما تؤثر في الهامش المطلوب.",
    },
    {
      title: "عدم التحقق من حسابات Cent وMicro",

      description:
        "قد تختلف وحدة اللوت ومواصفات عقد الذهب في هذه الحسابات عن الحسابات القياسية.",
    },
    {
      title: "احتساب السبريد مرتين",

      description:
        "إذا استُخدمت أسعار التنفيذ الفعلية، فقد يكون السبريد محسوباً بالفعل في نتيجة الصفقة.",
    },
    {
      title: "الخلط بين النقطة والبيب والدولار",

      description:
        "تحقق من Tick Size وعدد الخانات العشرية ومواصفات الرمز بدلاً من افتراض قيمة موحدة للنقطة.",
    },
    {
      title: "اعتبار وقف الخسارة نتيجة مضمونة",

      description:
        "قد يختلف سعر التنفيذ الفعلي عن سعر وقف الخسارة بسبب الفجوات والانزلاق السعري.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Info
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          ستة أخطاء يجب الانتباه إليها
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {mistakes.map((item, index) => (
          <div
            key={item.title}
            className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-[12px] font-black text-[#805d15]">
              {index + 1}
            </span>

            <div>
              <h3 className="!m-0 text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedGoldGuides() {
  const items = [
    {
      title: "كيفية تداول الذهب للمبتدئين",

      description:
        "تعرف على أساسيات تداول الذهب وأبرز المخاطر.",

      href: LINKS.goldBeginners,

      icon: BookOpen,
    },
    {
      title: "أفضل أوقات تداول الذهب",

      description:
        "اكتشف أوقات نشاط الذهب خلال جلسات التداول.",

      href: LINKS.bestGoldTime,

      icon: Clock3,
    },
    {
      title: "توقعات أسعار الذهب 2027",

      description:
        "تعرف على توقعات المؤسسات المالية العالمية.",

      href: LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title: "العلاقة بين الذهب والدولار الأمريكي",

      description:
        "افهم العلاقة بين العملة الأمريكية وأسعار الذهب.",

      href: LINKS.goldDollar,

      icon: Coins,
    },
    {
      title: "الفرق بين حساب Standard وRaw Spread",

      description:
        "قارن السبريد والعمولات وتكاليف الحسابات.",

      href: LINKS.standardRaw,

      icon: Layers3,
    },
    {
      title: "الفرق بين MT4 وMT5",

      description:
        "قارن منصتي التداول وأدوات التحليل الفني.",

      href: LINKS.mt4Mt5,

      icon: Monitor,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-[13px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
              <Icon size={22} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </p>
            </div>

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "كيف أحسب أرباح تداول الذهب؟",

    answer:
      "في صفقة الشراء، اطرح سعر الدخول من سعر الخروج واضرب الناتج في حجم اللوت وحجم العقد بالأونصة. وفي صفقة البيع اعكس عملية الطرح. بعد ذلك اخصم تكاليف التداول غير المحتسبة في أسعار التنفيذ للحصول على صافي النتيجة.",
  },
  {
    question:
      "كم يساوي 0.01 لوت في الذهب؟",

    answer:
      "عندما يكون حجم عقد الذهب 100 أونصة لكل لوت، فإن 0.01 لوت يمثل أونصة واحدة. إذا تحرك سعر الذهب دولاراً واحداً، يكون مقدار الربح أو الخسارة دولاراً واحداً قبل التكاليف.",
  },
  {
    question:
      "كم يساوي 0.10 لوت في الذهب؟",

    answer:
      "يمثل 0.10 لوت عشر أونصات عندما يكون حجم العقد القياسي 100 أونصة. كل حركة سعرية قدرها دولار واحد تعادل 10 دولارات ربحاً أو خسارة قبل التكاليف.",
  },
  {
    question:
      "كم أربح إذا ارتفع الذهب 10 دولارات؟",

    answer:
      "يعتمد ذلك على اتجاه الصفقة وحجمها. في صفقة شراء وبافتراض حجم عقد 100 أونصة، تحقق 0.01 لوت ربحاً إجمالياً قدره 10 دولارات، و0.10 لوت 100 دولار، ولوت كامل 1000 دولار. أما صفقة البيع فتتعرض لخسارة بالمقادير نفسها قبل التكاليف.",
  },
  {
    question:
      "كم تساوي 100 نقطة في الذهب؟",

    answer:
      "إذا كانت النقطة تساوي حركة سعرية مقدارها 0.01 دولار، فإن 100 نقطة تعادل حركة قدرها دولار واحد في سعر الذهب. وعند تداول لوت كامل بحجم عقد 100 أونصة، تكون قيمة الحركة 100 دولار قبل التكاليف. قد يختلف تعريف النقطة والبيب حسب الوسيط.",
  },
  {
    question:
      "كم أونصة يحتوي عليها لوت الذهب؟",

    answer:
      "حجم العقد القياسي الشائع للذهب هو 100 أونصة تروي لكل لوت، لكنه ليس موحداً بالضرورة لدى جميع الوسطاء. تحقق من خانة Contract Size في مواصفات رمز الذهب داخل منصة التداول.",
  },
  {
    question:
      "كيف أعرف حجم عقد الذهب في MT5؟",

    answer:
      "افتح Market Watch على منصة ميتاتريدر 5، واضغط بزر الفأرة الأيمن على رمز الذهب XAUUSD أو الرمز المستخدم في حسابك، ثم اختر Specification وابحث عن Contract Size.",
  },
  {
    question:
      "هل تختلف حسبة الذهب بين حساب Standard وحساب Raw Spread؟",

    answer:
      "إذا كان حجم العقد ووحدة اللوت متطابقين، فإن معادلة الربح والخسارة قبل التكاليف تكون نفسها. لكن صافي النتيجة قد يختلف بسبب السبريد والعمولات ورسوم التبييت أو اختلاف أسعار التنفيذ.",
  },
  {
    question:
      "هل الرافعة المالية تزيد أرباح تداول الذهب؟",

    answer:
      "الرافعة المالية لا تغير قيمة الربح أو الخسارة عند ثبات حجم الصفقة. لكنها تقلل الهامش المطلوب في بعض أنظمة التداول، وقد تسمح بفتح صفقات أكبر، ما يزيد التعرض للأرباح والخسائر المحتملة.",
  },
  {
    question:
      "كيف أحسب خسارة الذهب عند وقف الخسارة؟",

    answer:
      "اضرب المسافة بين سعر الدخول ووقف الخسارة في حجم اللوت وحجم العقد. أضف التكاليف غير المحتسبة للحصول على خسارة تقديرية. قد تختلف الخسارة الفعلية بسبب الانزلاق السعري والفجوات السعرية.",
  },
  {
    question:
      "هل تختلف طريقة حساب أرباح الذهب بين MT4 وMT5؟",

    answer:
      "عند تداول عقد ذهب خطي بالمواصفات نفسها، لا تختلف المعادلة الأساسية لمجرد اختلاف المنصة. تعتمد نتيجة الصفقة على حجم العقد واللوت وأسعار التنفيذ وعملة الربح والتكاليف.",
  },
  {
    question:
      "هل تعمل حاسبة الذهب مع حسابات Cent؟",

    answer:
      "يمكن استخدامها إذا كانت وحدة اللوت المدخلة وحجم العقد متوافقين مع مواصفات الرمز، مع الانتباه إلى أن نتيجة الحاسبة بالدولار الأمريكي وليست بالسنت. يجب التحقق من طريقة احتساب الحجم وعملة الحساب لدى الوسيط.",
  },
];

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 space-y-2.5">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={16}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function GoldProfitLossPage() {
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
        <ArticleStructuredData config={ARTICLE_SEO} />
      }
      introduction={
        <>
          <Paragraph>
            يعد فهم{" "}
            <Strong>
              كيفية حساب أرباح وخسائر تداول الذهب
            </Strong>{" "}
            من أهم المهارات التي يحتاجها المتداول قبل
            فتح أي صفقة على الذهب مقابل الدولار الأمريكي
            (XAUUSD). فارتفاع سعر الذهب عشرة دولارات
            لا يعني بالضرورة تحقيق ربح قدره عشرة
            دولارات، لأن النتيجة تعتمد على حجم الصفقة
            وحجم العقد واتجاه التداول.
          </Paragraph>

          <Paragraph>
            إذا كان حجم عقد الذهب 100 أونصة لكل لوت،
            فإن صفقة بحجم 0.10 لوت تمثل عشر أونصات.
            وبالتالي فإن تحرك سعر الذهب دولاراً واحداً
            يعادل ربحاً أو خسارة قدرها عشرة دولارات
            قبل تكاليف التداول.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، يمكنك
            استخدام حاسبة أرباح الذهب التفاعلية،
            ومعرفة طريقة حساب قيمة اللوت والنقطة
            والخسارة عند وقف الخسارة، بالإضافة إلى
            فهم تأثير الرافعة المالية والسبريد
            والعمولات على نتيجة صفقاتك.
          </Paragraph>
        </>
      }
    >
      {/* =================================================
          SECTION 1 — INTERACTIVE CALCULATOR
      ================================================= */}

      <ArticleSection
        id="gold-profit-calculator"
        eyebrow="أداة حسابات التداول"
        title="حاسبة أرباح وخسائر تداول الذهب XAUUSD"
      >
        <Paragraph>
          استخدم الحاسبة التالية لمعرفة الربح أو
          الخسارة المقدرة لصفقة الذهب. اختر اتجاه
          الصفقة، وأدخل سعر الدخول والخروج وحجم
          اللوت، ثم تحقق من حجم العقد لدى شركة
          التداول التي تستخدمها.
        </Paragraph>

        <GoldProfitCalculator />

        <Note title="هل الحاسبة مخصصة لحساب Standard فقط؟">
          لا. تعتمد الحاسبة على حجم العقد ووحدة اللوت،
          وليس اسم حساب التداول. يمكن استخدامها مع
          حسابات Standard وPro وRaw Spread وغيرها
          إذا كانت مواصفات العقد متوافقة مع القيم
          المدخلة. أما حسابات Cent وMicro فقد
          تتطلب تعديلات في حجم العقد أو وحدة اللوت.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — PROFIT AND LOSS FORMULA
      ================================================= */}

      <ArticleSection
        id="gold-profit-formula"
        eyebrow="طريقة حساب الأرباح والخسائر"
        title="معادلة حساب أرباح وخسائر تداول الذهب"
      >
        <Paragraph>
          تعتمد معادلة حساب نتيجة صفقة الذهب
          الخطية المقومة بالدولار على ثلاثة عناصر
          أساسية: فرق السعر، وحجم الصفقة باللوت،
          وحجم العقد بالأونصة. ويحدد اتجاه الصفقة
          ما إذا كانت الحركة السعرية تحقق ربحاً
          أم خسارة.
        </Paragraph>

        <GoldProfitFormulas />

        <Paragraph>
          إذا كانت النتيجة موجبة، فإن الصفقة تحقق
          ربحاً قبل التكاليف. وإذا كانت سالبة،
          فإن الصفقة تحقق خسارة. ولحساب صافي
          النتيجة يجب خصم العمولات والرسوم
          غير المحتسبة مسبقاً في أسعار التنفيذ.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — GOLD CONTRACT SIZE
      ================================================= */}

      <ArticleSection
        id="gold-contract-size"
        eyebrow="مواصفات عقود الذهب"
        title="ما هو حجم عقد الذهب وما الفرق بينه وبين اللوت؟"
      >
        <Paragraph>
          حجم العقد Contract Size هو عدد وحدات
          الأصل المالي التي يمثلها لوت واحد.
          وفي تداول الذهب مقابل الدولار، يمثل
          اللوت القياسي لدى كثير من الوسطاء
          100 أونصة تروي من الذهب.
        </Paragraph>

        <Paragraph>
          أما حجم الصفقة Lot Size فهو عدد اللوتات
          التي يختارها المتداول عند فتح الصفقة.
          لذلك فإن حجم التعرض الفعلي للذهب يساوي
          حجم الصفقة باللوت مضروباً في حجم العقد.
        </Paragraph>

        <ContractSizeCards />

        <SubHeading>
          هل حجم العقد موحد بين جميع شركات التداول؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. قد تختلف مواصفات رمز
          الذهب ووحدة اللوت بين شركات التداول
          وأنواع الحسابات. ويجب الانتباه بشكل خاص
          إلى الحسابات المصغرة وحسابات Cent.
        </Paragraph>

        <ContractSizeComparison />

        <Note title="حساب Standard لا يعني دائماً حجم عقد محدداً">
          لا تخلط بين اسم نوع الحساب Standard
          ومفهوم اللوت القياسي. قد تستخدم حسابات
          Standard وRaw Spread وPro حجم العقد
          نفسه، بينما تختلف تكاليف التداول بينها.
          المرجع النهائي هو مواصفات الرمز لدى
          شركة التداول.
        </Note>

        <Paragraph>
          يمكنك التعرف على الاختلافات بين
          هياكل تكاليف الحسابات من خلال دليل{" "}
          <Link
            href={LINKS.standardRaw}
            className="font-bold text-[#176ac8] hover:underline"
          >
            الفرق بين حساب Standard وحساب Raw Spread
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 4 — CONTRACT SIZE IN METATRADER
      ================================================= */}

      <ArticleSection
        id="gold-contract-metatrader"
        eyebrow="منصات التداول"
        title="كيفية معرفة حجم عقد الذهب في MT4 وMT5"
      >
        <Paragraph>
          يمكنك التحقق من حجم العقد مباشرة من
          منصة ميتاتريدر، بدلاً من الاعتماد على
          افتراضات عامة حول نوع الحساب. تحتوي
          نافذة مواصفات الأداة المالية على البيانات
          التي يستخدمها الوسيط لتحديد خصائص
          تداول الذهب.
        </Paragraph>

        <ContractSpecificationGuide />

        <SpecificationExample />

        <Paragraph>
          بالإضافة إلى Contract Size، من المفيد
          التحقق من Tick Size، وهو الحد الأدنى
          لتغير السعر، وTick Value، الذي يساعد
          في معرفة القيمة المالية لحركة السعر،
          إلى جانب الحد الأدنى لحجم الصفقة
          وعملة الربح.
        </Paragraph>

        <Paragraph>
          إذا كنت تستخدم ميتاتريدر أو تفكر في
          تغيير منصة التداول، يمكنك الاطلاع
          على دليل{" "}
          <Link
            href={LINKS.mt4Mt5}
            className="font-bold text-[#176ac8] hover:underline"
          >
            الفرق بين MT4 وMT5
          </Link>{" "}
          للتعرف على خصائص المنصتين.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — GOLD LOT VALUE
      ================================================= */}

      <ArticleSection
        id="gold-lot-value"
        eyebrow="حساب حجم الصفقة"
        title="جدول حساب قيمة اللوت في تداول الذهب"
      >
        <Paragraph>
          يوضح الجدول التالي مقدار الربح أو
          الخسارة الناتج عن تحرك سعر الذهب
          بمقدار دولار واحد أو عشرة دولارات
          أو خمسين دولاراً، وفق أحجام صفقات
          مختلفة، بافتراض أن حجم العقد يساوي
          100 أونصة لكل لوت.
        </Paragraph>

        <GoldLotTable />

        <GoldLotChart />

        <SubHeading>
          كم يساوي 0.01 لوت في الذهب؟
        </SubHeading>

        <Paragraph>
          يمثل 0.01 لوت أونصة واحدة عند استخدام
          حجم عقد قياسي قدره 100 أونصة. لذلك
          فإن حركة سعر الذهب دولاراً واحداً
          تعادل دولاراً واحداً في نتيجة الصفقة
          قبل التكاليف.
        </Paragraph>

        <SubHeading>
          كم يساوي 0.10 لوت في الذهب؟
        </SubHeading>

        <Paragraph>
          يمثل 0.10 لوت عشر أونصات في المثال
          القياسي، وبالتالي فإن تحرك الذهب
          عشرة دولارات يغير نتيجة الصفقة
          بمقدار 100 دولار.
        </Paragraph>

        <SubHeading>
          كم يساوي لوت كامل من الذهب؟
        </SubHeading>

        <Paragraph>
          يمثل اللوت الكامل 100 أونصة وفق
          الحجم القياسي المفترض. إذا تحرك
          الذهب دولاراً واحداً، فإن نتيجة الصفقة
          تتغير بمقدار 100 دولار، بينما تؤدي
          حركة عشرة دولارات إلى تغير قدره
          1000 دولار قبل التكاليف.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — PRACTICAL EXAMPLES
      ================================================= */}

      <ArticleSection
        id="gold-trade-examples"
        eyebrow="أمثلة على صفقات الذهب"
        title="أمثلة عملية لحساب أرباح وخسائر الذهب"
      >
        <Paragraph>
          لفهم طريقة الحساب بصورة أفضل،
          نستعرض أربع صفقات افتراضية تشمل
          الشراء والبيع في حالتي الربح والخسارة،
          باستخدام أسعار مختلفة وأحجام صفقات
          متنوعة.
        </Paragraph>

        <GoldTradeExamples />

        <Paragraph>
          توضح الأمثلة أن حجم الصفقة يحدد
          مقدار التأثر بحركة السوق، وأن اتجاه
          الصفقة يحدد ما إذا كان ارتفاع الذهب
          أو انخفاضه يمثل حركة لصالح المتداول
          أو ضده.
        </Paragraph>

        <Paragraph>
          للتعرف على طبيعة حركة الذهب ومواعيد
          نشاط السوق، يمكنك قراءة{" "}
          <Link
            href={LINKS.bestGoldTime}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أفضل أوقات تداول الذهب خلال اليوم
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 7 — POINT AND PIP VALUE
      ================================================= */}

      <ArticleSection
        id="gold-pip-value"
        eyebrow="قيمة النقطة في الذهب"
        title="كيفية حساب قيمة النقطة والبيب في تداول الذهب"
      >
        <Paragraph>
          تختلف طريقة التعبير عن حركة أسعار
          الذهب بين المتداولين وشركات الوساطة.
          فقد يستخدم البعض مصطلح النقطة Point
          للتعبير عن حركة مقدارها 0.01 دولار،
          بينما يستخدم آخرون تعريفاً مختلفاً
          لمصطلح Pip.
        </Paragraph>

        <Paragraph>
          لذلك فإن الطريقة الأكثر وضوحاً لحساب
          أرباح الذهب هي الاعتماد على فرق السعر
          الفعلي بالدولار وحجم العقد، مع التحقق
          من مواصفات الرمز.
        </Paragraph>

        <GoldPointTable />

        <SubHeading>
          كم تساوي 100 نقطة في الذهب؟
        </SubHeading>

        <Paragraph>
          إذا كانت النقطة تساوي 0.01 دولار،
          فإن حركة 100 نقطة تعادل دولاراً
          واحداً في سعر أونصة الذهب. وبافتراض
          حجم عقد 100 أونصة، تعادل هذه الحركة
          100 دولار للوت الكامل، و10 دولارات
          لحجم 0.10 لوت.
        </Paragraph>

        <Note title="لا تفترض أن النقطة والبيب لهما القيمة نفسها">
          قد يختلف عدد الخانات العشرية وتعريف
          النقطة وحجم أقل حركة سعرية بين
          الأدوات والوسطاء. تحقق من Digits
          وTick Size وTick Value داخل
          مواصفات رمز الذهب قبل إجراء الحساب.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — LEVERAGE
      ================================================= */}

      <ArticleSection
        id="gold-leverage"
        eyebrow="الرافعة المالية والهامش"
        title="هل تؤثر الرافعة المالية على أرباح تداول الذهب؟"
      >
        <Paragraph>
          من الأخطاء الشائعة الاعتقاد بأن
          استخدام رافعة مالية أكبر يؤدي
          تلقائياً إلى تحقيق أرباح أكبر في
          الصفقة نفسها. في الواقع، لا تتغير
          قيمة الربح أو الخسارة بسبب الرافعة
          عند ثبات حجم الصفقة والعقد وفرق السعر.
        </Paragraph>

        <Paragraph>
          تؤثر الرافعة المالية أساساً في مقدار
          الهامش المطلوب لفتح الصفقة، وقد
          تسمح بزيادة حجم التعرض للسوق مقارنة
          برصيد الحساب.
        </Paragraph>

        <GoldLeverageComparison />

        <Note title="الهامش المطلوب ليس الحد الأقصى للخسارة">
          انخفاض الهامش لا يعني انخفاض المخاطرة
          المالية. يمكن أن تتجاوز خسارة الصفقة
          قيمة الهامش المخصص لها، وقد تؤدي
          تحركات السوق إلى إغلاق المراكز
          بسبب انخفاض مستوى الهامش.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — NET PROFIT
      ================================================= */}

      <ArticleSection
        id="gold-net-profit"
        eyebrow="تكاليف تداول الذهب"
        title="كيفية حساب صافي أرباح الذهب بعد السبريد والعمولات"
      >
        <Paragraph>
          لا تعكس نتيجة حركة السعر وحدها
          دائماً صافي الأرباح التي يحصل عليها
          المتداول. فقد تتضمن الصفقة تكاليف
          مثل السبريد والعمولات ورسوم التبييت
          أو رسوم أخرى حسب شروط الحساب.
        </Paragraph>

        <SubHeading>
          أولاً: تكلفة السبريد
        </SubHeading>

        <Paragraph>
          السبريد هو الفرق بين سعر الشراء
          وسعر البيع. عندما تستخدم أسعار
          التنفيذ الفعلية للدخول والخروج،
          يكون أثر السبريد متضمناً عادةً
          في فرق السعر، ولذلك يجب تجنب
          خصمه مرة أخرى.
        </Paragraph>

        <SubHeading>
          ثانياً: عمولات التداول
        </SubHeading>

        <Paragraph>
          قد تفرض بعض الحسابات عمولة عند
          فتح الصفقة أو إغلاقها. يجب التحقق
          مما إذا كانت العمولة المعلنة
          لكل جانب من الصفقة أم للدورة
          الكاملة Round Turn.
        </Paragraph>

        <SubHeading>
          ثالثاً: رسوم التبييت
        </SubHeading>

        <Paragraph>
          قد يترتب على إبقاء صفقات الذهب
          مفتوحة خلال موعد التبييت رسوم
          تمويل أو تسويات تختلف وفق اتجاه
          الصفقة وشروط الوسيط. وقد تكون
          بعض التسويات دائنة بدلاً من كونها
          تكلفة.
        </Paragraph>

        <NetProfitBreakdown />

        <Paragraph>
          يمكنك مقارنة شروط الحسابات عبر{" "}
          <Link
            href={LINKS.compareAccounts}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أداة مقارنة حسابات التداول
          </Link>{" "}
          أو الاطلاع على{" "}
          <Link
            href={LINKS.lowestSpread}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أقل شركات التداول سبريد
          </Link>{" "}
          لفهم اختلاف هياكل التسعير والتكاليف.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 10 — STOP LOSS RISK
      ================================================= */}

      <ArticleSection
        id="gold-stop-loss"
        eyebrow="إدارة مخاطر تداول الذهب"
        title="كيفية حساب خسارة صفقة الذهب عند وقف الخسارة"
      >
        <Paragraph>
          يمكن استخدام معادلة حساب الأرباح
          والخسائر نفسها لتقدير مقدار الخسارة
          قبل فتح الصفقة، وذلك بإدخال سعر
          وقف الخسارة بدلاً من سعر الخروج.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-200 bg-[#edf4fc] p-4 text-center sm:p-5">
          <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
            الخسارة المقدرة قبل التكاليف
          </div>

          <div className="mt-3 text-[13px] font-bold leading-8 text-[#176ac8] sm:text-[17px]">
            المسافة إلى وقف الخسارة × اللوت × حجم العقد
          </div>
        </div>

        <GoldRiskExample />

        <Paragraph>
          في المثال السابق، تبلغ المسافة بين
          سعر الدخول ووقف الخسارة عشرة دولارات.
          وبما أن حجم الصفقة 0.10 لوت يمثل
          عشر أونصات، فإن الخسارة المقدرة
          تساوي 100 دولار قبل التكاليف.
          وتشكل هذه الخسارة 2% من رصيد
          الحساب الافتراضي البالغ 5000 دولار.
        </Paragraph>

        <Paragraph>
          يمكنك العودة إلى{" "}
          <Link
            href="#gold-profit-calculator"
            className="font-bold text-[#176ac8] hover:underline"
          >
            حاسبة أرباح وخسائر الذهب
          </Link>{" "}
          واختيار وضع حساب المخاطرة لإجراء
          الحساب وفق بيانات الصفقة ورصيد
          حسابك.
        </Paragraph>

        <Note title="وقف الخسارة لا يضمن نتيجة ثابتة">
          يمكن أن تؤدي الفجوات السعرية
          والانزلاقات وظروف السوق إلى تنفيذ
          أمر وقف الخسارة بسعر مختلف عن
          المستوى المحدد. تعامل مع نتيجة
          الحاسبة باعتبارها تقديراً تعليمياً،
          وليس ضماناً للحد الأقصى للخسارة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — GOLD TRADING BROKERS
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="شركات وحسابات تداول الذهب"
        title="شركات التداول التي توفر تداول الذهب XAUUSD"
      >
        <Paragraph>
          توفر شركات عديدة إمكانية تداول
          الذهب من خلال عقود الفروقات.
          إلا أن المقارنة بين الشركات يجب
          ألا تعتمد على توفر الذهب وحده،
          بل تشمل حجم العقد والحد الأدنى
          للصفقة والسبريد والعمولات وشروط
          الهامش والتنفيذ والتراخيص.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          قبل فتح حساب لتداول الذهب، اقرأ
          مواصفات العقد وشروط التداول وتحقق
          من الجهة التنظيمية التي يخضع لها
          الكيان الذي تتعامل معه. يمكنك
          استخدام دليل{" "}
          <Link
            href={LINKS.verifyLicense}
            className="font-bold text-[#176ac8] hover:underline"
          >
            كيفية التحقق من ترخيص شركة التداول
          </Link>{" "}
          أو البحث في{" "}
          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >
            دليل التراخيص والهيئات الرقابية
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12 — COMMON MISTAKES
      ================================================= */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء حسابات التداول"
        title="أخطاء شائعة عند حساب أرباح وخسائر الذهب"
      >
        <Paragraph>
          قد يؤدي إدخال حجم عقد خاطئ أو
          تجاهل تكاليف التداول إلى تقدير
          غير دقيق لنتيجة الصفقة. وفيما يلي
          أبرز الأخطاء التي يجب الانتباه
          إليها عند استخدام حاسبات الذهب.
        </Paragraph>

        <CommonMistakes />

        <div className="!my-6 rounded-[16px] border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Calculator
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[17px] font-black text-[#102747]">
              الخلاصة: كيف تحسب ربح صفقة الذهب؟
            </h3>
          </div>

          <div className="mt-3">
            <Paragraph>
              تبدأ عملية الحساب بتحديد فرق
              السعر واتجاه الصفقة وحجم اللوت
              وحجم العقد. وبعد حساب النتيجة
              الأولية، يجب مراعاة تكاليف
              التداول وعملة الحساب للوصول
              إلى صافي النتيجة الفعلية.
            </Paragraph>

            <Paragraph>
              استخدم مواصفات رمز الذهب لدى
              الوسيط للتحقق من حجم العقد،
              ولا تعتمد على الرافعة المالية
              أو حجم الهامش وحدهما لتحديد
              مقدار الأرباح والخسائر المحتملة.
            </Paragraph>
          </div>

          <Link
            href="#gold-profit-calculator"
            className="mt-3 flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
          >
            <Calculator size={18} />

            احسب أرباح وخسائر صفقة الذهب

            <ArrowLeft size={16} />
          </Link>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 13 — RELATED GUIDES
      ================================================= */}

      <ArticleSection
        id="related-guides"
        eyebrow="تعلم تداول الذهب"
        title="أدلة ومقالات متعلقة بتداول الذهب"
      >
        <Paragraph>
          لا يعتمد تداول الذهب على الحسابات
          المالية وحدها، بل يتطلب أيضاً فهم
          طبيعة السوق والعوامل الاقتصادية
          المؤثرة في السعر، ومنها أسعار الفائدة
          والدولار الأمريكي وبيانات التضخم.
        </Paragraph>

        <RelatedGoldGuides />

        <Paragraph>
          يمكنك أيضاً التعرف على{" "}
          <Link
            href={LINKS.goldInflation}
            className="font-bold text-[#176ac8] hover:underline"
          >
            تأثير بيانات التضخم الأمريكية على الذهب
          </Link>{" "}
          ومتابعة جلسات الأسواق العالمية عبر{" "}
          <Link
            href={LINKS.marketHours}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أداة ساعات تداول الأسواق
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 14 — FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="إجابات مختصرة"
        title="الأسئلة الشائعة حول حساب أرباح وخسائر الذهب"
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
      </ArticleSection>

      {/* =================================================
          SECTION 15 — SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع"
        title="المصادر"
      >
        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              أُعد هذا المقال والحاسبة لأغراض تعليمية
              ومعلوماتية. جميع الأسعار والأمثلة
              المستخدمة افتراضية وليست توصيات
              بالتداول أو أسعاراً لحظية. ينطوي
              تداول الذهب باستخدام عقود الفروقات
              والرافعة المالية على مخاطر مالية
              مرتفعة، وقد تختلف النتائج الفعلية
              عن الحسابات التقديرية بسبب شروط
              التنفيذ والتكاليف وتقلبات السوق.
            </p>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* ================= END ARTICLE ================= */
