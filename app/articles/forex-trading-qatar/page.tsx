import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  Building2,
  Landmark,
  Globe2,
  CreditCard,
  Wallet,
  FileCheck2,
  UserRound,
  BadgeCheck,
  Calculator,
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Scale,
  Smartphone,
  Search,
  Layers3,
  Coins,
  MapPin,
  BookOpen,
  TrendingUp,
  Clock3,
  ArrowLeftRight,
  CircleDollarSign,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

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

export const dynamic = "force-dynamic";

/* =========================================================
   BROKER ALARAB
   ARABIC ARTICLE — FOREX TRADING IN QATAR
========================================================= */

const SLUG = "forex-trading-qatar";

const HERO_IMAGE =
  "/articles/forex-trading-qatar.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "تداول الفوركس في قطر – دليل فتح الحساب",

  seoTitle:
    "تداول الفوركس في قطر: شروط وخطوات فتح حساب تداول",

  titleMain:
    "تداول الفوركس في قطر",

  titleHighlight:
    "– دليل فتح الحساب",

  description:
    "دليل تداول الفوركس في قطر للمواطنين والمقيمين، يشمل شروط فتح حساب تداول، والبطاقة الشخصية القطرية، والتراخيص المالية، والإيداع بالريال القطري، واختيار شركة الفوركس المناسبة.",

  subcategory:
    "أدلة التداول",

  articleType:
    "دليل التداول حسب الدولة",

  breadcrumb:
    "تداول الفوركس في قطر",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-06",

  modified:
    "2026-12-06",

  heroAlt:
    "تداول الفوركس في قطر وفتح حساب تداول للمواطنين والمقيمين مع الريال القطري ومنصات التداول وأبراج الدوحة",

  heroCaption:
    "دليل بروكر العرب لتداول الفوركس وفتح حسابات التداول للمواطنين والمقيمين في دولة قطر.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  qatarBrokers:
    "/best-brokers/qatar",

  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  bestBrokers:
    "/best-brokers",

  lowestSpread:
    "/lowest-spread-brokers",

  licenses:
    "/licenses",

  licenseSearch:
    "/licenses#license-search",

  tools:
    "/tools",

  marketHours:
    "/tools/market-hours",

  gold:
    "/best-brokers/gold",

  standard:
    "/best-brokers/accounts/standard",

  cent:
    "/best-brokers/accounts/cent",

  raw:
    "/best-brokers/accounts/raw-spread",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  withdrawals:
    "/articles/how-to-withdraw-money-from-trading-account",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  goldBeginners:
    "/articles/gold-trading-for-beginners",
};

/* =========================================================
   OFFICIAL SOURCES — MAXIMUM FIVE
========================================================= */

const sources = [
  {
    title:
      "مصرف قطر المركزي – السياسة النقدية وسعر صرف الريال القطري",

    url:
      "https://www.qcb.gov.qa/ar/pages/monetarypolicytools.aspx",
  },
  {
    title:
      "هيئة قطر للأسواق المالية – شركات الخدمات المالية المرخصة",

    url:
      "https://www.qfma.org.qa/Arabic/LicensedCompanies/FinancialServicesCompanies/Pages/default.aspx",
  },
  {
    title:
      "هيئة تنظيم مركز قطر للمال – سجل الشركات المرخصة",

    url:
      "https://www.qfcra.com/public_registers/search-authorised-firms/",
  },
  {
    title:
      "هيئة قطر للأسواق المالية – الإطار التنظيمي للتراخيص",

    url:
      "https://www.qfma.org.qa/English/Licensing/Pages/default.aspx",
  },
  {
    title:
      "هيئة تنظيم مركز قطر للمال – تحذيرات المستهلكين",

    url:
      "https://qfcra.com/consumer-alert-bulletin/",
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
    "تداول الفوركس في قطر",
    "فتح حساب تداول في قطر",
    "شركات الفوركس في قطر",
    "تداول العملات",
    "الريال القطري",
    "حسابات التداول",
    "التداول للمقيمين في قطر",
  ],

  keywords: [
    "تداول الفوركس في قطر",
    "فتح حساب تداول في قطر",
    "فتح حساب فوركس في قطر",
    "تداول العملات في قطر",
    "كيفية التداول في قطر",
    "شركات التداول في قطر",
    "شركات الفوركس في قطر",
    "هل تداول الفوركس قانوني في قطر",
    "هل الفوركس مسموح في قطر",
    "شروط فتح حساب تداول في قطر",
    "تداول الفوركس للمقيمين في قطر",
    "التداول للمواطنين القطريين",
    "فتح حساب تداول للمقيمين في قطر",
    "حساب تداول بالريال القطري",
    "شركات تداول مرخصة في قطر",
    "تراخيص شركات الفوركس في قطر",
    "الحد الأدنى للإيداع في قطر",
    "حساب تداول إسلامي في قطر",
    "تداول الذهب في قطر",
    "منصات التداول في قطر",
    "الإيداع والسحب لدى شركات التداول في قطر",
    "فتح حساب تداول في الدوحة",
    "البطاقة الشخصية القطرية فتح حساب تداول",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
  "@type": "Thing",
  name: "Qatar",
},
    {
      "@type": "Thing",
      name: "Trading Accounts",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation in Qatar",
    },
    {
      "@type": "Thing",
      name: "Qatari Riyal",
    },
  ],

  sources,
};

const baseMetadata =
  createArticleMetadata(ARTICLE_SEO);

