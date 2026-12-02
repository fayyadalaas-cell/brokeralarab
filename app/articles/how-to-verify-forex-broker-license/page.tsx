import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Landmark,
  Globe2,
  FileCheck2,
  Fingerprint,
  Building2,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  Scale,
  ClipboardCheck,
  Link2,
  CalendarDays,
  BookOpen,
  CircleHelp,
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
   ARABIC ARTICLE — VERIFY FOREX BROKER LICENCE
========================================================= */

const SLUG = "how-to-verify-forex-broker-license";

const HERO_IMAGE =
  "/articles/how-to-verify-forex-broker-license.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "كيف تتحقق من ترخيص شركة تداول؟",

  seoTitle:
    "كيفية التحقق من ترخيص شركة تداول خطوة بخطوة",

  titleMain:
    "كيف تتحقق من",

  titleHighlight:
    "ترخيص شركة تداول؟",

  description:
    "دليل عملي للتحقق من تراخيص شركات التداول باستخدام رقم الترخيص والكيان القانوني والسجلات الرقابية الرسمية، مع أمثلة على شركات مرخصة من CySEC وFSA وطرق اكتشاف التراخيص المزورة.",

  subcategory:
    "أدلة التداول",

  articleType:
    "دليل التحقق من التراخيص",

  breadcrumb:
    "كيفية التحقق من ترخيص شركة تداول",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-01",

  modified:
    "2026-12-01",

  heroAlt:
    "التحقق من ترخيص شركة تداول باستخدام السجلات الرقابية الرسمية ورقم الترخيص والكيان القانوني",

  heroCaption:
    "دليل عملي للتحقق من تراخيص شركات الفوركس والوساطة المالية قبل فتح حساب التداول.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  licenses:
    "/licenses",

  licenseSearch:
    "/licenses#license-search",

  brokers:
    "/brokers",

  bestBrokers:
    "/best-brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  saudiLegal:
    "/articles/is-forex-trading-legal-in-saudi-arabia",

  uaeAccount:
    "/articles/open-forex-account-uae",

  contact:
    "/contact",
};

/* =========================================================
   OFFICIAL SOURCES — MAXIMUM FIVE
========================================================= */

const sources = [
  {
    title:
      "هيئة السلوك المالي البريطانية FCA – التحقق من الشركات",

    url:
      "https://www.fca.org.uk/consumers/how-check-firm-individual-authorised",
  },
  {
    title:
      "هيئة الأوراق المالية والبورصات القبرصية CySEC – شركات الاستثمار",

    url:
      "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/",
  },
  {
    title:
      "هيئة الخدمات المالية في سيشل FSA – الجهات الخاضعة للرقابة",

    url:
      "https://fsaseychelles.sc/regulated-entities/capital-markets",
  },
  {
    title:
      "هيئة الأوراق المالية والاستثمارات الأسترالية ASIC – السجلات المهنية",

    url:
      "https://www.asic.gov.au/online-services/search-asic-s-registers/professional-registers/",
  },
  {
    title:
      "هيئة السلوك المالي البريطانية – التحذير من الشركات المستنسخة",

    url:
      "https://www.fca.org.uk/consumers/clone-firms-individuals",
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
    "تراخيص شركات التداول",
    "التحقق من الترخيص",
    "شركات الفوركس المرخصة",
    "الجهات الرقابية المالية",
    "حماية المستثمر",
    "التراخيص المزورة",
  ],

  keywords: [
    "كيفية التحقق من ترخيص شركة تداول",
    "التحقق من تراخيص شركات التداول",
    "البحث عن ترخيص شركة فوركس",
    "كيف أعرف أن شركة التداول مرخصة",
    "فحص ترخيص وسيط فوركس",
    "التحقق من رقم الترخيص",
    "معرفة شركات التداول المرخصة",
    "التأكد من ترخيص شركة وساطة",
    "التحقق من ترخيص CySEC",
    "التحقق من ترخيص FSA",
    "التحقق من ترخيص FCA",
    "التحقق من ترخيص ASIC",
    "السجل الرسمي لشركات التداول",
    "التراخيص المالية لشركات الفوركس",
    "كشف تراخيص شركات التداول المزورة",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Licence Verification",
    },
    {
      "@type": "Thing",
      name: "Investor Protection",
    },
    {
      "@type": "Thing",
      name: "Financial Services Registers",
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
    id: "quick-answer",
    label: "التحقق من الترخيص في 5 خطوات",
  },
  {
    id: "broker-alarab-search",
    label: "محرك البحث عن التراخيص",
  },
  {
    id: "financial-regulators",
    label: "أبرز الجهات الرقابية",
  },
  {
    id: "cysec-verification",
    label: "التحقق من ترخيص CySEC",
  },
  {
    id: "license-details",
    label: "كيفية قراءة بيانات الترخيص",
  },
  {
    id: "legal-entity",
    label: "الاسم التجاري والكيان القانوني",
  },
  {
    id: "fsa-verification",
    label: "التحقق من ترخيص FSA",
  },
  {
    id: "missing-broker",
    label: "ماذا لو لم تجد الشركة؟",
  },
  {
    id: "fake-licenses",
    label: "كشف التراخيص المزورة",
  },
  {
    id: "investor-protection",
    label: "هل الترخيص يضمن حماية الأموال؟",
  },
  {
    id: "checklist",
    label: "قائمة التحقق قبل فتح الحساب",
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
   SUPABASE TYPES
   Based on the existing licence pages
========================================================= */

type License = {
  id: number;

  broker_id: number;

  regulator_code: string;

  regulator_name_ar: string;

  country_ar: string;

  country_code: string;

  license_number: string | null;

  entity_name_ar?: string | null;

  entity_name_en?: string | null;

  status_code: string;

  verification_url_ar?: string | null;

  verification_url_en?: string | null;

  last_verified?: string | null;

  is_active: boolean;
};

type Broker = {
  id: number;

  name: string;

  name_en?: string | null;

  slug: string | null;

  logo: string | null;

  rating?: number | null;

  real_account_url?: string | null;
};

type Regulator = {
  id: number;

  slug: string;

  code: string;

  short_name: string;

  name_ar: string;

  name_en: string;

  country_ar: string | null;

  country_code: string | null;

  website_url: string | null;

  register_url: string | null;

  is_active: boolean;
};

type BrokerLicenseGroup = {
  broker: Broker;

  licenses: License[];
};

type ArticleData = {
  regulators: Regulator[];

  licenses: License[];

  brokers: Broker[];
};

/* =========================================================
   LOAD EXISTING SUPABASE DATA
========================================================= */

async function getArticleData(): Promise<ArticleData> {

  try {

    const supabase = await createClient();

    const [
      licensesResult,
      brokersResult,
      regulatorsResult,
    ] = await Promise.all([

      supabase
        .from("broker_licenses")
        .select("*")
        .eq("is_active", true)
        .order("broker_id", {
          ascending: true,
        }),

      supabase
        .from("brokers")
        .select(
          "id,name,name_en,slug,logo,rating,real_account_url"
        )
        .eq("publication_status", "published"),

      supabase
        .from("regulators")
        .select(
          "id,slug,code,short_name,name_ar,name_en,country_ar,country_code,website_url,register_url,is_active"
        )
        .eq("is_active", true)
        .order("sort_order", {
          ascending: true,
        }),

    ]);

    if (licensesResult.error) {

      console.error(
        "[Licence Article] Licences:",
        licensesResult.error.message
      );

    }

    if (brokersResult.error) {

      console.error(
        "[Licence Article] Brokers:",
        brokersResult.error.message
      );

    }

    if (regulatorsResult.error) {

      console.error(
        "[Licence Article] Regulators:",
        regulatorsResult.error.message
      );

    }

    const brokers =
      (brokersResult.data || []) as Broker[];

    const brokerIds = new Set(
      brokers.map((broker) => broker.id)
    );

    const licenses =
      ((licensesResult.data || []) as License[])
        .filter((license) =>
          brokerIds.has(license.broker_id)
        );

    const regulators =
      (regulatorsResult.data || []) as Regulator[];

    return {
      regulators,
      licenses,
      brokers,
    };

  } catch (error) {

    console.error(
      "[Licence Article] Request failed:",
      error
    );

    return {
      regulators: [],
      licenses: [],
      brokers: [],
    };

  }
}

/* =========================================================
   FULL REVIEW BROKERS
========================================================= */

async function getFullReviewBrokerIds(
  brokerIds: number[]
): Promise<Set<number>> {

  if (!brokerIds.length) {
    return new Set<number>();
  }

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("id")
      .in("id", brokerIds)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {

      console.error(
        "[Licence Article] Full reviews:",
        error.message
      );

      return new Set<number>();

    }

    return new Set(
      (data || []).map((broker) =>
        Number(broker.id)
      )
    );

  } catch (error) {

    console.error(error);

    return new Set<number>();

  }
}

/* =========================================================
   DATA HELPERS
========================================================= */

function cleanText(value?: string | null) {

  return (value || "")
    .trim()
    .toLowerCase();

}

function isActiveLicence(license: License) {

  return (
    license.is_active === true &&
    cleanText(license.status_code) === "active"
  );

}

function safeExternalUrl(value?: string | null) {

  if (!value) return null;

  try {

    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    )
      ? url.toString()
      : null;

  } catch {

    return null;

  }
}

