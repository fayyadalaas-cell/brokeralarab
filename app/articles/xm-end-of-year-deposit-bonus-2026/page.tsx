import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ExternalLink,
  Gift,
  CalendarDays,
  Wallet,
  Users,
  Percent,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Calculator,
  Clock3,
  Layers3,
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
   ARABIC BROKER NEWS — XM DEPOSIT BONUS
========================================================= */

const SLUG = "xm-end-of-year-deposit-bonus-2026";

const HERO_IMAGE =
  "/articles/xm-end-of-year-deposit-bonus-2026.webp";

const CATEGORY = "أخبار شركات الفوركس";

const CATEGORY_HREF = "/articles";

const ARTICLE = {
  title:
    "XM تطلق مكافأة إيداع 100% تصل إلى 500 دولار",

  seoTitle:
    "بونص XM الجديد 2026 – مكافأة إيداع 100% حتى 500 دولار",

  titleMain:
    "XM تطلق مكافأة إيداع 100%",

  titleHighlight:
    "تصل إلى 500 دولار",

  description:
    "أعلنت شركة XM عن مكافأة إيداع بنسبة 100% تصل إلى 500 دولار للعملاء الجدد المؤهلين حتى 4 يناير 2027. تعرف على تفاصيل العرض وطريقة احتساب البونص وشروط الأهلية وحسابات التداول.",

  subcategory:
    "أخبار شركات الفوركس",

  articleType:
    "أخبار وعروض شركات التداول",

  breadcrumb:
    "مكافأة إيداع XM",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-05",

  modified:
    "2026-12-05",

  heroAlt:
    "عرض شركة XM لنهاية عام 2026 ومكافأة إيداع بنسبة 100% تصل إلى 500 دولار",

  heroCaption:
    "أعلنت XM عن مكافأة إيداع مؤقتة للعملاء الجدد المؤهلين بمناسبة نهاية عام 2026.",
};

/* =========================================================
   INTERNAL AND OFFICIAL LINKS
========================================================= */

const LINKS = {
  broker:
    "/brokers/xm",

  brokers:
    "/brokers",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  officialPromotions:
    "https://www.xm.com/promotions",
};

/* =========================================================
   PROMOTION CONFIGURATION
========================================================= */

const PROMOTION = {
  percentage: 100,

  maximumBonus: 500,

  startDate: "2026-12-01",

  endDate: "2027-01-04",

  startLabel: "1 ديسمبر 2026",

  endLabel: "4 يناير 2027",
};

function isPromotionExpired(): boolean {

  // Conservative editorial status:
  // Do not infer the broker's exact closing timezone.

  const today = new Date()
    .toISOString()
    .slice(0, 10);

  return today > PROMOTION.endDate;
}

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

const sources = [
  {
    title:
      "الموقع الرسمي لشركة XM – العروض والمكافآت",

    url:
      LINKS.officialPromotions,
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
    "XM",
    "أخبار شركات الفوركس",
    "بونص XM",
    "مكافأة الإيداع",
    "عروض شركات التداول",
  ],

  keywords: [
    "بونص XM",
    "بونص XM 2026",
    "بونص XM 2027",
    "عرض XM الجديد",
    "مكافأة إيداع XM",
    "بونص إيداع XM 100%",
    "بونص XM 500 دولار",
    "شروط بونص XM",
    "حسابات XM",
    "عروض شركة XM",
    "مكافأة نهاية العام XM",
    "XM Deposit Bonus 2026",
  ],

  about: [
    {
      "@type": "Organization",
      name: "XM",
      url: "https://www.xm.com",
    },
    {
      "@type": "Thing",
      name: "Forex Deposit Bonus",
    },
    {
      "@type": "Thing",
      name: "XM End of Year Promotion",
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
    id: "promotion-details",
    label: "تفاصيل عرض XM الجديد",
  },
  {
    id: "bonus-calculation",
    label: "كيفية احتساب مكافأة الإيداع",
  },
  {
    id: "eligible-accounts",
    label: "حسابات XM المؤهلة للعرض",
  },
  {
    id: "how-to-claim",
    label: "كيفية الحصول على المكافأة",
  },
  {
    id: "withdrawal-conditions",
    label: "هل يمكن سحب بونص XM؟",
  },
  {
    id: "xm-review",
    label: "تقييم شركة XM وحسابات التداول",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصدر الرسمي",
  },
];

/* =========================================================
   SUPABASE — XM BROKER DATA
========================================================= */

type Broker = {
  id: number;

  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | null;

  real_account_url: string | null;
};

async function getXMBroker(): Promise<Broker | null> {

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "id,slug,name,name_en,logo,rating,real_account_url"
      )
      .eq("slug", "xm")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {

      console.error(
        "[XM Bonus Article] Broker:",
        error.message
      );

      return null;
    }

    return data as Broker | null;

  } catch (error) {

    console.error(
      "[XM Bonus Article] Request failed:",
      error
    );

    return null;

  }
}

/* =========================================================
   DATA HELPERS
========================================================= */

function safeExternalUrl(
  value?: string | null
) {

  if (!value) return null;

  try {

    const url = new URL(value);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.toString()
      : null;

  } catch {

    return null;

  }
}

function calculateBonus(
  deposit: number
): number {

  return Math.min(
    Math.max(deposit, 0) *
      (PROMOTION.percentage / 100),
    PROMOTION.maximumBonus
  );
}

function formatUSD(
  value: number
): string {

  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }
  ).format(value);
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
   PROMOTION STATUS
========================================================= */

function PromotionStatus({
  expired,
}: {
  expired: boolean;
}) {

  if (expired) {

    return (

      <aside className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">

        <AlertCircle
          size={23}
          className="mt-1 shrink-0 text-amber-600"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-amber-900">

            انتهت فترة العرض المعلنة

          </h3>

          <p className="!mb-0 mt-1.5 text-[12px] leading-7 text-amber-800 sm:text-[13px]">

            انتهت الفترة المعلنة للتسجيل ضمن
            عرض نهاية العام لشركة XM في
            4 يناير 2027. تم الاحتفاظ بهذه
            المقالة لأغراض التوثيق، ويمكن
            مراجعة الموقع الرسمي للشركة
            للتعرف على العروض المتاحة حالياً.

          </p>

        </div>

      </aside>

    );
  }

  return (

    <div className="!my-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">

      <span className="h-2 w-2 shrink-0 rounded-full bg-[#176ac8]" />

      <span className="text-[12px] font-black text-[#176ac8] sm:text-[13px]">

        ضمن الفترة المعلنة للعرض

      </span>

      <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 sm:text-[12px]">

        <Clock3 size={14} />

        حتى 4 يناير 2027

      </span>

    </div>

  );
}

/* =========================================================
   PROMOTION SUMMARY CARD
========================================================= */

