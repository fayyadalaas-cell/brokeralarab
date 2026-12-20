import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  CircleDollarSign,
  Calculator,
  Clock3,
  Landmark,
  Scale,
  Globe2,
  Coins,
  Info,
  BookOpen,
  ExternalLink,
  ClipboardCheck,
  Layers3,
  TrendingUp,
  FileCheck2,
  Percent,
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
   ISLAMIC TRADING ACCOUNTS
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "islamic-trading-accounts";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/islamic-trading-accounts.webp";

const ARTICLE = {
  title: "حساب التداول الإسلامي – الشروط والرسوم",

  seoTitle: "حساب التداول الإسلامي – الشروط والرسوم",

  shortTitle: "شروط ورسوم الحساب الإسلامي",

  description:
    "تعرف على حساب التداول الإسلامي الخالي من السواب وفوائد التبييت، وشروط فتحه في الدول العربية، والرسوم المحتملة والفرق بين الحساب الإسلامي والعادي لدى شركات الفوركس.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "حساب التداول الإسلامي في الفوركس بدون سواب أو فوائد تبييت وشروط ورسوم الحسابات الإسلامية",

  heroCaption:
    "تقدم العديد من شركات التداول حسابات خالية من فوائد التبييت للعملاء المؤهلين في الدول الإسلامية، وفق شروط تختلف من وسيط إلى آخر.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  swapFees:
    "/articles/forex-swap-fees-calculation",

  spread:
    "/learn-trading/spread",

  spreadTypes:
    "/articles/fixed-vs-variable-spread",

  leverage:
    "/articles/high-leverage-trading-risks",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  license:
    "/articles/how-to-verify-forex-broker-license",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  saudiBrokers:
    "/best-brokers/saudi-arabia",

  uaeBrokers:
    "/best-brokers/uae",

  kuwaitBrokers:
    "/best-brokers/kuwait",

  compare:
    "/compare",
};

/* =========================================================
   OFFICIAL BROKER POLICIES
========================================================= */

const RESEARCH = {
  exness: {
    title: "Exness – Swap-Free Status",
    url:
      "https://get.exness.help/hc/en-us/articles/18055079599132-Swap-free-status-Islamic-countries",
  },

  xs: {
    title: "XS – Swap-Free Accounts",
    url:
      "https://www.xs.com/en/accounts/swap-rates/swap-free-accounts/",
  },

  equiti: {
    title: "Equiti – Swap-Free Account Conditions",
    url:
      "https://www.equiti.com/uae-en/frequently-asked-questions/",
  },
};

const sources = Object.values(RESEARCH);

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

  tags: [
    "الحساب الإسلامي",
    "حسابات التداول",
    "الفوركس",
    "السواب",
    "فوائد التبييت",
    "رسوم التداول",
  ],

  keywords: [
    "حساب التداول الإسلامي",
    "حساب الفوركس الإسلامي",
    "حساب تداول إسلامي بدون فوائد",
    "حساب تداول بدون سواب",
    "شروط الحساب الإسلامي",
    "رسوم الحساب الإسلامي",
    "فتح حساب تداول إسلامي",
    "الفرق بين الحساب الإسلامي والعادي",
    "مميزات الحساب الإسلامي",
    "عيوب الحساب الإسلامي",
    "الحساب الإسلامي في السعودية",
    "حساب تداول إسلامي في الكويت",
    "الحساب الإسلامي في الإمارات",
    "تداول الذهب بحساب إسلامي",
    "الحساب الخالي من فوائد التبييت",
    "Islamic Trading Account",
    "Swap Free Account",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Islamic Trading Account",
    },
    {
      "@type": "Thing",
      name: "Swap-Free Forex Account",
    },
    {
      "@type": "Thing",
      name: "Overnight Financing",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Trading Fees",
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
    id: "what-is-islamic-account",
    label: "ما هو حساب التداول الإسلامي؟",
  },
  {
    id: "islamic-account-requirements",
    label: "شروط فتح حساب تداول إسلامي",
  },
  {
    id: "islamic-vs-standard",
    label: "الفرق بين الحساب الإسلامي والعادي",
  },
  {
    id: "islamic-account-fees",
    label: "رسوم الحساب الإسلامي",
  },
  {
    id: "trading-cost-example",
    label: "مثال على حساب تكاليف التداول",
  },
  {
    id: "supported-instruments",
    label: "الأدوات المالية المشمولة بالإعفاء",
  },
  {
    id: "advantages-disadvantages",
    label: "مزايا وعيوب الحساب الإسلامي",
  },
  {
    id: "islamic-account-brokers",
    label: "شركات التداول التي توفر حسابات إسلامية",
  },
  {
    id: "islamic-account-sharia",
    label: "هل الحساب الإسلامي متوافق مع الشريعة؟",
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`علم ${name}`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[19px] !w-[28px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function AccountSummary() {
  const items = [
    {
      title: "فوائد التبييت",

      value: "بدون سواب",

      description:
        "للصفقات والأدوات المشمولة بالإعفاء.",

      icon: <Clock3 size={23} />,

      color:
        "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    {
      title: "السبريد والعمولات",

      value: "حسب الحساب",

      description:
        "تستمر تكاليف تنفيذ الصفقات المعتادة.",

      icon: <Percent size={23} />,

      color:
        "border-blue-200 bg-blue-50 text-[#176ac8]",
    },
    {
      title: "الدول المؤهلة",

      value: "الدول الإسلامية",

      description:
        "وفق دولة الإقامة وسياسة كل شركة.",

      icon: <Globe2 size={23} />,

      color:
        "border-amber-200 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="حساب التداول الإسلامي في لمحة"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {items.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl border p-3 sm:p-4 ${item.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {item.icon}
              </div>

              <div className="min-w-0">

                <div className="text-[10px] font-bold sm:text-[12px]">
                  {item.title}
                </div>

                <div className="mt-0.5 text-[15px] font-black sm:text-[19px]">
                  {item.value}
                </div>

              </div>

            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>

          </div>
        ))}

      </div>
    </Panel>
  );
}

/* =========================================================
   ISLAMIC ACCOUNT ELIGIBILITY
========================================================= */

const arabCountries = [
  {
    name: "السعودية",
    country: "sa",
  },
  {
    name: "الإمارات",
    country: "ae",
  },
  {
    name: "الكويت",
    country: "kw",
  },
  {
    name: "قطر",
    country: "qa",
  },
  {
    name: "مصر",
    country: "eg",
  },
  {
    name: "الأردن",
    country: "jo",
  },
  {
    name: "البحرين",
    country: "bh",
  },
  {
    name: "عمان",
    country: "om",
  },
  {
    name: "العراق",
    country: "iq",
  },
  {
    name: "لبنان",
    country: "lb",
  },
  {
    name: "الجزائر",
    country: "dz",
  },
  {
    name: "ليبيا",
    country: "ly",
  },
];

function EligibleCountries() {
  return (
    <Panel
      title="أمثلة على الدول التي تشملها برامج الحسابات الإسلامية"
      icon={<Globe2 size={22} />}
    >

      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-2 xl:grid-cols-6">

        {arabCountries.map((country) => (

          <div
            key={country.country}
            className="flex min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-white px-1.5 py-2.5 sm:gap-2 sm:px-3 sm:py-3"
          >

            <CountryFlag
              country={country.country}
              name={country.name}
            />

            <span className="truncate text-[10px] font-black text-[#102747] sm:text-[13px]">
              {country.name}
            </span>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        أمثلة على دول عربية تشملها بعض برامج الإعفاء
        من السواب. تختلف أهلية العملاء وتوافر الخدمات
        بحسب شركة التداول والكيان القانوني ودولة الإقامة.

      </div>

    </Panel>
  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

function AccountOpeningSteps() {
  const steps = [
    {
      title: "التسجيل لدى الشركة",

      description:
        "إنشاء حساب لدى وسيط يوفر خاصية التداول دون سواب.",
    },
    {
      title: "التحقق من الإقامة",

      description:
        "استكمال التحقق من الهوية والعنوان وفق متطلبات الشركة.",
    },
    {
      title: "تفعيل الإعفاء",

      description:
        "التأكد من تفعيل الخاصية تلقائياً أو طلبها من الدعم.",
    },
    {
      title: "مراجعة الشروط",

      description:
        "التحقق من الأدوات المشمولة وفترات الإعفاء والرسوم المحتملة.",
    },
  ];

  return (
    <Panel
      title="خطوات تفعيل الحساب الإسلامي"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {steps.map((step, index) => (

          <div
            key={step.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[12px] font-black text-white sm:h-9 sm:w-9">
                {index + 1}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   ISLAMIC VS STANDARD ACCOUNT
========================================================= */

const comparisonRows = [
  {
    feature: "فوائد التبييت",

    standard: "قد تُخصم أو تُضاف",

    islamic: "معفى وفق الشروط",
  },
  {
    feature: "السبريد",

    standard: "حسب نوع الحساب",

    islamic: "حسب نوع الحساب",
  },
  {
    feature: "عمولة التنفيذ",

    standard: "حسب الحساب",

    islamic: "حسب الحساب",
  },
  {
    feature: "الرسوم الإدارية",

    standard: "وفق سياسة الوسيط",

    islamic: "قد تفرض رسوم بديلة",
  },
  {
    feature: "مدة الاحتفاظ",

    standard: "وفق مواصفات العقد",

    islamic: "قد ترتبط بفترة إعفاء",
  },
  {
    feature: "الرافعة المالية",

    standard: "حسب الكيان والحساب",

    islamic: "حسب الكيان والحساب",
  },
  {
    feature: "الأدوات المالية",

    standard: "حسب الوسيط",

    islamic: "قد توجد استثناءات",
  },
  {
    feature: "شروط الأهلية",

    standard: "شروط التسجيل العامة",

    islamic: "حسب الدولة وسياسة الوسيط",
  },
];

function AccountComparison() {
  return (
    <Panel
      title="مقارنة الحساب الإسلامي بالحساب العادي"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="rtl"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[29%] px-2 py-3 text-right text-[10px] font-black sm:px-4 sm:text-[13px]">
                المقارنة
              </th>

              <th className="w-[35.5%] px-1.5 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                الحساب العادي
              </th>

              <th className="w-[35.5%] bg-emerald-100/60 px-1.5 py-3 text-center text-[10px] font-black text-emerald-800 sm:px-4 sm:text-[13px]">
                الحساب الإسلامي
              </th>

            </tr>

          </thead>

          <tbody>

            {comparisonRows.map((row, index) => (

              <tr
                key={row.feature}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fc]"
                }`}
              >

                <td className="px-2 py-2.5 text-right text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
                  {row.feature}
                </td>

                <td className="px-1.5 py-2.5 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:py-4 sm:text-[12px]">
                  {row.standard}
                </td>

                <td className="bg-emerald-50/50 px-1.5 py-2.5 text-center text-[10px] font-bold leading-5 text-emerald-800 sm:px-4 sm:py-4 sm:text-[12px]">
                  {row.islamic}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        المقارنة توضح الفروق العامة، وقد تختلف المواصفات
        الفعلية بين شركات التداول وأنواع الحسابات.

      </div>

    </Panel>
  );
}

/* =========================================================
   FEE MODELS
========================================================= */

function SwapFreeModels() {
  const models = [
    {
      title: "إعفاء دون رسوم تبييت بديلة",

      description:
        "لا يطبق السواب أو رسم احتفاظ بديل على الصفقات المشمولة خلال مدة الإعفاء المحددة.",

      icon: <CheckCircle2 size={24} />,

      color:
        "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    {
      title: "إعفاء لفترة محددة",

      description:
        "يُعفى المركز من السواب خلال عدد محدد من الأيام، وقد تعود الرسوم بعد انتهاء الفترة.",

      icon: <Clock3 size={24} />,

      color:
        "border-blue-200 bg-blue-50 text-[#176ac8]",
    },
    {
      title: "رسوم إدارية بديلة",

      description:
        "يُلغى السواب التقليدي، لكن قد تُطبق رسوم إدارية أو رسوم احتفاظ وفق مواصفات الأداة.",

      icon: <FileCheck2 size={24} />,

      color:
        "border-amber-200 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="نماذج الحسابات الخالية من السواب"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {models.map((model) => (

          <div
            key={model.title}
            className={`rounded-xl border p-3 sm:p-4 ${model.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {model.icon}
              </div>

              <div className="text-[13px] font-black leading-6 sm:text-[16px]">
                {model.title}
              </div>

            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {model.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function TradingFeeCards() {
  const fees = [
    {
      title: "السبريد",

      description:
        "الفرق بين سعر الشراء والبيع عند تنفيذ الصفقة.",

      icon: <ArrowLeftRight size={21} />,
    },
    {
      title: "عمولة التداول",

      description:
        "عمولة قد تطبق على فتح الصفقة أو إغلاقها.",

      icon: <CircleDollarSign size={21} />,
    },
    {
      title: "الرسوم الإدارية",

      description:
        "قد ترتبط بمدة الاحتفاظ أو نوع الأداة المالية.",

      icon: <FileCheck2 size={21} />,
    },
    {
      title: "رسوم أخرى",

      description:
        "مثل تحويل العملات أو الإيداع والسحب عند انطباقها.",

      icon: <Wallet size={21} />,
    },
  ];

  return (
    <Panel
      title="التكاليف المحتملة في الحساب الإسلامي"
      icon={<Coins size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {fees.map((fee) => (

          <div
            key={fee.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                {fee.icon}
              </span>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {fee.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {fee.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   HYPOTHETICAL TRADING COST EXAMPLE
========================================================= */

function CostExample() {
  const examples = [
    {
      title: "الحساب العادي",

      spread: "$10",

      overnight: "$15",

      total: "$25",

      description:
        "سواب سلبي بقيمة 3 دولارات لكل وحدة تبييت.",

      className:
        "border-slate-200 bg-white text-[#102747]",
    },
    {
      title: "حساب إسلامي معفى",

      spread: "$10",

      overnight: "$0",

      total: "$10",

      description:
        "إعفاء كامل من السواب والرسوم البديلة خلال المثال.",

      className:
        "border-emerald-200 bg-emerald-50/70 text-emerald-700",
    },
    {
      title: "حساب برسوم إدارية",

      spread: "$10",

      overnight: "$8",

      total: "$18",

      description:
        "إعفاء لأول 3 وحدات، ثم 4 دولارات لكل وحدة متبقية.",

      className:
        "border-amber-200 bg-amber-50/70 text-amber-700",
    },
  ];

  return (
    <Panel
      title="مقارنة افتراضية لتكلفة الاحتفاظ بصفقة"
      icon={<Calculator size={22} />}
    >

      <div className="mb-3 grid grid-cols-3 gap-2 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4">

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            زوج العملات
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]"
          >
            EUR/USD
          </div>

        </div>

        <div className="border-x border-slate-100 text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            حجم الصفقة
          </div>

          <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]">
            1 لوت
          </div>

        </div>

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            وحدات التبييت
          </div>

          <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]">
            5
          </div>

        </div>

      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">

        {examples.map((example) => (

          <div
            key={example.title}
            className={`flex min-w-0 flex-col rounded-xl border p-2 sm:p-4 ${example.className}`}
          >

            <div className="flex min-h-[39px] items-center justify-center text-center text-[10px] font-black leading-5 sm:min-h-0 sm:text-[15px]">
              {example.title}
            </div>

            <div className="mt-2 space-y-2 sm:mt-4">

              <div className="rounded-lg bg-white px-1.5 py-2 text-center sm:flex sm:items-center sm:justify-between sm:px-3">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  السبريد
                </div>

                <bdi
                  dir="ltr"
                  className="text-[13px] font-black sm:text-[17px]"
                >
                  {example.spread}
                </bdi>

              </div>

              <div className="rounded-lg bg-white px-1.5 py-2 text-center sm:flex sm:items-center sm:justify-between sm:px-3">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  الاحتفاظ
                </div>

                <bdi
                  dir="ltr"
                  className="text-[13px] font-black sm:text-[17px]"
                >
                  {example.overnight}
                </bdi>

              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:mt-4 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[12px]">
                الإجمالي
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[21px] font-black sm:text-[30px]"
              >
                {example.total}
              </div>

            </div>

            <div className="mt-3 hidden text-center text-[11px] leading-6 text-slate-600 sm:block">
              {example.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        الأرقام افتراضية للتوضيح وليست أسعاراً لشركات
        محددة. يفترض المثال عدم وجود عمولة تنفيذ منفصلة،
        وثبات تكلفة السبريد، وخمس وحدات تبييت دون
        مضاعفات أسبوعية أو رسوم إضافية. تختلف النتائج
        الفعلية بحسب العقد وسياسة الوسيط.

      </div>

    </Panel>
  );
}

/* =========================================================
   FINANCIAL INSTRUMENTS
========================================================= */

const instruments = [
  {
    name: "أزواج العملات الرئيسية",

    symbol: "EUR/USD",

    description:
      "تشملها العديد من برامج الإعفاء.",
  },
  {
    name: "الذهب والمعادن",

    symbol: "XAU/USD",

    description:
      "قد تكون مؤهلة بشروط مختلفة.",
  },
  {
    name: "النفط والطاقة",

    symbol: "USOIL",

    description:
      "تختلف الشروط حسب نوع العقد.",
  },
  {
    name: "المؤشرات العالمية",

    symbol: "US500",

    description:
      "تختلف رسوم الاحتفاظ حسب الوسيط.",
  },
  {
    name: "عقود فروقات الأسهم",

    symbol: "Stock CFDs",

    description:
      "قد تستثنى من بعض برامج الإعفاء.",
  },
  {
    name: "العملات الرقمية",

    symbol: "BTC/USD",

    description:
      "قد تخضع لفترات إعفاء خاصة.",
  },
];

function EligibleInstruments() {
  return (
    <Panel
      title="الأدوات المالية والحسابات الخالية من السواب"
      icon={<TrendingUp size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">

        {instruments.map((instrument) => (

          <div
            key={instrument.symbol}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="rounded-lg bg-[#edf4fc] px-1.5 py-2 text-[12px] font-black text-[#176ac8] sm:text-[17px]"
            >
              {instrument.symbol}
            </div>

            <div className="mt-2 text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
              {instrument.name}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {instrument.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        توافر الأداة داخل الحساب لا يعني بالضرورة
        شمولها بالإعفاء من فوائد التبييت، كما أن هذه
        الأمثلة لا تمثل حكماً شرعياً على تداولها.

      </div>

    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function ProsAndCons() {
  const advantages = [
    "الإعفاء من فوائد التبييت للأدوات المؤهلة.",
    "عدم تلقي أو دفع السواب التقليدي خلال فترة الإعفاء.",
    "إمكانية استخدام منصات التداول المعتادة.",
    "تقليل بعض تكاليف الاحتفاظ بالصفقات.",
  ];

  const limitations = [
    "قد توجد رسوم إدارية أو رسوم احتفاظ بديلة.",
    "قد يكون الإعفاء محدوداً ببعض الأدوات.",
    "تختلف شروط الأهلية حسب دولة الإقامة.",
    "لا يلغي الإعفاء مخاطر الرافعة المالية.",
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/50">

        <div className="flex items-center gap-2 bg-emerald-100/70 px-3 py-3 font-black text-emerald-800 sm:px-4">

          <CheckCircle2
            size={21}
            className="shrink-0"
          />

          <span className="text-[14px] sm:text-[17px]">
            مزايا الحساب الإسلامي
          </span>

        </div>

        <div className="space-y-3 p-3 sm:p-4">

          {advantages.map((item) => (

            <div
              key={item}
              className="flex items-start gap-2.5"
            >

              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-amber-200 bg-amber-50/50">

        <div className="flex items-center gap-2 bg-amber-100/70 px-3 py-3 font-black text-amber-800 sm:px-4">

          <AlertTriangle
            size={21}
            className="shrink-0"
          />

          <span className="text-[14px] sm:text-[17px]">
            القيود والعيوب المحتملة
          </span>

        </div>

        <div className="space-y-3 p-3 sm:p-4">

          {limitations.map((item) => (

            <div
              key={item}
              className="flex items-start gap-2.5"
            >

              <Info
                size={17}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER DATA
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "equiti",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  exness:
    "توفر خاصية الإعفاء من السواب تلقائياً للعملاء المسجلين من الدول الإسلامية المؤهلة، وفق سياسة الشركة.",

  xs:
    "توفر حسابات خالية من السواب للعملاء المؤهلين، وقد تختلف مدة الإعفاء باختلاف الأداة المالية.",

  equiti:
    "توفر حسابات خالية من السواب على أدوات مالية محددة، مع اختلاف الاستثناءات والرسوم والشروط حسب الحساب والكيان.",
};

const brokerPolicies: Record<string, string> = {
  exness: RESEARCH.exness.url,
  xs: RESEARCH.xs.url,
  equiti: RESEARCH.equiti.url,
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Islamic account brokers:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );

  } catch (error) {
    console.error(
      "Islamic account broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(
  url: string | null
) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;

  } catch {
    return null;
  }
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function IslamicBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            شركات توفر حسابات تداول إسلامية
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          تعرف على حسابات التداول الخالية من السواب
          وشروط الأهلية والتكاليف لدى شركات الفوركس.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[120px]"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          broker.slug === "exness"
                            ? "scale(0.95)"
                            : "scale(1.4)",
                      }}
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[19px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[46px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >
                    {broker.rating !== null
                      ? Number(
                          broker.rating
                        ).toFixed(2)
                      : "—"}
                  </span>

                  <span
                    dir="ltr"
                    className="text-[10px] text-slate-500"
                  >
                    / 5
                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">
                {brokerDescriptions[broker.slug]}
              </p>

              <div className="mb-2 text-center">

                <a
                  href={brokerPolicies[broker.slug]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 text-[10px] font-bold !text-[#176ac8] !no-underline hover:underline sm:text-[11px]"
                >
                  شروط الحساب الإسلامي

                  <ExternalLink size={12} />

                </a>

              </div>

              <div className="mt-1 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    فتح حساب
                  </a>

                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  تقييم الشركة
                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        الشركات المعروضة جزء من دليل بروكر العرب
        وليست ترتيباً لأفضل شركات التداول الإسلامية.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        تختلف شروط الإعفاء من السواب وخدمات التداول
        بحسب الكيان القانوني وبلد إقامة العميل.

      </div>

    </aside>
  );
}

/* =========================================================
   PRE-OPENING CHECKLIST
========================================================= */

function AccountChecklist() {
  const items = [
    "هل الإعفاء يُطبق تلقائياً على المقيمين في دولتي؟",
    "هل يشمل الحساب الإسلامي الأدوات التي أريد تداولها؟",
    "هل توجد مدة محددة للإعفاء من السواب؟",
    "هل توجد رسوم إدارية أو رسوم احتفاظ بديلة؟",
    "هل يختلف السبريد أو العمولة عن الحساب العادي؟",
    "هل يمكن للشركة إلغاء الإعفاء أو تغيير شروطه؟",
  ];

  return (
    <Panel
      title="أسئلة مهمة قبل فتح حساب إسلامي"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {items.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white px-3 py-2.5 sm:py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <span className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   COUNTRY BROKER GUIDES
========================================================= */

function CountryBrokerGuides() {
  const countries = [
    {
      name: "السعودية",
      country: "sa",
      href: LINKS.saudiBrokers,
    },
    {
      name: "الإمارات",
      country: "ae",
      href: LINKS.uaeBrokers,
    },
    {
      name: "الكويت",
      country: "kw",
      href: LINKS.kuwaitBrokers,
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-4">

      <div className="mb-3 flex items-center gap-2">

        <Globe2
          size={21}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          دليل شركات التداول حسب الدولة
        </div>

      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        {countries.map((country) => (

          <Link
            key={country.country}
            href={country.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-[#dce6ef] bg-white px-2 py-3 !no-underline transition hover:border-blue-300 sm:flex-row sm:justify-between sm:px-4"
          >

            <div className="flex min-w-0 items-center gap-2">

              <CountryFlag
                country={country.country}
                name={country.name}
              />

              <span className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {country.name}
              </span>

            </div>

            <ArrowLeft
              size={17}
              className="hidden shrink-0 text-[#176ac8] sm:block"
            />

          </Link>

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
      "ما هو حساب التداول الإسلامي؟",

    answer:
      "هو حساب تداول أو خاصية توفرها بعض شركات الفوركس لإعفاء الصفقات والأدوات المؤهلة من فوائد التبييت التقليدية المعروفة بالسواب. وتختلف شروط الإعفاء وفتراته والرسوم الأخرى بحسب شركة التداول.",
  },
  {
    question:
      "هل الحساب الإسلامي مجاني بالكامل؟",

    answer:
      "لا. الإعفاء من فوائد التبييت لا يعني إلغاء جميع تكاليف التداول. فقد يستمر احتساب السبريد وعمولات التنفيذ، وقد توجد رسوم إدارية أو رسوم أخرى حسب شروط الحساب.",
  },
  {
    question:
      "هل يمكن فتح حساب تداول إسلامي في السعودية؟",

    answer:
      "تقدم عدة شركات حسابات خالية من السواب للعملاء المقيمين في السعودية ضمن سياسات الأهلية الخاصة بها. ويجب التحقق من توافر الخدمة والترخيص والكيان القانوني وشروط الحساب قبل التسجيل.",
  },
  {
    question:
      "هل الحساب الإسلامي متاح على MT4 وMT5؟",

    answer:
      "نعم، توفر بعض الشركات الحسابات الخالية من السواب عبر ميتاتريدر 4 وميتاتريدر 5 ومنصات أخرى. يعتمد توفرها على نوع الحساب والمنصة وشروط الوسيط.",
  },
  {
    question:
      "هل يمكن تداول الذهب بحساب إسلامي؟",

    answer:
      "تتيح بعض شركات التداول الإعفاء من السواب على عقود الذهب، لكن قد توجد مدة إعفاء أو رسوم بديلة أو استثناءات. ولا تعني خاصية الإعفاء وحدها أن كل صور تداول الذهب متوافقة مع الشريعة.",
  },
  {
    question:
      "هل يمكن تحويل الحساب العادي إلى حساب إسلامي؟",

    answer:
      "تسمح بعض الشركات بتحويل الحساب القائم إلى حساب خالٍ من السواب من خلال منطقة العميل أو التواصل مع الدعم، بينما تطبق شركات أخرى الخاصية تلقائياً بحسب بلد التسجيل والأهلية.",
  },
  {
    question:
      "هل يمكن أن تفرض الشركة رسوماً بعد عدة أيام؟",

    answer:
      "نعم، قد يكون الإعفاء من السواب محدوداً بفترة معينة، أو قد تبدأ رسوم إدارية أو رسوم احتفاظ بعد انتهائها. لذلك يجب مراجعة شروط كل أداة مالية بشكل منفصل.",
  },
  {
    question:
      "هل الحساب الخالي من السواب يجعل التداول حلالاً؟",

    answer:
      "الإعفاء من فوائد التبييت يعالج جانباً محدداً من تكاليف التداول، لكنه لا يكفي وحده للحكم على مشروعية جميع المعاملات. يعتمد الحكم الشرعي أيضاً على طبيعة العقد والأداة المالية والملكية والرافعة وشروط المعاملة.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function IslamicTradingAccountsPage() {

  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="دليل حسابات التداول"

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

            تقدم العديد من شركات تداول الفوركس
            حسابات إسلامية مخصصة للعملاء المقيمين
            في الدول الإسلامية، تتيح لهم التداول
            دون دفع أو تلقي فوائد التبييت التقليدية
            على الصفقات المشمولة بالإعفاء.

            وتعرف هذه الحسابات أيضاً باسم{" "}

            <Strong>
              الحسابات الخالية من السواب
              (Swap-Free Accounts)
            </Strong>

            .

          </Paragraph>

          <Paragraph>

            ويحظى الحساب الإسلامي باهتمام واسع
            لدى المتداولين في السعودية والكويت
            والإمارات والأردن ومصر وغيرها من
            الدول العربية، خصوصاً لدى من يحتفظون
            بصفقات الفوركس والذهب مفتوحة
            لأكثر من يوم تداول.

          </Paragraph>

          <Paragraph>

            ومع ذلك، لا يعني الحساب الإسلامي
            بالضرورة أن التداول يتم دون أي تكاليف،
            فقد تختلف شروط الإعفاء والأدوات المؤهلة
            والرسوم الإدارية بين شركات التداول.

            يوضح هذا الدليل من بروكر العرب
            آلية عمل الحساب الإسلامي وشروط فتحه
            وتكاليفه والفرق بينه وبين الحساب العادي.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS AN ISLAMIC ACCOUNT?
      ==================================================== */}

      <ArticleSection
        id="what-is-islamic-account"
        eyebrow="حسابات التداول"
        title="ما هو حساب التداول الإسلامي؟"
      >

        <Paragraph>

          حساب التداول الإسلامي أو{" "}

          <Strong>Islamic Trading Account</Strong>

          {" "}هو حساب أو خاصية تداول توفرها بعض
          شركات الفوركس لإلغاء رسوم السواب
          التقليدية على المراكز المفتوحة بعد
          موعد التبييت اليومي لدى الوسيط،
          وفق شروط الإعفاء المعمول بها.

        </Paragraph>

        <AccountSummary />

        <Paragraph>

          في حسابات التداول العادية، قد يؤدي
          الاحتفاظ بصفقة مفتوحة بعد موعد
          التبييت إلى خصم تكلفة تمويل من
          الحساب أو إضافة قيمة إليه.

          وتعرف هذه التسوية باسم السواب،
          وتتأثر بأسعار الفائدة واتجاه الصفقة
          ومواصفات الأداة المالية.

        </Paragraph>

        <Paragraph>

          أما في الحساب الإسلامي، فلا يدفع
          المتداول ولا يحصل على السواب التقليدي
          بالنسبة للصفقات المشمولة بالإعفاء.

          ومع ذلك، تستمر آلية تنفيذ أوامر
          التداول والسبريد والعمولات بحسب
          نوع الحساب.

        </Paragraph>

        <Note title="الحساب الإسلامي ليس منصة تداول منفصلة">

          قد يكون الحساب الإسلامي خاصية تضاف إلى
          الحساب القياسي أو حساب السبريد الخام،
          وليس بالضرورة نوع حساب مستقلاً.

          ويمكن استخدام منصات مثل MT4 وMT5
          عندما يدعم الوسيط هذه الخاصية عليها.

        </Note>

        <Paragraph>

          لفهم طريقة احتساب السواب في الحسابات
          التقليدية، يمكنك الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. ISLAMIC ACCOUNT REQUIREMENTS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-requirements"
        eyebrow="شروط الأهلية"
        title="شروط فتح حساب تداول إسلامي"
      >

        <Paragraph>

          تعتمد أهلية الحصول على حساب تداول
          إسلامي على سياسة شركة التداول والكيان
          القانوني الذي يسجل العميل من خلاله.

          وتمنح بعض الشركات خاصية الإعفاء
          من السواب تلقائياً للعملاء المسجلين
          من قائمة محددة من الدول الإسلامية،
          بينما تتطلب شركات أخرى تقديم طلب
          لتفعيل الحساب الإسلامي.

        </Paragraph>

        <EligibleCountries />

        <SubHeading>
          ما المتطلبات الأساسية لفتح الحساب؟
        </SubHeading>

        <Paragraph>

          يخضع الحساب الإسلامي عادة لمتطلبات
          فتح حسابات التداول المعتادة، التي تشمل
          تقديم البيانات الشخصية والتحقق من
          الهوية والعنوان واستكمال إجراءات
          معرفة العميل.

          وقد يرتبط تفعيل الخاصية بدولة الإقامة
          أو معايير أهلية إضافية تحددها الشركة.

        </Paragraph>

        <AccountOpeningSteps />

        <SubHeading>
          هل الحساب الإسلامي متاح تلقائياً للعرب؟
        </SubHeading>

        <Paragraph>

          نعم، تتبع بعض شركات التداول هذه السياسة
          للعملاء المسجلين من الدول المؤهلة.

          فعلى سبيل المثال، توضح إكسنس في
          سياستها الرسمية أنها تمنح حالة
          الإعفاء من السواب تلقائياً للعملاء
          المسجلين من دول إسلامية محددة.

          لكن هذه السياسة ليست موحدة لدى
          جميع شركات التداول، ولا تعتمد
          الأهلية على اللغة العربية أو
          الجنسية وحدهما.

        </Paragraph>

        <Note title="تحقق من حالة حسابك قبل التداول">

          لا يكفي أن تعرض الشركة حساباً إسلامياً
          على موقعها الإلكتروني. يجب التأكد من
          تفعيل الإعفاء فعلياً على حسابك،
          ومراجعة الشروط الخاصة بالأدوات
          التي ترغب في تداولها.

        </Note>

      </ArticleSection>

      {/* ===================================================
          03. ISLAMIC VS STANDARD ACCOUNT
      ==================================================== */}

      <ArticleSection
        id="islamic-vs-standard"
        eyebrow="مقارنة الحسابات"
        title="الفرق بين الحساب الإسلامي والحساب العادي"
      >

        <Paragraph>

          يتمثل الفرق الأساسي بين الحساب
          الإسلامي والعادي في طريقة معالجة
          تكاليف الاحتفاظ بالصفقات بعد موعد
          التبييت اليومي.

          أما خصائص الحساب الأخرى، مثل
          السبريد والرافعة المالية وحجم العقود
          ومنصات التداول، فقد تكون متشابهة
          أو تختلف تبعاً لنوع الحساب والوسيط.

        </Paragraph>

        <AccountComparison />

        <SubHeading>
          هل يختلف السبريد في الحساب الإسلامي؟
        </SubHeading>

        <Paragraph>

          لا توجد قاعدة موحدة تفرض سبريداً
          مختلفاً على الحسابات الإسلامية.

          فقد تقدم بعض الشركات الحساب
          الإسلامي بنفس فروق الأسعار
          والعمولات المعمول بها في الحساب
          العادي، بينما قد تعتمد شركات
          أخرى نماذج تسعير مختلفة.

        </Paragraph>

        <Paragraph>

          ويمكنك التعرف على طريقة احتساب
          فروق الأسعار من خلال دليل{" "}

          <InternalLink href={LINKS.spread}>
            ما هو السبريد في التداول؟
          </InternalLink>

          {" "}ومقالة{" "}

          <InternalLink href={LINKS.spreadTypes}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. ISLAMIC ACCOUNT FEES
      ==================================================== */}

      <ArticleSection
        id="islamic-account-fees"
        eyebrow="تكاليف التداول"
        title="ما هي رسوم الحساب الإسلامي؟"
      >

        <Paragraph>

          يهدف الحساب الإسلامي إلى إلغاء
          فوائد التبييت التقليدية على الصفقات
          المؤهلة، وليس إلغاء جميع التكاليف
          المرتبطة بتداول الفوركس.

          ولذلك يجب التمييز بين حساب خالٍ
          من السواب وحساب خالٍ من جميع الرسوم.

        </Paragraph>

        <SwapFreeModels />

        <SubHeading>
          ما الرسوم التي قد تبقى في الحساب الإسلامي؟
        </SubHeading>

        <TradingFeeCards />

        <SubHeading>
          هل توجد حسابات إسلامية دون رسوم إدارية؟
        </SubHeading>

        <Paragraph>

          نعم، تقدم بعض شركات التداول إعفاء
          من السواب دون إضافة رسوم إدارية
          بديلة خلال فترة الإعفاء المقررة.

          وقد يستمر هذا الإعفاء بالنسبة لبعض
          الأدوات، بينما يخضع بعضها الآخر
          لشروط زمنية أو استثناءات.

        </Paragraph>

        <Paragraph>

          لذلك من المهم الاطلاع على مواصفات
          الأداة المالية، بدلاً من الاعتماد فقط
          على عبارة حساب إسلامي أو حساب
          بدون فوائد تبييت.

        </Paragraph>

        <Note title="انتبه إلى فترة الإعفاء من السواب">

          قد تبدأ رسوم الاحتفاظ أو رسوم التبييت
          بعد انتهاء فترة الإعفاء، بحسب سياسة
          الوسيط والأداة المالية. ويجب احتساب
          هذه التكاليف ضمن تكلفة الصفقة الإجمالية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. TRADING COST EXAMPLE
      ==================================================== */}

      <ArticleSection
        id="trading-cost-example"
        eyebrow="مثال تطبيقي"
        title="مثال على حساب تكاليف التداول بالحساب الإسلامي"
      >

        <Paragraph>

          لفهم التأثير المحتمل للحساب الإسلامي
          على تكاليف الاحتفاظ بالصفقات، لنفترض
          وجود صفقة بحجم لوت قياسي واحد
          على زوج اليورو مقابل الدولار الأمريكي،
          بتكلفة سبريد تعادل 10 دولارات.

          وبافتراض الاحتفاظ بها عبر خمس وحدات
          تبييت، يمكن أن تختلف تكلفتها حسب
          نموذج الحساب المستخدم.

        </Paragraph>

        <CostExample />

        <Paragraph>

          في النموذج الأول، بلغت تكلفة السواب
          السلبي 15 دولاراً، بالإضافة إلى
          10 دولارات تكلفة السبريد.

          وفي النموذج الثاني، لم يطبق أي سواب
          أو رسم احتفاظ بديل خلال المثال.

          أما النموذج الثالث، فقد تضمن رسوماً
          إدارية بعد انتهاء فترة الإعفاء،
          بلغت 8 دولارات.

        </Paragraph>

        <Paragraph>

          يوضح المثال أهمية النظر إلى إجمالي
          تكاليف الصفقة، وليس رسوم السواب
          وحدها، خصوصاً في الاستراتيجيات
          التي تعتمد على الاحتفاظ بالمراكز
          لفترات طويلة.

          وقد يكون السواب في الحساب العادي
          إيجابياً في بعض الحالات، بينما
          لا يحصل الحساب المعفى على هذه
          الإضافة بالنسبة للأدوات المشمولة.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. ELIGIBLE INSTRUMENTS
      ==================================================== */}

      <ArticleSection
        id="supported-instruments"
        eyebrow="الأسواق المالية"
        title="ما الأدوات المالية المشمولة بالحساب الإسلامي؟"
      >

        <Paragraph>

          لا تقتصر الحسابات الخالية من السواب
          بالضرورة على تداول أزواج العملات،
          إذ قد تمتد خاصية الإعفاء إلى الذهب
          والفضة وبعض المؤشرات والسلع
          والأدوات المالية الأخرى.

          ومع ذلك، تختلف قائمة الأدوات
          المؤهلة بصورة واضحة بين الوسطاء.

        </Paragraph>

        <EligibleInstruments />

        <SubHeading>
          تداول الذهب بالحساب الإسلامي
        </SubHeading>

        <Paragraph>

          يعد الذهب من الأدوات التي يهتم بها
          المتداولون الباحثون عن حسابات خالية
          من فوائد التبييت، خصوصاً عند الاحتفاظ
          بالصفقات لأكثر من يوم.

          وقد توفر الشركة إعفاءً على الذهب
          مقابل الدولار الأمريكي، بينما تطبق
          شروطاً مختلفة على المعادن أو العقود
          الأخرى.

        </Paragraph>

        <Paragraph>

          ومن المهم التمييز بين تداول الذهب
          من خلال عقود الفروقات وامتلاك الذهب
          الفعلي، لأن طبيعة كل معاملة
          ومخاطرها وشروطها تختلف عن الأخرى.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. ADVANTAGES AND LIMITATIONS
      ==================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="تقييم خصائص الحساب"
        title="مزايا وعيوب الحساب الإسلامي"
      >

        <Paragraph>

          تتمثل الميزة الرئيسية للحساب الإسلامي
          في الإعفاء من فوائد التبييت التقليدية
          على الصفقات المشمولة، وهو ما يجعله
          محل اهتمام لدى المتداولين الراغبين
          في تجنب هذه الفوائد.

          لكن من الضروري فهم القيود
          والشروط المرتبطة بالحساب.

        </Paragraph>

        <ProsAndCons />

        <SubHeading>
          هل يحتاج المتداول اليومي إلى حساب إسلامي؟
        </SubHeading>

        <Paragraph>

          بالنسبة لمن يفتحون ويغلقون صفقاتهم
          قبل موعد التبييت اليومي، لا يتم عادة
          احتساب السواب على هذه الصفقات
          في الحسابات التقليدية.

          ولذلك يظهر الفرق المرتبط بفوائد
          التبييت بصورة أوضح عند الاحتفاظ
          بالصفقات بعد موعد التسوية اليومية
          لدى الوسيط.

        </Paragraph>

        <Note title="الحساب الإسلامي لا يقلل مخاطر السوق تلقائياً">

          يبقى المتداول معرضاً لتقلبات الأسعار
          والخسائر ومتطلبات الهامش، حتى
          عند الإعفاء من السواب.

          كما أن استخدام الحساب الإسلامي
          لا يلغي المخاطر الناتجة عن{" "}

          <InternalLink href={LINKS.leverage}>
            التداول بالرافعة المالية العالية
          </InternalLink>

          .

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. ISLAMIC ACCOUNT BROKERS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-brokers"
        eyebrow="شركات تداول الفوركس"
        title="شركات التداول التي توفر حسابات إسلامية"
      >

        <Paragraph>

          توفر العديد من شركات الفوركس
          حسابات إسلامية أو برامج إعفاء
          من السواب للعملاء المؤهلين،
          خصوصاً المقيمين في الدول الإسلامية.

          وتختلف آلية التفعيل ومدة الإعفاء
          والأدوات المالية المشمولة من
          شركة إلى أخرى.

        </Paragraph>

        <IslamicBrokerShowcase brokers={brokers} />

        <SubHeading>
          كيف تتحقق من شروط الحساب الإسلامي؟
        </SubHeading>

        <Paragraph>

          بالإضافة إلى مراجعة سياسة الإعفاء
          من السواب، ينبغي تقييم الكيان
          القانوني للشركة ومعرفة الجهات
          الرقابية التي تشرف على الحساب
          وشروط حماية الأموال والسحب.

          ويمكنك الاطلاع على دليل{" "}

          <InternalLink href={LINKS.license}>
            كيفية التحقق من ترخيص شركة التداول
          </InternalLink>

          {" "}ومقالة{" "}

          <InternalLink href={LINKS.clientFunds}>
            كيف تحمي شركات التداول أموال العملاء؟
          </InternalLink>

          .

        </Paragraph>

        <AccountChecklist />

        <CountryBrokerGuides />

        <Paragraph>

          كما يتيح لك بروكر العرب استخدام{" "}

          <InternalLink href={LINKS.compare}>
            أداة مقارنة شركات التداول
          </InternalLink>

          {" "}للاطلاع على اختلافات الحسابات
          والتكاليف والتراخيص ومنصات التداول.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. SHARIA AND SWAP-FREE ACCOUNTS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-sharia"
        eyebrow="الاعتبارات الشرعية"
        title="هل حساب التداول الإسلامي متوافق مع الشريعة؟"
      >

        <Paragraph>

          تستخدم شركات الفوركس مصطلح
          الحساب الإسلامي للإشارة إلى
          حسابات تهدف إلى استبعاد فوائد
          التبييت التقليدية المرتبطة
          بالاحتفاظ بالصفقات.

          وقد تم تطوير هذه الخاصية لتلبية
          متطلبات العملاء الذين يرغبون
          في تجنب دفع أو تلقي الفوائد
          المرتبطة بالسواب.

        </Paragraph>

        <Paragraph>

          ومع ذلك، فإن إلغاء فوائد التبييت
          وحده لا يكفي لإصدار حكم شرعي
          شامل بشأن جميع معاملات التداول.

          فقد ترتبط الاعتبارات الشرعية
          أيضاً بطبيعة الأداة المالية
          والعقد والملكية والقبض والرافعة
          المالية والرسوم البديلة.

        </Paragraph>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:p-5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">

            <Scale size={24} />

          </div>

          <div className="min-w-0">

            <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
              الحساب الخالي من السواب والحكم الشرعي
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-700 sm:text-[13px]">

              يوضح بروكر العرب الخصائص المالية
              والتقنية للحسابات الإسلامية ولا
              يقدم فتاوى شرعية. ويعتمد الحكم
              على طبيعة المعاملة وشروطها،
              ويمكن الرجوع إلى أهل الاختصاص
              في المعاملات المالية الإسلامية
              للحصول على توضيح مستقل.

            </div>

          </div>

        </div>

        <Paragraph>

          وفي جميع الحالات، ينبغي عدم اعتبار
          تسمية الحساب بالإسلامي ضماناً
          للربحية أو الحماية من خسائر التداول،
          إذ تتأثر النتائج بظروف الأسواق
          وإدارة المخاطر وتكاليف التنفيذ.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          10. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول حساب التداول الإسلامي"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
              تنبيه المخاطر
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              يقدم بروكر العرب معلومات تعليمية
              ومقارنات لشركات التداول، ولا يقدم
              توصيات استثمارية أو فتاوى شرعية.
              تختلف شروط الحسابات الإسلامية
              حسب الشركة والكيان القانوني
              ودولة الإقامة.

              ينطوي تداول الفوركس وعقود الفروقات
              باستخدام الرافعة المالية على
              مخاطر مرتفعة وقد يؤدي إلى
              خسارة رأس المال.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}