function formatVerifiedDate(value?: string | null) {

  if (!value) {
    return "غير محدد";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "غير محدد";
  }

  return new Intl.DateTimeFormat("ar", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

}

function getBrokerName(broker: Broker) {

  return (
    broker.name_en ||
    broker.name ||
    broker.slug ||
    "شركة تداول"
  );

}

function getLegalEntity(license: License) {

  return (
    license.entity_name_en ||
    license.entity_name_ar ||
    "راجع السجل الرسمي"
  );

}

function getRegulator(
  regulators: Regulator[],
  code: string
) {

  return regulators.find(
    (regulator) =>
      cleanText(regulator.code) ===
      cleanText(code)
  );

}

function getRegulatedBrokers({
  licenses,
  brokers,
  regulatorCode,
  eligibleIds,
  excludedIds = new Set<number>(),
}: {
  licenses: License[];

  brokers: Broker[];

  regulatorCode: string;

  eligibleIds: Set<number>;

  excludedIds?: Set<number>;
}): BrokerLicenseGroup[] {

  const filteredLicenses = licenses.filter(
    (license) =>
      cleanText(license.regulator_code) ===
        cleanText(regulatorCode) &&
      isActiveLicence(license) &&
      Boolean(license.license_number?.trim()) &&
      eligibleIds.has(license.broker_id) &&
      !excludedIds.has(license.broker_id)
  );

  const brokerMap = new Map(
    brokers.map((broker) => [
      broker.id,
      broker,
    ])
  );

  const groups = new Map<
    number,
    BrokerLicenseGroup
  >();

  filteredLicenses.forEach((license) => {

    const broker =
      brokerMap.get(license.broker_id);

    if (!broker || !broker.slug) {
      return;
    }

    const existing =
      groups.get(broker.id);

    if (existing) {

      existing.licenses.push(license);

      return;

    }

    groups.set(broker.id, {
      broker,
      licenses: [license],
    });

  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,

      licenses: group.licenses.sort(
        (a, b) => {

          const dateA = a.last_verified
            ? new Date(a.last_verified).getTime()
            : 0;

          const dateB = b.last_verified
            ? new Date(b.last_verified).getTime()
            : 0;

          return (
            (Number.isFinite(dateB) ? dateB : 0) -
            (Number.isFinite(dateA) ? dateA : 0)
          );

        }
      ),
    }))
    .sort((a, b) => {

      const ratingA =
        Number(a.broker.rating ?? 0);

      const ratingB =
        Number(b.broker.rating ?? 0);

      return (
        ratingB - ratingA ||
        a.broker.id - b.broker.id
      );

    })
    .slice(0, 3);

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
   CENTERED RESPONSIVE DATA TABLE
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
   FIVE LICENCE VERIFICATION STEPS
========================================================= */

const verificationSteps = [
  {
    title:
      "احصل على الاسم القانوني",

    description:
      "ابحث عن اسم الشركة التي ستتعاقد معها داخل اتفاقية العميل، وليس الاسم التجاري فقط.",

    icon: Building2,
  },
  {
    title:
      "حدد الجهة ورقم الترخيص",

    description:
      "استخرج اسم الجهة الرقابية ورقم الترخيص المعلن في المستندات القانونية للشركة.",

    icon: Fingerprint,
  },
  {
    title:
      "ابحث في السجل الرسمي",

    description:
      "استخدم موقع الجهة الرقابية للتحقق من وجود الكيان ورقم الترخيص.",

    icon: Search,
  },
  {
    title:
      "راجع الحالة وصلاحيات النشاط",

    description:
      "تأكد من حالة الترخيص والأنشطة المسموح بها وأهلية تقديم الخدمة لك.",

    icon: ClipboardCheck,
  },
  {
    title:
      "طابق الموقع وبيانات الاتصال",

    description:
      "قارن نطاق الموقع الإلكتروني وبيانات التواصل مع المعلومات الرسمية المتاحة.",

    icon: ShieldCheck,
  },
];

function VerificationSteps() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <ShieldCheck
          size={30}
          className="shrink-0 text-[#86c1ff]"
        />

        <div>

          <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

            خمس خطوات للتحقق من ترخيص وسيط التداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            نفذ هذه الخطوات قبل إرسال مستنداتك أو إيداع الأموال.

          </p>

        </div>

      </div>

      <div className="space-y-2.5 bg-[#f5f8fc] p-3 sm:p-5">

        {verificationSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">

                  <span className="text-[10px] font-black text-[#176ac8]">

                    الخطوة {String(index + 1).padStart(2, "0")}

                  </span>

                  <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                    {step.title}

                  </h3>

                </div>

                <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">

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
   LICENCE SEARCH PROMOTION
   Dynamic database statistics
========================================================= */

function LicenceSearchCard({
  licenses,
  regulators,
}: {
  licenses: License[];

  regulators: Regulator[];
}) {

  const brokerCount = new Set(
    licenses.map((license) =>
      license.broker_id
    )
  ).size;

  const hasStats =
    licenses.length > 0 &&
    regulators.length > 0;

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] p-5 text-center sm:p-6">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-white/10 text-[#86c1ff]">

          <Search size={30} />

        </div>

        <h3 className="!mb-0 mt-3 text-[19px] font-black !text-white sm:text-[25px]">

          تحقق من ترخيص شركة التداول

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">

          محرك البحث في تراخيص شركات التداول من بروكر العرب

        </p>

      </div>

      <div className="bg-[#f5f8fc] p-3 sm:p-5">

        {hasStats && (

          <div className="mb-3 grid grid-cols-3 gap-2 sm:mb-5 sm:gap-3">

            {[
              {
                label: "شركة تداول",

                value: brokerCount,
              },
              {
                label: "ترخيص مدرج",

                value: licenses.length,
              },
              {
                label: "جهة رقابية",

                value: regulators.length,
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-xl border border-[#dce6ef] bg-white px-2 py-3 text-center sm:py-4"
              >

                <div className="text-[24px] font-black leading-none text-[#176ac8] sm:text-[34px]">

                  {item.value}

                </div>

                <div className="mt-2 text-[10px] font-bold leading-6 text-slate-500 sm:text-[12px]">

                  {item.label}

                </div>

              </div>

            ))}

          </div>

        )}

        <div className="grid grid-cols-2 gap-2 sm:gap-3">

          {[
            {
              title:
                "البحث باسم الشركة",

              icon: Search,
            },
            {
              title:
                "البحث برقم الترخيص",

              icon: Fingerprint,
            },
            {
              title:
                "حسب الجهة الرقابية",

              icon: Landmark,
            },
            {
              title:
                "حسب الدولة",

              icon: Globe2,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <Link
                key={item.title}
                href={LINKS.licenseSearch}
                className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-2.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-3 sm:p-4"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">

                  <Icon size={20} />

                </span>

                <span className="text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">

                  {item.title}

                </span>

              </Link>

            );
          })}

        </div>

        <form
          action="/licenses#license-search"
          method="GET"
          className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_150px]"
        >

          <input
            name="q"
            type="search"
            aria-label="اسم شركة التداول أو رقم الترخيص"
            placeholder="اكتب اسم الشركة أو رقم الترخيص"
            className="h-12 min-w-0 rounded-xl border border-[#dce6ef] bg-white px-4 text-[12px] font-bold text-[#102747] outline-none focus:border-blue-400 sm:text-[13px]"
          />

          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-4 text-[13px] font-black text-white transition hover:bg-[#1058a9]"
          >

            <Search size={17} />

            تحقق الآن

          </button>

        </form>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        قاعدة البيانات مرجع مساعد للبحث عن التراخيص،
        ولا تغني عن التحقق من السجل الرسمي للجهة الرقابية.

      </div>

    </aside>

  );
}

/* =========================================================
   REGULATOR DIRECTORY
   Real regulator slugs from Supabase
========================================================= */

const preferredRegulators = [
  "FCA",
  "CySEC",
  "ASIC",
  "DFSA",
  "FSA",
  "FSCA",
  "JSC",
  "SCB",
];

function RegulatorDirectory({
  regulators,
  licenses,
}: {
  regulators: Regulator[];

  licenses: License[];
}) {

  const selectedRegulators =
    preferredRegulators
      .map((code) =>
        getRegulator(regulators, code)
      )
      .filter(
        (regulator): regulator is Regulator =>
          Boolean(regulator?.slug)
      );

  if (!selectedRegulators.length) {

    return (

      <Link
        href={LINKS.licenses}
        className="!my-5 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-4 text-[13px] font-black !text-white !no-underline"
      >

        استعرض دليل الجهات الرقابية

        <ArrowLeft size={16} />

      </Link>

    );

  }

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Landmark size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            أبرز الجهات الرقابية المالية

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            اختر الجهة الرقابية لعرض الشركات والتراخيص المرتبطة بها.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">

        {selectedRegulators.map((regulator) => {

          const count = new Set(
            licenses
              .filter(
                (license) =>
                  cleanText(license.regulator_code) ===
                    cleanText(regulator.code) &&
                  isActiveLicence(license)
              )
              .map((license) =>
                license.broker_id
              )
          ).size;

          const countryCode =
            regulator.country_code
              ?.trim()
              .toLowerCase();

          return (

            <Link
              key={regulator.id}
              href={`/licenses/${regulator.slug}`}
              className="group flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center !no-underline transition hover:border-blue-400 hover:bg-[#f0f6ff] hover:shadow-sm sm:p-4"
            >

              {countryCode &&
                /^[a-z]{2}$/.test(countryCode) ? (

                  <img
                    src={`https://flagcdn.com/${countryCode}.svg`}
                    alt={regulator.country_ar || regulator.code}
                    width={45}
                    height={30}
                    loading="lazy"
                    className="!m-0 !h-[27px] !w-[42px] rounded border border-slate-100 object-contain shadow-sm sm:!h-[32px] sm:!w-[48px]"
                  />

                ) : (

                  <Landmark
                    size={27}
                    className="text-[#176ac8]"
                  />

                )}

              <div
                dir="ltr"
                className="mt-2 text-[18px] font-black text-[#176ac8] sm:text-[21px]"
              >

                {regulator.code}

              </div>

              <div className="mt-1 text-[11px] font-black leading-6 text-[#102747] sm:text-[12px]">

                {regulator.country_ar ||
                  regulator.name_ar}

              </div>

              {licenses.length > 0 && (

                <div className="mt-2 rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">

                  {count} شركة مدرجة

                </div>

              )}

              <span className="mt-auto pt-3 text-[10px] font-bold text-[#176ac8]">

                عرض تفاصيل الترخيص ←

              </span>

            </Link>

          );
        })}

      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.licenses}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
        >

          استعرض جميع تراخيص شركات التداول

          <ArrowLeft size={16} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER LICENCE SHOWCASE
   Three brokers per regulator
========================================================= */

function BrokerLicenceShowcase({
  regulator,
  groups,
}: {
  regulator?: Regulator;

  groups: BrokerLicenseGroup[];
}) {

  if (!regulator) {
    return null;
  }

  const regulatorHref =
    `/licenses/${regulator.slug}`;

  const countryCode =
    regulator.country_code
      ?.trim()
      .toLowerCase();

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        {countryCode &&
          /^[a-z]{2}$/.test(countryCode) ? (

            <img
              src={`https://flagcdn.com/${countryCode}.svg`}
              alt={regulator.country_ar || regulator.code}
              width={48}
              height={32}
              className="!m-0 !h-[30px] !w-[46px] shrink-0 rounded object-contain"
            />

          ) : (

            <ShieldCheck
              size={28}
              className="shrink-0 text-[#176ac8]"
            />

          )}

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            شركات تحمل ترخيص {regulator.code}

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

            أمثلة من قاعدة بيانات بروكر العرب،
            مع أرقام التراخيص والكيانات القانونية.

          </p>

        </div>

      </div>

      {groups.length > 0 && (

        <div
          className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
            groups.length === 3
              ? "lg:grid-cols-3"
              : groups.length === 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-1"
          }`}
        >

          {groups.map(({ broker, licenses }) => {

            const license = licenses[0];

            if (!license || !broker.slug) {
              return null;
            }

            const name =
              getBrokerName(broker);

            const reviewUrl =
              `/brokers/${broker.slug}`;

            const accountUrl =
              safeExternalUrl(
                broker.real_account_url
              );

            const verificationUrl =
              safeExternalUrl(
                license.verification_url_ar
              ) ||
              safeExternalUrl(
                license.verification_url_en
              ) ||
              safeExternalUrl(
                regulator.register_url
              );

            const rating =
              Number(broker.rating);

            const ratingText =
              broker.rating != null &&
              Number.isFinite(rating)
                ? rating.toFixed(2)
                : "—";

            return (

              <div
                key={broker.id}
                className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
              >

                {/* BROKER LOGO AND RATING */}

                <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

                  <Link
                    href={reviewUrl}
                    className="flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[100px] lg:w-full lg:flex-none"
                  >

                    {broker.logo ? (

                      <img
                        src={broker.logo}
                        alt={`شعار ${name}`}
                        loading="lazy"
                        className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] lg:!h-[75px] lg:!w-[175px]"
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

                  <div className="flex min-h-[64px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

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

                      تقييم بروكر العرب

                    </div>

                  </div>

                </div>

                {/* BROKER NAME */}

                <Link
                  href={reviewUrl}
                  dir="ltr"
                  className="mt-3 block text-center text-[15px] font-black text-[#102747] !no-underline hover:text-[#176ac8]"
                >

                  {name}

                </Link>

                {/* LICENCE NUMBER AND STATUS */}

                <div className="mt-3 grid grid-cols-2 gap-2">

                  <div className="rounded-lg border border-blue-100 bg-[#f5f8fc] p-2.5 text-center">

                    <div className="text-[10px] font-bold text-slate-500">

                      رقم الترخيص

                    </div>

                    <div
                      dir="ltr"
                      className="mt-1 break-all text-[15px] font-black text-[#176ac8]"
                    >

                      {license.license_number || "—"}

                    </div>

                  </div>

                  <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-2.5 text-center">

                    <div className="text-[10px] font-bold text-slate-500">

                      الحالة المسجلة

                    </div>

                    <div className="mt-1 flex items-center justify-center gap-1.5 text-[13px] font-black text-emerald-700">

                      <span className="h-2 w-2 rounded-full bg-emerald-500" />

                      نشط

                    </div>

                  </div>

                </div>

                {/* LEGAL ENTITY */}

                <div className="mt-2 rounded-lg border border-slate-100 bg-[#f8fafc] p-3 text-center">

                  <div className="text-[10px] font-bold text-slate-500">

                    الكيان القانوني المرخص

                  </div>

                  <div
                    dir="auto"
                    className="mt-1 break-words text-[12px] font-black leading-6 text-[#102747]"
                  >

                    {getLegalEntity(license)}

                  </div>

                </div>

                {/* REGULATOR VERIFICATION */}

                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">

                  {verificationUrl && (

                    <a
                      href={verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#176ac8] hover:underline"
                    >

                      تحقق من السجل الرسمي

                      <ExternalLink size={12} />

                    </a>

                  )}

                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-slate-500">

                  <CalendarDays
                    size={12}
                    className="shrink-0"
                  />

                  آخر تحقق: {formatVerifiedDate(license.last_verified)}

                </div>

                {/* BROKER ACTION BUTTONS */}

                <div
                  className={`mt-auto grid gap-2 pt-4 ${
                    accountUrl
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >

                  <Link
                    href={reviewUrl}
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                  >

                    عرض التقييم

                  </Link>

                  {accountUrl && (

                    <a
                      href={accountUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                    >

                      فتح حساب

                      <ArrowLeft size={14} />

                    </a>

                  )}

                </div>

              </div>

            );
          })}

        </div>

      )}

      {groups.length === 0 && (

        <div className="px-4 py-5 text-center text-[12px] leading-7 text-slate-600">

          يمكنك الرجوع إلى صفحة الجهة الرقابية
          لاستعراض بيانات الشركات المتوفرة.

        </div>

      )}

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={`${regulatorHref}#regulated-brokers`}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >

          جميع شركات التداول المرخصة من {regulator.code}

          <ArrowLeft size={16} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        الشركات المعروضة أمثلة مرتبة حسب تقييم بروكر العرب،
        والحالة المذكورة تعكس آخر بيانات مسجلة لدينا.
        تحقق من السجل الرسمي ومن الكيان الذي سيقدم لك الحساب
        قبل التسجيل. قد يحصل بروكر العرب على مقابل من روابط الإحالة.

      </div>

    </aside>

  );
}

/* =========================================================
   LEGAL ENTITY EXAMPLE
   Real licence data of a multi-entity broker
========================================================= */

function getMultiEntityExample(
  brokers: Broker[],
  licenses: License[],
  eligibleIds: Set<number>
) {

  const preferredBroker =
    brokers.find(
      (broker) =>
        broker.slug === "ic-markets" &&
        eligibleIds.has(broker.id)
    );

  const candidates = [
    ...(preferredBroker ? [preferredBroker] : []),

    ...brokers
      .filter(
        (broker) =>
          eligibleIds.has(broker.id) &&
          broker.id !== preferredBroker?.id
      )
      .sort(
        (a, b) =>
          Number(b.rating ?? 0) -
          Number(a.rating ?? 0)
      ),
  ];

  for (const broker of candidates) {

    const brokerLicences =
      licenses.filter(
        (license) =>
          license.broker_id === broker.id &&
          isActiveLicence(license) &&
          Boolean(license.license_number) &&
          Boolean(
            license.entity_name_en ||
            license.entity_name_ar
          )
      );

    const uniqueLicences = Array.from(
      new Map(
        brokerLicences.map((license) => [
          cleanText(license.regulator_code),
          license,
        ])
      ).values()
    );

    const distinctEntities = new Set(
      uniqueLicences.map((license) =>
        cleanText(getLegalEntity(license))
      )
    );

    if (
      uniqueLicences.length >= 3 &&
      distinctEntities.size >= 2
    ) {

      return {
        broker,

        licenses:
          uniqueLicences.slice(0, 4),
      };

    }

  }

  return null;

}

function LegalEntityExample({
  example,
  regulators,
}: {
  example: ReturnType<
    typeof getMultiEntityExample
  >;

  regulators: Regulator[];
}) {

  if (!example) {

    return (

      <Note title="الاسم التجاري ليس الكيان القانوني">

        قد تمتلك مجموعة وساطة عدة شركات قانونية،
        تخضع كل منها لجهة رقابية مختلفة.
        الحماية التي قد تستفيد منها تتوقف على
        الكيان المسؤول عن حسابك والأنشطة المصرح بها.

      </Note>

    );

  }

  const { broker, licenses } = example;

  const name =
    getBrokerName(broker);

  return (

    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] p-4 text-center sm:p-5">

        <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

          علامة تجارية واحدة وكيانات قانونية متعددة

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300">

          مثال من بيانات التراخيص المسجلة في بروكر العرب

        </p>

      </div>

      <div className="bg-[#f5f8fc] p-3 sm:p-5">

        <div className="mx-auto max-w-[270px] rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          {broker.logo && (

            <div className="flex h-[70px] items-center justify-center overflow-hidden">

              <img
                src={broker.logo}
                alt={`شعار ${name}`}
                loading="lazy"
                className="!m-0 !h-[50px] !w-[150px] object-contain scale-[1.5]"
              />

            </div>

          )}

          <Link
            href={`/brokers/${broker.slug}`}
            dir="ltr"
            className="text-[17px] font-black text-[#176ac8] hover:underline"
          >

            {name}

          </Link>

          <div className="mt-1 text-[11px] font-bold text-slate-500">

            العلامة التجارية

          </div>

        </div>

        <div className="mx-auto h-7 w-px bg-blue-300" />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          {licenses.map((license) => {

            const regulator =
              getRegulator(
                regulators,
                license.regulator_code
              );

            return (

              <div
                key={license.id}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center"
              >

                <div
                  dir="ltr"
                  className="text-[18px] font-black text-[#176ac8]"
                >

                  {regulator ? (

                    <Link
                      href={`/licenses/${regulator.slug}`}
                      className="hover:underline"
                    >

                      {license.regulator_code}

                    </Link>

                  ) : (

                    license.regulator_code

                  )}

                </div>

                <div className="mt-1 text-[11px] font-bold text-slate-500">

                  {license.country_ar}

                </div>

                <div
                  dir="auto"
                  className="mt-2 break-words text-[12px] font-black leading-6 text-[#102747]"
                >

                  {getLegalEntity(license)}

                </div>

                <div
                  dir="ltr"
                  className="mt-2 rounded-lg bg-[#edf4fc] px-2 py-2 text-[13px] font-black text-[#176ac8]"
                >

                  {license.license_number}

                </div>

              </div>

            );
          })}

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        لا تنتقل الحماية التنظيمية تلقائياً بين
        الكيانات التابعة للعلامة التجارية نفسها.
        البيانات المعروضة ليست تأكيداً لحالة التراخيص لحظة القراءة.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   WARNING SIGNS
========================================================= */

const warningSigns = [
  {
    title:
      "رقم ترخيص صحيح وموقع مختلف",

    description:
      "قد يستخدم المحتال رقم ترخيص شركة حقيقية مع نطاق إلكتروني لا يعود إليها.",

    icon: Link2,
  },
  {
    title:
      "شهادة تسجيل تجاري فقط",

    description:
      "تأسيس الشركة قانونياً لا يعني حصولها على تصريح بتقديم خدمات التداول.",

    icon: FileCheck2,
  },
  {
    title:
      "ترخيص منتهي أو مسحوب",

    description:
      "وجود شهادة قديمة لا يثبت استمرار الترخيص أو صلاحية ممارسة النشاط.",

    icon: CalendarDays,
  },
  {
    title:
      "اختلاف الكيان القانوني",

    description:
      "قد يكون الترخيص المعلن لكيان مختلف عن الشركة المذكورة في اتفاقية حسابك.",

    icon: Building2,
  },
  {
    title:
      "موقع رقابي غير رسمي",

    description:
      "تحقق من عنوان موقع الجهة الرقابية بنفسك، ولا تعتمد على رابط مجهول أرسلته الشركة.",

    icon: Globe2,
  },
  {
    title:
      "الضغط لتحويل الأموال",

    description:
      "احذر من طلب الإيداع السريع قبل السماح لك بمراجعة الترخيص واتفاقية العميل.",

    icon: ShieldAlert,
  },
];

function WarningSigns() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-red-100 bg-white">

      <div className="flex items-center gap-3 border-b border-red-100 bg-red-50 p-4 sm:p-5">

        <AlertTriangle
          size={27}
          className="shrink-0 text-red-600"
        />

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[21px]">

          ست علامات تستدعي إعادة التحقق من الترخيص

        </h3>

      </div>

      <div className="grid grid-cols-1 gap-2.5 bg-[#fffafa] p-3 sm:grid-cols-2 sm:p-4">

        {warningSigns.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-red-100 bg-white p-3.5"
            >

              <div className="flex items-center gap-2.5">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">

                  <Icon size={20} />

                </span>

                <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                  {item.title}

                </h3>

              </div>

              <p className="!mb-0 mt-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                {item.description}

              </p>

            </div>

          );
        })}

      </div>

    </div>

  );
}

/* =========================================================
   INTERACTIVE HTML CHECKLIST
   No Client Component required
========================================================= */

const checklistItems = [
  "وجدت الاسم القانوني الكامل للشركة في اتفاقية العميل.",

  "طابقت رقم الترخيص مع السجل الرسمي.",

  "تأكدت من أن حالة الترخيص الحالية نشطة.",

  "راجعت صلاحيات تقديم المنتج المالي الذي أريد تداوله.",

  "تأكدت من أهلية الشركة لتقديم الخدمات لي.",

  "طابقت الموقع الإلكتروني وبيانات التواصل المتاحة.",

  "عرفت الجهة المسؤولة عن الشكاوى وأموال العملاء.",

  "راجعت شروط الإيداع والسحب واتفاقية فتح الحساب.",
];

function VerificationChecklist() {

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <ClipboardCheck
          size={29}
          className="shrink-0 text-[#86c1ff]"
        />

        <div>

          <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

            قائمة التحقق قبل فتح حساب التداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300">

            ضع علامة أمام كل بند بعد الانتهاء من التحقق.

          </p>

        </div>

      </div>

      <div className="space-y-2 bg-[#f5f8fc] p-3 sm:p-5">

        {checklistItems.map((item, index) => (

          <label
            key={item}
            htmlFor={`licence-check-${index}`}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 transition hover:border-blue-300 sm:p-4"
          >

            <input
              id={`licence-check-${index}`}
              type="checkbox"
              className="peer mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#176ac8]"
            />

            <span className="text-[12px] font-bold leading-7 text-[#102747] peer-checked:text-slate-400 peer-checked:line-through sm:text-[13px]">

              {item}

            </span>

          </label>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        إكمال القائمة لا يمثل ضماناً لسلامة الشركة
        أو توصية بفتح حساب لديها. العلامات لا تحفظ
        بعد إعادة تحميل الصفحة.

      </div>

    </aside>

  );
}

/* =========================================================
   FINAL INTERNAL LINKS
========================================================= */

function RelatedTools() {

  const items = [
    {
      title:
        "محرك البحث في تراخيص الشركات",

      href: LINKS.licenseSearch,

      icon: Search,
    },
    {
      title:
        "دليل الجهات الرقابية المالية",

      href: LINKS.licenses,

      icon: Landmark,
    },
    {
      title:
        "تقييمات شركات التداول",

      href: LINKS.brokers,

      icon: BookOpen,
    },
    {
      title:
        "مقارنة شركات التداول",

      href: LINKS.compare,

      icon: Scale,
    },
  ];

  return (

    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (

          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8]">

              <Icon size={22} />

            </span>

            <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

              {item.title}

            </span>

            <ArrowLeft
              size={16}
              className="shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-[#176ac8]"
            />

          </Link>

        );
      })}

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
   FAQ
========================================================= */

const FAQs = [
  {
    question:
      "كيف أعرف أن شركة التداول مرخصة؟",

    answer:
      "احصل على الاسم القانوني الكامل للشركة ورقم الترخيص والجهة الرقابية، ثم ابحث عنها في السجل الرسمي. تأكد من حالة الترخيص وصلاحيات النشاط ومطابقة بيانات الشركة مع الكيان الذي سيقدم لك حساب التداول.",
  },
  {
    question:
      "كيف أتحقق من ترخيص شركة تداول برقم الترخيص؟",

    answer:
      "يمكنك إدخال رقم الترخيص في محرك البحث عن التراخيص في بروكر العرب، ثم الانتقال إلى السجل الرسمي للجهة الرقابية. إذا لم يظهر الرقم في قاعدة بيانات الموقع، ابحث عنه مباشرة لدى الجهة التي أصدرت الترخيص.",
  },
  {
    question:
      "هل عدم وجود شركة في دليل بروكر العرب يعني أنها غير مرخصة؟",

    answer:
      "لا. تضم قاعدة بيانات بروكر العرب مجموعة من شركات التداول والتراخيص، وليست سجلاً شاملاً لجميع المؤسسات المالية في العالم. يجب الرجوع إلى السجل الرسمي للجهة الرقابية للتأكد من حالة الشركة.",
  },
  {
    question:
      "هل يمكن لشركة تداول استخدام رقم ترخيص شركة أخرى؟",

    answer:
      "قد تستخدم الجهات المحتالة أرقام تراخيص وأسماء شركات حقيقية لانتحال هويتها. لذلك يجب مطابقة الاسم القانوني ونطاق الموقع الإلكتروني وبيانات التواصل مع المعلومات الرسمية المتاحة.",
  },
  {
    question:
      "ما الفرق بين الترخيص المالي والسجل التجاري؟",

    answer:
      "السجل التجاري يثبت تسجيل الشركة وفق النظام القانوني المعني، لكنه لا يمنحها بالضرورة صلاحية تقديم خدمات الوساطة المالية. الترخيص المالي يحدد الأنشطة التي يسمح للكيان بممارستها وفق القواعد الرقابية.",
  },
  {
    question:
      "هل جميع تراخيص شركات الفوركس توفر الحماية نفسها؟",

    answer:
      "لا. تختلف القواعد الرقابية ومتطلبات رأس المال وحماية أموال العملاء وأنظمة التعويض وتسوية الشكاوى بين الجهات والاختصاصات. وتعتمد الحماية الفعلية على الكيان القانوني ونوع الحساب وتصنيف العميل.",
  },
  {
    question:
      "هل الترخيص المالي يضمن استرداد أموال التداول؟",

    answer:
      "لا. الترخيص لا يضمن الأرباح أو استرداد جميع الأموال. وقد توجد ترتيبات لحماية العملاء أو أنظمة تعويض بشروط وحدود محددة، لكنها لا تغطي بالضرورة خسائر التداول أو جميع حالات تعثر الوسيط.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function VerifyForexBrokerLicensePage() {

  const {
    regulators,
    licenses,
    brokers,
  } = await getArticleData();

  const eligibleIds =
    await getFullReviewBrokerIds(
      brokers.map((broker) =>
        broker.id
      )
    );

  const cysecRegulator =
    getRegulator(regulators, "CySEC");

  const fsaRegulator =
    regulators.find(
      (regulator) =>
        cleanText(regulator.code) === "fsa" &&
        cleanText(regulator.country_code) === "sc"
    ) ||
    regulators.find(
      (regulator) =>
        cleanText(regulator.code) === "fsa" &&
        Boolean(
          regulator.country_ar?.includes("سيشل")
        )
    );

  const cysecGroups =
    cysecRegulator
      ? getRegulatedBrokers({
          licenses,
          brokers,
          regulatorCode: cysecRegulator.code,
          eligibleIds,
        })
      : [];

  const excludedIds = new Set(
    cysecGroups.map(
      (group) => group.broker.id
    )
  );

  const fsaGroups =
    fsaRegulator
      ? getRegulatedBrokers({
          licenses: licenses.filter(
            (license) =>
              cleanText(license.country_code) === "sc" ||
              license.country_ar?.includes("سيشل")
          ),
          brokers,
          regulatorCode: fsaRegulator.code,
          eligibleIds,
          excludedIds,
        })
      : [];

  const entityExample =
    getMultiEntityExample(
      brokers,
      licenses,
      eligibleIds
    );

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

            إذا كنت تفكر في فتح حساب لدى شركة
            تداول، فإن أول خطوة ينبغي اتخاذها
            هي التحقق من الترخيص المالي للشركة
            والكيان القانوني الذي ستتعاقد معه.

            ولا يكفي أن يعرض الوسيط شعار جهة
            رقابية أو رقم ترخيص في أسفل موقعه
            الإلكتروني لإثبات أن حسابك سيخضع
            فعلياً لذلك الترخيص.

          </Paragraph>

          <Paragraph>

            فقد تمتلك شركة التداول عدة تراخيص
            في دول مختلفة، أو تستخدم جهة محتالة
            بيانات ترخيص تعود إلى شركة مالية حقيقية.

            لذلك يعتمد التحقق الصحيح على مطابقة
            الاسم القانوني ورقم الترخيص وحالة
            الترخيص وصلاحيات النشاط مع السجل الرسمي.

          </Paragraph>

          <Paragraph>

            يقدم{" "}

            <Strong>بروكر العرب</Strong>

            {" "}في هذا الدليل طريقة عملية
            للتحقق من تراخيص شركات التداول،
            مع محرك بحث مخصص وأمثلة من بيانات
            شركات مرخصة لدى جهات رقابية مختلفة،
            وكيفية التصرف إذا لم تجد الشركة
            التي تبحث عنها.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          QUICK VERIFICATION STEPS
      ====================================================== */}

      <ArticleSection
        id="quick-answer"
        eyebrow="التحقق خطوة بخطوة"
        title="كيفية التحقق من ترخيص شركة تداول في 5 خطوات"
      >

        <Paragraph>

          للتحقق من ترخيص وسيط الفوركس،
          ابدأ بالحصول على الاسم القانوني
          للشركة ورقم الترخيص والجهة الرقابية،
          ثم انتقل إلى السجل الرسمي وتأكد
          من أن البيانات تطابق الشركة التي
          ستتعامل معها.

          اتبع الخطوات التالية بالترتيب.

        </Paragraph>

        <VerificationSteps />

        <Note title="لا تعتمد على شهادة الترخيص وحدها">

          قد تكون صورة الترخيص صحيحة ولكنها
          قديمة، أو تخص كياناً قانونياً مختلفاً،
          أو تكون مستخدمة دون إذن من الشركة
          المرخصة.

          المرجع الأساسي هو السجل الرسمي
          للجهة الرقابية والبيانات الحالية
          للكيان المالي.

        </Note>

      </ArticleSection>

      {/* =====================================================
          BROKER ALARAB LICENCE SEARCH
      ====================================================== */}

      <ArticleSection
        id="broker-alarab-search"
        eyebrow="البحث عن تراخيص التداول"
        title="كيفية التحقق من ترخيص شركة باستخدام بروكر العرب"
      >

        <Paragraph>

          يوفر بروكر العرب{" "}

          <InternalLink href={LINKS.licenseSearch}>

            محرك بحث في تراخيص شركات التداول

          </InternalLink>

          {" "}يساعد المتداول على الوصول إلى
          أرقام التراخيص والكيانات القانونية
          والجهات الرقابية المرتبطة بشركات
          الوساطة المدرجة في قاعدة البيانات.

          يمكنك البحث باستخدام الاسم العربي
          أو الإنجليزي للشركة، أو رقم الترخيص،
          مع إمكانية تصفية النتائج حسب
          الدولة والجهة الرقابية.

        </Paragraph>

        <LicenceSearchCard
          licenses={licenses}
          regulators={regulators}
        />

        <SubHeading>

          كيف تستخدم نتائج البحث؟

        </SubHeading>

        <ArticleList
          items={[
            "أدخل اسم شركة التداول أو رقم الترخيص.",
            "اختر الجهة الرقابية أو الدولة عند الحاجة.",
            "افتح بيانات الشركة المطابقة لبحثك.",
            "راجع الاسم القانوني ورقم الترخيص والحالة المسجلة.",
            "انتقل إلى رابط التحقق الرسمي عند توفره.",
          ]}
        />

        <Paragraph>

          قد يظهر للوسيط الواحد أكثر من ترخيص.
          لا تتوقف عند أول نتيجة، بل ابحث عن
          الكيان القانوني الذي يتوافق مع
          اتفاقية حساب التداول الخاص بك.

          كما أن ظهور ترخيص بحالة نشطة في
          قاعدة البيانات يعكس آخر معلومات
          مسجلة لدينا، ولا يمثل تحققاً لحظياً
          من السجل الرسمي.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FINANCIAL REGULATORS
      ====================================================== */}

      <ArticleSection
        id="financial-regulators"
        eyebrow="دليل الجهات الرقابية"
        title="أين يمكن التحقق من تراخيص شركات التداول؟"
      >

        <Paragraph>

          يعتمد موقع التحقق على الجهة التي
          أصدرت الترخيص.

          فعلى سبيل المثال، إذا أعلنت الشركة
          أنها مرخصة من هيئة السلوك المالي
          البريطانية FCA، ينبغي البحث في
          السجل البريطاني، وليس في سجل
          جهة رقابية أخرى.

          ويمكنك استخدام صفحات الجهات
          الرقابية في بروكر العرب للوصول
          إلى الشركات المرتبطة بكل جهة
          وروابط التحقق الرسمية.

        </Paragraph>

        <RegulatorDirectory
          regulators={regulators}
          licenses={licenses}
        />

        <SubHeading>

          هل جميع الجهات الرقابية تنظم النشاط نفسه؟

        </SubHeading>

        <Paragraph>

          لا. تختلف اختصاصات الجهات الرقابية
          والأنشطة المالية التي تشرف عليها.

          وقد يتطلب تقديم خدمات الفوركس
          وعقود الفروقات صلاحيات تختلف عن
          تلك المتعلقة بالاستشارات المالية
          أو إدارة الأصول أو التعريف بالعملاء.

          لذلك لا يكفي العثور على اسم الشركة
          في سجل رسمي؛ يجب أيضاً مراجعة
          الخدمات التي يحق لها تقديمها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CYSEC VERIFICATION
      ====================================================== */}

      <ArticleSection
        id="cysec-verification"
        eyebrow="مثال عملي – قبرص"
        title="كيفية التحقق من ترخيص شركة تداول من CySEC"
      >

        <Paragraph>

          تنظم هيئة الأوراق المالية والبورصات
          القبرصية CySEC شركات الاستثمار
          الواقعة ضمن اختصاصها، وتتيح الاطلاع
          على بيانات الشركات المسجلة في
          سجلها الرسمي.

          عند التحقق من وسيط يعلن امتلاكه
          ترخيصاً قبرصياً، ابحث عن اسم الكيان
          القانوني ورقم الترخيص بدلاً من
          الاكتفاء بالعلامة التجارية.

        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

          <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

            <img
              src="https://flagcdn.com/cy.svg"
              alt="علم قبرص"
              width={46}
              height={30}
              className="!m-0 !h-[30px] !w-[46px] shrink-0 rounded object-contain"
            />

            <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">

              خطوات التحقق من الترخيص القبرصي

            </h3>

          </div>

          <div className="space-y-3 p-4">

            {[
              "انتقل إلى قائمة شركات الاستثمار القبرصية في موقع CySEC الرسمي.",
              "ابحث باستخدام الاسم القانوني أو رقم الترخيص المتاح.",
              "افتح بيانات الشركة وراجع رقم الترخيص وحالته.",
              "تحقق من الأنشطة المسموح بها والمواقع المعتمدة عند توفرها.",
              "طابق الشركة الموجودة في السجل مع اتفاقية العميل.",
            ].map((item, index) => (

              <div
                key={item}
                className="flex items-start gap-3"
              >

                <span
                  dir="ltr"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[11px] font-black text-[#176ac8]"
                >

                  {index + 1}

                </span>

                <span className="text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

                  {item}

                </span>

              </div>

            ))}

            <a
              href={
                safeExternalUrl(
                  cysecRegulator?.register_url
                ) ||
                sources[1].url
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-100"
            >

              السجل الرسمي لشركات الاستثمار لدى CySEC

              <ExternalLink size={14} />

            </a>

          </div>

        </div>

        <BrokerLicenceShowcase
          regulator={cysecRegulator}
          groups={cysecGroups}
        />

        <Paragraph>

          {cysecRegulator && (

            <>

              يمكنك الاطلاع على جميع الشركات
              المدرجة في صفحة{" "}

              <InternalLink
                href={`/licenses/${cysecRegulator.slug}`}
              >

                ترخيص CySEC

              </InternalLink>

              {" "}ومراجعة الكيانات القانونية
              المرتبطة بكل شركة.

            </>

          )}

          {" "}تذكر أن امتلاك مجموعة وساطة
          لترخيص قبرصي لا يعني تلقائياً
          أن حسابك سيخضع للكيان القبرصي،
          خصوصاً إذا كنت مقيماً خارج المنطقة
          التي يخدمها ذلك الكيان.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          READING LICENCE INFORMATION
      ====================================================== */}

      <ArticleSection
        id="license-details"
        eyebrow="فهم بيانات الترخيص"
        title="كيف تقرأ بيانات ترخيص شركة التداول؟"
      >

        <Paragraph>

          عند العثور على الشركة في السجل
          الرقابي، تظهر عادة معلومات تساعدك
          على تحديد هويتها القانونية وصلاحياتها.

          لكن لكل معلومة وظيفة مختلفة،
          ولا ينبغي الاعتماد على رقم الترخيص
          وحده لاتخاذ قرار فتح الحساب.

        </Paragraph>

        <DataTable
          headers={[
            "بيانات الترخيص",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "الاسم القانوني",
              "مطابقته مع اسم الشركة في اتفاقية العميل.",
            ],
            [
              "رقم الترخيص",
              "مطابقته مع الرقم المنشور في السجل الرسمي.",
            ],
            [
              "حالة الترخيص",
              "التأكد من أن الترخيص لا يزال سارياً ومناسباً للنشاط.",
            ],
            [
              "الأنشطة المصرح بها",
              "صلاحية تقديم خدمات الفوركس أو العقود مقابل الفروقات بحسب المنتج.",
            ],
            [
              "فئة العملاء",
              "التحقق من أهلية تقديم الخدمة لعملاء التجزئة عند الاقتضاء.",
            ],
            [
              "الموقع الإلكتروني",
              "مطابقة النطاق الإلكتروني المعتمد إذا كان مدرجاً في السجل.",
            ],
            [
              "بيانات التواصل",
              "مراجعة بيانات الاتصال الرسمية المتاحة.",
            ],
            [
              "القيود التنظيمية",
              "التحقق من أي قيود أو إجراءات رقابية تؤثر على الخدمة.",
            ],
          ]}
        />

        <SubHeading>

          ماذا تعني حالة الترخيص؟

        </SubHeading>

        <DataTable
          headers={[
            "الحالة المحتملة",
            "المعنى العام",
          ]}
          rows={[
            [
              <Value>Active</Value>,
              "الترخيص ساري وفق الحالة المسجلة، مع مراعاة شروطه وصلاحياته.",
            ],
            [
              <Value>Suspended</Value>,
              "قد تكون صلاحيات الترخيص موقوفة كلياً أو جزئياً.",
            ],
            [
              <Value>Revoked</Value>,
              "سحب الترخيص وفق قرار الجهة المختصة.",
            ],
            [
              <Value>Withdrawn</Value>,
              "إنهاء الترخيص أو التخلي عنه وفق إجراءات الجهة الرقابية.",
            ],
            [
              <Value>Restricted</Value>,
              "وجود قيود ينبغي مراجعة نطاقها قبل التعامل مع الشركة.",
            ],
          ]}
          caption="تختلف مسميات حالات التراخيص وآثارها القانونية بين الجهات الرقابية."
        />

        <Paragraph>

          إذا وجدت أن الترخيص موقوف أو
          مسحوب أو أن الشركة تخضع لقيود
          تؤثر على الخدمة المطلوبة، فلا
          تعتمد على معلومات التسويق القديمة.

          راجع توضيحات الجهة الرقابية قبل
          اتخاذ أي قرار مالي.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          LEGAL ENTITY
      ====================================================== */}

      <ArticleSection
        id="legal-entity"
        eyebrow="الاسم التجاري والكيان القانوني"
        title="لماذا تمتلك شركة التداول أكثر من ترخيص؟"
      >

        <Paragraph>

          تعمل العديد من مجموعات الوساطة
          المالية تحت علامة تجارية واحدة،
          لكنها تمتلك شركات قانونية متعددة
          في دول واختصاصات مختلفة.

          وقد يخضع كل كيان منها لترخيص
          مختلف، ويقدم حسابات بشروط
          تنظيمية وتجارية مختلفة.

          لذلك فإن السؤال الأهم ليس فقط:
          هل شركة التداول مرخصة؟

          بل: أي كيان قانوني سيقدم لي الحساب؟

        </Paragraph>

        <LegalEntityExample
          example={entityExample}
          regulators={regulators}
        />

        <SubHeading>

          أين تجد اسم الكيان المسؤول عن حسابك؟

        </SubHeading>

        <ArticleList
          items={[
            "اتفاقية العميل التي توافق عليها عند التسجيل.",
            "الشروط والأحكام الخاصة بحساب التداول.",
            "مستند الإفصاح عن المخاطر.",
            "المعلومات القانونية المخصصة لدولة إقامتك.",
            "مراسلات تأكيد فتح الحساب الصادرة عن الوسيط.",
          ]}
        />

        <Note title="الترخيص الأقوى لدى المجموعة ليس بالضرورة ترخيص حسابك">

          إذا كانت مجموعة الوساطة تحمل
          ترخيصاً بريطانياً وترخيصاً آخر
          خارج بريطانيا، وفتحت حساباً
          لدى الكيان الآخر، فلا ينبغي
          افتراض أنك ستستفيد من الحماية
          التنظيمية الخاصة بالكيان البريطاني.

        </Note>

        <Paragraph>

          تختلف أيضاً أهلية فتح الحساب
          حسب دولة الإقامة والكيان القانوني.

          ويمكن للمتداولين في المنطقة العربية
          الاطلاع على دليل{" "}

          <InternalLink href={LINKS.uaeAccount}>

            فتح حساب تداول في الإمارات

          </InternalLink>

          {" "}أو دليل{" "}

          <InternalLink href={LINKS.saudiLegal}>

            الوضع القانوني لتداول الفوركس في السعودية

          </InternalLink>

          {" "}لفهم بعض الاختلافات المحلية
          المرتبطة بالتراخيص وأهلية تقديم الخدمات.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FSA SEYCHELLES VERIFICATION
      ====================================================== */}

      <ArticleSection
        id="fsa-verification"
        eyebrow="مثال عملي – سيشل"
        title="كيفية التحقق من ترخيص FSA في سيشل"
      >

        <Paragraph>

          تعد هيئة الخدمات المالية في سيشل
          Financial Services Authority
          إحدى الجهات التي تظهر تراخيصها
          لدى عدد من مجموعات الوساطة
          المالية الدولية.

          وتوفر الهيئة سجلاً للجهات
          الخاضعة لرقابتها في قطاع
          أسواق رأس المال.

          عند التحقق من شركة تحمل هذا الترخيص،
          يجب التأكد من الاسم القانوني
          وطبيعة النشاط المصرح به،
          وليس مجرد وجود اختصار FSA.

        </Paragraph>

        <Note title="انتبه إلى الدولة المرتبطة باختصار FSA">

          تستخدم جهات مالية مختلفة حول
          العالم اختصارات متشابهة.

          لذلك يجب معرفة الاسم الكامل
          للجهة الرقابية والدولة التي
          أصدرت الترخيص قبل البحث عنه.

        </Note>

        <ArticleList
          items={[
            "انتقل إلى سجل الجهات الخاضعة للرقابة في قطاع أسواق رأس المال لدى FSA سيشل.",
            "ابحث عن الاسم القانوني لشركة الوساطة ضمن الفئة المناسبة للنشاط.",
            "طابق المعلومات المتاحة مع البيانات المعلنة من الشركة.",
            "تحقق من نوع النشاط المرخص وأي قيود أو تحذيرات مرتبطة به.",
            "راجع اتفاقية العميل للتأكد من أن حسابك يفتح لدى الكيان نفسه.",
          ]}
        />

        <a
          href={
            safeExternalUrl(
              fsaRegulator?.register_url
            ) ||
            sources[2].url
          }
          target="_blank"
          rel="noopener noreferrer"
          className="!my-5 flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:text-[13px]"
        >

          السجل الرسمي لهيئة الخدمات المالية في سيشل

          <ExternalLink size={15} />

        </a>

        <BrokerLicenceShowcase
          regulator={fsaRegulator}
          groups={fsaGroups}
        />

        <Paragraph>

          لا تعني مقارنة شركتين تحملان
          ترخيصاً من الجهة نفسها أن شروط
          التداول أو ترتيبات حماية الأموال
          لديهما متطابقة.

          ينبغي مراجعة كل كيان واتفاقية
          بصورة مستقلة، إلى جانب مقارنة
          الحسابات والرسوم وسياسات السحب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          BROKER NOT FOUND
      ====================================================== */}

      <ArticleSection
        id="missing-broker"
        eyebrow="نتائج البحث"
        title="ماذا تفعل إذا لم تجد شركة التداول في قاعدة البيانات؟"
      >

        <Paragraph>

          قد تبحث عن شركة تداول في دليل
          تراخيص بروكر العرب ولا تجدها،
          خصوصاً إذا كانت شركة حديثة أو
          مؤسسة مالية لم تتم إضافتها
          إلى قاعدة البيانات بعد.

          عدم ظهور الشركة في موقعنا
          لا يعني أنها غير مرخصة،
          كما لا يمكن اعتباره دليلاً
          على أنها شركة احتيالية.

        </Paragraph>

        <DataTable
          headers={[
            "نتيجة البحث",
            "الإجراء المناسب",
          ]}
          rows={[
            [
              "الشركة غير موجودة",
              "ابحث في السجل الرسمي للجهة التي تدعي الشركة حصولها على ترخيص منها.",
            ],
            [
              "الاسم غير مطابق",
              "استخدم الاسم القانوني الكامل بدلاً من العلامة التجارية.",
            ],
            [
              "رقم الترخيص غير موجود",
              "تحقق من كتابة الرقم والجهة الرقابية الصحيحة.",
            ],
            [
              "السجل لا يوضح حالة الشركة",
              "تواصل مع الجهة الرقابية عبر بيانات الاتصال الرسمية.",
            ],
            [
              "الشركة مدرجة ضمن التحذيرات",
              "راجع التحذير الرسمي وتجنب تحويل الأموال قبل اتضاح الوضع.",
            ],
          ]}
        />

        <div className="!my-6 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">

          <div className="flex items-center gap-3">

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

              <CircleHelp size={24} />

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

                لم تجد الشركة التي تبحث عنها؟

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                يمكنك اقتراح إضافة شركة إلى دليل
                بروكر العرب أو الاستفسار عن البيانات
                المرتبطة بالتراخيص المدرجة.

              </p>

            </div>

          </div>

          <Link
            href={LINKS.contact}
            className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >

            تواصل مع بروكر العرب

            <ArrowLeft size={15} />

          </Link>

        </div>

      </ArticleSection>

      {/* =====================================================
          FAKE AND CLONED LICENCES
      ====================================================== */}

      <ArticleSection
        id="fake-licenses"
        eyebrow="الحماية من الاحتيال"
        title="كيف تكتشف تراخيص شركات التداول المزورة أو المستنسخة؟"
      >

        <Paragraph>

          من أكثر أساليب الاحتيال تضليلاً
          استخدام بيانات ترخيص حقيقية
          تعود إلى مؤسسة مالية أخرى.

          ويعرف هذا الأسلوب بانتحال هوية
          شركة مرخصة أو الشركات المستنسخة
          Clone Firms.

          في هذه الحالة قد تجد رقم الترخيص
          فعلاً في السجل الرسمي، لكن الجهة
          التي تتواصل معك ليست الشركة
          التي صدر الترخيص باسمها.

        </Paragraph>

        <WarningSigns />

        <SubHeading>

          مثال توضيحي على انتحال ترخيص شركة

        </SubHeading>

        <Paragraph>

          لنفترض أن شركة تدعي امتلاك ترخيص
          مالي معين، وأنك بحثت عن الرقم
          ووجدته في السجل الرقابي.

          لكن عند مراجعة البيانات اكتشفت
          أن الموقع الإلكتروني الذي تستخدمه
          لا يطابق النطاق الخاص بالشركة
          الحقيقية المدرج في السجل.

          هنا لا يكفي تطابق رقم الترخيص،
          ويجب التواصل مع الشركة الأصلية
          باستخدام بيانات مستقلة مأخوذة
          من مصادر رسمية.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر التحقق",
            "الشركة الحقيقية",
            "الجهة المنتحلة",
          ]}
          rows={[
            [
              "رقم الترخيص",
              "رقم صحيح",
              "قد تنسخ الرقم نفسه",
            ],
            [
              "الموقع الإلكتروني",
              "النطاق المعتمد",
              "نطاق مختلف أو مشابه",
            ],
            [
              "بيانات الاتصال",
              "بيانات الشركة الرسمية",
              "بيانات بديلة يحددها المحتال",
            ],
            [
              "اتفاقية العميل",
              "الكيان القانوني المرخص",
              "كيان غير مطابق أو غير واضح",
            ],
          ]}
          caption="مثال افتراضي لتوضيح آلية انتحال الهوية، وليس وصفاً لشركة محددة."
        />

        <Paragraph>

          يمكنك التعرف على مزيد من علامات
          الاحتيال وأساليب التضليل من خلال
          دليل{" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية كشف شركات التداول النصابة

          </InternalLink>

          {" "}قبل تحويل أموالك إلى أي جهة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ====================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="حدود الحماية التنظيمية"
        title="هل وجود ترخيص مالي يضمن حماية أموالك؟"
      >

        <Paragraph>

          يمثل الترخيص المالي عاملاً
          مهماً عند اختيار وسيط التداول،
          لكنه لا يضمن تحقيق الأرباح
          أو منع خسائر التداول أو
          استرداد جميع الأموال في كل الظروف.

          تختلف ترتيبات حماية العملاء
          بحسب الجهة الرقابية والكيان
          القانوني والمنتج المالي
          وتصنيف العميل.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر الحماية",
            "ما الذي يعنيه؟",
          ]}
          rows={[
            [
              "فصل أموال العملاء",
              "ترتيبات لفصل أموال العملاء عن أموال الشركة وفق القواعد المطبقة.",
            ],
            [
              "حماية الرصيد السلبي",
              "قد تحد من خسارة العميل بما يتجاوز رصيد الحساب وفق شروط الأهلية.",
            ],
            [
              "تعويض المستثمرين",
              "قد يوفر تعويضاً محدوداً للحالات والعملاء المؤهلين وفق النظام المعني.",
            ],
            [
              "الرقابة على رأس المال",
              "متطلبات مالية تفرض على المؤسسات وفق طبيعة أنشطتها.",
            ],
            [
              "تسوية الشكاوى",
              "آليات للشكاوى والنزاعات تختلف حسب الاختصاص والكيان القانوني.",
            ],
          ]}
        />

        <Note title="تعويض المستثمر لا يعني تعويض خسائر السوق">

          قد توجد أنظمة تعويض لحالات
          محددة من تعثر المؤسسات المالية،
          لكنها لا تعني استرداد الخسائر
          الناتجة عن قرارات التداول
          أو تقلبات أسعار الأصول.

        </Note>

        <Paragraph>

          بعد الانتهاء من التحقق التنظيمي،
          ينبغي أيضاً مقارنة شروط التداول
          والمنصات والعمولات وسياسات
          الإيداع والسحب.

          يمكنك الاطلاع على دليلنا حول{" "}

          <InternalLink href={LINKS.chooseBroker}>

            كيفية اختيار أفضل وسيط فوركس

          </InternalLink>

          {" "}أو استخدام أداة{" "}

          <InternalLink href={LINKS.compare}>

            مقارنة شركات التداول

          </InternalLink>

          {" "}لمراجعة الاختلافات بين الوسطاء.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          INTERACTIVE CHECKLIST
      ====================================================== */}

      <ArticleSection
        id="checklist"
        eyebrow="قبل إيداع الأموال"
        title="قائمة التحقق النهائية من ترخيص شركة التداول"
      >

        <Paragraph>

          استخدم القائمة التالية أثناء
          مراجعة أي شركة تداول.

          إذا لم تتمكن من التحقق من
          أحد البنود الأساسية، استكمل
          البحث قبل تقديم مستنداتك
          الشخصية أو تحويل أموالك.

        </Paragraph>

        <VerificationChecklist />

      </ArticleSection>

      {/* =====================================================
          FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول التحقق من تراخيص شركات التداول"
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
        title="ما الطريقة الصحيحة للتأكد من ترخيص وسيط التداول؟"
      >

        <Paragraph>

          يبدأ التحقق الصحيح من ترخيص
          شركة تداول بمعرفة الاسم القانوني
          للكيان الذي سيقدم لك الحساب،
          ثم مطابقة رقم الترخيص وحالته
          وصلاحيات النشاط مع السجل الرسمي
          للجهة الرقابية.

        </Paragraph>

        <Paragraph>

          يساعدك دليل تراخيص بروكر العرب
          على الوصول إلى المعلومات المسجلة
          عن الوسطاء والجهات الرقابية،
          لكن يبقى السجل الرسمي المرجع
          الأساسي للتحقق من الترخيص.

          ولا ينبغي اعتبار عدد تراخيص
          مجموعة الوساطة أو تقييمها
          وحده ضماناً لحماية أموالك.

        </Paragraph>

        <Paragraph>

          نوصي بإتمام هذه المراجعة قبل
          فتح حساب حقيقي أو تحويل الأموال،
          ثم مقارنة شروط الحساب والتكاليف
          والخدمات المتاحة لدى الشركة.

        </Paragraph>

        <RelatedTools />

      </ArticleSection>

      {/* =====================================================
          OFFICIAL SOURCES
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
            استشارة قانونية أو توصية استثمارية.

            تعكس بيانات التراخيص المعروضة
            المعلومات المسجلة في قاعدة بيانات
            بروكر العرب وتواريخ التحقق المتاحة،
            وقد تتغير الحالة التنظيمية للشركات.

            يرجى الرجوع إلى السجلات الرسمية
            للتحقق من أحدث المعلومات.

            ينطوي تداول الفوركس وعقود الفروقات
            على مخاطر مالية مرتفعة.

            قد يحصل بروكر العرب على مقابل
            من بعض روابط الإحالة التجارية.

          </p>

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