function PromotionOverview({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const items = [
    {
      title: "بداية العرض",

      value: PROMOTION.startLabel,

      icon: CalendarDays,
    },
    {
      title: "نهاية فترة التسجيل",

      value: PROMOTION.endLabel,

      icon: CalendarDays,
    },
    {
      title: "العملاء المستهدفون",

      value: "العملاء الجدد المؤهلون",

      icon: Users,
    },
    {
      title: "نوع المكافأة",

      value: "مكافأة إيداع",

      icon: Wallet,
    },
  ];

  return (

    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <Link
  href={LINKS.broker}
  target="_blank"
  rel="noopener noreferrer"
  title="عرض تقييم شركة XM على بروكر العرب"
  aria-label="عرض تقييم شركة XM في تبويب جديد"
  className="group flex h-[58px] w-[95px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white !no-underline transition hover:bg-blue-50 hover:ring-2 hover:ring-blue-300 sm:h-[65px] sm:w-[115px]"
>

  {broker?.logo ? (

    <img
      src={broker.logo}
      alt="شعار شركة XM"
      className="!m-0 !h-[45px] !w-[85px] !max-w-none !rounded-none object-contain scale-[2] transition-transform duration-200 group-hover:scale-[2.15] sm:!w-[100px]"
    />

  ) : (

    <span className="text-[28px] font-black text-[#102747]">

      XM

    </span>

  )}

</Link>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[22px]">

            عرض XM لنهاية العام

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            XM End of Year Deposit Bonus

          </p>

        </div>

        <Gift
          size={30}
          className="hidden shrink-0 text-blue-200 sm:block"
        />

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

            <Percent size={23} />

          </div>

          <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            نسبة مكافأة الإيداع

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[36px] font-black leading-none text-[#176ac8] sm:text-[48px]"
          >

            100%

          </div>

        </div>

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

            <Gift size={23} />

          </div>

          <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            الحد الأقصى للمكافأة

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[36px] font-black leading-none text-[#176ac8] sm:text-[48px]"
          >

            $500

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-px border-y border-[#dce6ef] bg-slate-200">

        {items.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="flex items-center gap-2.5 bg-white p-3 sm:gap-3 sm:p-4"
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                <Icon size={19} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">

                  {item.title}

                </div>

                <div className="mt-0.5 text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">

                  {item.value}

                </div>

              </div>

            </div>

          );

        })}

      </div>

      <figcaption className="bg-[#f8fafc] px-4 py-3 text-[11px] leading-6 text-slate-500">

        {expired
          ? "بيانات العرض كما أعلنتها الشركة قبل انتهاء فترة التسجيل."
          : "يخضع العرض لشروط الأهلية والدولة والكيان القانوني ونوع الحساب. لا يمثل مبلغ المكافأة رصيداً نقدياً مضمون السحب."}

      </figcaption>

    </figure>

  );
}

/* =========================================================
   RESPONSIVE BONUS TABLE
========================================================= */

function BonusTable() {

  const deposits = [
    50,
    100,
    200,
    300,
    500,
    1000,
  ];

  return (

    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {[
                "مبلغ الإيداع",
                "قيمة المكافأة",
                "رصيد التداول النظري",
              ].map((header) => (

                <th
                  key={header}
                  scope="col"
                  className="break-words px-2 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
                >

                  {header}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {deposits.map((deposit) => {

              const bonus =
                calculateBonus(deposit);

              return (

                <tr
                  key={deposit}
                  className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
                >

                  <td className="px-2 py-3 !text-center font-bold tabular-nums text-[#102747] sm:px-4">

                    <bdi dir="ltr">

                      {formatUSD(deposit)}

                    </bdi>

                  </td>

                  <td className="px-2 py-3 !text-center font-black tabular-nums text-[#176ac8] sm:px-4">

                    <bdi dir="ltr">

                      +{formatUSD(bonus)}

                    </bdi>

                  </td>

                  <td className="px-2 py-3 !text-center font-black tabular-nums text-[#102747] sm:px-4">

                    <bdi dir="ltr">

                      {formatUSD(deposit + bonus)}

                    </bdi>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

      <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        أمثلة حسابية تفترض استيفاء شروط العرض.
        لا تشمل مكافأة الترحيب الإضافية، ولا
        تمثل إجمالي الأموال القابلة للسحب.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   BONUS CALCULATION EXAMPLE
========================================================= */

function BonusCalculationCard() {

  const deposit = 250;

  const bonus =
    calculateBonus(deposit);

  const total =
    deposit + bonus;

  return (

    <figure className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Calculator size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

            مثال على احتساب مكافأة XM

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            عند إيداع 250 دولاراً واستيفاء شروط العرض

          </p>

        </div>

      </div>

      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-5">

        {[
          {
            label: "الإيداع الشخصي",

            value: formatUSD(deposit),

            color: "text-[#102747]",
          },
          {
            label: "المكافأة النظرية",

            value: `+${formatUSD(bonus)}`,

            color: "text-[#176ac8]",
          },
          {
            label: "إجمالي رصيد التداول",

            value: formatUSD(total),

            color: "text-[#102747]",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >

            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">

              {item.label}

            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[23px] font-black leading-tight sm:text-[32px] ${item.color}`}
            >

              {item.value}

            </div>

          </div>

        ))}

      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">

        <div
          dir="ltr"
          className="flex h-4 overflow-hidden rounded-full bg-slate-200"
        >

          <div
            style={{
              width: `${(deposit / total) * 100}%`,
            }}
            className="bg-[#102747]"
          />

          <div
            style={{
              width: `${(bonus / total) * 100}%`,
            }}
            className="bg-[#176ac8]"
          />

        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

          <div className="flex items-center gap-1.5">

            <span className="h-3 w-3 rounded-sm bg-[#102747]" />

            <span className="text-[11px] font-bold text-slate-600">

              الأموال المودعة

            </span>

          </div>

          <div className="flex items-center gap-1.5">

            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

            <span className="text-[11px] font-bold text-slate-600">

              مكافأة التداول

            </span>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المكافأة قد تزيد الهامش المتاح للتداول،
        لكنها لا تمنع خسارة الأموال المودعة.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   ELIGIBILITY SUMMARY
========================================================= */

function EligibilityCard() {

  const confirmed = [
    "التسجيل كعميل جديد خلال الفترة المعلنة.",
    "استيفاء شروط الأهلية الخاصة بالحملة.",
    "توفر العرض لدى الكيان القانوني الذي يُفتح الحساب من خلاله.",
  ];

  return (

    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <ShieldCheck
          size={23}
          className="shrink-0 text-[#176ac8]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

          أهم شروط الأهلية المعلنة

        </h3>

      </div>

      <div className="divide-y divide-slate-100 px-4">

        {confirmed.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2.5 py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <span className="text-[12px] font-medium leading-7 text-slate-700 sm:text-[13px]">

              {item}

            </span>

          </div>

        ))}

      </div>

      <div className="flex items-start gap-2.5 border-t border-amber-200 bg-amber-50 p-4">

        <AlertCircle
          size={19}
          className="mt-1 shrink-0 text-amber-600"
        />

        <p className="!m-0 text-[11px] leading-7 text-amber-800 sm:text-[12px]">

          لا يشمل العرض الحسابات المسجلة لدى
          الكيان الأوروبي لشركة XM، وقد تكون
          بعض المناطق الأخرى مستثناة.
          تحقق من الأهلية والشروط الخاصة
          بدولتك قبل الإيداع.

        </p>

      </div>

    </div>

  );
}

const accountTypes = [
  {
    name: "Micro",

    href: "/brokers/xm/accounts/micro",

    description:
      "حساب يعتمد على أحجام عقود أصغر مقارنة بالعقود القياسية.",
  },
  {
    name: "Standard",

    href: "/brokers/xm/accounts/standard",

    description:
      "حساب تداول بمواصفات العقود القياسية.",
  },
  {
    name: "Ultra Low",

    href: "/brokers/xm/accounts/ultra-low",

    description:
      "حساب يركز على شروط تسعير وفروق أسعار مختلفة عن الحسابات التقليدية.",
  },
  {
    name: "Zero",

    href: "/brokers/xm/accounts/zero",

    description:
      "حساب يعتمد على نموذج تسعير قد يتضمن عمولات تداول منفصلة.",
  },
];

function XMAccountsCard({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const accountUrl = safeExternalUrl(
    broker?.real_account_url
  );

  return (

    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Layers3 size={23} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

            أنواع حسابات التداول لدى XM

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            اختر الحساب للاطلاع على مواصفاته ورسومه وشروط التداول.

          </p>

        </div>

      </div>

      {/* ACCOUNT CARDS */}

      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">

        {accountTypes.map((account) => (

          <Link
            key={account.name}
            href={account.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4 !no-underline transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm"
          >

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 shrink-0 rounded-full bg-[#176ac8]" />

              <h3
                dir="ltr"
                className="!m-0 flex-1 !text-right text-[16px] font-black text-[#102747] group-hover:text-[#176ac8] sm:text-[18px]"
              >

                {account.name}

              </h3>

              <ExternalLink
                size={17}
                className="shrink-0 text-slate-400 transition group-hover:text-[#176ac8]"
              />

            </div>

            <p className="!mb-0 mt-2 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

              {account.description}

            </p>

            <div className="mt-auto pt-3">

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">

                <span className="text-[11px] font-black text-[#176ac8] sm:text-[12px]">

                  تفاصيل الحساب

                </span>

                <ArrowLeft
                  size={16}
                  className="shrink-0 text-[#176ac8] transition-transform group-hover:-translate-x-1"
                />

              </div>

            </div>

          </Link>

        ))}

      </div>

      {/* ACTION BUTTONS */}

      <div
        className={`grid gap-2 px-3 pb-3 sm:px-4 sm:pb-4 ${
          accountUrl && !expired
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1"
        }`}
      >

        <Link
          href={LINKS.broker}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >

          عرض تقييم شركة XM

          <ArrowLeft size={15} />

        </Link>

        {accountUrl && !expired && (

          <a
            href={accountUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
          >

            فتح حساب لدى XM

            <ArrowLeft size={15} />

          </a>

        )}

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-white px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        أنواع الحسابات المعروضة ليست قائمة مؤكدة
        بالحسابات المؤهلة للمكافأة. تختلف الحسابات
        المتاحة وشروطها بحسب دولة العميل والكيان
        القانوني التابع للشركة. قد يحصل بروكر العرب
        على مقابل من روابط الإحالة التجارية.

      </div>

    </aside>

  );
}

/* =========================================================
   XM BROKER REVIEW CARD
========================================================= */

function XMBrokerCard({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const name =
    broker?.name_en ||
    broker?.name ||
    "XM";

  const rating =
    Number(broker?.rating);

  const ratingText =
    broker?.rating != null &&
    Number.isFinite(rating)
      ? rating.toFixed(2)
      : "—";

  const accountUrl =
    safeExternalUrl(
      broker?.real_account_url
    );

  return (

    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#d9e5f3] bg-white"
    >

      {/* CARD HEADER */}

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] px-4 py-3.5 sm:px-5">

        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">

          تقييم شركة XM على بروكر العرب

        </h3>

      </div>

      <div className="p-3.5 sm:p-5">

        {/* LOGO — COMPANY NAME — RATING */}

        <div className="flex min-w-0 items-center gap-3 sm:gap-5">

          <Link
            href={LINKS.broker}
            className="flex h-[70px] w-[85px] shrink-0 items-center justify-center overflow-hidden sm:h-[90px] sm:w-[180px]"
          >

            {broker?.logo ? (

              <img
                src={broker.logo}
                alt={`شعار شركة ${name}`}
                loading="lazy"
                className="!m-0 !block !h-[55px] !w-[90px] !max-w-full !rounded-none object-contain scale-[1.6] sm:!h-[80px] sm:!w-[160px]"
              />

            ) : (

              <span
                dir="ltr"
                className="text-[28px] font-black text-[#102747]"
              >

                {name}

              </span>

            )}

          </Link>

          {/* COMPANY NAME */}

          <div className="min-w-0 flex-1 border-r border-slate-200 pr-3 sm:pr-5">

            <Link
              href={LINKS.broker}
              className="block text-[17px] font-black leading-7 text-[#102747] !no-underline hover:text-[#176ac8] sm:text-[24px]"
            >

              شركة {name}

            </Link>

            <div className="mt-1 text-[10px] font-medium leading-6 text-slate-500 sm:text-[13px]">

              وسيط فوركس وعقود فروقات

            </div>

          </div>

          {/* BROKER RATING */}

          <div className="flex min-h-[85px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-3 text-center sm:min-h-[95px] sm:w-[130px]">

            <div className="text-[9px] font-bold text-slate-500 sm:text-[11px]">

              تقييم بروكر العرب

            </div>

            <div
              dir="ltr"
              className="mt-1.5 flex items-center justify-center gap-1 text-[25px] font-black leading-none text-[#176ac8] sm:text-[35px]"
            >

              {ratingText}

              <span className="text-[14px] text-amber-500 sm:text-[18px]">

                ★

              </span>

            </div>

            <div className="mt-1.5 text-[10px] font-bold text-slate-500">

              من 5

            </div>

          </div>

        </div>

        {/* COMPANY INFORMATION */}

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 sm:gap-3">

          {[
            {
              label: "سنة التأسيس",
              value: "2009",
            },
            {
              label: "منصات التداول",
              value: "MT4 / MT5",
            },
            {
              label: "الأدوات المالية",
              value: "1,400+",
            },
          ].map((item) => (

            <div
              key={item.label}
              className="min-w-0 rounded-lg bg-[#f5f8fc] px-2 py-3 text-center sm:py-3.5"
            >

              <div className="text-[9px] font-bold leading-5 text-slate-500 sm:text-[11px]">

                {item.label}

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]"
              >

                {item.value}

              </div>

            </div>

          ))}

        </div>

        {/* ACTION BUTTONS */}

        <div
          className={`mt-4 grid gap-2.5 ${
            accountUrl && !expired
              ? "grid-cols-2"
              : "grid-cols-1"
          }`}
        >

          <Link
            href={LINKS.broker}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
          >

            عرض تقييم XM

            <ArrowLeft size={15} />

          </Link>

          {accountUrl && !expired && (

            <a
              href={accountUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
            >

              فتح حساب

              <ArrowLeft size={15} />

            </a>

          )}

        </div>

      </div>

      {/* RISK AND AFFILIATE DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        فتح الحساب لا يضمن الحصول على المكافأة.
        تحقق من شروط الأهلية قبل الإيداع.
        قد يحصل بروكر العرب على مقابل من روابط الإحالة.
        ينطوي التداول بالرافعة المالية على مخاطر
        خسارة رأس المال.

      </div>

    </aside>

  );
}

/* =========================================================
   HOW TO CHECK PROMOTION ELIGIBILITY
========================================================= */

const registrationSteps = [
  {
    number: "01",

    title: "التحقق من توفر العرض",

    description:
      "راجع شروط حملة نهاية العام وتأكد من توفرها في دولة إقامتك.",
  },
  {
    number: "02",

    title: "التسجيل كعميل جديد",

    description:
      "يجب أن يتم التسجيل خلال الفترة المحددة في إعلان الشركة.",
  },
  {
    number: "03",

    title: "التحقق من الحساب والأهلية",

    description:
      "استكمل إجراءات التحقق المطلوبة وتأكد من أن حسابك مؤهل للمكافأة.",
  },
  {
    number: "04",

    title: "مراجعة شروط الإيداع والمكافأة",

    description:
      "تحقق من الحد الأدنى للإيداع وآلية إضافة المكافأة وشروط السحب قبل إيداع أي أموال.",
  },
];

function RegistrationSteps() {

  return (

    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f8fafc]">

      {registrationSteps.map((step, index) => (

        <div
          key={step.number}
          className={`flex items-start gap-3 p-4 ${
            index !== registrationSteps.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[14px] font-black text-[#176ac8]"
          >

            {step.number}

          </span>

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

              {step.title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

              {step.description}

            </p>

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
      "ما هو عرض بونص XM الجديد لعام 2026؟",

    answer:
      "أعلنت XM عن عرض مؤقت للعملاء الجدد المؤهلين يتضمن مكافأة إيداع بنسبة 100% تصل إلى 500 دولار، بالإضافة إلى إمكانية الاستفادة من مكافأة الترحيب المعتادة وفق شروط الأهلية.",
  },
  {
    question:
      "متى ينتهي عرض مكافأة إيداع XM؟",

    answer:
      "تمتد فترة التسجيل المعلنة للعرض من 1 ديسمبر 2026 إلى 4 يناير 2027. يجب الرجوع إلى الشركة لمعرفة الموعد الدقيق لانتهاء الحملة وأي مواعيد إضافية لاستيفاء شروطها.",
  },
  {
    question:
      "كم تبلغ مكافأة XM عند إيداع 500 دولار؟",

    answer:
      "وفق النسبة والحد الأقصى المعلنين، تبلغ المكافأة النظرية 500 دولار عند إيداع 500 دولار، ليصبح إجمالي الأموال المودعة والمكافأة 1000 دولار، بشرط استيفاء شروط العرض. لا يعني ذلك إمكانية سحب كامل المبلغ نقداً.",
  },
  {
    question:
      "هل يمكن سحب بونص XM مباشرة؟",

    answer:
      "تقدم مكافأة الإيداع لدعم الهامش المتاح للتداول، ولا ينبغي اعتبارها أموالاً نقدية قابلة للسحب مباشرة. تعتمد شروط السحب وإلغاء المكافأة على الأحكام الخاصة بالحملة والحساب المؤهل.",
  },
  {
    question:
      "هل عرض XM متاح لجميع الدول والحسابات؟",

    answer:
      "لا، يخضع العرض للقيود الجغرافية والكيان القانوني وشروط الأهلية. الحسابات التابعة للكيان الأوروبي مستثناة من العرض، كما قد توجد قيود إضافية في بعض المناطق وأنواع الحسابات.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function XMDepositBonusArticlePage() {

  const broker =
    await getXMBroker();

  const expired =
    isPromotionExpired();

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

            أعلنت شركة{" "}

            <InternalLink href={LINKS.broker}>

              XM

            </InternalLink>

            {" "}في 2 ديسمبر 2026 عن إطلاق
            عرض بمناسبة نهاية العام، يتضمن{" "}

            <Strong>

              مكافأة إيداع بنسبة 100% تصل إلى 500 دولار

            </Strong>

            {" "}للعملاء الجدد المؤهلين الذين
            يسجلون لدى الشركة خلال الفترة
            الممتدة من 1 ديسمبر 2026 إلى
            4 يناير 2027.

          </Paragraph>

          <Paragraph>

            وبحسب إعلان الشركة، تأتي المكافأة
            الجديدة بالإضافة إلى مكافأة
            الترحيب المعتادة، حيث يحصل
            العملاء المؤهلون على مكافأة
            الحملة أولاً، ثم مكافأة الترحيب
            وفق الشروط المعمول بها.

          </Paragraph>

        </>

      }

    >

      <PromotionStatus
        expired={expired}
      />

      {/* =====================================================
          PROMOTION DETAILS
      ====================================================== */}

      <ArticleSection
        id="promotion-details"
        eyebrow="أخبار وعروض XM"
        title="تفاصيل عرض مكافأة إيداع XM الجديد"
      >

        <Paragraph>

          يستهدف العرض العملاء الجدد
          المسجلين خلال فترة الحملة، ويمنح
          المؤهلين مكافأة تعادل 100% من
          الإيداع المؤهل، بحد أقصى يبلغ
          500 دولار أمريكي.

          وتستخدم المكافأة لدعم الهامش
          المتاح للتداول، وفق أحكام العرض.

        </Paragraph>

        <PromotionOverview
          broker={broker}
          expired={expired}
        />

        <Paragraph>

          وأوضحت الشركة أن العرض يأتي
          بالتزامن مع نشاط الأسواق المالية
          في نهاية العام، مشيرة إلى توفر
          أكثر من 1,400 أداة مالية عبر
          خدمات التداول التي تقدمها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          BONUS CALCULATION
      ====================================================== */}

      <ArticleSection
        id="bonus-calculation"
        eyebrow="احتساب البونص"
        title="كيف يتم احتساب مكافأة إيداع XM بنسبة 100%؟"
      >

        <Paragraph>

          عند استيفاء شروط الحملة، تعادل
          المكافأة قيمة الإيداع المؤهل
          حتى الوصول إلى الحد الأقصى
          البالغ 500 دولار.

          ويوضح الجدول التالي أمثلة حسابية
          على كيفية احتساب المكافأة.

        </Paragraph>

        <BonusTable />

        <BonusCalculationCard />

        <Note title="الفرق بين مكافأة التداول والأموال النقدية">

          زيادة رصيد التداول نتيجة إضافة
          المكافأة لا تعني زيادة المبلغ
          النقدي القابل للسحب بالقيمة نفسها.

          كما أن المكافأة لا توفر حماية
          مضمونة من خسارة رأس المال.

        </Note>

      </ArticleSection>

      {/* =====================================================
          ELIGIBLE ACCOUNTS
      ====================================================== */}

      <ArticleSection
        id="eligible-accounts"
        eyebrow="شروط العرض وحسابات التداول"
        title="ما هي حسابات XM المؤهلة لمكافأة الإيداع؟"
      >

        <Paragraph>

          تختلف أنواع حسابات XM والعروض
          المتاحة بحسب الدولة والكيان
          القانوني الذي يقدم خدمات التداول.

          ولم يحدد الإعلان العام للحملة
          قائمة تفصيلية بجميع أنواع
          الحسابات والدول المؤهلة.

        </Paragraph>

        <EligibilityCard />

        <XMAccountsCard
  broker={broker}
  expired={expired}
/>

        <Paragraph>

          قبل اختيار الحساب، يمكن مراجعة
          مواصفاته والسبريد والعمولات
          من خلال صفحة{" "}

          <InternalLink href={LINKS.broker}>

            تقييم شركة XM

          </InternalLink>

          {" "}أو استخدام أداة{" "}

          <InternalLink href={LINKS.compareAccounts}>

            مقارنة حسابات التداول

          </InternalLink>

          {" "}في بروكر العرب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          HOW TO CLAIM
      ====================================================== */}

      <ArticleSection
        id="how-to-claim"
        eyebrow="التسجيل والأهلية"
        title="كيفية الحصول على مكافأة إيداع XM"
      >

        {expired ? (

          <Paragraph>

            انتهت فترة التسجيل المعلنة لهذه
            الحملة. الخطوات التالية توضح
            آلية التحقق التي كانت مطلوبة
            خلال فترة العرض، ويمكن مراجعة
            موقع XM للتعرف على الحملات
            الجديدة وشروطها.

          </Paragraph>

        ) : (

          <Paragraph>

            يمكن للعملاء الجدد المهتمين
            بالعرض التحقق من توفر المكافأة
            وشروط الحصول عليها من خلال
            مراجعة الخطوات التالية قبل
            إيداع الأموال.

          </Paragraph>

        )}

        <RegistrationSteps />

      </ArticleSection>

      {/* =====================================================
          BONUS WITHDRAWAL CONDITIONS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-conditions"
        eyebrow="شروط السحب"
        title="هل يمكن سحب بونص XM البالغ 500 دولار؟"
      >

        <Paragraph>

          تهدف مكافأة الإيداع إلى توفير
          هامش إضافي للتداول، ولا ينبغي
          التعامل معها باعتبارها مبلغاً
          نقدياً يمكن سحبه مباشرة.

          وتختلف شروط سحب الأموال والأرباح
          وتأثير السحب على المكافأة
          بحسب الأحكام الخاصة بالحساب
          والحملة الترويجية.

        </Paragraph>

        <Paragraph>

          لذلك من المهم مراجعة شروط العرض
          المتعلقة بالنقاط التالية:

        </Paragraph>

        <ArticleList
          items={[
            "الحد الأدنى للإيداع المؤهل للمكافأة.",
            "أنواع الحسابات والدول المؤهلة.",
            "تأثير سحب الأموال على رصيد المكافأة.",
            "شروط سحب الأرباح وإلغاء المكافأة.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          XM REVIEW
      ====================================================== */}

      <ArticleSection
        id="xm-review"
        eyebrow="تقييم شركات الفوركس"
        title="نبذة عن شركة XM وتقييم بروكر العرب"
      >

        <Paragraph>

          تأسست XM عام 2009، وتقدم خدمات
          التداول عبر منصات MetaTrader 4
          وMetaTrader 5، بالإضافة إلى
          مجموعة من حسابات التداول
          والأدوات المالية.

          ويوفر بروكر العرب تقييماً للشركة
          يشمل التراخيص والرسوم والحسابات
          ومنصات التداول وطرق الإيداع
          والسحب.

        </Paragraph>

        <XMBrokerCard
          broker={broker}
          expired={expired}
        />

        <Paragraph>

          لا ينبغي أن تكون المكافآت
          الترويجية العامل الوحيد عند
          اختيار شركة تداول.

          تبقى التراخيص المالية والكيان
          القانوني وتكاليف التداول وحماية
          أموال العملاء من أهم المعايير
          التي يجب مراجعتها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول بونص XM الجديد"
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
          SINGLE OFFICIAL SOURCE
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصدر"
        title="المصدر الرسمي"
      >

        <div className="!my-4 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <a
            href={LINKS.officialPromotions}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 !no-underline"
          >

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8]">

              <ExternalLink size={18} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[12px] font-black leading-6 text-[#176ac8] group-hover:underline sm:text-[13px]">

                الموقع الرسمي لشركة XM

              </div>

              <div
                dir="ltr"
                className="mt-0.5 text-right text-[10px] text-slate-500 sm:text-[11px]"
              >

                xm.com/promotions

              </div>

            </div>

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </a>

        </div>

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

              {" "}المحتوى إخباري ومعلوماتي ولا
              يمثل توصية بالتداول أو فتح حساب.
              يخضع العرض لشروط الشركة والقيود
              التنظيمية والجغرافية، وقد تتغير
              شروطه أو ينتهي وفق أحكام الحملة.
              ينطوي التداول بالفوركس وعقود الفروقات
              باستخدام الرافعة المالية على مخاطر
              مرتفعة، وقد يخسر المتداول رأس المال
              المستثمر. قد يحصل بروكر العرب على
              مقابل من بعض روابط الإحالة التجارية.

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