export const metadata = {
  ...baseMetadata,

  openGraph: {
    ...baseMetadata.openGraph,
    locale: "ar_QA",
  },
};

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "forex-in-qatar",
    label: "تداول الفوركس في قطر",
  },
  {
    id: "qatar-regulation",
    label: "قانونية الفوركس والجهات الرقابية",
  },
  {
    id: "qatar-brokers",
    label: "شركات التداول في قطر",
  },
  {
    id: "account-requirements",
    label: "شروط فتح الحساب للمواطنين والمقيمين",
  },
  {
    id: "registration-steps",
    label: "خطوات فتح حساب تداول في قطر",
  },
  {
    id: "qar-usd",
    label: "التداول بالريال القطري والدولار",
  },
  {
    id: "payments",
    label: "الإيداع والسحب والحد الأدنى",
  },
  {
    id: "account-types",
    label: "اختيار حساب التداول المناسب",
  },
  {
    id: "qatar-stocks-vs-forex",
    label: "بورصة قطر أم تداول الفوركس؟",
  },
  {
    id: "broker-comparison",
    label: "مقارنة شركات التداول في قطر",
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
   SUPABASE — QATAR BROKER RANKINGS
========================================================= */

type QatarBroker = {
  id: number;

  name: string | null;

  name_en: string | null;

  slug: string | null;

  logo: string | null;

  rating: number | null;

  is_full_review: boolean | null;

  publication_status: string | null;

  min_deposit: number | null;

  platforms: string | string[] | null;
};

type QatarRanking = {
  id: number;

  rank_position: number;

  country_rating: number | null;

  brokers:
    | QatarBroker
    | QatarBroker[]
    | null;
};

function normalizeBroker(
  value:
    | QatarBroker
    | QatarBroker[]
    | null
): QatarBroker | null {

  if (!value) return null;

  return Array.isArray(value)
    ? value[0] ?? null
    : value;
}

async function getQatarBrokers(): Promise<QatarRanking[]> {

  try {

    const supabase = await createClient();

    const {
      data: country,
      error: countryError,
    } = await supabase
      .from("country_pages")
      .select("id")
      .eq("slug", "qatar")
      .eq("ar_enabled", true)
      .maybeSingle();

    if (countryError || !country) {

      console.error(
        "[Qatar Arabic Article] Country:",
        countryError?.message
      );

      return [];
    }

    const { data, error } = await supabase
      .from("country_broker_rankings")
      .select(`
        id,
        rank_position,
        country_rating,
        brokers (
          id,
          name,
          name_en,
          slug,
          logo,
          rating,
          is_full_review,
          publication_status,
          min_deposit,
          platforms
        )
      `)
      .eq("country_id", country.id)
      .order("rank_position", {
        ascending: true,
      });

    if (error) {

      console.error(
        "[Qatar Arabic Article] Rankings:",
        error.message
      );

      return [];
    }

    const rankings =
      (data ?? []) as QatarRanking[];

    const seen = new Set<number>();

    return rankings
      .filter((row) => {

        const broker =
          normalizeBroker(row.brokers);

        if (
          !broker ||
          !broker.slug ||
          broker.is_full_review !== true ||
          broker.publication_status !== "published" ||
          seen.has(broker.id)
        ) {

          return false;

        }

        seen.add(broker.id);

        return true;

      })
      .slice(0, 5);

  } catch (error) {

    console.error(
      "[Qatar Arabic Article] Request failed:",
      error
    );

    return [];

  }
}

/* =========================================================
   INTERNAL LINK COMPONENT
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
                  className="break-words px-2 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-2 py-3 !text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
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

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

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
}: {
  children: ReactNode;
}) {

  return (

    <bdi
      dir="ltr"
      className="font-black tabular-nums text-[#176ac8]"
    >

      {children}

    </bdi>

  );
}

/* =========================================================
   QATAR QUICK OVERVIEW
========================================================= */

const qatarOverview = [
  {
    title: "العملة المحلية",

    value: "QAR",

    description: "الريال القطري",

    icon: Coins,
  },
  {
    title: "سعر الصرف الرسمي",

    value: "3.64",

    description: "ريال لكل دولار أمريكي",

    icon: ArrowLeftRight,
  },
  {
    title: "الهوية الشخصية",

    value: "QID",

    description: "البطاقة الشخصية القطرية",

    icon: CreditCard,
  },
  {
    title: "التوقيت المحلي",

    value: "UTC+3",

    description: "توقيت الدوحة",

    icon: Clock3,
  },
];

function QatarOverview() {

  return (

    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="relative overflow-hidden bg-[#102747] p-4 sm:p-5">

        <div className="absolute inset-y-0 left-0 w-24 bg-[#8a1538]/40" />

        <div className="relative flex items-center gap-3">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="علم دولة قطر"
            width={60}
            height={36}
            className="!m-0 !h-[31px] !w-[52px] shrink-0 rounded-md object-cover sm:!h-[37px] sm:!w-[62px]"
          />

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[22px]">

              تداول الفوركس في قطر

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

              معلومات أساسية للمواطنين والمقيمين

            </p>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-4">

        {qatarOverview.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
            >

              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={21} />

              </div>

              <div className="mt-3 text-[11px] font-bold leading-6 text-slate-500 sm:text-[12px]">

                {item.title}

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[22px] font-black leading-none text-[#102747] sm:text-[28px]"
              >

                {item.value}

              </div>

              <div className="mt-2 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

                {item.description}

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );
}

/* =========================================================
   QATAR FINANCIAL REGULATORS
========================================================= */

const regulators = [
  {
    abbreviation: "QCB",

    title:
      "مصرف قطر المركزي",

    scope:
      "المؤسسات والأنشطة المالية الخاضعة لاختصاصه",

    description:
      "يشرف على القطاع المصرفي والمؤسسات والأنشطة المالية الداخلة ضمن نطاق اختصاصه. يجب التحقق من نوع الترخيص والنشاط المسموح للمؤسسة بممارسته.",

    official:
      "https://www.qcb.gov.qa/",

    button:
      "الموقع الرسمي",

    icon: Landmark,
  },
  {
    abbreviation: "QFMA",

    title:
      "هيئة قطر للأسواق المالية",

    scope:
      "أسواق رأس المال وخدمات الأوراق المالية",

    description:
      "تتولى تنظيم أنشطة الأوراق المالية والخدمات المالية الخاضعة لرقابتها، وتوفر معلومات عن الشركات المرخصة والأنشطة التي يسمح لها بممارستها.",

    official:
      "https://www.qfma.org.qa/Arabic/LicensedCompanies/FinancialServicesCompanies/Pages/default.aspx",

    button:
      "الشركات المرخصة",

    icon: Building2,
  },
  {
    abbreviation: "QFCRA",

    title:
      "هيئة تنظيم مركز قطر للمال",

    scope:
      "الخدمات المالية في مركز قطر للمال أو انطلاقاً منه",

    description:
      "الجهة الرقابية المستقلة التي تنظم الخدمات المالية الخاضعة لاختصاصها في مركز قطر للمال، وتوفر سجلاً عاماً للشركات وحالة تراخيصها.",

    official:
      "https://www.qfcra.com/public_registers/search-authorised-firms/",

    button:
      "سجل التراخيص",

    icon: ShieldCheck,
  },
];

function QatarRegulatorCards() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3"
    >

      {regulators.map((regulator) => {

        const Icon = regulator.icon;

        return (

          <div
            key={regulator.abbreviation}
            className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="h-1 bg-[#8a1538]" />

            <div className="flex flex-1 flex-col p-3.5 sm:p-4">

              <div className="flex items-center gap-3">

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={23} />

                </span>

                <div className="min-w-0 flex-1">

                  <div
                    dir="ltr"
                    className="!text-right text-[23px] font-black leading-7 text-[#176ac8]"
                  >

                    {regulator.abbreviation}

                  </div>

                  <h3 className="!m-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                    {regulator.title}

                  </h3>

                </div>

              </div>

              <div className="mt-3 rounded-lg bg-[#f5f8fc] p-2.5 text-center text-[10px] font-bold leading-6 text-slate-600 sm:text-[11px]">

                {regulator.scope}

              </div>

              <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                {regulator.description}

              </p>

              <a
                href={regulator.official}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
              >

                {regulator.button}

                <ExternalLink size={13} />

              </a>

            </div>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   LICENSE SEARCH CARD
========================================================= */

function LicenseSearchCard() {

  return (

    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 p-4 sm:p-5">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-14 sm:w-14">

          <ShieldCheck size={28} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            تحقق من ترخيص شركة التداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

            ابحث عن اسم الشركة ورقم الترخيص
            والكيان القانوني، وتعرف على الجهات
            الرقابية المسؤولة عن تنظيم خدماتها المالية.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          دليل التحقق من الترخيص

          <ArrowLeft size={15} />

        </Link>

        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
        >

          البحث عن ترخيص شركة

          <Search size={15} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   QATAR BROKER SHOWCASE
   DYNAMIC COUNTRY RANKINGS
========================================================= */

function QatarBrokerShowcase({
  rankings,
  title,
  description,
  compact = false,
}: {
  rankings: QatarRanking[];
  title: string;
  description: string;
  compact?: boolean;
}) {

  if (!rankings.length) {

    return null;

  }

  return (

    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="relative overflow-hidden border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="absolute inset-y-0 right-0 w-1 bg-[#8a1538]" />

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="علم قطر"
            width={52}
            height={32}
            className="!m-0 !h-[30px] !w-[48px] shrink-0 rounded object-cover"
          />

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

              {title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              {description}

            </p>

          </div>

        </div>

      </div>

      {/* BROKER CARDS */}

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          rankings.length === 3
            ? "sm:grid-cols-3"
            : rankings.length === 2
              ? "sm:grid-cols-2"
              : "grid-cols-1"
        }`}
      >

        {rankings.map((row) => {

          const broker =
            normalizeBroker(row.brokers);

          if (!broker || !broker.slug) {

            return null;

          }

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const reviewUrl =
            `/brokers/${broker.slug}`;

          const rating =
            row.country_rating ?? broker.rating;

          const ratingText =
            rating !== null &&
            Number.isFinite(Number(rating))
              ? Number(rating).toFixed(2)
              : "—";

          const deposit =
            broker.min_deposit !== null &&
            Number.isFinite(
              Number(broker.min_deposit)
            )
              ? `$${Number(
                  broker.min_deposit
                ).toLocaleString("en-US")}`
              : "غير محدد";

          const platforms =
            (
              Array.isArray(broker.platforms)
                ? broker.platforms
                : typeof broker.platforms === "string"
                  ? broker.platforms.split(/[|,]/)
                  : []
            )
              .map((item) => item.trim())
              .filter(Boolean)
              .slice(0, 2)
              .join(" • ") ||
            "عرض التفاصيل";

          return (

            <div
              key={broker.id}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:p-4"
            >

              {/* RANK POSITION */}

              <div className="flex items-center justify-between gap-2">

                <span className="rounded-md border border-[#8a1538]/15 bg-[#8a1538]/5 px-2 py-1 text-[10px] font-black text-[#8a1538]">

                  الترتيب #{row.rank_position}

                </span>

                <span className="text-[10px] font-medium text-slate-400">

                  تصنيف قطر

                </span>

              </div>

              {/* LOGO AND RATING */}

              <div
                className={`mt-3 flex items-center justify-between gap-3 ${
                  compact
                    ? "lg:flex-row"
                    : "sm:flex-col sm:items-stretch"
                }`}
              >

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`تقييم شركة ${name}`}
                  className={`flex min-w-0 flex-1 items-center justify-center overflow-hidden ${
                    compact
                      ? "h-[90px]"
                      : "h-[82px] sm:h-[105px] sm:w-full sm:flex-none"
                  }`}
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[160px] !max-w-full !rounded-none object-contain scale-[1.6] transition-transform duration-200 group-hover:scale-[1.7] sm:!h-[80px] sm:!w-[185px]"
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

                <div
                  className={`flex min-h-[68px] w-[88px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center ${
                    compact
                      ? ""
                      : "sm:w-full"
                  }`}
                >

                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[25px] font-black leading-none text-[#176ac8] sm:text-[28px]"
                  >

                    {ratingText}

                    <span className="text-[17px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500">

                    {row.country_rating !== null
                      ? "تقييم قطر"
                      : "التقييم العام"}

                  </div>

                </div>

              </div>

              {/* BROKER NAME */}

              <Link
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-3 block text-center text-[16px] font-black text-[#102747] !no-underline transition hover:text-[#176ac8]"
              >

                {name}

              </Link>

              {/* ACCOUNT INFORMATION */}

              <div className="mt-3 grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold leading-5 text-slate-500">

                    الحد الأدنى المسجل

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[16px] font-black text-[#102747]"
                  >

                    {deposit}

                  </div>

                </div>

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold leading-5 text-slate-500">

                    منصات التداول

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 break-words text-[11px] font-black leading-6 text-[#102747]"
                  >

                    {platforms}

                  </div>

                </div>

              </div>

              {/* CTA BUTTON */}

              <div className="mt-auto pt-3">

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                >

                  عرض التقييم والحسابات

                  <ArrowLeft size={15} />

                </Link>

              </div>

            </div>

          );

        })}

      </div>

      {/* INTERNAL CTAS */}

      <div className="grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.qatarBrokers}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
        >

          أفضل شركات التداول في قطر

          <ArrowLeft size={16} />

        </Link>

        <Link
          href={LINKS.compare}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
        >

          مقارنة شركات الفوركس

          <ArrowLeftRight size={16} />

        </Link>

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        تستند الشركات المعروضة إلى ترتيب قطر
        في بروكر العرب، وليس إلى قائمة رسمية
        للشركات المرخصة محلياً.

        المعلومات المعروضة عامة، وقد تختلف
        شروط الإيداع والحسابات والمنصات بحسب
        الكيان القانوني المتاح للعميل.

        يجب التحقق من أهلية تقديم الخدمات
        في قطر قبل فتح الحساب.

        قد يحصل بروكر العرب على مقابل
        من بعض روابط الإحالة التجارية.

      </div>

    </aside>

  );
}

/* =========================================================
   QATARI CITIZENS AND EXPAT RESIDENTS
========================================================= */

const residencyProfiles = [
  {
    title: "المواطنون القطريون",

    subtitle: "Qatari Citizens",

    icon: CreditCard,

    items: [
      "البطاقة الشخصية القطرية سارية المفعول.",
      "جواز السفر إذا طلبه الوسيط.",
      "إثبات عنوان السكن عند الحاجة.",
      "بيانات العمل والدخل ومصدر الأموال.",
      "وسيلة دفع مؤهلة باسم صاحب الحساب.",
    ],
  },
  {
    title: "الأجانب المقيمون في قطر",

    subtitle: "Expats and Residents",

    icon: Globe2,

    items: [
      "البطاقة الشخصية القطرية QID عند قبولها.",
      "جواز سفر ساري المفعول.",
      "إثبات الإقامة أو عنوان السكن في قطر.",
      "بيانات الجنسية والإقامة الضريبية.",
      "معلومات العمل ومصدر الأموال عند الطلب.",
    ],
  },
];

function ResidencyCards() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {residencyProfiles.map((profile) => {

        const Icon = profile.icon;

        return (

          <div
            key={profile.title}
            className="flex flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-blue-100 bg-[#edf4fc] p-4">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon size={24} />

              </span>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">

                  {profile.title}

                </h3>

                <div className="text-[10px] text-slate-500">

                  {profile.subtitle}

                </div>

              </div>

            </div>

            <div className="flex-1 space-y-3 p-4">

              {profile.items.map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-2.5"
                >

                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[#176ac8]"
                  />

                  <span className="text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

                    {item}

                  </span>

                </div>

              ))}

            </div>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

const registrationSteps = [
  {
    title: "اختيار شركة التداول",

    description:
      "تحقق من الكيان القانوني والترخيص ونطاق الخدمات المسموح بها وأهلية الشركة للتعامل مع المقيمين في قطر.",

    icon: ShieldCheck,
  },
  {
    title: "تسجيل البيانات الشخصية",

    description:
      "أدخل بياناتك الحقيقية وحدد قطر كدولة الإقامة إذا كنت تقيم فيها، مع تسجيل جنسيتك الصحيحة.",

    icon: UserRound,
  },
  {
    title: "توثيق الهوية والإقامة",

    description:
      "قدم البطاقة الشخصية القطرية أو جواز السفر وإثبات العنوان، بحسب المستندات المقبولة لدى الوسيط.",

    icon: CreditCard,
  },
  {
    title: "اختيار حساب التداول",

    description:
      "حدد نوع الحساب والمنصة وعملة الحساب بعد مراجعة السبريد والعمولات والرافعة المالية.",

    icon: Layers3,
  },
  {
    title: "مراجعة شروط التمويل",

    description:
      "راجع وسائل الإيداع والسحب والرسوم، وأكمل إجراءات التحقق والمناسبة المالية قبل تمويل الحساب.",

    icon: Wallet,
  },
];

function RegistrationSteps() {

  return (

    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <BadgeCheck
          size={29}
          className="shrink-0 text-[#86c1ff]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[22px]">

            فتح حساب تداول في قطر خلال 5 خطوات

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300">

            من التحقق من الوسيط إلى مراجعة شروط الحساب

          </p>

        </div>

      </div>

      <div className="divide-y divide-[#e5edf5]">

        {registrationSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc] sm:gap-4 sm:p-5"
            >

              <div
                dir="ltr"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[14px] font-black text-white"
              >

                {String(index + 1).padStart(2, "0")}

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                  {step.title}

                </h3>

                <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

                  {step.description}

                </p>

              </div>

              <Icon
                size={23}
                className="mt-1 hidden shrink-0 text-[#176ac8] sm:block"
              />

            </div>

          );

        })}

      </div>

    </div>

  );
}

/* =========================================================
   QATARI RIYAL AND US DOLLAR
========================================================= */

const QAR_PER_USD = 3.64;

const depositExamples = [
  50,
  100,
  250,
  500,
  1000,
  5000,
];

function CurrencyComparison() {

  return (

    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4 text-center sm:p-5">

        <h3 className="!m-0 text-[17px] font-black text-[#102747] sm:text-[22px]">

          الريال القطري مقابل الدولار الأمريكي

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          سعر الربط الرسمي وفق سياسة مصرف قطر المركزي

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

          <img
            src="https://flagcdn.com/us.svg"
            alt="علم الولايات المتحدة"
            width={52}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[48px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            الدولار الأمريكي

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#176ac8] sm:text-[46px]"
          >

            $1

          </div>

          <div className="mt-3 text-[11px] font-black text-[#102747]">

            USD

          </div>

        </div>

        <div className="rounded-xl border border-[#8a1538]/15 bg-[#8a1538]/5 p-4 text-center">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="علم دولة قطر"
            width={52}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[48px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            الريال القطري

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#8a1538] sm:text-[46px]"
          >

            3.64

          </div>

          <div className="mt-3 text-[11px] font-black text-[#8a1538]">

            QAR

          </div>

        </div>

      </div>

      <div className="px-3 pb-3 sm:px-5 sm:pb-5">

        <div className="overflow-hidden rounded-xl border border-slate-200">

          <table
            dir="rtl"
            className="!m-0 !w-full table-fixed border-collapse !text-center text-[12px] sm:text-[14px]"
          >

            <thead>

              <tr className="bg-[#102747]">

                <th className="px-3 py-3 !text-center font-black !text-white">

                  المبلغ بالدولار

                </th>

                <th className="px-3 py-3 !text-center font-black !text-white">

                  ما يعادله بالريال القطري

                </th>

              </tr>

            </thead>

            <tbody>

              {depositExamples.map((amount) => (

                <tr
                  key={amount}
                  className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  <td
                    dir="ltr"
                    className="px-3 py-3 !text-center font-black text-[#176ac8]"
                  >

                    ${amount.toLocaleString("en-US")}

                  </td>

                  <td className="px-3 py-3 !text-center font-black text-[#8a1538]">

                    <bdi dir="ltr">

                      {(amount * QAR_PER_USD).toLocaleString(
                        "en-US",
                        {
                          maximumFractionDigits: 2,
                        }
                      )}

                    </bdi>

                    {" "}ريال

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        أمثلة حسابية وفق سعر الربط الرسمي،
        ولا تشمل رسوم البنوك أو مزودي الدفع
        أو تكاليف تحويل العملات.

        المبالغ ليست توصيات بالإيداع.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   PAYMENT METHODS
========================================================= */

const paymentMethods = [
  {
    title: "التحويل البنكي",

    description:
      "قد تتوفر تحويلات بنكية محلية أو دولية بحسب الوسيط والبنك، مع احتمال وجود رسوم للتحويل أو البنوك الوسيطة.",

    icon: Landmark,
  },
  {
    title: "البطاقات البنكية",

    description:
      "قد يقبل الوسيط بطاقات Visa أو Mastercard، وفق سياسة البنك المصدر وتوفر الخدمة للكيان القانوني.",

    icon: CreditCard,
  },
  {
    title: "المحافظ الإلكترونية",

    description:
      "تختلف المحافظ المدعومة بحسب الدولة وشركة التداول، وقد تختلف خيارات السحب عن خيارات الإيداع.",

    icon: Wallet,
  },
  {
    title: "تحويل العملات",

    description:
      "عند تمويل حساب بالدولار من وسيلة دفع بالريال القطري، تحقق من سعر التحويل وأي رسوم إضافية.",

    icon: ArrowLeftRight,
  },
];

function PaymentCards() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {paymentMethods.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="rounded-[14px] border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                <Icon size={24} />

              </span>

              <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                {item.title}

              </h3>

            </div>

            <p className="!mb-0 mt-3 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </p>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   ACCOUNT TYPES
========================================================= */

const accountOptions = [
  {
    title: "الحساب العادي",

    abbreviation: "STD",

    description:
      "يعتمد عادة على نموذج تسعير يرتكز على السبريد. تحقق من العمولات وشروط التنفيذ والتكاليف الإضافية.",

    href: LINKS.standard,

    button: "استعراض الحسابات العادية",
  },
  {
    title: "حساب Raw Spread",

    abbreviation: "RAW",

    description:
      "قد يقدم سبريد أقل مقابل عمولة منفصلة. يجب مقارنة التكلفة الإجمالية للصفقة وليس السبريد وحده.",

    href: LINKS.raw,

    button: "استعراض حسابات Raw",
  },
  {
    title: "حساب السنت",

    abbreviation: "CENT",

    description:
      "قد يتيح مرونة أكبر في أحجام التداول وفق مواصفات العقد لدى الوسيط. لا يعني ذلك غياب مخاطر الرافعة المالية.",

    href: LINKS.cent,

    button: "استعراض حسابات السنت",
  },
  {
    title: "الحساب الإسلامي",

    abbreviation: "ISL",

    description:
      "قد توفر بعض الشركات حسابات دون رسوم تبييت تقليدية، مع شروط ورسوم إدارية أو قيود خاصة ببعض الأدوات.",

    href: LINKS.compareAccounts,

    button: "مقارنة شروط الحسابات",
  },
];

function AccountOptions() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {accountOptions.map((account) => (

        <div
          key={account.abbreviation}
          className="flex min-w-0 flex-col rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-4"
        >

          <div className="flex items-center gap-3">

            <span
              dir="ltr"
              className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[11px] font-black text-[#176ac8]"
            >

              {account.abbreviation}

            </span>

            <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

              {account.title}

            </h3>

          </div>

          <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

            {account.description}

          </p>

          <Link
            href={account.href}
            className="mt-3 flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
          >

            {account.button}

            <ArrowLeft size={14} />

          </Link>

        </div>

      ))}

    </div>

  );
}

/* =========================================================
   RELATED TOOLS AND COMPARISON CARDS
========================================================= */

const actionItems = [
  {
    title: "مقارنة حسابات التداول",

    description:
      "قارن الحسابات حسب السبريد والعمولات والمنصات والحد الأدنى للإيداع.",

    href: LINKS.compareAccounts,

    icon: Layers3,
  },
  {
    title: "أقل سبريد لدى شركات الفوركس",

    description:
      "استعرض بيانات فروق الأسعار وقارن تكاليف التداول.",

    href: LINKS.lowestSpread,

    icon: TrendingUp,
  },
  {
    title: "ساعات عمل أسواق الفوركس",

    description:
      "تعرف على مواعيد جلسات التداول بحسب توقيتك المحلي.",

    href: LINKS.marketHours,

    icon: Clock3,
  },
  {
    title: "شركات تداول الذهب",

    description:
      "استعرض شركات الوساطة وحسابات تداول الذهب وقارن شروطها.",

    href: LINKS.gold,

    icon: Coins,
  },
];

function ActionCards() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {actionItems.map((item) => {

        const Icon = item.icon;

        return (

          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

              <Icon size={23} />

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
              className="shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-[#176ac8]"
            />

          </Link>

        );

      })}

    </div>

  );
}

/* =========================================================
   SECURITY CHECKLIST
========================================================= */

const securityChecklist = [
  "التحقق من الاسم القانوني للشركة ورقم ترخيصها.",
  "التأكد من نطاق الترخيص وأهلية تقديم الخدمات في قطر.",
  "مراجعة الجهة التي ستحتفظ بأموال العميل.",
  "التأكد من توفر وسائل السحب المناسبة قبل الإيداع.",
  "مراجعة السبريد والعمولات والرافعة المالية.",
  "تجنب الوسطاء الذين يقدمون وعوداً بأرباح مضمونة.",
];

function SecurityChecklist() {

  return (

    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <ShieldCheck
          size={25}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">

            قائمة التحقق قبل فتح حساب تداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

            راجع هذه النقاط قبل تحويل أموالك إلى الوسيط.

          </p>

        </div>

      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-5">

        {securityChecklist.map((item) => (

          <label
            key={item}
            className="flex cursor-pointer items-start gap-3 py-3.5"
          >

            <input
              type="checkbox"
              aria-label={item}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#176ac8]"
            />

            <span className="min-w-0 flex-1 text-[12px] font-medium leading-7 text-slate-700 sm:text-[13px]">

              {item}

            </span>

          </label>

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
      "هل تداول الفوركس قانوني في قطر؟",

    answer:
      "تخضع الخدمات المالية في قطر لأطر تنظيمية ورقابية تختلف بحسب النشاط والكيان القانوني. لا يمكن اعتبار كل شركة فوركس دولية مصرحاً لها بتقديم خدماتها في قطر لمجرد امتلاكها ترخيصاً أجنبياً أو قبولها تسجيل المقيمين. يجب التحقق من أهلية تقديم الخدمة ونطاق الترخيص لدى الجهة المختصة.",
  },
  {
    question:
      "كيف أفتح حساب تداول فوركس في قطر؟",

    answer:
      "ابدأ بالتحقق من ترخيص الوسيط وأهليته لتقديم الخدمة، ثم سجل بياناتك الشخصية ودولة إقامتك، وقدم المستندات المطلوبة للتحقق من الهوية والعنوان. بعد الموافقة على الحساب، راجع نوع الحساب والمنصة ووسائل الإيداع والسحب والرسوم.",
  },
  {
    question:
      "هل يستطيع الأجانب المقيمون في قطر فتح حساب تداول؟",

    answer:
      "يمكن للمقيمين التقدم بطلب فتح حساب لدى المؤسسات المؤهلة التي تقبل جنسيتهم ودولة إقامتهم، وفق الشروط التنظيمية ومتطلبات التحقق. وقد يطلب الوسيط البطاقة الشخصية القطرية وجواز السفر وإثبات الإقامة والعنوان ومعلومات مالية إضافية.",
  },
  {
    question:
      "هل البطاقة الشخصية القطرية كافية لفتح حساب فوركس؟",

    answer:
      "قد يقبل بعض الوسطاء البطاقة الشخصية القطرية QID لإثبات الهوية، لكنهم قد يطلبون جواز السفر أو إثبات عنوان السكن أو معلومات العمل ومصدر الأموال والإقامة الضريبية. تختلف المستندات المطلوبة بحسب الشركة والكيان القانوني.",
  },
  {
    question:
      "كم يبلغ الحد الأدنى لفتح حساب تداول في قطر؟",

    answer:
      "لا يوجد حد أدنى موحد للإيداع لدى جميع شركات الفوركس. يعتمد المبلغ على نوع الحساب والوسيط ووسيلة الدفع والكيان القانوني. ويمكن احتساب القيمة التقريبية بالريال القطري باستخدام سعر الربط الرسمي البالغ 3.64 ريال لكل دولار، قبل رسوم التحويل.",
  },
  {
    question:
      "هل يمكن فتح حساب تداول بالريال القطري؟",

    answer:
      "يعتمد ذلك على العملات الأساسية التي توفرها شركة التداول للحسابات المتاحة للمقيمين في قطر. قبول الإيداع من حساب بنكي بالريال القطري لا يعني بالضرورة توفر حساب تداول تكون عملته الأساسية الريال القطري، إذ قد يتم تحويل الأموال إلى الدولار أو عملة أخرى.",
  },
  {
    question:
      "هل تتوفر حسابات تداول إسلامية في قطر؟",

    answer:
      "قد توفر بعض شركات التداول المؤهلة حسابات دون رسوم تبييت تقليدية وفق شروط محددة. تحقق من أهلية الحساب والأدوات المشمولة وأي رسوم إدارية بديلة. وصف الحساب بأنه إسلامي أو Swap-Free لا يثبت وحده توافق جميع معاملاته مع الأحكام الشرعية.",
  },
  {
    question:
      "هل ترخيص شركة الفوركس خارج قطر يكفي للتداول معها؟",

    answer:
      "لا يكفي الترخيص الدولي وحده لإثبات السماح للشركة بتقديم خدماتها المالية داخل قطر. يجب التحقق من الكيان القانوني المسؤول عن الحساب ونطاق الترخيص وأهلية تقديم المنتج للعميل المقيم في قطر والجهة المختصة بمعالجة الشكاوى.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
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
          className={`group flex items-center gap-2.5 py-3 !no-underline ${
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

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] group-hover:underline sm:text-[12px]">

            {source.title}

          </span>

          <ExternalLink
            size={14}
            className="shrink-0 text-slate-400"
          />

        </a>

      ))}

    </div>

  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexTradingQatarPage() {

  const brokers =
    await getQatarBrokers();

  const primaryBrokers =
    brokers.slice(0, 3);

  const secondaryBrokers =
    brokers.slice(3, 5);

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
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            يبحث العديد من المواطنين والمقيمين
            في قطر عن كيفية دخول أسواق العملات
            العالمية وتداول الفوركس والذهب
            والمؤشرات المالية.

            ويبدأ فتح حساب تداول في قطر
            بفهم المتطلبات التنظيمية واختيار
            المؤسسة المالية المناسبة، وليس
            بمجرد التسجيل لدى إحدى منصات التداول.

          </Paragraph>

          <Paragraph>

            يقدم{" "}

            <Strong>بروكر العرب</Strong>

            {" "}في هذا الدليل شرحاً عملياً
            لشروط تداول الفوركس في قطر،
            ومتطلبات فتح الحساب للمواطنين
            والمقيمين، والجهات الرقابية،
            وطرق التمويل بالريال القطري،
            وكيفية مقارنة شركات التداول
            والحسابات المتاحة.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          FOREX TRADING IN QATAR
      ====================================================== */}

      <ArticleSection
        id="forex-in-qatar"
        eyebrow="دليل التداول في قطر"
        title="كيف تبدأ تداول الفوركس في قطر؟"
      >

        <Paragraph>

          يتيح سوق الفوركس تداول العملات
          العالمية، مثل اليورو والدولار
          الأمريكي والجنيه الإسترليني.

          كما توفر بعض منصات الوساطة
          إمكانية تداول الذهب والنفط
          والمؤشرات من خلال عقود الفروقات،
          وهي منتجات تختلف عن شراء الأصول
          وامتلاكها مباشرة.

        </Paragraph>

        <QatarOverview />

        <Paragraph>

          إذا كنت تقيم في الدوحة أو أي منطقة
          أخرى في قطر، فمن المهم التحقق من
          أهلية المؤسسة المالية لتقديم خدماتها
          لك، ومراجعة شروط الحساب والرسوم
          ومخاطر التداول قبل التسجيل والإيداع.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR FINANCIAL REGULATION
      ====================================================== */}

      <ArticleSection
        id="qatar-regulation"
        eyebrow="التراخيص والتنظيم المالي"
        title="هل تداول الفوركس قانوني في قطر؟"
      >

        <Paragraph>

          تخضع الخدمات المالية في قطر
          لأطر تنظيمية تختلف بحسب نوع
          النشاط المالي والكيان الذي
          يقدم الخدمة.

          لذلك لا يكفي أن تكون شركة التداول
          مسجلة خارج قطر أو أن تسمح
          باختيار قطر عند التسجيل لإثبات
          أنها مخولة بتقديم جميع خدماتها
          المالية داخل الدولة.

        </Paragraph>

        <SubHeading>

          من ينظم الخدمات المالية في قطر؟

        </SubHeading>

        <QatarRegulatorCards />

        <SubHeading>

          ما الفرق بين الترخيص القطري والترخيص الدولي؟

        </SubHeading>

        <DataTable
          headers={[
            "نوع الترخيص",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "ترخيص مالي محلي",
              "الجهة الرقابية ونطاق النشاط المسموح والمنتجات المالية المشمولة.",
            ],
            [
              "ترخيص دولي",
              "الكيان القانوني وأهلية تقديم الخدمة للمقيمين في قطر.",
            ],
            [
              "ترخيص تسويق أو إحالة",
              "هوية الشركة التي تنفذ الصفقات وتحتفظ بأموال العميل فعلياً.",
            ],
            [
              "سجل تجاري",
              "لا يعد وحده ترخيصاً لمزاولة خدمات الوساطة المالية.",
            ],
          ]}
          caption="يجب مراجعة الصلاحيات الفعلية لكل ترخيص، وليس اسم الجهة الرقابية فقط."
        />

        <Note title="الترخيص الدولي لا يعني الترخيص المحلي">

          قد تمتلك المجموعة التجارية عدة
          تراخيص دولية، بينما يتم فتح حسابك
          لدى كيان قانوني مختلف.

          تحقق من الاسم الوارد في اتفاقية
          العميل ونطاق صلاحياته والجهة
          المختصة بالرقابة عليه.

        </Note>

        <LicenseSearchCard />

      </ArticleSection>

      {/* =====================================================
          PRIMARY QATAR BROKER GROUP
      ====================================================== */}

      <ArticleSection
        id="qatar-brokers"
        eyebrow="شركات الفوركس وحسابات التداول"
        title="كيف تختار شركة تداول فوركس في قطر؟"
      >

        <Paragraph>

          عند البحث عن شركة تداول في قطر،
          ينبغي مقارنة عدة عوامل تشمل
          التنظيم المالي وتكاليف التداول
          ومنصات التداول والحد الأدنى للإيداع
          ووسائل السحب المتاحة.

          ويوفر بروكر العرب صفحات تقييم
          ومقارنة تساعدك في دراسة هذه
          المعلومات قبل اتخاذ قرارك.

        </Paragraph>

        <QatarBrokerShowcase
          rankings={primaryBrokers}
          title="شركات تداول ضمن تقييمات قطر"
          description="استعرض الشركات المتقدمة في ترتيب بروكر العرب لقطر وقارن الحسابات والمنصات وتكاليف التداول."
        />

        {primaryBrokers.length === 0 && (

          <Paragraph>

            يمكنك استعراض{" "}

            <InternalLink href={LINKS.qatarBrokers}>

              ترتيب شركات التداول في قطر

            </InternalLink>

            {" "}والاطلاع على التقييمات والحسابات
            والتراخيص المتاحة لكل شركة.

          </Paragraph>

        )}

        <Paragraph>

          لا يعني ظهور الشركة ضمن ترتيب
          قطر أنها حاصلة بالضرورة على
          ترخيص محلي أو أنها متاحة لجميع
          المقيمين.

          يجب التحقق من أهلية فتح الحساب
          والمنتج المالي والكيان القانوني
          قبل التسجيل.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CITIZENS AND EXPAT RESIDENTS
      ====================================================== */}

      <ArticleSection
        id="account-requirements"
        eyebrow="الهوية والإقامة في قطر"
        title="شروط فتح حساب تداول في قطر للمواطنين والمقيمين"
      >

        <Paragraph>

          تختلف متطلبات فتح حساب الفوركس
          حسب المؤسسة المالية والجنسية
          ودولة الإقامة ونوع الحساب.

          وقد تطلب الشركة مستندات للتحقق
          من الهوية والعنوان ومعلومات عن
          الدخل والخبرة المالية ومصدر الأموال.

        </Paragraph>

        <ResidencyCards />

        <SubHeading>

          هل يمكن فتح حساب تداول باستخدام البطاقة الشخصية القطرية؟

        </SubHeading>

        <Paragraph>

          قد تكون البطاقة الشخصية القطرية
          المعروفة باسم QID إحدى الوثائق
          المقبولة للتحقق من الهوية.

          لكن بعض الشركات قد تطلب أيضاً
          جواز السفر أو إثبات الإقامة أو
          مستنداً حديثاً يوضح عنوان السكن.

        </Paragraph>

        <Note title="الجنسية تختلف عن دولة الإقامة">

          إذا كنت أجنبياً مقيماً في قطر،
          سجل جنسيتك الحقيقية وحدد قطر
          باعتبارها دولة إقامتك الحالية.

          لا تستخدم عنواناً أو دولة إقامة
          غير صحيحة لتجاوز القيود الجغرافية
          التي تفرضها المؤسسة المالية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          REGISTRATION STEPS
      ====================================================== */}

      <ArticleSection
        id="registration-steps"
        eyebrow="التسجيل وتوثيق الحساب"
        title="خطوات فتح حساب فوركس في قطر"
      >

        <Paragraph>

          بعد التحقق من المؤسسة المالية
          ونطاق خدماتها، تتم إجراءات فتح
          الحساب عادة عبر الموقع الإلكتروني
          أو التطبيق الرسمي للشركة.

          وقد تختلف خطوات التسجيل والمستندات
          المطلوبة من وسيط إلى آخر.

        </Paragraph>

        <RegistrationSteps />

        <Paragraph>

          لا يعني نجاح تسجيل الحساب أو
          توثيق الهوية بالضرورة اكتمال
          جميع متطلبات الأهلية.

          راجع اتفاقية العميل وشروط استخدام
          الحساب قبل تحويل الأموال أو
          بدء التداول الفعلي.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR CURRENCY
      ====================================================== */}

      <ArticleSection
        id="qar-usd"
        eyebrow="الريال القطري والدولار الأمريكي"
        title="هل يمكن تداول الفوركس بحساب بالريال القطري؟"
      >

        <Paragraph>

          يعد الدولار الأمريكي إحدى العملات
          الأساسية الشائعة في حسابات الفوركس.

          ويرتبط الريال القطري بالدولار
          الأمريكي عند سعر رسمي يبلغ{" "}

          <Strong>

            3.64 ريال قطري لكل دولار أمريكي.

          </Strong>

          {" "}وفق سياسة سعر الصرف المعتمدة
          لدى مصرف قطر المركزي.

        </Paragraph>

        <CurrencyComparison />

        <SubHeading>

          الفرق بين عملة الإيداع وعملة حساب التداول

        </SubHeading>

        <Paragraph>

          إذا قمت بتمويل حساب تداول بالدولار
          باستخدام بطاقة أو حساب بنكي
          بالريال القطري، فقد يتم تحويل
          الأموال إلى الدولار أثناء العملية.

          ولا يعني ذلك أن حساب التداول نفسه
          مقوم بالريال القطري.

          تحقق من العملات الأساسية المتاحة
          ورسوم التحويل لدى الوسيط والبنك.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          DEPOSITS AND WITHDRAWALS
      ====================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="تمويل حساب التداول"
        title="الإيداع والسحب لدى شركات التداول في قطر"
      >

        <Paragraph>

          تختلف وسائل تمويل حسابات الفوركس
          المتاحة للمقيمين في قطر بحسب
          المؤسسة المالية والكيان القانوني
          ومزودي خدمات الدفع.

          وقد تتأثر بعض العمليات بسياسة
          البنك المصدر للبطاقة أو الحساب.

        </Paragraph>

        <PaymentCards />

        <SubHeading>

          كم يبلغ الحد الأدنى للإيداع لبدء التداول في قطر؟

        </SubHeading>

        <Paragraph>

          لا يوجد مبلغ موحد لفتح حساب تداول
          في قطر لدى جميع شركات الوساطة.

          يختلف الحد الأدنى بحسب الحساب
          والوسيط ووسيلة الدفع والكيان القانوني.

          كما أن الحد الأدنى للإيداع لا يمثل
          بالضرورة رأس المال الملائم للتداول،
          ولا ينبغي اعتباره مبلغاً موصى به
          لبدء الاستثمار.

        </Paragraph>

        <Paragraph>

          قبل الإيداع، تحقق أيضاً من
          إجراءات استرداد الأموال وسحب الأرباح.

          يمكنك الاطلاع على دليل{" "}

          <InternalLink href={LINKS.withdrawals}>

            كيفية سحب الأموال من حساب التداول

          </InternalLink>

          {" "}للتعرف على الرسوم ومدد المعالجة
          وأسباب رفض طلبات السحب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TRADING ACCOUNT TYPES
      ====================================================== */}

      <ArticleSection
        id="account-types"
        eyebrow="حسابات ومنصات الفوركس"
        title="ما أنواع حسابات التداول المتاحة للمقيمين في قطر؟"
      >

        <Paragraph>

          تتعدد أنواع حسابات الفوركس
          بحسب نموذج التسعير وحجم العقد
          والحد الأدنى للإيداع وشروط
          الرافعة المالية.

          وقد تختلف أسماء الحسابات وخصائصها
          من شركة إلى أخرى.

        </Paragraph>

        <AccountOptions />

        <SubHeading>

          حسابات التداول الإسلامية في قطر

        </SubHeading>

        <Paragraph>

          قد توفر بعض شركات الفوركس
          حسابات دون رسوم تبييت تقليدية
          تعرف باسم الحسابات الإسلامية
          أو Swap-Free.

          قبل اختيار هذا النوع من الحسابات،
          راجع الأدوات المشمولة والشروط
          والرسوم الإدارية المحتملة.

          لا يكفي اسم الحساب وحده لإثبات
          توافق جميع معاملاته مع الأحكام الشرعية.

        </Paragraph>

        <Paragraph>

          يمكنك التعرف على الفرق بين نماذج
          التسعير من خلال دليل{" "}

          <InternalLink href={LINKS.standardRaw}>

            الفرق بين حساب Standard وحساب Raw Spread

          </InternalLink>

          {" "}أو استخدام أداة{" "}

          <InternalLink href={LINKS.compareAccounts}>

            مقارنة حسابات التداول

          </InternalLink>

          {" "}لدراسة شروط الحسابات بصورة أكثر تفصيلاً.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR STOCK EXCHANGE VS FOREX
      ====================================================== */}

      <ArticleSection
        id="qatar-stocks-vs-forex"
        eyebrow="الأسواق المحلية والعالمية"
        title="ما الفرق بين تداول الأسهم في بورصة قطر وتداول الفوركس؟"
      >

        <Paragraph>

          يختلف شراء الأسهم المدرجة في
          بورصة قطر عن تداول العملات
          العالمية وعقود الفروقات من حيث
          طبيعة المنتج وملكية الأصول
          وآلية التنفيذ والمخاطر.

        </Paragraph>

        <DataTable
          headers={[
            "وجه المقارنة",
            "بورصة قطر",
            "الفوركس وعقود الفروقات",
          ]}
          rows={[
            [
              "الأصول",
              "أسهم الشركات المدرجة",
              "العملات والسلع والمؤشرات وغيرها",
            ],
            [
              "ملكية الأصل",
              "امتلاك الأسهم عند شرائها مباشرة",
              "لا توجد ملكية للأصل في عقود الفروقات",
            ],
            [
              "عملة التداول",
              "الريال القطري عادةً",
              "بحسب عملة الحساب والمنتج",
            ],
            [
              "ساعات التداول",
              "جلسات السوق المحلية",
              "تختلف بحسب السوق والأداة المالية",
            ],
            [
              "الرافعة المالية",
              "تخضع للخدمة والضوابط المطبقة",
              "بحسب المنتج والوسيط والتنظيم",
            ],
            [
              "المخاطر",
              "تقلب أسعار الأسهم ومخاطر الشركات",
              "تقلب الأسواق ومخاطر الرافعة المالية",
            ],
          ]}
          caption="مقارنة عامة بين الاستثمار المباشر في الأسهم وتداول العملات وعقود الفروقات، وليست توصية باختيار أحدهما."
        />

        <Paragraph>

          كما يبحث بعض المتداولين في قطر
          عن فرص تداول الذهب والنفط ضمن
          الأسواق العالمية.

          ويمكن الاطلاع على دليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}لفهم طبيعة المنتج ومخاطر
          التداول قبل استخدام حساب حقيقي.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECONDARY BROKER GROUP AND COMPARISONS
      ====================================================== */}

      <ArticleSection
        id="broker-comparison"
        eyebrow="اختيار شركة التداول"
        title="مقارنة شركات الفوركس وحسابات التداول في قطر"
      >

        <Paragraph>

          لا يعتمد اختيار شركة تداول
          مناسبة على انخفاض السبريد أو
          الحد الأدنى للإيداع وحدهما.

          ينبغي مراعاة التنظيم المالي
          والكيان القانوني وتكاليف التداول
          ووضوح شروط السحب وحماية أموال
          العملاء.

        </Paragraph>

        <QatarBrokerShowcase
          rankings={secondaryBrokers}
          title="خيارات إضافية لمقارنة شركات التداول"
          description="استعرض شركات أخرى من ترتيب قطر وتعرف على تقييماتها وحساباتها وشروط التداول."
          compact={true}
        />

        <SecurityChecklist />

        <ActionCards />

        <Note title="خلاصة بروكر العرب">

          إذا كنت مواطناً قطرياً أو مقيماً
          ترغب في دخول سوق الفوركس،
          فابدأ بالتحقق من التنظيم المالي
          وأهلية تقديم الخدمات، ثم قارن
          الحسابات والرسوم والمنصات
          ووسائل الإيداع والسحب.

          ولا تعتمد على التقييمات التجارية
          أو الإعلانات وحدها عند اختيار
          المؤسسة التي ستتعامل معها.

        </Note>

        <Paragraph>

          لمزيد من المعلومات، يمكنك
          الاطلاع على{" "}

          <InternalLink href={LINKS.qatarBrokers}>

            أفضل شركات التداول في قطر

          </InternalLink>

          {" "}ومراجعة تقييمات الوسطاء،
          أو التعرف على{" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية اكتشاف شركات التداول المحتالة

          </InternalLink>

          {" "}قبل إيداع أموالك.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول تداول الفوركس في قطر"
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
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع الرسمية"
        title="المصادر"
      >

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <div className="flex items-start gap-2.5">

            <ShieldCheck
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

              <strong className="text-[#102747]">

                إخلاء المسؤولية:

              </strong>

              {" "}يقدم هذا المحتوى لأغراض
              تعليمية ومعلوماتية، ولا يمثل
              استشارة مالية أو قانونية
              أو توصية بفتح حساب تداول.

              تختلف أهلية تقديم الخدمات
              ومتطلبات الحساب والرسوم
              والمنتجات المالية بحسب
              الدولة والوسيط والكيان القانوني.

              تداول الفوركس وعقود الفروقات
              باستخدام الرافعة المالية ينطوي
              على مخاطر مرتفعة، وقد يؤدي
              إلى خسارة رأس المال المستثمر.

              قد يحصل بروكر العرب على مقابل
              من بعض روابط الإحالة التجارية.

            </p>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout
      ====================================================== */}

    </ArticleLayout>

  );

}

/* ================= END ARTICLE ================= */