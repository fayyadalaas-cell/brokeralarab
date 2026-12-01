import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  Globe2,
  Calculator,
  Layers3,
  Monitor,
  Wallet,
  Headphones,
  ChartNoAxesCombined,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Scale,
  BookOpen,
  ExternalLink,
  Search,
  Clock,
  Coins,
  Moon,
  GraduationCap,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import ForexBrokerChecklist from "@/app/components/editorial/ForexBrokerChecklist";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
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
   ARABIC TRADING GUIDE
   HOW TO CHOOSE A FOREX BROKER
========================================================= */

const SLUG = "how-to-choose-forex-broker";

const HERO_IMAGE =
  "/articles/how-to-choose-forex-broker.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "كيف تختار أفضل وسيط فوركس؟",

  seoTitle:
    "كيف تختار أفضل وسيط فوركس؟ 10 معايير أساسية",

  shortTitle:
    "كيف تختار أفضل وسيط فوركس؟",

  description:
    "دليل عملي لاختيار أفضل وسيط فوركس وفق 10 معايير تشمل التراخيص والسبريد والعمولات وأنواع الحسابات ومنصات التداول والإيداع والسحب، مع أدوات مقارنة وقائمة تحقق قبل فتح الحساب.",

    subcategory:
    "أدلة التداول",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-11-30",

  modified:
    "2026-11-30",

  heroAlt:
    "كيفية اختيار أفضل وسيط فوركس من خلال مقارنة التراخيص المالية وتكاليف التداول والحسابات والمنصات",

  heroCaption:
    "دليل بروكر العرب لاختيار وسيط الفوركس المناسب وفق معايير تنظيمية ومالية وتقنية قابلة للمقارنة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  bestBrokers:
    "/best-brokers",

  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  lowestSpread:
    "/lowest-spread-brokers",

  licenses:
    "/licenses",

  licenseSearch:
    "/licenses#license-search",

  tools:
    "/tools",

  learn:
    "/learn-trading",

  gold:
    "/best-brokers/gold",

  commodities:
    "/best-brokers/commodities",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  forexHours:
    "/articles/forex-market-hours",

  marketHours:
    "/tools/market-hours",

  saudiLegal:
    "/articles/is-forex-trading-legal-in-saudi-arabia",
};

/* =========================================================
   OFFICIAL SOURCES
   Maximum five external references
========================================================= */

const sources = [
  {
    title:
      "FCA — Financial Services Register",

    url:
      "https://register.fca.org.uk/",
  },
  {
    title:
      "ASIC — Professional Registers Search",

    url:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
  },
  {
    title:
      "CySEC — Official Regulatory Website",

    url:
      "https://www.cysec.gov.cy/",
  },
  {
    title:
      "CFTC — Check Registration and Backgrounds",

    url:
      "https://www.cftc.gov/check",
  },
  {
    title:
      "FCA — Protect Yourself from Scams",

    url:
      "https://www.fca.org.uk/consumers/protect-yourself-scams",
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
    "وسيط فوركس",
    "شركات التداول",
    "تراخيص الفوركس",
    "حسابات التداول",
    "السبريد والعمولات",
    "اختيار وسيط التداول",
  ],

  keywords: [
    "كيف تختار أفضل وسيط فوركس",
    "كيفية اختيار وسيط فوركس",
    "معايير اختيار وسيط الفوركس",
    "اختيار شركة تداول موثوقة",
    "كيف أختار شركة تداول",
    "كيف أختار بروكر فوركس",
    "أفضل وسيط فوركس للمبتدئين",
    "كيفية مقارنة شركات التداول",
    "اختيار حساب تداول فوركس",
    "شركات الفوركس المرخصة",
    "كيف أعرف أن وسيط الفوركس موثوق",
    "اختيار وسيط تداول الذهب",
    "كيفية التحقق من ترخيص وسيط الفوركس",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Broker",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Accounts",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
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
    id: "quick-guide",
    label: "خطوات اختيار وسيط الفوركس",
  },
  {
    id: "country",
    label: "دولة إقامة المتداول",
  },
  {
    id: "regulation",
    label: "التراخيص المالية",
  },
  {
    id: "reputation",
    label: "الموثوقية وحماية الأموال",
  },
  {
    id: "trading-costs",
    label: "السبريد والعمولات",
  },
  {
    id: "account-types",
    label: "أنواع حسابات التداول",
  },
  {
    id: "platforms",
    label: "منصات التداول",
  },
  {
    id: "execution-leverage",
    label: "التنفيذ والرافعة المالية",
  },
  {
    id: "payments",
    label: "الإيداع والسحب",
  },
  {
    id: "instruments",
    label: "الأدوات المالية المتاحة",
  },
  {
    id: "customer-service",
    label: "خدمة العملاء",
  },
  {
    id: "trading-style",
    label: "اختيار الوسيط حسب أسلوب التداول",
  },
  {
    id: "comparison-example",
    label: "مثال عملي لمقارنة وسيطين",
  },
  {
    id: "common-mistakes",
    label: "أخطاء اختيار وسيط الفوركس",
  },
  {
    id: "checklist",
    label: "قائمة التحقق قبل فتح الحساب",
  },
  {
    id: "conclusion",
    label: "خلاصة بروكر العرب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر الرسمية",
  },
];

/* =========================================================
   BROKER GROUPS
========================================================= */

const REGULATION_BROKERS = [
  "capital-com",
  "icmarkets",
  "pepperstone",
];

const ACCOUNT_BROKERS = [
  "exness",
  "xs",
  "oneroyal",
];

const PLATFORM_BROKERS = [
  "fxpro",
  "vantage",
  "equiti",
];

const BROKER_SLUGS = [
  ...REGULATION_BROKERS,
  ...ACCOUNT_BROKERS,
  ...PLATFORM_BROKERS,
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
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
        "Choose forex broker article:",
        error.message
      );

      return [];
    }

    return (data ?? []) as ArticleBroker[];

  } catch (error) {

    console.error(
      "Choose forex broker request failed:",
      error
    );

    return [];
  }
}

function selectBrokerGroup(
  brokers: ArticleBroker[],
  slugs: string[]
): ArticleBroker[] {
  return slugs
    .map((slug) =>
      brokers.find((broker) => broker.slug === slug)
    )
    .filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
}

/* =========================================================
   INTERNAL LINK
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
      className="font-bold text-[#176ac8] transition hover:text-[#1058a9] hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="break-words px-1.5 py-3 !text-center align-middle font-black leading-5 text-[#173c68] sm:px-4 sm:py-3.5 sm:leading-6"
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/50"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-1.5 py-3 !text-center align-middle leading-5 sm:px-4 sm:py-3.5 sm:leading-7 ${
                      cellIndex === 0
                        ? "font-bold text-[#102747]"
                        : "font-medium text-slate-600"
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

      {caption && (

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   NUMERIC VALUES
========================================================= */

function Value({
  children,
  color = "blue",
}: {
  children: ReactNode;
  color?: "blue" | "green" | "red";
}) {
  const colors = {
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    red: "text-rose-700",
  };

  return (
    <bdi
      dir="ltr"
      className={`font-black tabular-nums ${colors[color]}`}
    >

      {children}

    </bdi>
  );
}

/* =========================================================
   ARTICLE ACTION CARDS
========================================================= */

type ActionItem = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
};

function ActionCards({
  items,
}: {
  items: ActionItem[];
}) {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

      {items.map((item) => (

        <Link
          key={item.href}
          href={item.href}
          className="group flex min-w-0 items-start gap-3 rounded-[13px] border border-[#dce6ef] bg-[#f7faff] p-3.5 no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
        >

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

            {item.icon}

          </span>

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

              {item.title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

              {item.description}

            </p>

          </div>

          <ArrowLeft
            size={17}
            className="mt-1 shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-[#176ac8]"
          />

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   SIX STEPS TO CHOOSE A FOREX BROKER
========================================================= */

const selectionSteps = [
  {
    title: "حدد دولة إقامتك",

    description:
      "تحقق من الشركات والكيانات القانونية التي تستطيع تقديم الخدمات لك.",

    icon: Globe2,
  },
  {
    title: "تحقق من التراخيص",

    description:
      "راجع اسم الكيان ورقم الترخيص وصلاحياته عبر السجل الرقابي الرسمي.",

    icon: ShieldCheck,
  },
  {
    title: "حدد أسلوب تداولك",

    description:
      "حدد الأسواق التي تتداولها ومتوسط حجم الصفقات وفترة الاحتفاظ بها.",

    icon: ChartNoAxesCombined,
  },
  {
    title: "قارن التكاليف والحسابات",

    description:
      "احسب السبريد والعمولة ورسوم التبييت والتكاليف الأخرى.",

    icon: Calculator,
  },
  {
    title: "راجع المنصات والخدمات",

    description:
      "تحقق من التنفيذ ووسائل الدفع والدعم الفني والأدوات المتاحة.",

    icon: Monitor,
  },
  {
    title: "اختبر وراجع الشروط",

    description:
      "استخدم الحساب التجريبي واقرأ الاتفاقية قبل المخاطرة بأموال حقيقية.",

    icon: CheckCircle2,
  },
];

function SelectionRoadmap() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* HEADER */}

      <div className="bg-[#102747] px-4 py-5 text-center text-white sm:p-6">

        <ShieldCheck
          size={32}
          className="mx-auto text-[#86c1ff]"
        />

        <h3 className="!mb-0 mt-3 text-[19px] font-black !text-white sm:text-[25px]">

          طريقك لاختيار وسيط الفوركس المناسب

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">

          ست مراحل عملية تبدأ بالتحقق من الأهلية والترخيص.

        </p>

      </div>

      {/* STEPS */}

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">

        {selectionSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex min-w-0 flex-col rounded-[14px] border border-[#dce6ef] bg-white p-3.5 sm:p-4"
            >

              {/* ICON + STEP NUMBER + TITLE */}

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                  <Icon
                    size={23}
                    strokeWidth={1.8}
                  />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[10px] font-black leading-5 text-[#176ac8]">

                    الخطوة {String(index + 1).padStart(2, "0")}

                  </div>

                  <h4 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                    {step.title}

                  </h4>

                </div>

              </div>

              {/* DESCRIPTION */}

              <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                {step.description}

              </p>

            </div>

          );
        })}

      </div>

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
   Data and ratings from Supabase
========================================================= */

function BrokerShowcase({
  brokers,
  title,
  description,
  linkHref,
  linkLabel,
}: {
  brokers: ArticleBroker[];
  title: string;
  description: string;
  linkHref: string;
  linkLabel: string;
}) {

  if (brokers.length === 0) {
    return null;
  }

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      {/* HEADER */}

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="flex flex-wrap items-center justify-between gap-2">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">

            {title}

          </h3>

          <span className="rounded-md border border-blue-100 bg-white px-2 py-1 text-[10px] font-bold text-slate-500">

            شركات مختارة

          </span>

        </div>

        <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

          {description}

        </p>

      </div>

      {/* BROKER CARDS */}

      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const rating =
            broker.rating != null &&
            Number.isFinite(Number(broker.rating))
              ? Number(broker.rating)
              : null;

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                {/* FIXED LOGO AREA */}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[104px] sm:w-full sm:flex-none"
                >

                  {broker.logo ? (

                    <img
  src={broker.logo}
  alt={`شعار ${name}`}
  loading="lazy"
  className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] sm:!h-[80px] sm:!w-[190px]"
/>

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[18px] font-black text-[#102747]"
                    >

                      {name}

                    </span>

                  )}

                </Link>

                {/* RATING */}

                <div className="flex min-h-[61px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-full">

                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[23px] font-black leading-none tabular-nums text-[#176ac8]"
                  >

                    {rating !== null
                      ? rating.toFixed(2)
                      : "—"}

                    <span className="text-[16px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-1.5 text-[10px] font-bold text-slate-500">

                    تقييم بروكر العرب

                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-2 text-center text-[13px] font-black text-[#102747]"
              >

                {name}

              </div>

              {/* ACTIONS */}

              <div className="mt-auto grid grid-cols-1 gap-2 pt-3">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[42px] items-center justify-center rounded-[9px] bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white no-underline transition hover:bg-[#1058a9]"
                >

                  التقييم وشروط التداول

                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={linkHref}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >

          {linkLabel}

          <ArrowLeft size={16} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        الشركات معروضة لأغراض المقارنة والتعرف على
        خيارات التداول وليست توصيات استثمارية أو
        ترتيباً خاصاً بهذا القسم. تختلف التراخيص
        والحسابات والخدمات حسب دولة الإقامة والكيان
        القانوني. قد يحصل بروكر العرب على مقابل
        من بعض روابط الإحالة التجارية في الموقع.

      </div>

    </aside>
  );
}

/* =========================================================
   COUNTRY GUIDE
========================================================= */

const countries = [
  {
    name: "السعودية",
    code: "sa",
    href: "/best-brokers/saudi-arabia",
  },
  {
    name: "الكويت",
    code: "kw",
    href: "/best-brokers/kuwait",
  },
  {
    name: "الإمارات",
    code: "ae",
    href: "/best-brokers/uae",
  },
  {
    name: "قطر",
    code: "qa",
    href: "/best-brokers/qatar",
  },
  {
    name: "عُمان",
    code: "om",
    href: "/best-brokers/oman",
  },
  {
    name: "البحرين",
    code: "bh",
    href: "/best-brokers/bahrain",
  },
  {
    name: "الأردن",
    code: "jo",
    href: "/best-brokers/jordan",
  },
  {
    name: "مصر",
    code: "eg",
    href: "/best-brokers/egypt",
  },
  {
    name: "العراق",
    code: "iq",
    href: "/best-brokers/iraq",
  },
];

function CountriesShowcase() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      {/* HEADER */}

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <div className="flex items-center gap-3">

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

            <Globe2 size={23} />

          </span>

          <div>

            <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

              اختيار شركات التداول حسب الدولة

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

              اختر دولة إقامتك لاستعراض أفضل شركات التداول المتاحة فيها.

            </p>

          </div>

        </div>

      </div>

      {/* CLICKABLE COUNTRY CARDS */}

      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-5">

        {countries.map((country) => (

          <Link
            key={country.code}
            href={country.href}
            aria-label={`أفضل شركات التداول في ${country.name}`}
            className="group flex min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-center !no-underline transition-all duration-200 hover:border-blue-400 hover:bg-[#edf4fc] hover:shadow-md sm:p-4"
          >

            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`علم ${country.name}`}
              loading="lazy"
              width={45}
              height={30}
              className="!m-0 !h-[25px] !w-[38px] rounded-[4px] border border-slate-100 object-contain shadow-sm transition-transform duration-200 group-hover:scale-110 sm:!h-[32px] sm:!w-[48px]"
            />

            <span className="text-[11px] font-black leading-6 text-[#102747] transition-colors group-hover:text-[#176ac8] sm:text-[14px]">

              {country.name}

            </span>

          </Link>

        ))}

      </div>

      {/* ALL COUNTRIES BUTTON */}

      <div className="px-3 pb-3 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.bestBrokers}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
        >

          استعرض أفضل شركات التداول في جميع الدول

          <ArrowLeft size={16} />

        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   LEGAL ENTITY EXPLANATION
========================================================= */

function LegalEntityDiagram() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 text-center">

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

          لماذا يجب التحقق من الكيان القانوني؟

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          مثال افتراضي لمجموعة وساطة تمتلك عدة كيانات.

        </p>

      </div>

      <div className="p-3 sm:p-5">

        <div className="mx-auto max-w-[350px] rounded-xl border border-blue-100 bg-[#102747] p-4 text-center text-white">

          <div className="text-[16px] font-black">

            العلامة التجارية للوسيط

          </div>

          <div className="mt-1 text-[11px] text-slate-300">

            مجموعة وساطة مالية دولية

          </div>

        </div>

        <div className="mx-auto h-6 w-px bg-slate-300" />

        <div className="mx-auto h-px w-2/3 bg-slate-300" />

        <div className="grid grid-cols-3 gap-2 sm:gap-3">

          {[
            {
              title: "الكيان الأول",
              regulator: "الجهة الرقابية A",
              description: "شروط وحماية خاصة به",
            },
            {
              title: "الكيان الثاني",
              regulator: "الجهة الرقابية B",
              description: "شروط وحماية مختلفة",
            },
            {
              title: "الكيان الثالث",
              regulator: "الجهة الرقابية C",
              description: "شروط خاصة بعملائه",
            },
          ].map((entity) => (

            <div key={entity.title}>

              <div className="mx-auto h-5 w-px bg-slate-300" />

              <div className="h-full rounded-xl border border-blue-100 bg-[#f1f6fc] p-2.5 text-center sm:p-4">

                <ShieldCheck
                  size={23}
                  className="mx-auto text-[#176ac8]"
                />

                <div className="mt-2 text-[11px] font-black text-[#102747] sm:text-[14px]">

                  {entity.title}

                </div>

                <div className="mt-2 text-[10px] font-bold leading-5 text-[#176ac8] sm:text-[12px]">

                  {entity.regulator}

                </div>

                <div className="mt-2 text-[9px] leading-5 text-slate-500 sm:text-[11px]">

                  {entity.description}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      <figcaption className="mt-4 border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        الحماية التنظيمية تتعلق بالكيان الذي تتعاقد معه،
        وليس بجميع التراخيص التي تمتلكها المجموعة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   REGULATION VERIFICATION CTA
========================================================= */

function LicenceVerificationCard() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-blue-100 bg-[#f1f6fc]">

      <div className="flex items-start gap-3 p-4 sm:p-5">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <ShieldCheck size={26} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black text-[#102747] sm:text-[21px]">

            تحقق من ترخيص شركة التداول

          </h3>

          <p className="!mb-0 mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            استخدم دليل التراخيص في بروكر العرب للتعرف
            على الجهات الرقابية والتراخيص المرتبطة
            بالوسطاء، ثم تأكد من الكيان وصلاحياته عبر
            الموقع الرسمي للجهة الرقابية.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white no-underline hover:bg-[#1058a9]"
        >

          <Search size={16} />

          البحث عن ترخيص

        </Link>

        <Link
          href={LINKS.licenses}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] no-underline hover:bg-blue-50"
        >

          جميع الجهات الرقابية

          <ArrowLeft size={16} />

        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   TRADING COST VISUAL COMPARISON
========================================================= */

function TradingCostComparison() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

          مقارنة تكلفة صفقة فوركس بحجم لوت قياسي

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          مثال تعليمي افتراضي على زوج EUR/USD.

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        {/* STANDARD ACCOUNT */}

        <div className="overflow-hidden rounded-xl border border-blue-100 bg-[#f3f7fd]">

          <div className="bg-[#176ac8] p-3 text-center text-[13px] font-black text-white sm:text-[16px]">

            Standard

          </div>

          <div className="space-y-3 p-3 sm:p-4">

            <div className="rounded-lg border border-blue-100 bg-white p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                تكلفة السبريد

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[25px] font-black text-[#176ac8] sm:text-[32px]"
              >

                $12

              </div>

            </div>

            <div className="rounded-lg border border-blue-100 bg-white p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                العمولة

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[25px] font-black text-[#176ac8] sm:text-[32px]"
              >

                $0

              </div>

            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-100 p-3 text-center">

              <div className="text-[11px] font-black text-[#102747]">

                إجمالي التكلفة

              </div>

              <div
                dir="ltr"
                className="mt-2 text-[31px] font-black leading-none text-[#176ac8] sm:text-[42px]"
              >

                $12

              </div>

            </div>

          </div>

        </div>

        {/* RAW ACCOUNT */}

        <div className="overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50/50">

          <div className="bg-emerald-700 p-3 text-center text-[13px] font-black text-white sm:text-[16px]">

            Raw Spread

          </div>

          <div className="space-y-3 p-3 sm:p-4">

            <div className="rounded-lg border border-emerald-100 bg-white p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                تكلفة السبريد

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[25px] font-black text-emerald-700 sm:text-[32px]"
              >

                $2

              </div>

            </div>

            <div className="rounded-lg border border-emerald-100 bg-white p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                العمولة

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[25px] font-black text-emerald-700 sm:text-[32px]"
              >

                $7

              </div>

            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-100 p-3 text-center">

              <div className="text-[11px] font-black text-emerald-800">

                إجمالي التكلفة

              </div>

              <div
                dir="ltr"
                className="mt-2 text-[31px] font-black leading-none text-emerald-700 sm:text-[42px]"
              >

                $9

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* MONTHLY COST */}

      <div className="mx-3 mb-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center sm:mx-5 sm:mb-5">

        <div className="text-[11px] font-bold text-slate-500">

          فرق التكلفة عند تنفيذ 100 صفقة مكتملة بالمواصفات نفسها

        </div>

        <div
          dir="ltr"
          className="mt-2 text-[34px] font-black leading-none text-[#176ac8] sm:text-[44px]"
        >

          $300

        </div>

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المثال يفترض قيمة نقطة تساوي 10 دولارات
        وعمولة فتح وإغلاق مجمعة بقيمة 7 دولارات
        لحساب Raw، ولا يشمل رسوم التبييت والانزلاق
        السعري. الأرقام لا تخص شركة تداول بعينها.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   TRADING STYLES
========================================================= */

const tradingStyles = [
  {
    title: "المتداول المبتدئ",

    description:
      "حساب تجريبي، عقود صغيرة، منصة واضحة، وتكاليف يسهل فهمها.",

    icon: GraduationCap,

    href: LINKS.learn,

    label: "تعلم التداول",
  },
  {
    title: "متداول السكالبينج",

    description:
      "متوسط سبريد منخفض، عمولات واضحة، وسياسات تنفيذ مناسبة للاستراتيجية.",

    icon: Clock,

    href: LINKS.lowestSpread,

    label: "قارن فروق الأسعار",
  },
  {
    title: "متداول الذهب",

    description:
      "مواصفات عقد الذهب، قيمة النقطة، فروق الأسعار والهامش المطلوب.",

    icon: Coins,

    href: LINKS.gold,

    label: "شركات تداول الذهب",
  },
  {
    title: "متداول السلع",

    description:
      "تنوع عقود المعادن والطاقة والسلع ومواصفات كل أداة وتكاليفها.",

    icon: ChartNoAxesCombined,

    href: LINKS.commodities,

    label: "شركات تداول السلع",
  },
  {
    title: "أصحاب رأس المال المحدود",

    description:
      "أحجام عقود مناسبة وحد إيداع واضح دون الاعتماد على الرافعة المرتفعة.",

    icon: Wallet,

    href: LINKS.compareAccounts,

    label: "قارن الحسابات",
  },
  {
    title: "الباحث عن حساب إسلامي",

    description:
      "شروط الإعفاء من التبييت والأدوات المشمولة وفترات السماح والرسوم البديلة.",

    icon: Moon,

    href: LINKS.compareAccounts,

    label: "استعرض شروط الحسابات",
  },
];

function TradingStyleCards() {
  return (
    <div className="!my-7 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">

      {tradingStyles.map((style) => {

        const Icon = style.icon;

        return (

          <div
            key={style.title}
            className="flex min-w-0 flex-col rounded-[15px] border border-[#dce6ef] bg-[#f7faff] p-3.5 sm:p-4"
          >

            {/* ICON AND TITLE */}

            <div className="flex min-w-0 items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon
                  size={23}
                  strokeWidth={1.8}
                />

              </span>

              <h3 className="!m-0 min-w-0 flex-1 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                {style.title}

              </h3>

            </div>

            {/* DESCRIPTION */}

            <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

              {style.description}

            </p>

            {/* BUTTON */}

            <Link
              href={style.href}
              className="mt-3 flex min-h-[39px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] no-underline transition hover:bg-blue-50 sm:text-[12px]"
            >

              {style.label}

              <ArrowLeft size={14} />

            </Link>

          </div>

        );
      })}

    </div>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

const commonMistakes = [
  {
    title: "اختيار الوسيط بسبب الرافعة المرتفعة",

    description:
      "الرافعة العالية تقلل الهامش المطلوب لكنها لا تقلل خسائر حركة السعر، وقد تشجع على فتح مراكز أكبر من القدرة المالية.",
  },
  {
    title: "الاعتماد على السبريد الذي يبدأ من صفر",

    description:
      "الحد الأدنى المعلن لا يعكس متوسط تكلفة التداول ولا يشمل بالضرورة العمولة والانزلاق السعري.",
  },
  {
    title: "الاعتماد على شهرة العلامة التجارية",

    description:
      "الشهرة والرعايات والجوائز لا تعوض التحقق من الكيان القانوني والترخيص وشروط الحساب.",
  },
  {
    title: "تجاهل شروط سحب الأرباح",

    description:
      "قد تكون عملية الإيداع سهلة بينما يخضع السحب لشروط تحقق أو رسوم أو قيود مرتبطة بوسيلة الدفع.",
  },
  {
    title: "اختيار الوسيط بناء على البونص",

    description:
      "قد ترتبط المكافآت بقيود على السحب أو حجم التداول، ولذلك ينبغي قراءة الشروط وعدم اعتبارها معياراً للأمان.",
  },
  {
    title: "الثقة بوعود الأرباح المضمونة",

    description:
      "لا توجد شركة تداول تستطيع ضمان تحقيق الأرباح من تداول الفوركس أو عقود الفروقات.",
  },
];

function CommonMistakeCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

      {commonMistakes.map((mistake, index) => (

        <div
          key={mistake.title}
          className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50/40 p-3.5 sm:p-4"
        >

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-100 bg-white text-[12px] font-black text-rose-700">

            {String(index + 1).padStart(2, "0")}

          </span>

          <div className="min-w-0">

            <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

              {mistake.title}

            </h3>

            <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              {mistake.description}

            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   COMPACT OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-4 rounded-xl border border-slate-200 bg-[#f8fafc] px-3 sm:px-4">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex items-center gap-2.5 py-2.5 no-underline ${
            index !== sources.length - 1
              ? "border-b border-slate-200"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[10px] font-black text-[#176ac8]"
          >

            {String(index + 1).padStart(2, "0")}

          </span>

          <span
            dir="ltr"
            className="min-w-0 flex-1 break-words text-right text-[11px] font-bold leading-6 text-[#176ac8] group-hover:underline sm:text-[12px]"
          >

            {source.title}

          </span>

          <ExternalLink
            size={13}
            className="shrink-0 text-slate-400 group-hover:text-[#176ac8]"
          />

        </a>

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
      "كيف تختار أفضل وسيط فوركس؟",

    answer:
      "ابدأ بتحديد دولة إقامتك والتحقق من ترخيص الكيان القانوني الذي سيقدم لك الحساب، ثم قارن تكاليف التداول وأنواع الحسابات والمنصات وسياسات التنفيذ وطرق الإيداع والسحب، وفق احتياجاتك الفعلية.",
  },
  {
    question:
      "ما أهم معيار عند اختيار شركة تداول؟",

    answer:
      "التحقق من الكيان القانوني والترخيص وصلاحياته من أهم الخطوات الأولية. وبعد التأكد من الأهلية والحماية التنظيمية، يمكن الانتقال إلى مقارنة الحسابات والتكاليف والخدمات.",
  },
  {
    question:
      "كيف أعرف أن وسيط الفوركس موثوق؟",

    answer:
      "تحقق من اسم الشركة القانوني ورقم الترخيص في السجل الرسمي للجهة الرقابية، وطابق بيانات الموقع والتواصل وصلاحيات الترخيص. كما ينبغي مراجعة الاتفاقية وسياسة أموال العملاء والسحب والشكاوى.",
  },
  {
    question:
      "هل الوسيط صاحب أعلى تقييم هو الأفضل دائماً؟",

    answer:
      "ليس بالضرورة. التقييم العام يساعد في المقارنة، لكنه لا يحدد مدى ملاءمة الشركة لكل متداول. تختلف الاحتياجات بحسب دولة الإقامة ونوع الحساب وأسلوب التداول والمنتجات المتاحة.",
  },
  {
    question:
      "هل شركات الفوركس ذات السبريد الصفري هي الأرخص؟",

    answer:
      "لا. قد يتوفر سبريد صفري في أوقات معينة مع عمولة منفصلة. ينبغي مقارنة متوسط السبريد والعمولة الكاملة ورسوم التبييت والانزلاق السعري للوصول إلى التكلفة الفعلية.",
  },
  {
    question:
      "ما أفضل نوع حساب فوركس للمبتدئين؟",

    answer:
      "قد يكون الحساب القياسي أبسط من ناحية فهم التكاليف، وقد تكون الحسابات ذات أحجام العقود الصغيرة ملائمة للتعلم. لكن الاختيار يعتمد على شروط الحساب ورأس المال ومستوى المخاطرة، وليس على اسم الحساب وحده.",
  },
  {
    question:
      "هل الترخيص المالي يضمن عدم خسارة الأموال؟",

    answer:
      "لا. قد يفرض الترخيص متطلبات رقابية وحماية معينة، لكنه لا يضمن عدم تعثر الوسيط أو خسارة رأس المال نتيجة التداول. كما تختلف الحماية بحسب الكيان القانوني وتصنيف العميل والجهة الرقابية.",
  },
  {
    question:
      "هل يمكن اختيار وسيط فوركس بناء على منصة MT5 فقط؟",

    answer:
      "لا. منصة التداول عنصر مهم، لكن الوسيط مسؤول عن شروط الحساب والتنفيذ والأسعار والسحب والالتزامات التعاقدية. وقد تقدم شركات مختلفة منصة MT5 بشروط تداول مختلفة تماماً.",
  },
  {
    question:
      "كيف أقارن بين شركتي تداول؟",

    answer:
      "قارن الكيان القانوني أولاً، ثم اختر حسابين متقاربين من حيث نموذج التسعير والأداة المالية. راجع السبريد والعمولات والهامش ورسوم التبييت والتنفيذ وطرق الدفع والدعم، ويمكن الاستعانة بأدوات المقارنة في بروكر العرب.",
  },
  {
    question:
      "هل يجب اختبار وسيط الفوركس بحساب تجريبي؟",

    answer:
      "الحساب التجريبي مفيد للتعرف على المنصة وأنواع الأوامر ومواصفات العقود دون المخاطرة بأموال حقيقية. لكنه لا يضمن تطابق سرعة التنفيذ والانزلاق والسيولة مع الحساب الحقيقي.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ChooseForexBrokerPage() {

  const brokers = await getArticleBrokers();

  const regulationBrokers = selectBrokerGroup(
    brokers,
    REGULATION_BROKERS
  );

  const accountBrokers = selectBrokerGroup(
    brokers,
    ACCOUNT_BROKERS
  );

  const platformBrokers = selectBrokerGroup(
    brokers,
    PLATFORM_BROKERS
  );

  return (

    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="دليل تداول شامل"

      breadcrumbTitle={ARTICLE.shortTitle}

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

            يعتمد اختيار أفضل وسيط فوركس
            على مجموعة من المعايير تبدأ
            بالترخيص المالي والكيان القانوني،
            ثم تمتد إلى تكاليف التداول
            وأنواع الحسابات ومنصات التنفيذ
            وطرق الإيداع والسحب.

            ولا توجد شركة تداول واحدة
            تناسب جميع المتداولين، حتى
            عندما تكون من بين الشركات
            الأعلى تقييماً.

          </Paragraph>

          <Paragraph>

            قد يحتاج المتداول المبتدئ إلى
            حساب بسيط وأحجام عقود صغيرة،
            بينما يركز متداول السكالبينج
            على فروق الأسعار والعمولات
            وجودة التنفيذ، ويهتم متداول
            الذهب بمواصفات العقود والهامش
            وتكاليف تداول المعادن.

          </Paragraph>

          <Paragraph>

            يقدم بروكر العرب في هذا
            الدليل عشرة معايير عملية
            لاختيار وسيط الفوركس، مع
            أمثلة لحساب تكلفة التداول،
            وأدوات للمقارنة بين الشركات
            والحسابات، وقائمة تحقق تفاعلية
            تساعدك على مراجعة الشروط
            قبل فتح حساب حقيقي.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          QUICK SELECTION GUIDE
      ====================================================== */}

      <ArticleSection
        id="quick-guide"
        eyebrow="دليل الاختيار"
        title="كيف تختار وسيط الفوركس المناسب خطوة بخطوة؟"
      >

        <Paragraph>

          لا تبدأ عملية اختيار الوسيط
          بالبحث عن أقل سبريد أو أكبر
          رافعة مالية.

          ابدأ باستبعاد الشركات والكيانات
          التي لا تستطيع التحقق من
          أهليتها التنظيمية، ثم انتقل
          إلى مقارنة شروط التداول وفق
          احتياجاتك الشخصية.

        </Paragraph>

        <SelectionRoadmap />

        <Note title="الأفضل لك ليس بالضرورة الأعلى تقييماً">

          قد تحصل شركة تداول على تقييم
          عام مرتفع، لكنها لا تقدم نوع
          الحساب أو المنصة أو وسيلة
          الدفع التي تحتاجها.

          استخدم التقييم نقطة بداية
          للمقارنة وليس بديلاً عن
          التحقق من شروط حسابك.

        </Note>

        <ActionCards
          items={[
            {
              title: "أفضل شركات تداول الفوركس",

              description:
                "استعرض ترتيب الشركات وخصائصها وتقييماتها.",

              href: LINKS.bestBrokers,

              icon: <ChartNoAxesCombined size={23} />,
            },
            {
              title: "تقييمات شركات التداول",

              description:
                "اطلع على مراجعات الوسطاء والتراخيص والرسوم والحسابات.",

              href: LINKS.brokers,

              icon: <BookOpen size={23} />,
            },
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          CRITERION 01 — COUNTRY
      ====================================================== */}

      <ArticleSection
        id="country"
        eyebrow="المعيار الأول"
        title="اختيار وسيط الفوركس حسب دولة الإقامة"
      >

        <Paragraph>

          قد تقدم العلامة التجارية
          نفسها خدمات مختلفة للمتداولين
          بحسب بلد إقامتهم.

          وقد تختلف الجهة القانونية
          التي تفتح الحساب، والرافعة
          المالية المتاحة، وطرق الإيداع
          والسحب، والمنتجات المالية
          المسموح بتداولها.

        </Paragraph>

        <ArticleList
          items={[
            "تأكد من قبول الشركة للمقيمين في دولتك.",
            "تحقق من الكيان القانوني المسؤول عن تقديم الحساب.",
            "راجع الوضع التنظيمي للخدمات المالية في بلد إقامتك.",
            "تحقق من وسائل الدفع المتاحة للعملاء في دولتك.",
            "تأكد من توفر المنتجات والحسابات التي تحتاجها.",
          ]}
        />

        <CountriesShowcase />

        <Paragraph>

          على سبيل المثال، يستطيع
          المتداول المقيم في السعودية
          الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.saudiLegal}>

            هل تداول الفوركس قانوني في السعودية؟

          </InternalLink>

          {" "}لفهم الفرق بين التراخيص
          المحلية والدولية قبل تقييم
          الشركات المتاحة له.

        </Paragraph>

      </ArticleSection>

            {/* =====================================================
          CRITERION 02 — REGULATION
      ====================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="المعيار الثاني"
        title="كيف تتحقق من تراخيص وسيط الفوركس؟"
      >

        <Paragraph>

          يمثل التحقق من الترخيص
          المالي إحدى أهم مراحل
          اختيار وسيط الفوركس.

          لكن وجود ترخيص مالي لدى
          مجموعة وساطة لا يعني
          بالضرورة أن جميع عملائها
          يخضعون لذلك الترخيص.

        </Paragraph>

        <LegalEntityDiagram />

        <SubHeading>

          أبرز الجهات الرقابية التي يمكن التحقق منها

        </SubHeading>

        <DataTable
          headers={[
            "الجهة الرقابية",
            "الدولة أو الاختصاص",
          ]}
          rows={[
            [
              <InternalLink href="/licenses/fca">
                FCA
              </InternalLink>,
              "المملكة المتحدة",
            ],
            [
              <InternalLink href="/licenses/asic">
                ASIC
              </InternalLink>,
              "أستراليا",
            ],
            [
              <InternalLink href="/licenses/cysec">
                CySEC
              </InternalLink>,
              "قبرص",
            ],
            [
              <InternalLink href="/licenses/dfsa">
                DFSA
              </InternalLink>,
              "مركز دبي المالي العالمي",
            ],
            [
              <InternalLink href="/licenses/adgm-fsra">
                ADGM FSRA
              </InternalLink>,
              "سوق أبوظبي العالمي",
            ],
            [
              <InternalLink href="/licenses/sca">
                SCA
              </InternalLink>,
              "الإمارات العربية المتحدة",
            ],
            [
              <InternalLink href="/licenses/jsc">
                JSC
              </InternalLink>,
              "الأردن",
            ],
            [
              <InternalLink href="/licenses/nfa">
                CFTC / NFA
              </InternalLink>,
              "الولايات المتحدة",
            ],
            [
              <InternalLink href="/licenses/fsca">
                FSCA
              </InternalLink>,
              "جنوب أفريقيا",
            ],
          ]}
          caption="اضغط على اسم الجهة الرقابية للاطلاع على تفاصيل الترخيص والشركات المرتبطة به وطرق التحقق الرسمية. تختلف صلاحيات الجهات الرقابية ومستويات الحماية بين الاختصاصات."
        />

        <SubHeading>

          خطوات التحقق من الترخيص المالي

        </SubHeading>

        <ArticleList
          items={[
            "احصل على الاسم القانوني الكامل للشركة من اتفاقية العميل.",
            "حدد اسم الجهة الرقابية ورقم الترخيص.",
            "ابحث عن الشركة في السجل الرسمي للجهة الرقابية.",
            "تأكد من أن حالة الترخيص نشطة وأن صلاحياته تشمل الخدمة المقدمة.",
            "طابق الموقع الإلكتروني وبيانات التواصل مع المعلومات الرسمية عند توفرها.",
            "تأكد من أن الكيان الذي وجدته هو نفسه الذي ستتعاقد معه.",
          ]}
        />

        <LicenceVerificationCard />

        <Note title="التسجيل التجاري لا يعادل الترخيص المالي">

          وجود سجل تجاري أو شهادة
          تأسيس لشركة لا يعني بالضرورة
          حصولها على تصريح لتقديم
          خدمات تداول الفوركس أو
          عقود الفروقات.

          يجب التحقق من طبيعة
          الترخيص وصلاحياته.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CRITERION 03 — REPUTATION AND CLIENT PROTECTION
      ====================================================== */}

      <ArticleSection
        id="reputation"
        eyebrow="المعيار الثالث"
        title="موثوقية وسيط الفوركس وحماية أموال العملاء"
      >

        <Paragraph>

          لا تعتمد موثوقية شركة التداول
          على عدد الجوائز أو شهرتها
          أو حجم حملاتها الإعلانية.

          من المهم مراجعة تاريخ الشركة
          والكيان القانوني واتفاقية العميل
          وآلية التعامل مع أموال العملاء
          والشكاوى والنزاعات.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر الحماية",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "فصل أموال العملاء",
              "كيفية حفظ أموال العملاء وفصلها عن أموال الشركة وفق القواعد المطبقة.",
            ],
            [
              "الحماية من الرصيد السلبي",
              "هل تشمل حسابك؟ وما الاستثناءات والشروط؟",
            ],
            [
              "صناديق التعويض",
              "هل يوجد نظام تعويض ينطبق على الكيان ونوع العميل؟",
            ],
            [
              "تقديم الشكاوى",
              "الجهة المسؤولة عن النزاعات وآلية تصعيد الشكاوى.",
            ],
            [
              "التحذيرات التنظيمية",
              "وجود تحذيرات أو إجراءات رقابية تتعلق بالكيان نفسه.",
            ],
          ]}
        />

        <Paragraph>

          تختلف هذه الحماية بين الجهات
          الرقابية والكيانات القانونية.

          كما أن فصل أموال العملاء
          أو توفر نظام تعويض لا يعني
          ضمان رأس المال ضد خسائر
          التداول أو جميع حالات التعثر.

        </Paragraph>

        <Paragraph>

          وإذا كانت لديك شكوك بشأن
          شرعية شركة معينة، يمكنك
          الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيف تعرف أن شركة التداول نصابة؟

          </InternalLink>

          {" "}للتعرف على أبرز علامات
          الاحتيال وانتحال التراخيص.

        </Paragraph>

        <BrokerShowcase
          brokers={regulationBrokers}
          title="استعرض التراخيص والكيانات لدى شركات التداول"
          description="أمثلة من تقييمات بروكر العرب لمراجعة الكيانات القانونية والجهات الرقابية وشروط الحماية."
          linkHref={LINKS.licenses}
          linkLabel="استعرض جميع تراخيص شركات التداول"
        />

      </ArticleSection>

      {/* =====================================================
          CRITERION 04 — TRADING COSTS
      ====================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="المعيار الرابع"
        title="مقارنة السبريد والعمولات وتكاليف تداول الفوركس"
      >

        <Paragraph>

          قد تؤثر تكاليف التداول بصورة
          مباشرة على نتائج المتداول،
          خصوصاً عند تنفيذ عدد كبير
          من الصفقات.

          ولا ينبغي تقييم تكلفة وسيط
          الفوركس بالاعتماد على أقل
          سبريد معلن فقط، بل من خلال
          مجموعة الرسوم المرتبطة بالحساب
          والأداة المالية والاستراتيجية.

        </Paragraph>

        <SubHeading>

          ما التكاليف التي يجب مقارنتها؟

        </SubHeading>

        <DataTable
          headers={[
            "التكلفة",
            "التفسير",
          ]}
          rows={[
            [
              "السبريد Spread",
              "الفرق بين سعر الشراء وسعر البيع.",
            ],
            [
              "العمولة Commission",
              "رسم منفصل قد يطبق عند فتح الصفقة وإغلاقها.",
            ],
            [
              "التبييت Swap",
              "تكلفة أو عائد الاحتفاظ ببعض المراكز لليوم التالي.",
            ],
            [
              "الانزلاق السعري",
              "الفرق بين السعر المطلوب والسعر الذي تم التنفيذ عنده، وقد يكون إيجابياً أو سلبياً.",
            ],
            [
              "تحويل العملات",
              "تكاليف تحويل العملات المرتبطة بالحساب أو المعاملات.",
            ],
            [
              "الرسوم غير التداولية",
              "رسوم محتملة مثل عدم النشاط أو السحب.",
            ],
          ]}
        />

        <SubHeading>

          هل حساب Raw Spread أرخص دائماً؟

        </SubHeading>

        <Paragraph>

          لنفترض أن متداولاً ينفذ
          صفقة على زوج EUR/USD بحجم
          لوت قياسي.

          يقدم الحساب الأول سبريداً
          يبلغ 1.2 نقطة دون عمولة
          منفصلة، بينما يقدم الحساب
          الثاني سبريداً يبلغ 0.2
          نقطة مع عمولة إجمالية
          قدرها 7 دولارات للفتح
          والإغلاق.

        </Paragraph>

        <TradingCostComparison />

        <DataTable
          headers={[
            "عنصر المقارنة",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "السبريد",
              <Value>1.2 pip</Value>,
              <Value>0.2 pip</Value>,
            ],
            [
              "تكلفة السبريد",
              <Value>$12</Value>,
              <Value>$2</Value>,
            ],
            [
              "عمولة الفتح والإغلاق",
              <Value>$0</Value>,
              <Value>$7</Value>,
            ],
            [
              "التكلفة الإجمالية",
              <Value>$12</Value>,
              <Value color="green">$9</Value>,
            ],
            [
              "100 صفقة مماثلة",
              <Value>$1,200</Value>,
              <Value color="green">$900</Value>,
            ],
          ]}
          caption="مثال افتراضي لتوضيح طريقة احتساب التكلفة، وليس مقارنة أسعار حقيقية بين وسطاء."
        />

        <Paragraph>

          يوضح المثال أن فرقاً بسيطاً
          في تكلفة الصفقة الواحدة
          قد يتحول إلى مبلغ ملحوظ
          عند زيادة حجم التداول.

          لكن حساب Raw ليس الأرخص
          دائماً؛ فقد تصبح العمولة
          الإضافية أعلى من قيمة
          التوفير في السبريد في
          ظروف أخرى.

        </Paragraph>

        <Paragraph>

          للمزيد من الأمثلة، اطلع على{" "}

          <InternalLink href={LINKS.standardRaw}>

            الفرق بين حساب Standard وحساب Raw Spread

          </InternalLink>

          .

        </Paragraph>

        <ActionCards
          items={[
            {
              title: "أقل شركات التداول سبريداً",

              description:
                "قارن فروق الأسعار وشروط التسعير لدى شركات التداول.",

              href: LINKS.lowestSpread,

              icon: <Calculator size={23} />,
            },
            {
              title: "مقارنة حسابات التداول",

              description:
                "قارن الرسوم والعمولات ومواصفات الحسابات مباشرة.",

              href: LINKS.compareAccounts,

              icon: <Layers3 size={23} />,
            },
          ]}
        />

        <Note title="استخدم متوسط السبريد وليس الحد الأدنى">

          قد يصل السبريد إلى صفر
          خلال بعض الفترات، لكنه
          قد يتسع أثناء الأخبار أو
          انخفاض السيولة.

          قارن تكلفة الأداة المالية
          التي تتداولها خلال ظروف
          زمنية متشابهة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CRITERION 05 — ACCOUNT TYPES
      ====================================================== */}

      <ArticleSection
        id="account-types"
        eyebrow="المعيار الخامس"
        title="اختيار نوع حساب الفوركس المناسب"
      >

        <Paragraph>

          توفر شركات التداول عادة
          أكثر من نوع حساب، وقد
          تختلف شروط الحسابات
          داخل الشركة نفسها.

          لذلك فإن اختيار الوسيط
          المناسب لا يكتمل دون
          اختيار نوع الحساب الذي
          يتوافق مع استراتيجية
          المتداول وإمكاناته المالية.

        </Paragraph>

        <DataTable
          headers={[
            "نوع الحساب",
            "الخصائص العامة",
            "متى يمكن دراسته؟",
          ]}
          rows={[
            [
              <Value>Standard</Value>,
              "تسعير يعتمد غالباً على السبريد.",
              "عند تفضيل نموذج تكاليف بسيط.",
            ],
            [
              <Value>Raw Spread</Value>,
              "سبريد أقل عادة مع عمولة منفصلة.",
              "عند مقارنة تكاليف التداول النشط.",
            ],
            [
              <Value>Cent</Value>,
              "رصيد أو مواصفات عقود مرتبطة بوحدات السنت وفق الوسيط.",
              "للتعلم أو اختبار التداول بأحجام صغيرة إذا سمحت المواصفات.",
            ],
            [
              <Value>Micro</Value>,
              "أحجام تداول أصغر وفق مواصفات الحساب.",
              "عند الحاجة إلى مرونة في حجم الصفقات.",
            ],
            [
              <Value>Pro</Value>,
              "شروط خاصة تختلف بين الشركات.",
              "عند الحاجة إلى خصائص تنفيذ أو تسعير محددة.",
            ],
            [
              "إسلامي",
              "إعفاءات من رسوم التبييت وفق شروط محددة.",
              "عند البحث عن حساب متوافق مع احتياجات المتداول.",
            ],
          ]}
          caption="تختلف أسماء الحسابات ومواصفاتها بين الشركات. لا تعني تسمية الحساب أن جميع الوسطاء يقدمون الشروط نفسها."
        />

        <SubHeading>

          الحد الأدنى للإيداع ليس رأس المال المطلوب للتداول

        </SubHeading>

        <Paragraph>

          قد تسمح شركة بفتح حساب
          بإيداع منخفض، لكن ذلك لا
          يعني أن المبلغ يكفي لتطبيق
          استراتيجية تداول معينة.

          يجب النظر إلى الحد الأدنى
          لحجم العقد، ومتطلبات الهامش،
          وقيمة النقطة، والتقلبات
          المحتملة، وحجم الخسارة
          التي يستطيع المتداول تحملها.

        </Paragraph>

        <SubHeading>

          ما الذي يجب مراجعته في الحساب الإسلامي؟

        </SubHeading>

        <ArticleList
          items={[
            "الأدوات المالية التي يشملها الإعفاء من التبييت.",
            "وجود فترة سماح محددة قبل تطبيق رسوم بديلة.",
            "الرسوم الإدارية المحتملة.",
            "أهلية العميل للحصول على الحساب.",
            "شروط استمرار الإعفاء عند الاحتفاظ بالصفقات.",
          ]}
        />

        <BrokerShowcase
          brokers={accountBrokers}
          title="قارن الحسابات لدى شركات التداول"
          description="استعرض أنواع الحسابات وشروط التسعير والحد الأدنى للإيداع والعمولات لكل وسيط."
          linkHref={LINKS.compareAccounts}
          linkLabel="انتقل إلى مقارنة حسابات التداول"
        />

      </ArticleSection>

      {/* =====================================================
          CRITERION 06 — TRADING PLATFORMS
      ====================================================== */}

      <ArticleSection
        id="platforms"
        eyebrow="المعيار السادس"
        title="كيف تختار وسيط الفوركس حسب منصة التداول؟"
      >

        <Paragraph>

          منصة التداول هي البرنامج
          الذي يستخدمه المتداول لتحليل
          الأسعار وتنفيذ الأوامر ومتابعة
          المراكز المالية.

          أما وسيط الفوركس فهو الجهة
          التي تقدم الحساب وتحدد شروط
          التداول وآليات التنفيذ والتكاليف.

          ولذلك قد تقدم شركتان منصة
          واحدة مع اختلاف كبير في
          شروط الحساب والتنفيذ.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              name: "MetaTrader 4",

              short: "MT4",

              description:
                "منصة شائعة لتداول الفوركس والمؤشرات الفنية والتداول الآلي.",

              color:
                "border-blue-100 bg-[#edf4fc]",
            },
            {
              name: "MetaTrader 5",

              short: "MT5",

              description:
                "تدعم مجموعة أوسع من الأوامر والأطر الزمنية وإمكانات تداول متعددة الأصول وفق الوسيط.",

              color:
                "border-emerald-100 bg-emerald-50",
            },
            {
              name: "cTrader",

              short: "cTrader",

              description:
                "تقدم أدوات تحليل وخصائص لتنفيذ الأوامر والتداول الآلي.",

              color:
                "border-violet-100 bg-violet-50",
            },
            {
              name: "TradingView",

              short: "TradingView",

              description:
                "أدوات رسوم بيانية وتحليل فني مع إمكانية التنفيذ عند توفر تكامل مع الوسيط.",

              color:
                "border-slate-200 bg-slate-50",
            },
          ].map((platform) => (

            <div
              key={platform.name}
              className={`flex min-w-0 flex-col rounded-xl border p-4 text-center ${platform.color}`}
            >

              <Monitor
                size={30}
                className="mx-auto text-[#176ac8]"
              />

              <div
                dir="ltr"
                className="mt-3 text-[20px] font-black text-[#102747]"
              >

                {platform.short}

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[10px] font-bold text-slate-500"
              >

                {platform.name}

              </div>

              <p className="!mb-0 mt-3 flex-1 text-[11px] leading-6 text-slate-600">

                {platform.description}

              </p>

            </div>

          ))}

        </div>

        <SubHeading>

          كيف تختبر منصة التداول؟

        </SubHeading>

        <ArticleList
          items={[
            "جرب المنصة على الكمبيوتر والهاتف.",
            "راجع أنواع أوامر السوق والأوامر المعلقة.",
            "تحقق من إمكانية تعديل وقف الخسارة وجني الأرباح.",
            "راجع مواصفات العقود وقيمة النقطة.",
            "تحقق من دعم التداول الآلي إذا كنت تحتاج إليه.",
            "تأكد من توفر الأدوات المالية المطلوبة.",
          ]}
        />

        <Note title="الحساب التجريبي لا يعكس جميع ظروف التنفيذ الحقيقي">

          يساعد الحساب التجريبي على
          التعرف على المنصة والخصائص
          الأساسية، لكن السيولة والانزلاق
          السعري وسرعة التنفيذ قد تختلف
          في الحساب الحقيقي.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CRITERION 07 — EXECUTION AND LEVERAGE
      ====================================================== */}

      <ArticleSection
        id="execution-leverage"
        eyebrow="المعيار السابع"
        title="جودة التنفيذ والرافعة المالية والهامش"
      >

        <Paragraph>

          لا تقتصر جودة وسيط الفوركس
          على فروق الأسعار المعلنة.

          تزداد أهمية سياسة تنفيذ
          الأوامر عند التداول خلال
          الأخبار أو استخدام استراتيجيات
          تعتمد على دخول السوق
          والخروج منه بسرعة.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر التنفيذ",
            "سبب أهميته",
          ]}
          rows={[
            [
              "سرعة تنفيذ الأوامر",
              "تؤثر على إمكانية التنفيذ قرب السعر المطلوب.",
            ],
            [
              "الانزلاق السعري",
              "قد يغير تكلفة الدخول أو الخروج من الصفقة.",
            ],
            [
              "رفض الأوامر",
              "قد يؤثر على تنفيذ الاستراتيجية في ظروف السوق المختلفة.",
            ],
            [
              "الأوامر المعلقة",
              "ينبغي فهم طريقة تفعيلها وتنفيذها عند تحرك الأسعار.",
            ],
            [
              "سياسة السكالبينج",
              "قد تختلف القيود والاستراتيجيات المسموح بها بين الوسطاء.",
            ],
          ]}
        />

        <SubHeading>

          هل الرافعة المالية الأعلى تعني وسيطاً أفضل؟

        </SubHeading>

        <Paragraph>

          لا. تخفض الرافعة المالية
          المرتفعة مقدار الهامش
          المطلوب لفتح مركز مالي
          معين، لكنها لا تقلل قيمة
          الخسارة الناتجة عن حركة
          السعر لذلك المركز.

        </Paragraph>

        <DataTable
          headers={[
            "قيمة المركز",
            "الرافعة المالية",
            "الهامش التقريبي",
          ]}
          rows={[
            [
              <Value>$100,000</Value>,
              <Value>1:30</Value>,
              <Value>$3,333.33</Value>,
            ],
            [
              <Value>$100,000</Value>,
              <Value>1:100</Value>,
              <Value>$1,000</Value>,
            ],
            [
              <Value>$100,000</Value>,
              <Value>1:500</Value>,
              <Value>$200</Value>,
            ],
          ]}
          caption="مثال تعليمي مبسط. تختلف متطلبات الهامش الفعلية حسب الأداة والكيان القانوني وعملة الحساب وشروط الوسيط."
        />

        <Paragraph>

          رغم اختلاف الهامش في
          الحالات السابقة، فإن
          حجم المركز المالي ثابت.

          ولذلك فإن تغير قيمة
          المركز بنسبة 1% في
          الاتجاه المعاكس يعادل
          خسارة نظرية قدرها
          1,000 دولار قبل التكاليف،
          ما لم يغلق المركز قبل ذلك.

        </Paragraph>

        <ActionCards
          items={[
            {
              title: "حاسبات وأدوات التداول",

              description:
                "احسب الهامش وحجم الصفقة والمخاطرة والتكاليف.",

              href: LINKS.tools,

              icon: <Calculator size={23} />,
            },
            {
              title: "ساعات الأسواق المالية",

              description:
                "تابع جلسات التداول وفترات نشاط الأسواق العالمية.",

              href: LINKS.marketHours,

              icon: <Clock size={23} />,
            },
          ]}
        />

        <Note title="ارتفاع الرافعة المالية ليس ميزة مستقلة">

          لا تستخدم الرافعة المالية
          المرتفعة معياراً أساسياً
          لاختيار وسيط الفوركس.
          فقد تزيد القدرة على فتح
          مراكز كبيرة وتؤدي إلى
          خسائر تفوق قدرة المتداول
          المالية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CRITERION 08 — DEPOSITS AND WITHDRAWALS
      ====================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="المعيار الثامن"
        title="مراجعة طرق الإيداع والسحب لدى وسيط الفوركس"
      >

        <Paragraph>

          تعد وسائل الإيداع والسحب
          من العناصر التي قد تؤثر
          بشكل مباشر على تجربة
          المتداول.

          ومن المهم ألا تعتمد على
          شعارات وسائل الدفع الموجودة
          في الصفحة الرئيسية للشركة،
          لأن توفرها قد يختلف بحسب
          بلد الإقامة والكيان القانوني
          وعملة الحساب.

        </Paragraph>

        <DataTable
          headers={[
            "وسيلة الدفع",
            "ما الذي يجب مراجعته؟",
          ]}
          rows={[
            [
              "البطاقات البنكية",
              "أهلية البطاقة وحدود الإيداع والاسترداد.",
            ],
            [
              "التحويل البنكي",
              "رسوم البنوك والتحويلات الدولية والمدة المتوقعة.",
            ],
            [
              "المحافظ الإلكترونية",
              "مدى توفر الخدمة ورسوم التحويل والتحقق.",
            ],
            [
              "وسائل الدفع المحلية",
              "توفر الخدمة للمقيمين في الدولة المحددة.",
            ],
          ]}
          caption="وسائل دفع شائعة لأغراض التوضيح، ولا يعني ذلك توفرها لدى جميع شركات التداول."
        />

        <SubHeading>

          أسئلة مهمة قبل إيداع الأموال

        </SubHeading>

        <ArticleList
          items={[
            "ما الحد الأدنى والأقصى لكل عملية إيداع وسحب؟",
            "هل تفرض الشركة أو مزود الدفع رسوماً؟",
            "كم تستغرق معالجة الطلب لدى الشركة ومزود الدفع؟",
            "هل يمكن سحب الأرباح باستخدام وسيلة الإيداع نفسها؟",
            "هل توجد رسوم لتحويل عملة الإيداع إلى عملة الحساب؟",
            "ما الوثائق المطلوبة لإتمام عمليات السحب؟",
          ]}
        />

        <Note title="الإيداع عبر وسيلة دفع لا يضمن سحب الأرباح من خلالها">

          قد تسمح بعض وسائل الدفع
          باسترداد قيمة الإيداع فقط،
          بينما تتطلب الأرباح وسيلة
          سحب أخرى.

          ينبغي التأكد من السياسة
          الخاصة بدولة الإقامة قبل
          إيداع الأموال.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CRITERION 09 — INSTRUMENTS
      ====================================================== */}

      <ArticleSection
        id="instruments"
        eyebrow="المعيار التاسع"
        title="اختيار وسيط الفوركس حسب الأدوات المالية"
      >

        <Paragraph>

          تختلف الأدوات المالية
          المتاحة بين شركات التداول،
          حتى عندما تقدم الشركات
          نفسها خدمات الفوركس
          وعقود الفروقات.

          فإذا كان المتداول يركز
          على الذهب أو النفط أو
          المؤشرات، ينبغي مقارنة
          شروط الأداة المطلوبة
          بدلاً من الاكتفاء بتقييم
          الشركة العام.

        </Paragraph>

        <DataTable
          headers={[
            "السوق",
            "أهم عناصر المقارنة",
          ]}
          rows={[
            [
              "الفوركس",
              "أزواج العملات والسبريد والعمولات وقيمة النقطة.",
            ],
            [
              "الذهب والمعادن",
              "حجم العقد وفروق الأسعار والهامش والتبييت.",
            ],
            [
              "النفط والطاقة",
              "نوع العقد ومواعيد التداول والتسوية والتكاليف.",
            ],
            [
              "المؤشرات",
              "مواصفات العقد والحد الأدنى لحجم الصفقة وساعات التداول.",
            ],
            [
              "الأسهم",
              "التمييز بين الأسهم الفعلية وعقود الفروقات والرسوم.",
            ],
          ]}
        />

        <ActionCards
          items={[
            {
              title: "أفضل شركات تداول الذهب",

              description:
                "استعرض الوسطاء وتكاليف وشروط تداول الذهب.",

              href: LINKS.gold,

              icon: <Coins size={23} />,
            },
            {
              title: "أفضل شركات تداول السلع",

              description:
                "قارن خيارات تداول المعادن والطاقة والسلع.",

              href: LINKS.commodities,

              icon: <ChartNoAxesCombined size={23} />,
            },
          ]}
        />

        <Paragraph>

          وإذا كان الذهب هو السوق
          الرئيسي الذي ترغب في
          دراسته، يمكنك الاطلاع
          أيضاً على دليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}لفهم مواصفات العقود
          والمخاطر والتكاليف المرتبطة
          بهذا السوق.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CRITERION 10 — CUSTOMER SUPPORT
      ====================================================== */}

      <ArticleSection
        id="customer-service"
        eyebrow="المعيار العاشر"
        title="خدمة العملاء والدعم الفني لدى وسيط الفوركس"
      >

        <Paragraph>

          قد تظهر أهمية خدمة العملاء
          عند مواجهة مشكلة في التحقق
          من الحساب أو الإيداع أو
          السحب أو تنفيذ الأوامر.

          ولا يكفي وجود دردشة مباشرة
          أو رقم هاتف للحكم على
          جودة الدعم الفني، بل ينبغي
          تقييم وضوح المعلومات وطريقة
          معالجة المشكلات.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر الدعم",
            "طريقة التقييم",
          ]}
          rows={[
            [
              "الدعم باللغة العربية",
              "تحقق من توفر موظفين قادرين على شرح الشروط بوضوح.",
            ],
            [
              "سرعة الرد",
              "اختبر التواصل خلال ساعات العمل المعلنة.",
            ],
            [
              "الدقة",
              "اطرح سؤالاً عن العمولة أو السحب وقارن الإجابة بالوثائق الرسمية.",
            ],
            [
              "قنوات التواصل",
              "تحقق من توفر البريد والهاتف والمحادثة المباشرة.",
            ],
            [
              "معالجة الشكاوى",
              "راجع إجراءات التصعيد والحصول على رد موثق.",
            ],
          ]}
        />

        <Paragraph>

          عند اختبار خدمة العملاء،
          من المفيد طرح سؤال محدد
          يتعلق بالكيان القانوني
          أو تكلفة التداول أو
          سياسة السحب بدلاً من
          سؤال عام عن مميزات الشركة.

          تساعد الإجابات الواضحة
          والمكتوبة على مقارنة
          المعلومات مع اتفاقية العميل.

        </Paragraph>

        <BrokerShowcase
          brokers={platformBrokers}
          title="استعرض منصات التداول والخدمات لدى الوسطاء"
          description="اطلع على تقييمات الشركات ومعلومات المنصات والأدوات المالية وخدمات العملاء."
          linkHref={LINKS.brokers}
          linkLabel="عرض جميع تقييمات شركات التداول"
        />

      </ArticleSection>

      {/* =====================================================
          TRADING STYLE
      ====================================================== */}

      <ArticleSection
        id="trading-style"
        eyebrow="اختيار الوسيط حسب الاحتياجات"
        title="ما أفضل وسيط فوركس حسب أسلوب التداول؟"
      >

        <Paragraph>

          بعد استبعاد الوسطاء الذين
          لا تتوفر لديهم الأهلية
          التنظيمية المناسبة، يمكن
          تحديد معايير المقارنة
          الأكثر أهمية وفق احتياجات
          المتداول.

          تختلف الأولويات بين
          المبتدئ والمتداول النشط
          ومتداول الذهب والباحث
          عن حساب إسلامي.

        </Paragraph>

        <TradingStyleCards />

        <Paragraph>

          وقد تختلف أهمية بعض
          المعايير أيضاً مع تغير
          ساعات نشاط السوق.

          يستطيع المتداول الرجوع
          إلى دليل{" "}

          <InternalLink href={LINKS.forexHours}>

            متى يفتح ويغلق سوق الفوركس؟

          </InternalLink>

          {" "}لفهم توقيت الجلسات
          العالمية وفترات تداخلها
          قبل تقييم تكاليف التداول
          والتنفيذ.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          PRACTICAL COMPARISON
      ====================================================== */}

      <ArticleSection
        id="comparison-example"
        eyebrow="مقارنة تطبيقية"
        title="مثال عملي على اختيار أفضل وسيط فوركس بين شركتين"
      >

        <Paragraph>

          لنفترض أن متداولاً يريد
          المقارنة بين وسيطين بعد
          التحقق من أهلية كل منهما
          والكيان القانوني الذي
          سيقدم الحساب.

          قد يواجه مجموعة من
          الاختلافات في التكاليف
          والمنصات والحد الأدنى
          للإيداع وطرق الدفع.

        </Paragraph>

        <DataTable
          headers={[
            "معيار المقارنة",
            "الوسيط A",
            "الوسيط B",
          ]}
          rows={[
            [
              "الترخيص",
              "تم التحقق منه",
              "تم التحقق منه",
            ],
            [
              "نوع الحساب",
              "Standard",
              "Raw Spread",
            ],
            [
              "الحد الأدنى للإيداع",
              <Value>$50</Value>,
              <Value>$200</Value>,
            ],
            [
              "تكلفة صفقة المثال",
              <Value>$12</Value>,
              <Value>$9</Value>,
            ],
            [
              "منصة التداول",
              "MT5",
              "MT5 / cTrader",
            ],
            [
              "الحساب التجريبي",
              "متوفر",
              "متوفر",
            ],
            [
              "وسيلة الدفع المطلوبة",
              "متوفرة",
              "غير متوفرة",
            ],
          ]}
          caption="مقارنة افتراضية بين وسيطين، وليست بيانات لشركات حقيقية أو توصية باختيار أحدهما."
        />

        <SubHeading>

          كيف نفسر نتيجة المقارنة؟

        </SubHeading>

        <Paragraph>

          قد يجد المتداول النشط
          أن الحساب الثاني أقل
          تكلفة وفق افتراضات
          المثال، بينما قد يفضل
          متداول آخر الحساب الأول
          بسبب توفر وسيلة الدفع
          المطلوبة أو انخفاض
          الحد الأدنى للإيداع.

          ولذلك لا يكفي جمع عدد
          المميزات لتحديد الوسيط
          المناسب؛ يجب النظر
          إلى أهمية كل معيار
          بالنسبة للمتداول نفسه.

        </Paragraph>

        <ActionCards
          items={[
            {
              title: "مقارنة شركات التداول",

              description:
                "قارن شركتين مباشرة من حيث التراخيص والتقييم والخدمات.",

              href: LINKS.compare,

              icon: <Scale size={23} />,
            },
            {
              title: "مقارنة حسابات التداول",

              description:
                "ادرس الاختلافات بين الحسابات والسبريد والعمولات.",

              href: LINKS.compareAccounts,

              icon: <Layers3 size={23} />,
            },
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          COMMON MISTAKES
      ====================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء ينبغي تجنبها"
        title="أبرز الأخطاء عند اختيار وسيط الفوركس"
      >

        <Paragraph>

          قد تؤدي بعض العروض
          التسويقية إلى التركيز
          على معيار واحد وإهمال
          بقية شروط التداول
          والحماية التنظيمية.

          ومن أبرز الأخطاء
          التي ينبغي تجنبها:

        </Paragraph>

        <CommonMistakeCards />

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4">

          <AlertTriangle
            size={25}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div>

            <h3 className="!m-0 text-[14px] font-black text-[#102747]">

              انتبه إلى وعود الأرباح المضمونة

            </h3>

            <p className="!mb-0 mt-2 text-[12px] leading-7 text-slate-600">

              إذا طلبت منك جهة تحويل الأموال
              إلى حساب شخصي أو وعدتك بعوائد
              ثابتة ومضمونة من التداول، فتحقق
              من هويتها وتراخيصها قبل إرسال
              أي أموال أو معلومات شخصية.

            </p>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          INTERACTIVE CHECKLIST
      ====================================================== */}

      <ArticleSection
        id="checklist"
        eyebrow="أداة عملية"
        title="قائمة التحقق قبل فتح حساب لدى وسيط الفوركس"
      >

        <Paragraph>

          استخدم قائمة التحقق التالية
          لمراجعة أهم العناصر قبل
          اتخاذ قرار فتح حساب حقيقي.

          يمكنك تحديد كل معيار بعد
          التأكد منه ومراجعة العناصر
          التي ما زالت تحتاج إلى
          التحقق.

        </Paragraph>

        <ForexBrokerChecklist language="ar" />

      </ArticleSection>

      {/* =====================================================
          EDITORIAL CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="كيف تختار أفضل وسيط فوركس في النهاية؟"
      >

        <Paragraph>

          يبدأ الاختيار المدروس
          لوسيط الفوركس بالتحقق
          من أهلية تقديم الخدمة
          والترخيص المالي والكيان
          القانوني.

          بعد ذلك تأتي مقارنة
          الحسابات والتكاليف
          والتنفيذ والمنصات
          والإيداع والسحب
          وخدمة العملاء.

        </Paragraph>

        <Paragraph>

          ومن وجهة نظر فريق
          بروكر العرب، لا ينبغي
          البحث عن شركة تتفوق
          في جميع المعايير دون
          النظر إلى الاحتياجات
          الفعلية للمتداول.

          الأفضل هو الوسيط الذي
          تتوافق شروطه الموثقة
          مع بلد إقامة العميل
          واستراتيجية التداول
          وحدود المخاطرة التي
          يستطيع تحملها.

        </Paragraph>

        <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

          <div className="bg-[#102747] p-4 text-center text-white sm:p-6">

            <ShieldCheck
              size={30}
              className="mx-auto text-[#86c1ff]"
            />

            <h3 className="mt-3 text-[18px] font-black !text-white sm:text-[23px]">

              اختر وسيطك باستخدام أدوات بروكر العرب

            </h3>

            <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300">

              التقييمات والمقارنات والتراخيص في مكان واحد.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-2.5 bg-[#f5f8fc] p-3 sm:p-5">

            {[
              {
                title: "أفضل شركات التداول",
                href: LINKS.bestBrokers,
                icon: ChartNoAxesCombined,
              },
              {
                title: "تقييمات شركات التداول",
                href: LINKS.brokers,
                icon: BookOpen,
              },
              {
                title: "مقارنة الشركات",
                href: LINKS.compare,
                icon: Scale,
              },
              {
                title: "مقارنة الحسابات",
                href: LINKS.compareAccounts,
                icon: Layers3,
              },
              {
                title: "التحقق من التراخيص",
                href: LINKS.licenseSearch,
                icon: ShieldCheck,
              },
              {
                title: "أقل شركات التداول سبريداً",
                href: LINKS.lowestSpread,
                icon: Calculator,
              },
              {
                title: "أدوات التداول",
                href: LINKS.tools,
                icon: Monitor,
              },
              {
                title: "أدلة تعلم التداول",
                href: LINKS.learn,
                icon: GraduationCap,
              },
            ].map((item) => {

              const Icon = item.icon;

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[#dce6ef] bg-white p-3 text-center no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:flex-row sm:justify-start sm:p-4"
                >

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                    <Icon size={20} />

                  </span>

                  <span className="min-w-0 flex-1 text-[11px] font-black leading-6 text-[#102747] sm:text-right sm:text-[13px]">

                    {item.title}

                  </span>

                  <ArrowLeft
                    size={15}
                    className="hidden shrink-0 text-slate-400 group-hover:text-[#176ac8] sm:block"
                  />

                </Link>

              );
            })}

          </div>

        </div>

        <Note title="لا تتعجل في فتح حساب حقيقي">

          قارن الوثائق والشروط
          المتاحة، واستخدم الحساب
          التجريبي للتعرف على
          المنصة، ولا تخاطر
          بأموال تحتاجها لتغطية
          نفقاتك الأساسية.

          لا تضمن جودة الوسيط
          أو حصوله على ترخيص
          مالي تحقيق أرباح من
          التداول.

        </Note>

      </ArticleSection>

      {/* =====================================================
          FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول اختيار أفضل وسيط فوركس"
      >

        <div className="!my-5 space-y-2.5">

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

      {/* =====================================================
          OFFICIAL SOURCES
          Compact layout — maximum 5 sources
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع"
        title="المصادر الرسمية"
      >

        <Paragraph>

          تم الاستناد إلى المراجع
          التنظيمية الرسمية التالية
          فيما يتعلق بالتحقق من
          تراخيص الوسطاء والحماية
          من الاحتيال المالي.

        </Paragraph>

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

            <strong className="text-[#102747]">

              إخلاء المسؤولية:

            </strong>

            {" "}أعد هذا الدليل لأغراض
            تعليمية ومعلوماتية فقط،
            ولا يمثل توصية استثمارية
            أو ضماناً لسلامة أي وسيط.
            ينطوي تداول الفوركس وعقود
            الفروقات باستخدام الرافعة
            المالية على مخاطر مرتفعة
            وقد يؤدي إلى خسائر كبيرة.
            تختلف شروط التداول والحماية
            التنظيمية وفق الكيان القانوني
            ودولة الإقامة ونوع الحساب.
            قد يحصل بروكر العرب على مقابل
            من بعض روابط الإحالة التجارية.

          </p>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout.
          Do not add manual duplicate sections.
      ====================================================== */}

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */