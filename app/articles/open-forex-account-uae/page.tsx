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
   ARABIC ARTICLE — OPEN TRADING ACCOUNT IN UAE
========================================================= */

const SLUG = "open-forex-account-uae";

const HERO_IMAGE =
  "/articles/open-forex-account-uae.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "فتح حساب تداول في الإمارات – الشروط والخطوات",

  seoTitle:
    "فتح حساب تداول في الإمارات للمواطنين والمقيمين",

  titleMain:
    "فتح حساب تداول في الإمارات",

  titleHighlight:
    "الشروط والخطوات",

  description:
    "دليل فتح حساب تداول الفوركس في الإمارات للمواطنين والمقيمين، يشمل الهوية الإماراتية والمستندات المطلوبة وتراخيص CMA وDFSA وFSRA والإيداع بالدرهم واختيار شركة التداول المناسبة.",

  subcategory:
    "أدلة التداول",

  articleType:
    "دليل فتح حساب تداول",

  breadcrumb:
    "فتح حساب تداول في الإمارات",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-01",

  modified:
    "2026-12-01",

  heroAlt:
    "فتح حساب تداول في الإمارات باستخدام الهوية الإماراتية والتحقق من تراخيص شركات الفوركس",

  heroCaption:
    "دليل بروكر العرب لمتطلبات فتح حساب تداول العملات والعقود مقابل الفروقات في الإمارات.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  uaeBrokers:
    "/best-brokers/uae",

  brokers:
    "/brokers",

  bestBrokers:
    "/best-brokers",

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

  sca:
    "/licenses/sca",

  dfsa:
    "/licenses/dfsa",

  fsra:
    "/licenses/adgm-fsra",

  tools:
    "/tools",

  gold:
    "/best-brokers/gold",

  commodities:
    "/best-brokers/commodities",

  standard:
    "/best-brokers/accounts/standard",

  cent:
    "/best-brokers/accounts/cent",

  raw:
    "/best-brokers/accounts/raw-spread",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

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
      "هيئة سوق المال الإماراتية – الشركات المرخصة",

    url:
      "https://uaecma.gov.ae/en/open-data/licensed-companies",
  },
  {
    title:
      "سلطة دبي للخدمات المالية – السجل العام",

    url:
      "https://www.dfsa.ae/public-register/firms",
  },
  {
    title:
      "سوق أبوظبي العالمي – سجل FSRA",

    url:
      "https://www.adgm.com/public-registers/fsra",
  },
  {
    title:
      "حكومة الإمارات – بطاقة الهوية الإماراتية",

    url:
      "https://u.ae/ar/information-and-services/visa-and-emirates-id/emirates-id",
  },
  {
    title:
      "مصرف الإمارات المركزي – أسعار صرف العملات",

    url:
      "https://centralbank.ae/en/forex-eibor/exchange-rates/",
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
    "فتح حساب تداول",
    "تداول الفوركس في الإمارات",
    "شركات التداول في الإمارات",
    "الهوية الإماراتية",
    "تراخيص شركات التداول",
    "حسابات الفوركس",
  ],

  keywords: [
    "فتح حساب تداول في الإمارات",
    "فتح حساب فوركس في الإمارات",
    "فتح حساب تداول في دبي",
    "فتح حساب تداول في أبوظبي",
    "شروط فتح حساب تداول في الإمارات",
    "فتح حساب تداول للمقيمين في الإمارات",
    "فتح حساب تداول بالهوية الإماراتية",
    "فتح حساب فوركس للوافدين في الإمارات",
    "شركات التداول المرخصة في الإمارات",
    "توثيق حساب التداول في الإمارات",
    "فتح حساب تداول بالدرهم الإماراتي",
    "الإيداع والسحب في الإمارات",
    "فتح حساب تداول إسلامي في الإمارات",
    "حساب تداول للمقيمين في دبي",
    "تراخيص الفوركس في الإمارات",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
  "@type": "Thing",
  name: "United Arab Emirates",
},
    {
      "@type": "Thing",
      name: "Emirates ID",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "Trading Accounts",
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
    locale: "ar_AE",
  },
};

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "quick-answer",
    label: "متطلبات فتح حساب في الإمارات",
  },
  {
    id: "uae-regulation",
    label: "التراخيص المالية في الإمارات",
  },
  {
    id: "local-vs-international",
    label: "الوسيط المحلي والوسيط الدولي",
  },
  {
    id: "uae-brokers",
    label: "شركات التداول في الإمارات",
  },
  {
    id: "residency",
    label: "فتح حساب للمواطنين والمقيمين",
  },
  {
    id: "documents",
    label: "الهوية الإماراتية والمستندات",
  },
  {
    id: "registration",
    label: "خطوات فتح حساب التداول",
  },
  {
    id: "account-currency",
    label: "الحساب بالدرهم أم الدولار؟",
  },
  {
    id: "minimum-deposit",
    label: "الحد الأدنى ورأس المال",
  },
  {
    id: "payments",
    label: "الإيداع والسحب من الإمارات",
  },
  {
    id: "account-selection",
    label: "اختيار الحساب وشركة التداول",
  },
  {
    id: "local-stocks",
    label: "الأسهم الإماراتية والفوركس",
  },
  {
    id: "verification-problems",
    label: "مشكلات التسجيل والتوثيق",
  },
  {
    id: "security",
    label: "حماية الحساب والأموال",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "خلاصة بروكر العرب",
  },
  {
    id: "sources",
    label: "المصادر الرسمية",
  },
];

/* =========================================================
   SUPABASE — UAE BROKER RANKINGS
========================================================= */

type UAEBroker = {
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

type UAERanking = {
  id: number;
  rank_position: number;
  country_rating: number | null;
  brokers:
    | UAEBroker
    | UAEBroker[]
    | null;
};

function normalizeBroker(
  value:
    | UAEBroker
    | UAEBroker[]
    | null
): UAEBroker | null {

  if (!value) return null;

  return Array.isArray(value)
    ? value[0] ?? null
    : value;
}

async function getUAEBrokers(): Promise<UAERanking[]> {

  try {

    const supabase = await createClient();

    const {
      data: country,
      error: countryError,
    } = await supabase
      .from("country_pages")
      .select("id")
      .eq("slug", "uae")
      .eq("ar_enabled", true)
      .maybeSingle();

    if (countryError || !country) {

      console.error(
        "[UAE Article] Country:",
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
        "[UAE Article] Rankings:",
        error.message
      );

      return [];
    }

    const rankings =
      (data ?? []) as UAERanking[];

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
      "[UAE Article] Request failed:",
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
   RESPONSIVE CENTERED TABLE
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
   INTERNAL ACTION CARDS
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

    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {items.map((item) => (

        <Link
          key={item.href}
          href={item.href}
          className="group flex min-w-0 items-center gap-3 rounded-[13px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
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
            className="shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-[#176ac8]"
          />

        </Link>

      ))}

    </div>

  );
}

/* =========================================================
   UAE QUICK ACCOUNT OVERVIEW
========================================================= */

const quickRequirements = [
  {
    title: "الهوية الإماراتية",

    description:
      "هوية سارية أو مستند بديل تقبله الجهة المالية.",

    icon: CreditCard,
  },
  {
    title: "الإقامة الفعلية",

    description:
      "تحديد دولة الإقامة والجنسية بصورة صحيحة.",

    icon: MapPin,
  },
  {
    title: "الترخيص المالي",

    description:
      "التحقق من الكيان القانوني وصلاحياته.",

    icon: ShieldCheck,
  },
  {
    title: "إثبات عنوان السكن",

    description:
      "وثيقة حديثة ومقبولة عند طلبها.",

    icon: FileCheck2,
  },
  {
    title: "الأهلية المالية",

    description:
      "استيفاء متطلبات العمر والملاءمة والتحقق.",

    icon: UserRound,
  },
  {
    title: "وسيلة دفع شخصية",

    description:
      "وسيلة مقبولة تتوافق مع بيانات صاحب الحساب.",

    icon: Wallet,
  },
];

function QuickRequirements() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 text-white sm:p-5">

        <img
          src="https://flagcdn.com/ae.svg"
          alt="علم الإمارات"
          width={52}
          height={35}
          className="!m-0 !h-[30px] !w-[46px] shrink-0 rounded-md object-cover"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

            متطلبات فتح حساب تداول في الإمارات

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300">

            أهم العناصر التي ينبغي تجهيزها والتحقق منها.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">

        {quickRequirements.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
            >

              <div className="flex items-center gap-3">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={21} />

                </span>

                <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                  {item.title}

                </h3>

              </div>

              <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                {item.description}

              </p>

            </div>

          );
        })}

      </div>

    </div>

  );
}

const regulators = [
  {
    abbreviation: "CMA",
    title: "هيئة سوق المال الإماراتية",
    location: "الإطار الرقابي الاتحادي",
    description:
      "الجهة التي خلفت هيئة الأوراق المالية والسلع SCA. ينبغي التحقق من نوع الترخيص والأنشطة المالية المسموح للشركة بممارستها.",
    official:
      "https://uaecma.gov.ae/en/open-data/licensed-companies",
    href: null,
    icon: Landmark,
  },
  {
    abbreviation: "DFSA",
    title: "سلطة دبي للخدمات المالية",
    location: "مركز دبي المالي العالمي DIFC",
    description:
      "تنظم الخدمات المالية ضمن اختصاص مركز دبي المالي العالمي. يمكنك استعراض الشركات المرخصة وأرقام تراخيصها والكيانات القانونية في بروكر العرب.",
    official:
      "https://www.dfsa.ae/public-register/firms",
    href: LINKS.dfsa,
    icon: Building2,
  },
  {
    abbreviation: "FSRA",
    title: "سلطة تنظيم الخدمات المالية",
    location: "سوق أبوظبي العالمي ADGM",
    description:
      "تنظم الخدمات المالية ضمن اختصاص سوق أبوظبي العالمي. تحقق من حالة الترخيص ونطاق الأنشطة المالية المسموح بها.",
    official:
      "https://www.adgm.com/public-registers/fsra",
    href: null,
    icon: ShieldCheck,
  },
];

function UAERegulatorCards() {
  return (
    <div className="!my-7 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3">

      {regulators.map((regulator) => {

        const Icon = regulator.icon;

        return (

          <div
            key={regulator.abbreviation}
            className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="h-1 bg-gradient-to-l from-[#176ac8] to-[#72b5fa]" />

            <div className="flex flex-1 flex-col p-3.5 sm:p-4">

              <div className="flex items-center gap-3">

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={24} />

                </span>

                <div className="min-w-0 flex-1">

                  {regulator.href ? (

                    <Link
                      href={regulator.href}
                      className="text-[20px] font-black text-[#176ac8] hover:underline"
                    >

                      {regulator.abbreviation}

                    </Link>

                  ) : (

                    <span className="text-[20px] font-black text-[#176ac8]">

                      {regulator.abbreviation}

                    </span>

                  )}

                  <h3 className="!m-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                    {regulator.title}

                  </h3>

                </div>

              </div>

              <div className="mt-3 rounded-lg bg-[#f5f8fc] p-2.5 text-center text-[10px] font-bold leading-6 text-slate-600 sm:text-[11px]">

                {regulator.location}

              </div>

              <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                {regulator.description}

              </p>

              <div className="mt-4 grid gap-2">

                {regulator.href && (

                  <Link
                    href={regulator.href}
                    className="flex min-h-[39px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#edf4fc] px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-100"
                  >

                    الشركات المرخصة من DFSA

                    <ArrowLeft size={14} />

                  </Link>

                )}

                <a
                  href={regulator.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[39px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-[#1058a9]"
                >

                  السجل الرسمي

                  <ExternalLink size={13} />

                </a>

              </div>

            </div>

          </div>

        );
      })}

    </div>
  );
}

/* =========================================================
   UAE BROKER SHOWCASE
   Dynamic data from country rankings
========================================================= */

function UAEBrokerShowcase({
  rankings,
  title,
  description,
}: {
  rankings: UAERanking[];
  title: string;
  description: string;
}) {

  if (rankings.length === 0) {
    return null;
  }

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/ae.svg"
            alt="علم الإمارات"
            width={45}
            height={30}
            className="!m-0 !h-[28px] !w-[43px] shrink-0 rounded object-cover"
          />

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">

              {title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              {description}

            </p>

          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          rankings.length === 3
            ? "sm:grid-cols-3"
            : rankings.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-1"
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
              ? `$${broker.min_deposit}`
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
  "راجع التقييم";

          return (

            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                <Link
                  href={reviewUrl}
                  className="flex h-[75px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none"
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

                <div className="flex min-h-[64px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-full">

                  <div
                    dir="ltr"
                    className="flex items-center gap-1 text-[24px] font-black leading-none text-[#176ac8]"
                  >

                    {ratingText}

                    <span className="text-[15px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500">

                    {row.country_rating !== null
                      ? "تقييم الإمارات"
                      : "التقييم العام"}

                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[14px] font-black text-[#102747]"
              >

                {name}

              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold text-slate-500">

                    أقل إيداع معروض

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[15px] font-black text-[#102747]"
                  >

                    {deposit}

                  </div>

                </div>

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold text-slate-500">

                    المنصات

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 break-words text-[11px] font-black text-[#102747]"
                  >

                    {platforms}

                  </div>

                </div>

              </div>

              <div className="mt-auto pt-3">

                <Link
                  href={reviewUrl}
                  className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                >

                  التقييم وشروط فتح الحساب

                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.uaeBrokers}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          أفضل شركات التداول في الإمارات

          <ArrowLeft size={16} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        تعرض الشركات وفق ترتيب بروكر العرب للإمارات.
        البيانات العامة للوسيط قد تختلف عن شروط الكيان
        المتاح للمقيمين في الدولة. ظهور الشركة هنا لا
        يعني بالضرورة حصولها على ترخيص محلي.
        قد يحصل الموقع على مقابل من بعض روابط الإحالة التجارية.

      </div>

    </aside>

  );
}

/* =========================================================
   RESIDENCY CARDS
========================================================= */

function ResidencyCards() {

  const profiles = [
    {
      title: "المواطن الإماراتي",

      icon: CreditCard,

      items: [
        "الهوية الإماراتية السارية.",
        "جواز السفر عند طلبه.",
        "إثبات عنوان السكن المقبول.",
        "بيانات المهنة ومصدر الأموال.",
      ],
    },
    {
      title: "المقيم والوافد",

      icon: Globe2,

      items: [
        "الهوية الإماراتية السارية.",
        "جواز سفر بلد الجنسية.",
        "إثبات الإقامة عند طلبه.",
        "معلومات الإقامة الضريبية.",
      ],
    },
  ];

  return (

    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {profiles.map((profile) => {

        const Icon = profile.icon;

        return (

          <div
            key={profile.title}
            className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-blue-100 bg-[#edf4fc] p-4">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">

                <Icon size={24} />

              </span>

              <h3 className="!m-0 text-[16px] font-black text-[#102747]">

                {profile.title}

              </h3>

            </div>

            <div className="space-y-3 p-4">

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
   REGISTRATION STEPS
========================================================= */

const registrationSteps = [
  {
    title: "تحديد الجهة القانونية",

    description:
      "تحقق من الترخيص ونطاق النشاط وأهلية الشركة لتقديم الخدمة لك.",

    icon: ShieldCheck,
  },
  {
    title: "إدخال بيانات الإقامة",

    description:
      "سجل جنسيتك الفعلية والإمارات باعتبارها دولة الإقامة إذا كنت مقيماً فيها.",

    icon: UserRound,
  },
  {
    title: "رفع مستندات الهوية",

    description:
      "قدم الهوية الإماراتية أو جواز السفر وفق المستندات المطلوبة.",

    icon: CreditCard,
  },
  {
    title: "استكمال التحقق المالي",

    description:
      "أجب عن أسئلة الخبرة والدخل ومصدر الأموال والملاءمة عند طلبها.",

    icon: FileCheck2,
  },
  {
    title: "اختيار الحساب وعملته",

    description:
      "راجع المنصة والسبريد والعمولات والرافعة المالية وعملة الحساب.",

    icon: Layers3,
  },
  {
    title: "مراجعة الإيداع والسحب",

    description:
      "تأكد من اكتمال التوثيق وتكاليف التمويل والسحب قبل تحويل الأموال.",

    icon: Wallet,
  },
];

function RegistrationTimeline() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 text-white sm:p-5">

        <BadgeCheck
          size={29}
          className="shrink-0 text-[#86c1ff]"
        />

        <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

          مراحل تسجيل وتوثيق حساب التداول

        </h3>

      </div>

      <div className="grid grid-cols-1 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {registrationSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
            >

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[10px] font-black text-[#176ac8]">

                  المرحلة {String(index + 1).padStart(2, "0")}

                </div>

                <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                  {step.title}

                </h3>

                <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                  {step.description}

                </p>

              </div>

            </div>

          );
        })}

      </div>

    </div>

  );
}

/* =========================================================
   AED / USD CURRENCY COMPARISON
========================================================= */

function CurrencyComparison() {

  return (

    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 text-center sm:p-5">

        <h3 className="!m-0 text-[17px] font-black text-[#102747] sm:text-[21px]">

          العلاقة بين الدرهم الإماراتي والدولار

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-500">

          سعر مرجعي تقريبي لأغراض توضيح تحويل العملات.

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

          <img
            src="https://flagcdn.com/us.svg"
            alt="علم الولايات المتحدة"
            width={50}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[46px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500">

            الدولار الأمريكي

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black leading-none text-[#176ac8] sm:text-[42px]"
          >

            $1

          </div>

          <div className="mt-2 text-[11px] font-black text-[#102747]">

            USD

          </div>

        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">

          <img
            src="https://flagcdn.com/ae.svg"
            alt="علم الإمارات"
            width={50}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[46px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500">

            الدرهم الإماراتي

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black leading-none text-emerald-700 sm:text-[42px]"
          >

            3.6725

          </div>

          <div className="mt-2 text-[11px] font-black text-emerald-800">

            AED

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        ارتباط الدرهم بالدولار لا يعني أن التحويلات
        المالية لدى جميع البنوك والوسطاء تتم دون رسوم
        أو فروق أسعار.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   ACCOUNT OPTIONS
========================================================= */

const accountOptions = [
  {
    title: "الحساب القياسي",

    abbreviation: "STD",

    description:
      "نموذج تسعير يعتمد غالباً على السبريد، وقد يكون أبسط في فهم تكاليف التداول.",

    href: LINKS.standard,
  },
  {
    title: "حساب السبريد الخام",

    abbreviation: "RAW",

    description:
      "سبريد منخفض عادة مع عمولة منفصلة. قارن التكلفة الإجمالية للصفقة.",

    href: LINKS.raw,
  },
  {
    title: "حساب السنت",

    abbreviation: "CENT",

    description:
      "قد يوفر مرونة في أحجام التداول حسب مواصفات الحساب والعقد لدى الوسيط.",

    href: LINKS.cent,
  },
    {
    title: "مقارنة حسابات التداول",

    abbreviation: "VS",

    description:
      "قارن حسابات شركات التداول من حيث السبريد والعمولات والرافعة المالية والحد الأدنى للإيداع قبل اختيار الحساب المناسب.",

    href: LINKS.compareAccounts,
  },
];

function AccountOptions() {

  return (

    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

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
            className="mt-3 flex min-h-[39px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
          >

            استعرض الحسابات

            <ArrowLeft size={14} />

          </Link>

        </div>

      ))}

    </div>

  );
}

/* =========================================================
   COMPACT SOURCES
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
          className={`group flex items-center gap-2.5 py-2.5 !no-underline ${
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
            size={13}
            className="shrink-0 text-slate-400"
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
      "كيف أفتح حساب تداول في الإمارات؟",

    answer:
      "ابدأ بالتحقق من ترخيص الجهة المالية وأهليتها لتقديم الخدمة، ثم سجل بياناتك الشخصية والإقامة واستكمل توثيق الهوية والعنوان والمعلومات المالية المطلوبة. بعد الموافقة على الحساب، راجع شروط التداول والإيداع والسحب.",
  },
  {
    question:
      "هل يمكن للمقيم الأجنبي فتح حساب فوركس في الإمارات؟",

    answer:
      "يمكن للمقيم الأجنبي التقدم لفتح حساب لدى الجهات التي تقبل جنسيته وإقامته وتستوفي متطلبات تقديم الخدمة. قد تختلف المستندات المطلوبة وشروط الأهلية بحسب الجنسية والكيان القانوني والمنتج المالي.",
  },
  {
    question:
      "هل تكفي الهوية الإماراتية لفتح حساب تداول؟",

    answer:
      "قد تقبل بعض المؤسسات الهوية الإماراتية لإثبات الشخصية، لكن قد تطلب أيضاً جواز السفر وإثبات العنوان والإقامة ومعلومات مصدر الأموال. لا توجد قائمة موحدة تنطبق على جميع الوسطاء.",
  },
  {
    question:
      "هل يستطيع حامل الإقامة الذهبية فتح حساب تداول؟",

    answer:
      "يمكن لحامل الإقامة الذهبية التقدم وفق شروط المؤسسة المالية. الإقامة الذهبية لا تعفي من التحقق من الهوية أو الملاءمة المالية ولا تضمن الموافقة على الحساب.",
  },
  {
    question:
      "كيف أعرف أن شركة التداول مرخصة في الإمارات؟",

    answer:
      "راجع السجل الرسمي للجهة الرقابية المختصة، مثل CMA أو DFSA أو FSRA، وابحث باستخدام الاسم القانوني للشركة ورقم الترخيص. تحقق من حالة الترخيص والأنشطة المسموح بها وأهلية خدمة عملاء التجزئة عند الاقتضاء.",
  },
  {
    question:
      "هل وجود مكتب للشركة في دبي يعني أنها مرخصة لتداول الفوركس؟",

    answer:
      "لا. وجود مكتب أو سجل تجاري أو ترخيص لنشاط التسويق والتعريف بالعملاء لا يثبت بالضرورة صلاحية تنفيذ صفقات الفوركس أو الاحتفاظ بأموال العملاء.",
  },
  {
    question:
      "هل يمكن فتح حساب فوركس بالدرهم الإماراتي؟",

    answer:
      "يعتمد ذلك على العملات الأساسية التي يوفرها الوسيط للكيان ونوع الحساب المتاح لك. قبول الإيداع بالدرهم لا يعني بالضرورة أن عملة حساب التداول ستكون الدرهم.",
  },
  {
    question:
      "كم الحد الأدنى لفتح حساب تداول في الإمارات؟",

    answer:
      "يختلف الحد الأدنى للإيداع بحسب الشركة ونوع الحساب والكيان القانوني ووسيلة الدفع. لا يوجد حد إيداع موحد ينطبق على جميع حسابات الفوركس في الإمارات.",
  },
  {
    question:
      "هل يمكن فتح حساب تداول إسلامي في الإمارات؟",

    answer:
      "توفر بعض الشركات حسابات معفاة من رسوم التبييت وفق شروط محددة. يجب التحقق من أهلية الحساب والأدوات المشمولة وفترات السماح والرسوم البديلة قبل التسجيل.",
  },
  {
    question:
      "هل حساب تداول الأسهم الإماراتية هو نفسه حساب الفوركس؟",

    answer:
      "لا. حساب الاستثمار في الأسهم المدرجة في الأسواق المحلية يختلف عن حساب الفوركس وعقود الفروقات من حيث طبيعة المنتج والملكية والتراخيص والتكاليف ومتطلبات التسجيل.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function OpenForexAccountUAEPage() {

  const brokers =
    await getUAEBrokers();

  const primaryBrokers =
    brokers.slice(0, 3);

  const secondaryBrokers =
    brokers.slice(3, 5);

  return (

    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={`${ARTICLE.titleMain} –`}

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

            إذا كنت مواطناً إماراتياً أو مقيماً في دبي
            أو أبوظبي أو إحدى الإمارات الأخرى، فإن
            فتح حساب تداول العملات الأجنبية يبدأ
            بتحديد الجهة المالية التي ستتعاقد معها،
            والتحقق من ترخيصها، وتجهيز المستندات
            المطلوبة لتسجيل الحساب وتوثيقه.

          </Paragraph>

          <Paragraph>

            وما يميز الإمارات عن العديد من الأسواق
            العربية هو وجود أكثر من إطار رقابي مالي،
            إلى جانب شركات وساطة محلية ومجموعات
            دولية تقدم خدمات متنوعة للمستثمرين
            والمتداولين.

            لذلك فإن اختيار الكيان القانوني المناسب
            لا يقل أهمية عن اختيار منصة التداول
            أو نوع الحساب.

          </Paragraph>

          <Paragraph>

            يوضح{" "}

            <Strong>بروكر العرب</Strong>

            {" "}في هذا الدليل شروط فتح حساب تداول
            في الإمارات للمواطنين والمقيمين،
            واستخدام الهوية الإماراتية في التوثيق،
            والفرق بين الحساب بالدرهم والدولار،
            وكيفية مراجعة التراخيص ووسائل الدفع
            قبل إيداع الأموال.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          QUICK ANSWER
      ====================================================== */}

      <ArticleSection
        id="quick-answer"
        eyebrow="دليل التداول في الإمارات"
        title="ماذا تحتاج لفتح حساب تداول في الإمارات؟"
      >

        <Paragraph>

          تختلف متطلبات فتح الحساب بحسب طبيعة
          المنتج المالي والجهة التي ستقدم الخدمة.

          وعند التقدم لفتح حساب فوركس أو عقود
          فروقات، قد يطلب منك الوسيط مستندات
          لإثبات هويتك وإقامتك ومعلومات تتعلق
          بخبرتك المالية ومصدر الأموال.

        </Paragraph>

        <QuickRequirements />

        <Note title="لا تبدأ التسجيل قبل التحقق من الترخيص">

          سهولة فتح الحساب إلكترونياً لا تعني
          أن الجهة التي تقدمه مرخصة لتنفيذ
          صفقات التداول أو الاحتفاظ بأموال العملاء.

          تحقق أولاً من الكيان القانوني وصلاحياته
          والجهة الرقابية المختصة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          UAE FINANCIAL REGULATION
      ====================================================== */}

      <ArticleSection
        id="uae-regulation"
        eyebrow="التنظيم المالي"
        title="من ينظم شركات تداول الفوركس في الإمارات؟"
      >

        <Paragraph>

          تتمتع الإمارات ببيئة تنظيمية مالية
          متعددة الاختصاصات، تشمل الإطار
          الاتحادي والمراكز المالية الدولية.

          وعند مراجعة ترخيص شركة تداول،
          يجب تحديد الجهة القانونية التي
          ستقدم الحساب والخدمات التي يحق
          لها ممارستها.

        </Paragraph>

        <UAERegulatorCards />

        <SubHeading>

          ما الفرق بين CMA وSCA؟

        </SubHeading>

        <Paragraph>

          أصبحت هيئة سوق المال الإماراتية
          (CMA) الجهة التي خلفت هيئة الأوراق
          المالية والسلع (SCA)، ولذلك قد يجد
          المتداول اسم SCA في مستندات قديمة
          أو في بعض صفحات شركات التداول.

          عند التحقق من ترخيص حالي، ينبغي
          الاعتماد على السجل الرسمي المحدث
          وليس الاسم القديم أو نسخة سابقة
          من شهادة الترخيص فقط.

        </Paragraph>

        <SubHeading>

          هل جميع التراخيص المالية تسمح بتنفيذ صفقات الفوركس؟

        </SubHeading>

        <Paragraph>

          لا. تختلف الأنشطة المالية المسموح
          بها بحسب نوع الترخيص.

          فقد تكون الشركة مخولة بالتعريف
          بالعملاء أو تقديم الاستشارات،
          بينما لا يسمح لها الترخيص نفسه
          بتنفيذ الصفقات أو الاحتفاظ
          بأموال المتداولين.

        </Paragraph>

        <DataTable
          headers={[
            "النشاط المرخص",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "الوساطة المالية",
              "صلاحية تنفيذ أو ترتيب الصفقات المتعلقة بالمنتج المطلوب.",
            ],
            [
              "التعريف بالعملاء",
              "هوية الجهة التي ستفتح الحساب وتنفذ الصفقات فعلياً.",
            ],
            [
              "الاستشارات المالية",
              "نطاق الخدمات الاستشارية المسموح بها.",
            ],
            [
              "الاحتفاظ بأموال العملاء",
              "صلاحيات حفظ الأموال وآلية الحماية المطبقة.",
            ],
            [
              "خدمة عملاء التجزئة",
              "أهلية تقديم المنتج لفئة العميل المعنية وفق قواعد الترخيص.",
            ],
          ]}
        />

                <SubHeading>

          أمثلة على شركات التداول الحاصلة على تراخيص في الإمارات

        </SubHeading>

        <Paragraph>

          تضم الإمارات عدداً من شركات الوساطة المالية
          المحلية والكيانات التابعة لمجموعات تداول دولية.
          ويوضح الجدول التالي أمثلة على الشركات التي
          تحمل تراخيص إماراتية وفق بيانات دليل التراخيص
          في بروكر العرب.

        </Paragraph>

        <DataTable
          headers={[
            "شركة التداول",
            "الجهة الرقابية",
            "رقم الترخيص",
          ]}
          rows={[
            [
              <InternalLink href="/brokers/pepperstone">
                Pepperstone
              </InternalLink>,

              <InternalLink href={LINKS.dfsa}>
                DFSA
              </InternalLink>,

              <Value>F004356</Value>,
            ],
            [
              <InternalLink href="/brokers/xm">
                XM
              </InternalLink>,

              <InternalLink href={LINKS.dfsa}>
                DFSA
              </InternalLink>,

              <Value>F003484</Value>,
            ],
            [
              <InternalLink href="/brokers/hfm">
                HFM
              </InternalLink>,

              <InternalLink href={LINKS.dfsa}>
                DFSA
              </InternalLink>,

              <Value>F004885</Value>,
            ],
            [
              <InternalLink href="/brokers/avatrade">
                AvaTrade
              </InternalLink>,

              <Value>ADGM FSRA</Value>,

              <Value>190018</Value>,
            ],
          ]}
          caption="أمثلة من دليل تراخيص بروكر العرب، وفق البيانات التي تم التحقق منها بتاريخ 14 سبتمبر 2026. راجع السجل الرسمي للتأكد من حالة الترخيص الحالية ونطاق الأنشطة المسموح بها."
        />

        <Paragraph>

          لا تقتصر الشركات الحاصلة على تراخيص إماراتية
          على الأسماء الواردة في الجدول، كما أن وجود
          ترخيص محلي لدى مجموعة الوساطة لا يعني
          بالضرورة أن جميع حساباتها تخضع لذلك الترخيص.

          يمكنك استخدام محرك البحث في بروكر العرب
          لاستعراض المزيد من الشركات والتراخيص
          والكيانات القانونية.

        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-[15px] border border-blue-100 bg-[#edf4fc]">

          <div className="flex items-center gap-3 p-4 sm:p-5">

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

              <Search size={24} />

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

                محرك البحث في تراخيص شركات التداول

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                ابحث باسم الشركة أو رقم الترخيص،
                واستخدم فلتر الدولة أو الجهة الرقابية
                للوصول إلى التراخيص المسجلة في الإمارات.

              </p>

            </div>

          </div>

          <div className="px-4 pb-4 sm:px-5 sm:pb-5">

            <Link
              href={LINKS.licenseSearch}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
            >

              البحث في تراخيص شركات التداول

              <ArrowLeft size={16} />

            </Link>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          LOCAL VS INTERNATIONAL BROKER
      ====================================================== */}

      <ArticleSection
        id="local-vs-international"
        eyebrow="اختيار الكيان القانوني"
        title="الفرق بين فتح الحساب لدى وسيط محلي ووسيط دولي"
      >

        <Paragraph>

          قد تمتلك مجموعة وساطة دولية عدة
          شركات تابعة لها في الإمارات ودول
          أخرى، وتعمل هذه الشركات بموجب
          تراخيص واتفاقيات مختلفة.

          لهذا السبب لا يكفي أن تعرف الاسم
          التجاري للوسيط؛ بل يجب معرفة اسم
          الشركة التي ستكون طرفاً في اتفاقية
          حساب التداول.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر المقارنة",
            "كيان محلي",
            "كيان دولي",
          ]}
          rows={[
            [
              "الجهة الرقابية",
              "جهة إماراتية مختصة",
              "جهة رقابية خارج الإمارات",
            ],
            [
              "اتفاقية العميل",
              "تخضع لشروط الكيان المحلي",
              "تخضع لشروط الكيان الدولي",
            ],
            [
              "تقديم الشكاوى",
              "وفق الإطار المحلي المطبق",
              "وفق اختصاص الجهة الدولية",
            ],
            [
              "شروط التداول",
              "بحسب الترخيص المحلي والحساب",
              "بحسب الترخيص الدولي والحساب",
            ],
            [
              "وسائل الدفع",
              "بحسب الخدمات المتاحة",
              "بحسب أهلية العميل وبلد الإقامة",
            ],
          ]}
          caption="مقارنة عامة. لا يعني الترخيص الدولي وحده أن الشركة مخولة بتقديم الخدمات المالية داخل الإمارات."
        />

        <SubHeading>

          مثال على اختلاف الكيان القانوني

        </SubHeading>

        <Paragraph>

          لنفترض أن شركة عالمية تمتلك
          مكتباً في دبي وكياناً مرخصاً
          في دولة أخرى.

          إذا كان دور المكتب المحلي يقتصر
          على التعريف بالعملاء، فقد تكون
          اتفاقية التداول الفعلية مع الكيان
          الدولي وليس مع المكتب الموجود
          في دبي.

          وفي هذه الحالة تتعلق حقوق العميل
          وإجراءات الشكاوى وطبيعة الحماية
          بالاتفاقية والجهة التي تقدم الحساب
          والقواعد القانونية المطبقة.

        </Paragraph>

        <Note title="وجود مكتب في الإمارات لا يكفي لإثبات الترخيص">

          تحقق من الاسم القانوني ورقم الترخيص
          وصلاحيات النشاط، ولا تعتمد على
          عنوان المكتب أو رقم الهاتف الإماراتي
          أو استخدام علم الدولة في الموقع الإلكتروني.

        </Note>

      </ArticleSection>

      {/* =====================================================
          UAE BROKER RANKINGS
      ====================================================== */}

            {/* =====================================================
          UAE BROKER RANKINGS
      ====================================================== */}

      <ArticleSection
        id="uae-brokers"
        eyebrow="مقارنة الوسطاء"
        title="كيف تختار شركة تداول لفتح حساب في الإمارات؟"
      >

        <Paragraph>

          بعد التحقق من التراخيص المالية والكيانات
          القانونية، تأتي مرحلة مقارنة شروط التداول
          والحسابات والمنصات والحد الأدنى للإيداع.

          يمكنك الاطلاع على قائمة{" "}

          <InternalLink href={LINKS.uaeBrokers}>

            أفضل شركات التداول في الإمارات

          </InternalLink>

          {" "}التي أعدها بروكر العرب وفق معايير
          التقييم والمقارنة الخاصة بالسوق الإماراتي.

          وتشمل القائمة شركات تمتلك تراخيص محلية
          وأخرى تعمل بموجب تراخيص دولية، لذلك ينبغي
          التحقق من الكيان المتاح لك قبل التسجيل.

        </Paragraph>

        <UAEBrokerShowcase
          rankings={primaryBrokers}
          title="أفضل شركات التداول في الإمارات"
          description="الشركات الأعلى ترتيباً ضمن تقييم بروكر العرب للسوق الإماراتي، وفق البيانات المتاحة في دليل الشركات."
        />

        <Paragraph>

          لا تعتمد على التقييم العام وحده
          عند اختيار الشركة. راجع الشروط
          المرتبطة بالكيان الذي سيقدم لك
          الحساب، واستعن بدليلنا حول{" "}

          <InternalLink href={LINKS.chooseBroker}>

            كيفية اختيار أفضل وسيط فوركس

          </InternalLink>

          {" "}لفهم معايير المقارنة الأساسية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CITIZENS AND RESIDENTS
      ====================================================== */}

      <ArticleSection
        id="residency"
        eyebrow="شروط الأهلية"
        title="فتح حساب تداول للمواطنين والمقيمين في الإمارات"
      >

        <Paragraph>

          قد تختلف إجراءات التسجيل بين
          المواطن الإماراتي والمقيم الذي
          يحمل جنسية أخرى.

          ويرجع ذلك إلى متطلبات التحقق
          من الهوية والإقامة والجنسية
          والإقامة الضريبية والقيود التي
          تطبقها المؤسسات المالية.

        </Paragraph>

        <ResidencyCards />

        <SubHeading>

          فتح حساب تداول لحاملي الإقامة الذهبية

        </SubHeading>

        <Paragraph>

          يمكن لحامل الإقامة الذهبية التقدم
          لفتح حساب تداول وفق شروط الجهة
          المالية، لكن نوع الإقامة لا يعفيه
          من إجراءات التحقق المعتادة.

          قد يطلب الوسيط نسخة من الهوية
          الإماراتية وجواز السفر وإثبات
          العنوان والمعلومات المالية،
          بحسب متطلبات الامتثال الخاصة به.

        </Paragraph>

        <SubHeading>

          هل تختلف شروط فتح الحساب بين دبي وأبوظبي؟

        </SubHeading>

        <Paragraph>

          لا يكون الاختلاف بالضرورة متعلقاً
          بالإمارة التي تسكن فيها.

          فقد يكون المتداول مقيماً في الشارقة
          ويتقدم لفتح حساب لدى مؤسسة مالية
          في دبي أو أبوظبي.

          ما يحدد طبيعة الحساب هو أهلية
          المؤسسة لتقديم الخدمة، والكيان
          القانوني، والمنتج المالي، وشروط
          قبول العميل.

        </Paragraph>

        <Note title="الجنسية والإقامة والإقامة الضريبية ليست الشيء نفسه">

          إذا كنت تحمل جنسية أجنبية وتقيم
          في الإمارات، أدخل البيانات
          المطلوبة لكل خانة بصورة صحيحة.

          الإقامة الإماراتية لا تعني
          تلقائياً أنك لا تخضع لأي التزامات
          ضريبية في دول أخرى.

        </Note>

      </ArticleSection>

      {/* =====================================================
          DOCUMENTS AND EMIRATES ID
      ====================================================== */}

      <ArticleSection
        id="documents"
        eyebrow="المستندات والتوثيق"
        title="المستندات المطلوبة لفتح حساب تداول في الإمارات"
      >

        <Paragraph>

          تعد الهوية الإماراتية وثيقة
          رسمية لإثبات الشخصية للمواطنين
          والمقيمين.

          ومع ذلك فإن قبولها لفتح حساب
          تداول يعتمد على إجراءات المؤسسة
          المالية، وقد تحتاج إلى تقديم
          مستندات إضافية.

        </Paragraph>

        <DataTable
          headers={[
            "المستند",
            "متى يمكن طلبه؟",
          ]}
          rows={[
            [
              "الهوية الإماراتية",
              "لإثبات الشخصية وبيانات العميل وفق المستندات المقبولة.",
            ],
            [
              "جواز السفر",
              "للتحقق من الجنسية والاسم القانوني وتاريخ الميلاد.",
            ],
            [
              "إثبات الإقامة",
              "للتحقق من الوضع القانوني للمقيم عند الحاجة.",
            ],
            [
              "كشف حساب بنكي",
              "لإثبات العنوان أو المعلومات المالية بحسب الغرض المطلوب.",
            ],
            [
              "عقد الإيجار",
              "قد يقبل لإثبات عنوان السكن إذا استوفى شروط الوسيط.",
            ],
            [
              "فاتورة خدمات",
              "قد تقبل إذا كانت حديثة وتوضح الاسم والعنوان المطلوبين.",
            ],
            [
              "مستندات مصدر الأموال",
              "قد تطلب وفق إجراءات الامتثال والتحقق المالي.",
            ],
          ]}
          caption="أمثلة على مستندات محتملة، وليست قائمة إلزامية موحدة لجميع شركات التداول."
        />

        <SubHeading>

          هل يمكن استخدام عقد إيجاري لإثبات العنوان؟

        </SubHeading>

        <Paragraph>

          قد يمتلك المقيم في دبي عقد
          إيجار مسجلاً في نظام إيجاري
          (Ejari)، بينما تتوفر أنظمة
          توثيق أخرى لعقود الإيجار
          في الإمارات المختلفة.

          يمكن دراسة استخدام هذه الوثائق
          لإثبات السكن، لكن قبولها يعتمد
          على قائمة المستندات المعتمدة
          لدى الوسيط وشروط حداثة الوثيقة
          ومطابقة الاسم والعنوان.

        </Paragraph>

        <SubHeading>

          هل يدعم وسطاء الفوركس التحقق عبر UAE Pass؟

        </SubHeading>

        <Paragraph>

          توفر الهوية الرقمية الإماراتية
          وسيلة للوصول إلى العديد من
          الخدمات الرقمية.

          لكن ذلك لا يعني أن جميع
          شركات الفوركس تدعم التسجيل
          أو التوثيق باستخدام UAE Pass.

          تحقق من طريقة التوثيق المعتمدة
          لدى المؤسسة المالية التي ستفتح
          الحساب لديها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          REGISTRATION PROCESS
      ====================================================== */}

      <ArticleSection
        id="registration"
        eyebrow="التسجيل خطوة بخطوة"
        title="خطوات فتح وتوثيق حساب الفوركس في الإمارات"
      >

        <Paragraph>

          تختلف واجهات التسجيل بين الشركات،
          لكن عملية فتح الحساب تتضمن عادة
          مراحل التحقق من الأهلية والهوية
          ومراجعة الاتفاقيات المالية.

        </Paragraph>

        <RegistrationTimeline />

        <SubHeading>

          كم تستغرق الموافقة على الحساب؟

        </SubHeading>

        <Paragraph>

          قد تتم مراجعة بعض الحسابات إلكترونياً
          خلال فترة قصيرة، بينما تحتاج حسابات
          أخرى إلى مراجعة إضافية للوثائق أو
          المعلومات المالية.

          لذلك لا توجد مدة موحدة يمكن ضمانها
          لجميع العملاء، حتى داخل الشركة نفسها.

        </Paragraph>

        <Paragraph>

          تأكد من كتابة الاسم باللغة الإنجليزية
          كما يظهر في جواز السفر أو مستند الهوية
          الذي تستخدمه، وتجنب إنشاء عدة حسابات
          باستخدام بيانات متعارضة عند تأخر
          الموافقة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          AED VS USD
      ====================================================== */}

      <ArticleSection
        id="account-currency"
        eyebrow="عملة حساب التداول"
        title="هل الأفضل فتح حساب تداول بالدرهم الإماراتي أم الدولار؟"
      >

        <Paragraph>

          يرتبط الدرهم الإماراتي بالدولار
          الأمريكي، وهو ما يساعد على فهم
          القيمة التقريبية للإيداعات
          والتحويلات بين العملتين.

          لكن عملة الإيداع ليست بالضرورة
          العملة الأساسية لحساب التداول.

        </Paragraph>

        <CurrencyComparison />

        <DataTable
          headers={[
            "المبلغ بالدولار",
            "القيمة التقريبية بالدرهم",
          ]}
          rows={[
            [
              <Value>$100</Value>,
              <Value>AED 367.25</Value>,
            ],
            [
              <Value>$250</Value>,
              <Value>AED 918.13</Value>,
            ],
            [
              <Value>$500</Value>,
              <Value>AED 1,836.25</Value>,
            ],
            [
              <Value>$1,000</Value>,
              <Value>AED 3,672.50</Value>,
            ],
            [
              <Value>$5,000</Value>,
              <Value>AED 18,362.50</Value>,
            ],
          ]}
          caption="حسابات توضيحية وفق سعر مرجعي قدره 3.6725 درهم للدولار، قبل رسوم التحويل أو فروق أسعار الصرف."
        />

        <SubHeading>

          الإيداع بالدرهم في حساب مقوم بالدولار

        </SubHeading>

        <Paragraph>

          لنفترض أنك تريد تمويل حساب
          تداول مقوم بالدولار الأمريكي
          من حساب مصرفي بالدرهم.

          إذا قمت بتحويل مبلغ يعادل
          1,000 دولار، فقد يتولى البنك
          أو مزود الدفع أو الوسيط عملية
          تحويل العملة.

          ويعتمد المبلغ الذي يصل إلى
          الحساب على سعر الصرف المطبق
          والرسوم المرتبطة بالتحويل.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر المقارنة",
            "حساب AED",
            "حساب USD",
          ]}
          rows={[
            [
              "عرض الرصيد",
              "بالدرهم",
              "بالدولار",
            ],
            [
              "الإيداع بالدرهم",
              "قد يقلل الحاجة للتحويل",
              "قد يتطلب تحويل العملة",
            ],
            [
              "التداول بأدوات مقومة بالدولار",
              "قد يتضمن تحويلات داخلية",
              "قد يكون أبسط لبعض الأدوات",
            ],
            [
              "التوفر",
              "بحسب الوسيط والكيان",
              "بحسب الوسيط والكيان",
            ],
          ]}
        />

        <Note title="الحساب بالدرهم ليس متاحاً بالضرورة لدى كل وسيط">

          لا تفترض أن الشركة توفر حساباً
          أساسياً بالدرهم لمجرد أنها تقبل
          مدفوعات بالعملة الإماراتية.

          تحقق من العملات الأساسية المتاحة
          ورسوم التحويل قبل اختيار الحساب.

        </Note>

      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT
      ====================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="رأس المال وتكاليف التداول"
        title="كم تحتاج من المال لفتح حساب تداول في الإمارات؟"
      >

        <Paragraph>

          يختلف الحد الأدنى للإيداع بحسب
          نوع الحساب وشركة التداول ووسيلة
          الدفع والكيان القانوني المسؤول
          عن تقديم الخدمة.

          ولا يعني انخفاض الحد الأدنى
          أن رأس المال مناسب لتحمل
          مخاطر تداول الفوركس.

        </Paragraph>

        <SubHeading>

          مثال على حساب قيمة المخاطرة

        </SubHeading>

        <Paragraph>

          إذا كان رصيد الحساب يعادل
          1,000 دولار، فإن تحديد خسارة
          افتراضية بنسبة 1% يعني مبلغاً
          قدره 10 دولارات.

          ويوضح الجدول التالي العلاقة
          الحسابية بين الرصيد ومبلغ
          الخسارة المفترض.

        </Paragraph>

        <DataTable
          headers={[
            "رصيد الحساب",
            "1% بالدولار",
            "ما يعادله بالدرهم",
          ]}
          rows={[
            [
              <Value>$250</Value>,
              <Value>$2.50</Value>,
              <Value>AED 9.18</Value>,
            ],
            [
              <Value>$500</Value>,
              <Value>$5</Value>,
              <Value>AED 18.36</Value>,
            ],
            [
              <Value>$1,000</Value>,
              <Value>$10</Value>,
              <Value>AED 36.73</Value>,
            ],
            [
              <Value>$2,000</Value>,
              <Value>$20</Value>,
              <Value>AED 73.45</Value>,
            ],
          ]}
          caption="مثال تعليمي حسابي وليس توصية بحجم المخاطرة. قد تتجاوز الخسارة الفعلية المبلغ المخطط له بسبب ظروف التنفيذ أو تحركات السوق."
        />

        <ActionCards
          items={[
            {
              title:
                "أدوات وحاسبات التداول",

              description:
                "تعرف على حساب حجم الصفقة والهامش والمخاطرة.",

              href: LINKS.tools,

              icon: <Calculator size={23} />,
            },
            {
              title:
                "مقارنة حسابات التداول",

              description:
                "قارن الحد الأدنى للإيداع وتكاليف الحسابات.",

              href: LINKS.compareAccounts,

              icon: <Layers3 size={23} />,
            },
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          FUNDING AND WITHDRAWALS
      ====================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="المدفوعات في الإمارات"
        title="طرق الإيداع والسحب عند فتح حساب تداول من الإمارات"
      >

        <Paragraph>

          قد تتوفر للمتداول المقيم في
          الإمارات خيارات دفع مختلفة،
          منها التحويلات المصرفية
          والبطاقات البنكية وبعض
          وسائل الدفع الإلكترونية.

          ولا يمكن افتراض توفر أي
          وسيلة دفع لدى جميع الوسطاء،
          إذ تختلف الخيارات بحسب الكيان
          القانوني وشروط الحساب ومزود الدفع.

        </Paragraph>

        <DataTable
          headers={[
            "وسيلة الدفع المحتملة",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "التحويل البنكي المحلي",
              "توفر حساب مستفيد معتمد بالدرهم ورسوم التحويل.",
            ],
            [
              "التحويل البنكي الدولي",
              "رسوم البنك المرسل والبنوك الوسيطة وتحويل العملة.",
            ],
            [
              "Visa / Mastercard",
              "قبول البطاقة وحدود المعاملة وإمكانية استرداد الإيداع.",
            ],
            [
              "المحافظ الإلكترونية",
              "توفر الخدمة للعملاء المقيمين في الإمارات.",
            ],
            [
              "Apple Pay / Google Pay",
              "توفر الخيار فعلياً لدى الوسيط ومزود الدفع.",
            ],
          ]}
          caption="الجدول يوضح خيارات محتملة للتحقق، ولا يؤكد دعم أي وسيط محدد لهذه الوسائل."
        />

        <SubHeading>

          هل يمكن سحب أرباح التداول إلى حساب بنكي إماراتي؟

        </SubHeading>

        <Paragraph>

          يعتمد ذلك على سياسة السحب
          لدى المؤسسة المالية، وطبيعة
          الحساب المصرفي، ومتطلبات
          التحقق والامتثال.

          قد تسمح بعض الشركات باسترداد
          قيمة الإيداع إلى البطاقة المستخدمة،
          بينما تتطلب سحب الأرباح من خلال
          تحويل مصرفي أو وسيلة أخرى معتمدة.

        </Paragraph>

        <SubHeading>

          ما الذي يجب مراجعته قبل الإيداع؟

        </SubHeading>

        <ArticleList
          items={[
            "اسم الجهة المستفيدة من التحويل وعلاقتها بالوسيط.",
            "عملة الإيداع وعملة حساب التداول.",
            "الحد الأدنى والأقصى للعمليات المالية.",
            "رسوم تحويل الدرهم إلى الدولار أو العكس.",
            "سياسة استرداد الإيداع وسحب الأرباح.",
            "المدة المتوقعة لمعالجة طلبات السحب.",
          ]}
        />

        <Note title="لا تحول الأموال إلى حساب شخصي">

          إذا طلب منك شخص تحويل أموالك
          إلى حساب بنكي شخصي بدلاً من
          القنوات المعتمدة لدى المؤسسة
          المالية، توقف عن التحويل وتحقق
          من هوية الجهة ومشروعية الطلب.

        </Note>

      </ArticleSection>

      {/* =====================================================
          ACCOUNT SELECTION
      ====================================================== */}

      <ArticleSection
        id="account-selection"
        eyebrow="اختيار حساب التداول"
        title="ما نوع حساب الفوركس المناسب للمتداول في الإمارات؟"
      >

        <Paragraph>

          بعد التأكد من الترخيص وأهلية
          فتح الحساب، تأتي مرحلة اختيار
          نموذج التسعير والمنصة والأدوات
          المالية التي تناسب احتياجاتك.

          وقد تقدم الشركة نفسها أنواعاً
          متعددة من الحسابات تختلف في
          السبريد والعمولات والحد الأدنى
          للإيداع ومواصفات العقود.

        </Paragraph>

        <AccountOptions />

        <Paragraph>

          إذا كنت تقارن بين الحساب القياسي
          وحساب السبريد الخام، يمكنك الاطلاع
          على دليل{" "}

          <InternalLink href={LINKS.standardRaw}>

            الفرق بين Standard وRaw Spread

          </InternalLink>

          {" "}لفهم كيفية احتساب التكلفة
          الإجمالية لفتح الصفقة وإغلاقها.

        </Paragraph>

        <UAEBrokerShowcase
          rankings={secondaryBrokers}
          title="خيارات إضافية لمقارنة حسابات التداول"
          description="راجع مواصفات الحسابات والتقييمات لدى شركات أخرى ضمن ترتيب الإمارات."
        />

        <ActionCards
          items={[
            {
              title:
                "مقارنة شركات التداول",

              description:
                "قارن وسيطين من حيث التراخيص والحسابات والخدمات.",

              href: LINKS.compare,

              icon: <Scale size={23} />,
            },
            {
              title:
                "أقل شركات التداول سبريداً",

              description:
                "استعرض تكاليف وفروق أسعار التداول.",

              href: LINKS.lowestSpread,

              icon: <Calculator size={23} />,
            },
          ]}
        />

        <SubHeading>

          هل الحساب الإسلامي مناسب لجميع المتداولين؟

        </SubHeading>

        <Paragraph>

          الحساب الإسلامي أو المعفى
          من رسوم التبييت هو أحد خيارات
          الحسابات التي قد تقدمها شركات
          التداول وفق شروط محددة.

          يجب التحقق من الأدوات المشمولة
          بالإعفاء وفترة السماح والرسوم
          الإدارية البديلة، وعدم الاكتفاء
          باسم الحساب عند تقييم تكاليفه.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          LOCAL STOCKS VS FOREX
      ====================================================== */}

      <ArticleSection
        id="local-stocks"
        eyebrow="اختيار السوق المالي"
        title="الفرق بين حساب الأسهم الإماراتية وحساب الفوركس"
      >

        <Paragraph>

          قد يستخدم المستثمر عبارة
          فتح حساب تداول في الإمارات
          للإشارة إلى شراء الأسهم المدرجة
          في سوق دبي المالي أو سوق
          أبوظبي للأوراق المالية.

          وقد يقصد بها أيضاً فتح حساب
          لتداول أزواج العملات والذهب
          وعقود الفروقات لدى وسيط مالي.

          لكن المنتجين مختلفان من حيث
          طبيعة الملكية والمخاطر وإجراءات
          التسجيل والتراخيص.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر المقارنة",
            "الأسهم المحلية",
            "الفوركس وCFD",
          ]}
          rows={[
            [
              "طبيعة المنتج",
              "شراء أوراق مالية مدرجة",
              "تداول عملات أو عقود مشتقة",
            ],
            [
              "الملكية",
              "قد يمتلك المستثمر الأسهم فعلياً",
              "عقود الفروقات لا تمنح ملكية الأصل",
            ],
            [
              "إجراءات التسجيل",
              "قد تتطلب رقم مستثمر وحساب وساطة",
              "تتطلب حساباً لدى الجهة المقدمة للخدمة",
            ],
            [
              "الرافعة المالية",
              "بحسب خدمات التمويل المتاحة",
              "قد تكون جزءاً أساسياً من المنتج",
            ],
            [
              "أوقات التداول",
              "بحسب السوق المحلي",
              "بحسب الأداة والجلسات العالمية",
            ],
          ]}
        />

        <Paragraph>

          يختص هذا الدليل بفتح حسابات
          تداول الفوركس وعقود الفروقات،
          وليس بإجراءات تسجيل المستثمرين
          في البورصات الإماراتية المحلية.

        </Paragraph>

        <ActionCards
          items={[
            {
              title:
                "أفضل شركات تداول الذهب",

              description:
                "قارن شركات تداول الذهب ومواصفات العقود.",

              href: LINKS.gold,

              icon: <Coins size={23} />,
            },
            {
              title:
                "أفضل شركات تداول السلع",

              description:
                "استعرض خيارات تداول المعادن والطاقة.",

              href: LINKS.commodities,

              icon: <Layers3 size={23} />,
            },
          ]}
        />

        <Paragraph>

          وإذا كنت ترغب في فهم كيفية
          تداول الذهب عبر منصات التداول،
          يمكنك الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}للتعرف على طبيعة العقود
          وتكاليف التداول والمخاطر المرتبطة بها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          VERIFICATION PROBLEMS
      ====================================================== */}

      <ArticleSection
        id="verification-problems"
        eyebrow="مشكلات التسجيل"
        title="لماذا قد يتأخر توثيق حساب التداول في الإمارات؟"
      >

        <Paragraph>

          قد يتقدم العميل لفتح حساب تداول
          باستخدام هوية إماراتية سارية،
          لكنه يواجه طلباً لإعادة رفع
          المستندات أو تقديم وثائق إضافية.

          ولا يعني ذلك بالضرورة رفض
          الحساب نهائياً.

        </Paragraph>

        <DataTable
          headers={[
            "المشكلة المحتملة",
            "الإجراء المناسب",
          ]}
          rows={[
            [
              "انتهاء صلاحية الهوية",
              "استخدام مستند ساري ومقبول لدى المؤسسة المالية.",
            ],
            [
              "اختلاف كتابة الاسم",
              "مطابقة بيانات التسجيل مع مستند الهوية المعتمد.",
            ],
            [
              "إثبات عنوان غير مقبول",
              "مراجعة أنواع الوثائق المقبولة وشروط حداثتها.",
            ],
            [
              "اختلاف الجنسية والإقامة",
              "تقديم البيانات والمستندات التي تعكس الوضع الفعلي.",
            ],
            [
              "عدم وضوح المستند",
              "رفع نسخة واضحة وكاملة عبر القنوات الرسمية.",
            ],
            [
              "طلب معلومات مالية إضافية",
              "تقديم المعلومات الصحيحة وفق متطلبات الامتثال.",
            ],
            [
              "عدم أهلية التسجيل",
              "مراجعة شروط الشركة والقيود التنظيمية وعدم محاولة تجاوزها.",
            ],
          ]}
        />

        <Paragraph>

          إذا غيرت عنوان سكنك أو
          وضع إقامتك بعد فتح الحساب،
          تواصل مع الجهة المالية
          لتحديث البيانات وفق إجراءاتها.

          وقد يتطلب الانتقال إلى دولة
          أخرى مراجعة الكيان القانوني
          أو شروط الحساب والمنتجات المتاحة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          ACCOUNT SECURITY
      ====================================================== */}

      <ArticleSection
        id="security"
        eyebrow="حماية الحساب"
        title="كيف تحمي حساب التداول وأموالك في الإمارات؟"
      >

        <Paragraph>

          تبدأ حماية حساب التداول قبل
          تحويل أي مبلغ، من خلال التحقق
          من هوية الشركة واتفاقية العميل
          والجهة الرقابية التي تخضع لها.

          كما ينبغي التأكد من أن القنوات
          الإلكترونية المستخدمة للتسجيل
          والتوثيق تابعة للمؤسسة المالية
          الفعلية.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "تحقق من الموقع الرسمي",

              description:
                "طابق بيانات الشركة وموقعها مع السجل الرقابي عندما تكون هذه المعلومات متاحة.",

              icon: Globe2,
            },
            {
              title: "فعّل التحقق بخطوتين",

              description:
                "استخدم وسائل الحماية الإضافية التي توفرها الشركة لحساب العميل.",

              icon: Smartphone,
            },
            {
              title: "راجع بيانات المستفيد",

              description:
                "تأكد من أن التحويل يجري عبر القنوات المالية المعتمدة لدى المؤسسة.",

              icon: Landmark,
            },
            {
              title: "احتفظ بوثائق الحساب",

              description:
                "احتفظ باتفاقية العميل وتأكيدات الإيداع والسحب والمراسلات الرسمية.",

              icon: FileCheck2,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f7faff] p-4"
              >

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">

                  <Icon size={22} />

                </span>

                <div className="min-w-0 flex-1">

                  <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                    {item.title}

                  </h3>

                  <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                    {item.description}

                  </p>

                </div>

              </div>

            );
          })}

        </div>

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4">

          <AlertTriangle
            size={25}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <h3 className="!m-0 text-[14px] font-black text-[#102747]">

              احذر من شركات التداول التي تعد بأرباح مضمونة

            </h3>

            <p className="!mb-0 mt-2 text-[12px] leading-7 text-slate-600">

              لا يوجد وسيط يستطيع ضمان تحقيق
              الأرباح من تداول الفوركس وعقود
              الفروقات.

              وقد تكون الوعود بالعوائد الثابتة
              أو الضغط لإيداع الأموال أو طلب
              التحويل إلى حسابات شخصية من
              علامات الاحتيال المالي.

            </p>

          </div>

        </div>

        <Paragraph>

          لمزيد من المعلومات، يمكنك قراءة دليل{" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية كشف شركات التداول النصابة

          </InternalLink>

          {" "}والتعرف على طرق التحقق من
          التراخيص واكتشاف الادعاءات المضللة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول فتح حساب تداول في الإمارات"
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
          CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="ما الذي ينبغي فعله قبل فتح حساب تداول في الإمارات؟"
      >

        <Paragraph>

          توفر الإمارات بيئة مالية
          متعددة الاختصاصات، ولذلك
          ينبغي أن يبدأ اختيار شركة
          التداول بتحديد الكيان القانوني
          المسؤول عن الحساب، والتحقق
          من الترخيص وصلاحيات النشاط.

        </Paragraph>

        <Paragraph>

          بعد ذلك تأتي مراجعة أهلية
          التسجيل وتجهيز الهوية الإماراتية
          والمستندات المقبولة، واختيار
          نوع الحساب وعملته، والتحقق
          من تكاليف التداول ووسائل
          الإيداع والسحب.

        </Paragraph>

        <Paragraph>

          ومن وجهة نظر فريق بروكر العرب،
          فإن سهولة التسجيل أو انخفاض
          الحد الأدنى للإيداع لا ينبغي
          أن يكونا العاملين الرئيسيين
          في اختيار وسيط التداول.

          الأولوية هي فهم الجهة التي
          ستتعاقد معها والشروط التي
          تحكم حسابك والمخاطر التي
          تتحملها عند التداول.

        </Paragraph>

        <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

          <div className="bg-[#102747] p-5 text-center text-white sm:p-6">

            <img
              src="https://flagcdn.com/ae.svg"
              alt="علم الإمارات العربية المتحدة"
              width={55}
              height={37}
              className="!m-0 !inline-block !h-[33px] !w-[50px] rounded-md object-cover"
            />

            <h3 className="!mb-0 mt-3 text-[18px] font-black !text-white sm:text-[23px]">

              قارن شركات التداول قبل فتح حسابك

            </h3>

            <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300">

              التراخيص والتقييمات والحسابات
              وأدوات المقارنة في مكان واحد.

            </p>

          </div>

          <div className="grid grid-cols-1 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

            {[
              {
                title: "أفضل شركات التداول في الإمارات",

                href: LINKS.uaeBrokers,

                icon: Building2,
              },
              {
                title: "التحقق من تراخيص الشركات",

                href: LINKS.licenseSearch,

                icon: ShieldCheck,
              },
              {
                title: "مقارنة شركات التداول",

                href: LINKS.compare,

                icon: Scale,
              },
              {
                title: "مقارنة حسابات التداول",

                href: LINKS.compareAccounts,

                icon: Layers3,
              },
              {
                title: "تقييمات شركات التداول",

                href: LINKS.brokers,

                icon: BookOpen,
              },
              {
                title: "أدوات وحاسبات التداول",

                href: LINKS.tools,

                icon: Calculator,
              },
            ].map((item) => {

              const Icon = item.icon;

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
                >

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                    <Icon size={21} />

                  </span>

                  <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">

                    {item.title}

                  </span>

                  <ArrowLeft
                    size={16}
                    className="shrink-0 text-slate-400 transition group-hover:text-[#176ac8]"
                  />

                </Link>

              );
            })}

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SOURCES — COMPACT
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع"
        title="المصادر الرسمية"
      >

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

            <strong className="text-[#102747]">

              إخلاء المسؤولية:

            </strong>

            {" "}أعد هذا الدليل لأغراض
            تعليمية ومعلوماتية، ولا يمثل
            استشارة قانونية أو توصية
            استثمارية.

            ينطوي تداول الفوركس وعقود
            الفروقات باستخدام الرافعة
            المالية على مخاطر مرتفعة
            وقد يؤدي إلى خسائر كبيرة.

            تختلف أهلية التسجيل وشروط
            التداول والحماية التنظيمية
            بحسب الكيان القانوني ودولة
            الإقامة ونوع الحساب.

            قد يحصل بروكر العرب على
            مقابل من بعض روابط الإحالة
            التجارية.

          </p>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout
========================================================= */}

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */