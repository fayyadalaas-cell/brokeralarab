import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ExternalLink,
  Wallet,
  CreditCard,
  Landmark,
  Smartphone,
  Clock3,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  CircleDollarSign,
  Calculator,
  FileText,
  Headphones,
  Search,
  AlertTriangle,
  ArrowLeftRight,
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
   ARABIC ARTICLE — TRADING ACCOUNT WITHDRAWALS
========================================================= */

const SLUG =
  "how-to-withdraw-money-from-trading-account";

const HERO_IMAGE =
  "/articles/how-to-withdraw-money-from-trading-account.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "كيفية سحب الأموال من حساب التداول",

  seoTitle:
    "كيفية سحب الأموال من حساب التداول وحل مشكلات السحب",

  titleMain:
    "كيفية سحب الأموال",

  titleHighlight:
    "من حساب التداول",

  description:
    "تعرف على كيفية سحب الأموال والأرباح من حساب التداول، وطرق السحب المتاحة لدى شركات الفوركس، والرسوم ومدة المعالجة، وأسباب رفض طلبات السحب وكيفية التعامل معها.",

  subcategory:
    "أدلة التداول",

  articleType:
    "دليل الإيداع والسحب",

  breadcrumb:
    "سحب الأموال من حساب التداول",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-06",

  modified:
    "2026-12-06",

  heroAlt:
    "سحب الأموال والأرباح من حساب التداول لدى شركات الفوركس باستخدام وسائل الدفع الإلكترونية والتحويلات البنكية",

  heroCaption:
    "تختلف إجراءات سحب الأموال من حسابات التداول بحسب شركة الوساطة وطريقة الدفع وشروط الحساب.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  licenseSearch:
    "/licenses#license-search",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  learnTrading:
    "/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "Exness – القواعد العامة لسحب الأموال",

    url:
      "https://get.exness.help/hc/en-us/articles/19602193444124-General-withdrawal-rules",
  },
  {
    title:
      "Exness – كيفية سحب الأموال من حساب التداول",

    url:
      "https://get.exness.help/hc/en-us/articles/16380545437724-How-to-withdraw-from-a-trading-account",
  },
  {
    title:
      "Pepperstone – طرق وإجراءات سحب الأموال",

    url:
      "https://pepperstone.com/en/trading/withdrawals",
  },
  {
    title:
      "هيئة CFTC الأمريكية – تحذيرات ومخاطر تداول الفوركس",

    url:
      "https://www.cftc.gov/PressRoom/PressReleases/8566-22",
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

  hasTranslation: false,

  indexable: true,

  tags: [
    "سحب الأموال",
    "سحب أرباح التداول",
    "حسابات التداول",
    "شركات الفوركس",
    "طرق الدفع",
    "مشكلات السحب",
  ],

  keywords: [
    "كيفية سحب الأموال من حساب التداول",
    "كيفية سحب الأرباح من التداول",
    "طريقة سحب الأموال من الفوركس",
    "سحب الأموال من شركات التداول",
    "سحب الأموال من منصة التداول",
    "سحب الأرباح من الفوركس",
    "مدة سحب الأموال من حساب التداول",
    "أسباب رفض السحب من شركات التداول",
    "شركة التداول ترفض سحب الأموال",
    "رسوم سحب الأموال من الفوركس",
    "كيفية استرجاع الأموال من شركة التداول",
    "سحب الأموال من ميتاتريدر",
    "طرق سحب الأرباح من التداول",
    "الهامش المتاح للسحب",
    "شركات تداول وسحب الأموال",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Trading Account Withdrawals",
    },
    {
      "@type": "Thing",
      name: "Forex Brokers",
    },
    {
      "@type": "Thing",
      name: "Payment Methods",
    },
    {
      "@type": "Thing",
      name: "Trading Account Free Margin",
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
    id: "withdrawal-steps",
    label: "كيفية سحب الأموال من حساب التداول",
  },
  {
    id: "withdrawal-methods",
    label: "طرق سحب الأموال المتاحة",
  },
  {
    id: "withdrawal-time-fees",
    label: "مدة السحب والرسوم",
  },
  {
    id: "withdrawal-amount",
    label: "كم يمكنك سحبه من حساب التداول؟",
  },
  {
    id: "withdrawal-rejection",
    label: "أسباب رفض أو تأخر طلب السحب",
  },
  {
    id: "withdrawal-complaints",
    label: "ماذا تفعل إذا رفضت الشركة سحب أموالك؟",
  },
  {
    id: "choosing-broker",
    label: "اختيار شركة تداول وطرق السحب",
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
   SUPABASE — FEATURED BROKERS
========================================================= */

const FIRST_BROKER_GROUP = [
  "exness",
  "oneroyal",
  "xs",
];

const SECOND_BROKER_GROUP = [
  "ic-markets",
  "pepperstone",
  "equiti",
];

const ALL_BROKER_SLUGS = [
  ...FIRST_BROKER_GROUP,
  ...SECOND_BROKER_GROUP,
];

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getBrokers(): Promise<Broker[]> {

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", ALL_BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {

      console.error(
        "[Trading Withdrawals Article] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as Broker[];

  } catch (error) {

    console.error(
      "[Trading Withdrawals Article] Request failed:",
      error
    );

    return [];

  }
}

function selectBrokers(
  brokers: Broker[],
  slugs: string[]
): Broker[] {

  return slugs
    .map((slug) =>
      brokers.find(
        (broker) => broker.slug === slug
      )
    )
    .filter(
      (broker): broker is Broker =>
        Boolean(broker)
    );
}

/* =========================================================
   DATA HELPERS
========================================================= */

function safeExternalUrl(
  value?: string | null
): string | null {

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
   WITHDRAWAL STEPS
========================================================= */

const withdrawalSteps = [
  {
    title: "الدخول إلى منطقة العميل",

    description:
      "سجل الدخول إلى حسابك عبر الموقع أو التطبيق الرسمي لشركة التداول، وليس من خلال روابط مرسلة من جهات غير معروفة.",

    icon: Smartphone,
  },
  {
    title: "اختيار الحساب وقسم السحب",

    description:
      "انتقل إلى قسم سحب الأموال وحدد حساب التداول أو المحفظة التي ترغب في السحب منها.",

    icon: Wallet,
  },
  {
    title: "اختيار طريقة السحب",

    description:
      "اختر إحدى وسائل الدفع المتاحة والمؤهلة لحسابك، مع مراعاة قواعد إعادة الأموال إلى وسيلة الإيداع الأصلية.",

    icon: CreditCard,
  },
  {
    title: "تحديد مبلغ السحب",

    description:
      "أدخل المبلغ المطلوب وتحقق من الرصيد القابل للسحب والحدود والرسوم وسعر تحويل العملة، إن وجد.",

    icon: CircleDollarSign,
  },
  {
    title: "تأكيد طلب السحب",

    description:
      "راجع بيانات العملية وأكمل إجراءات التحقق الأمني التي تطلبها الشركة، ثم احتفظ برقم العملية.",

    icon: ShieldCheck,
  },
  {
    title: "متابعة وصول الأموال",

    description:
      "تابع حالة الطلب من سجل المعاملات وتحقق من وصول المبلغ إلى حسابك البنكي أو وسيلة الدفع المختارة.",

    icon: CheckCircle2,
  },
];

function WithdrawalSteps() {

  return (

    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Wallet size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            خطوات سحب الأموال من حساب التداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            من تسجيل الدخول إلى متابعة وصول المبلغ

          </p>

        </div>

      </div>

      <div className="divide-y divide-[#e5edf5]">

        {withdrawalSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f8fafc] sm:gap-4 sm:p-5"
            >

              <span
                dir="ltr"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[13px] font-black text-white sm:h-10 sm:w-10"
              >

                {String(index + 1).padStart(2, "0")}

              </span>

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
   PAYMENT METHODS
========================================================= */

const paymentMethods = [
  {
    title: "التحويل البنكي",

    english: "Bank Transfer",

    description:
      "تحويل الأموال إلى حساب بنكي باسم صاحب حساب التداول. قد تترتب عليه رسوم بنكية أو رسوم بنوك وسيطة.",

    condition:
      "يتطلب بيانات بنكية صحيحة ومطابقة لاسم العميل.",

    icon: Landmark,
  },
  {
    title: "البطاقات البنكية",

    english: "Debit / Credit Cards",

    description:
      "قد تستخدم الشركة البطاقة الأصلية لإعادة مبالغ الإيداع، بينما تتبع الأرباح قواعد سحب مختلفة.",

    condition:
      "تخضع العملية لشروط الوسيط وشبكة البطاقة والبنك.",

    icon: CreditCard,
  },
  {
    title: "المحافظ الإلكترونية",

    english: "E-Wallets",

    description:
      "تتيح بعض شركات التداول السحب إلى محافظ إلكترونية معتمدة، بحسب الدولة والكيان القانوني.",

    condition:
      "يجب أن تكون المحفظة مؤهلة ومسجلة باسم العميل.",

    icon: Wallet,
  },
  {
    title: "وسائل الدفع المحلية",

    english: "Local Payment Methods",

    description:
      "قد توفر بعض الشركات وسائل دفع محلية خاصة بدولة العميل، بما فيها خدمات التحويل والدفع الإلكتروني.",

    condition:
      "توفر الإيداع لا يعني بالضرورة توفر السحب بالطريقة نفسها.",

    icon: Smartphone,
  },
];

function PaymentMethods() {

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
            className="flex min-w-0 flex-col rounded-[14px] border border-[#dce6ef] bg-white p-4 sm:p-5"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                <Icon size={25} />

              </span>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

                  {item.title}

                </h3>

                <div className="mt-0.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">

                  {item.english}

                </div>

              </div>

            </div>

            <p className="!mb-0 mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </p>

            <div className="mt-auto pt-4">

              <div className="flex items-start gap-2 rounded-lg bg-[#f5f8fc] p-3">

                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-[#176ac8]"
                />

                <span className="text-[10px] font-medium leading-6 text-slate-600 sm:text-[11px]">

                  {item.condition}

                </span>

              </div>

            </div>

          </div>

        );

      })}

    </div>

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

      <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`break-words px-3 py-3 align-middle font-black leading-6 text-[#173c68] sm:px-5 sm:py-3.5 ${
                    index === 0
                      ? "!text-right"
                      : "!text-center"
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-3 py-3 align-middle leading-7 sm:px-5 sm:py-4 ${
                      cellIndex === 0
                        ? "!text-right font-bold text-[#102747]"
                        : "!text-center font-medium text-slate-600"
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
   WITHDRAWAL PROCESSING STAGES
========================================================= */

function WithdrawalTimeline() {

  const stages = [
    {
      title: "إرسال الطلب",
      description: "تقديم طلب السحب",
      icon: FileText,
    },
    {
      title: "المراجعة",
      description: "التحقق من العملية",
      icon: Search,
    },
    {
      title: "تنفيذ السحب",
      description: "إرسال الأموال",
      icon: ArrowLeftRight,
    },
    {
      title: "استلام الأموال",
      description: "وصول المبلغ إليك",
      icon: Wallet,
    },
  ];

  return (

    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <Clock3
          size={24}
          className="shrink-0 text-[#176ac8]"
        />

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[19px]">

          مراحل معالجة طلب السحب

        </h3>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {stages.map((stage, index) => {

          const Icon = stage.icon;

          return (

            <div
              key={stage.title}
              className="relative rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
            >

              <span
                dir="ltr"
                className="absolute right-2 top-2 text-[10px] font-black text-slate-400"
              >

                0{index + 1}

              </span>

              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

                <Icon size={23} />

              </div>

              <div className="mt-3 text-[12px] font-black text-[#102747] sm:text-[14px]">

                {stage.title}

              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

                {stage.description}

              </div>

            </div>

          );

        })}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        اكتمال معالجة الطلب لدى الوسيط لا يعني
        بالضرورة وصول الأموال إلى البنك أو وسيلة
        الدفع في اللحظة نفسها.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   WITHDRAWAL AMOUNT AND FREE MARGIN
========================================================= */

function AvailableWithdrawalExample() {

  const balance = 1000;

  const floatingProfitLoss = -100;

  const equity =
    balance + floatingProfitLoss;

  const usedMargin = 200;

  const freeMargin =
    Math.max(equity - usedMargin, 0);

  const metrics = [
    {
      label: "رصيد الحساب",

      english: "Balance",

      value: formatUSD(balance),

      color: "text-[#102747]",
    },
    {
      label: "الخسائر العائمة",

      english: "Floating P/L",

      value: formatUSD(floatingProfitLoss),

      color: "text-red-600",
    },
    {
      label: "حقوق الملكية",

      english: "Equity",

      value: formatUSD(equity),

      color: "text-[#102747]",
    },
    {
      label: "الهامش المستخدم",

      english: "Used Margin",

      value: formatUSD(usedMargin),

      color: "text-[#102747]",
    },
  ];

  return (

    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">

          <Calculator size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[21px]">

            مثال عملي على المبلغ المتاح للسحب

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            حساب تداول يحتوي على صفقات مفتوحة

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {metrics.map((item) => (

          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[12px]">

              {item.label}

            </div>

            <div className="text-[9px] font-medium text-slate-400 sm:text-[10px]">

              {item.english}

            </div>

            <div
              dir="ltr"
              className={`mt-3 text-[24px] font-black tabular-nums sm:text-[30px] ${item.color}`}
            >

              {item.value}

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] p-4 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

          <div className="text-[12px] font-bold text-slate-600">

            الهامش الحر النظري

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[38px] font-black leading-none text-[#176ac8] sm:text-[48px]"
          >

            {formatUSD(freeMargin)}

          </div>

          <div
            dir="ltr"
            className="mt-3 text-[12px] font-bold text-[#102747] sm:text-[15px]"
          >

            $900 - $200 = $700

          </div>

        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-4 overflow-hidden rounded-full bg-slate-200"
        >

          <div
            style={{
              width: `${(usedMargin / equity) * 100}%`,
            }}
            className="bg-amber-400"
          />

          <div
            style={{
              width: `${(freeMargin / equity) * 100}%`,
            }}
            className="bg-[#176ac8]"
          />

        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

            <span className="text-[11px] font-bold text-slate-600">

              الهامش الحر

            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-sm bg-amber-400" />

            <span className="text-[11px] font-bold text-slate-600">

              الهامش المستخدم

            </span>

          </div>

        </div>

      </div>

      <div className="flex items-start gap-2.5 border-t border-amber-200 bg-amber-50 px-4 py-3">

        <AlertCircle
          size={19}
          className="mt-1 shrink-0 text-amber-600"
        />

        <p className="!m-0 text-[11px] leading-7 text-amber-800 sm:text-[12px]">

          الهامش الحر ليس بالضرورة المبلغ الفعلي
          المسموح بسحبه. قد تفرض الشركة قيوداً إضافية،
          كما أن سحب الأموال مع وجود صفقات مفتوحة
          قد يزيد خطر الإغلاق الإجباري للصفقات.

          المثال حسابي توضيحي وليس توصية بسحب
          كامل الهامش الحر.

        </p>

      </div>

    </figure>

  );
}

/* =========================================================
   WITHDRAWAL PROBLEMS
========================================================= */

const withdrawalProblems = [
  {
    reason: "عدم اكتمال التحقق من الهوية",

    solution:
      "استكمل المستندات المطلوبة عبر القنوات الرسمية للشركة.",
  },
  {
    reason: "عدم كفاية الرصيد القابل للسحب",

    solution:
      "راجع الهامش الحر والرصيد المتاح وأثر الصفقات المفتوحة.",
  },
  {
    reason: "اختلاف اسم صاحب وسيلة الدفع",

    solution:
      "استخدم وسيلة دفع مؤهلة تتطابق بياناتها مع بيانات حسابك.",
  },
  {
    reason: "اختيار وسيلة سحب غير مؤهلة",

    solution:
      "تحقق من قواعد إعادة الإيداع والوسائل المتاحة لسحب الأرباح.",
  },
  {
    reason: "تجاوز الحد الأدنى أو الأقصى",

    solution:
      "راجع حدود العملية الخاصة بوسيلة السحب المختارة.",
  },
  {
    reason: "وجود مكافآت أو شروط ترويجية",

    solution:
      "راجع شروط العرض وتأثير السحب على المكافآت ورصيد الحساب.",
  },
  {
    reason: "تأخير البنك أو مزود الدفع",

    solution:
      "اطلب الرقم المرجعي للعملية وتابعها مع الوسيط ومزود الدفع.",
  },
];

function WithdrawalProblemsTable() {

  return (

    <DataTable
      headers={[
        "سبب رفض أو تأخر السحب",
        "الإجراء المناسب",
      ]}
      rows={withdrawalProblems.map((item) => [
        item.reason,
        item.solution,
      ])}
      caption="تختلف الأسباب والإجراءات بحسب سياسة الوسيط والكيان القانوني ووسيلة الدفع."
    />

  );
}

/* =========================================================
   WITHDRAWAL COMPLAINTS
========================================================= */

const complaintSteps = [
  {
    title: "توثيق عملية السحب",

    description:
      "احتفظ برقم الطلب والمبلغ وتاريخ تقديمه وإيصالات الإيداع والمراسلات مع الشركة.",

    icon: FileText,
  },
  {
    title: "التواصل مع قسم الدعم",

    description:
      "اطلب تفسيراً مكتوباً لسبب التأخير أو الرفض والمدة المتوقعة لمعالجة المشكلة.",

    icon: Headphones,
  },
  {
    title: "تقديم شكوى رسمية للشركة",

    description:
      "إذا لم تُحل المشكلة، استخدم إجراءات الشكاوى الرسمية المنصوص عليها في اتفاقية العميل.",

    icon: AlertCircle,
  },
  {
    title: "الرجوع إلى الجهة الرقابية",

    description:
      "حدد الكيان القانوني الذي فتح حسابك، وتحقق من الجهة الرقابية المختصة وآلية تقديم الشكاوى لديها.",

    icon: Landmark,
  },
];

function ComplaintSteps() {

  return (

    <div
      dir="rtl"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {complaintSteps.map((item, index) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="rounded-[14px] border border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon size={23} />

              </span>

              <h3 className="!m-0 min-w-0 flex-1 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                {item.title}

              </h3>

              <span
                dir="ltr"
                className="text-[12px] font-black text-slate-400"
              >

                0{index + 1}

              </span>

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
   FRAUD WARNING
========================================================= */

function FraudWarning() {

  const warningSigns = [
    "مطالبتك بإيداع مبلغ إضافي لفك الحجز عن أموالك.",
    "طلب تحويل ضريبة أو رسوم غير موثقة إلى حساب شخصي أو محفظة مجهولة.",
    "رفض متكرر للسحب دون تقديم تفسير مكتوب أو إجراء واضح للشكوى.",
    "طلب كلمة المرور أو رموز التحقق أو التحكم عن بعد بجهازك.",
  ];

  return (

    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[15px] border border-red-200 bg-red-50"
    >

      <div className="flex items-center gap-3 border-b border-red-200 p-4 sm:p-5">

        <AlertTriangle
          size={25}
          className="shrink-0 text-red-600"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-red-900 sm:text-[19px]">

            احذر من الاحتيال عند سحب الأرباح

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-red-700">

            بعض المطالبات المالية قد تكون مؤشرات على عملية احتيال.

          </p>

        </div>

      </div>

      <div className="divide-y divide-red-100 px-4 sm:px-5">

        {warningSigns.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2.5 py-3"
          >

            <AlertCircle
              size={17}
              className="mt-1 shrink-0 text-red-600"
            />

            <span className="text-[12px] leading-7 text-red-900 sm:text-[13px]">

              {item}

            </span>

          </div>

        ))}

      </div>

      <div className="border-t border-red-200 bg-white/60 px-4 py-3 sm:px-5">

        <p className="!m-0 text-[11px] font-medium leading-7 text-red-800 sm:text-[12px]">

          لا ترسل أموالاً إضافية لمجرد وعدك بالإفراج
          عن رصيدك. تحقق من هوية الشركة والجهة
          الرقابية، وتواصل مع البنك أو مزود الدفع
          سريعاً عند الاشتباه في الاحتيال.

          تجنب أيضاً الجهات التي تعدك باسترجاع
          الأموال مقابل رسوم مسبقة.

        </p>

      </div>

    </aside>

  );
}

/* =========================================================
   LICENSE VERIFICATION CARD
========================================================= */

function LicenseVerificationCard() {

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

            تعرف على الكيان القانوني للشركة والجهة
            الرقابية ورقم الترخيص، قبل إيداع الأموال
            أو تصعيد شكوى تتعلق بالسحب.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          كيفية التحقق من الترخيص

          <ArrowLeft size={16} />

        </Link>

        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
        >

          البحث عن ترخيص شركة تداول

          <Search size={16} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER SHOWCASE
   SHARED DESIGN FOR BOTH BROKER GROUPS
========================================================= */

function BrokerShowcase({
  brokers,
  title,
  description,
}: {
  brokers: Broker[];
  title: string;
  description: string;
}) {

  if (!brokers.length) {

    return null;

  }

  return (

    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <ArrowLeftRight size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            {title}

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

            {description}

          </p>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : "grid-cols-1"
        }`}
      >

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const reviewUrl =
            `/brokers/${broker.slug}`;

          const accountUrl =
            safeExternalUrl(
              broker.real_account_url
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
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
            >

              <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`عرض تقييم شركة ${name}`}
                  className="group flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[100px] lg:w-full lg:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] transition-transform duration-200 group-hover:scale-[1.7] lg:!h-[75px] lg:!w-[175px]"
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

                <div className="flex min-h-[65px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[24px] font-black leading-none text-[#176ac8]"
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

              <Link
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-3 block text-center text-[16px] font-black text-[#102747] !no-underline hover:text-[#176ac8]"
              >

                {name}

              </Link>

              <div className="mt-2 text-center text-[11px] leading-6 text-slate-500">

                مراجعة الرسوم والحسابات وطرق الدفع

              </div>

              <div
                className={`mt-auto grid gap-2 pt-4 ${
                  accountUrl
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                >

                  عرض التقييم

                </Link>

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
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

      <div className="grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          مقارنة شركات التداول

          <ArrowLeft size={15} />

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          مقارنة حسابات التداول

          <ArrowLeft size={15} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        الشركات المعروضة أمثلة للمقارنة وليست
        تصنيفاً لأسرع شركات التداول في السحب.
        تختلف وسائل الدفع والرسوم ومدد المعالجة
        بحسب الدولة والحساب والكيان القانوني.
        قد يحصل بروكر العرب على مقابل من روابط
        الإحالة التجارية.

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER SELECTION CHECKLIST
========================================================= */

const brokerChecklist = [
  {
    title: "الترخيص والكيان القانوني",

    description:
      "تحقق من الجهة التي ستتعاقد معها فعلياً، وليس من اسم المجموعة التجارية فقط.",

    icon: ShieldCheck,
  },
  {
    title: "وسائل الإيداع والسحب",

    description:
      "تأكد من توفر وسيلة مناسبة في دولتك، وإمكانية استخدامها لاسترداد الإيداعات أو سحب الأرباح.",

    icon: CreditCard,
  },
  {
    title: "مدة معالجة الطلبات",

    description:
      "راجع المدة المعلنة لكل وسيلة دفع، مع التمييز بين معالجة الوسيط ووصول الأموال.",

    icon: Clock3,
  },
  {
    title: "الرسوم وتحويل العملات",

    description:
      "تحقق من رسوم الشركة والبنك أو مزود الدفع وتكاليف تحويل العملة.",

    icon: CircleDollarSign,
  },
  {
    title: "خدمة العملاء والشكاوى",

    description:
      "تعرف على قنوات الدعم وإجراءات تقديم شكوى ومتابعة المعاملات المالية.",

    icon: Headphones,
  },
  {
    title: "شروط الحساب والمكافآت",

    description:
      "راجع أي شروط قد تؤثر على المبلغ المتاح للسحب أو على رصيد المكافآت.",

    icon: FileText,
  },
];

function BrokerSelectionChecklist() {

  return (

    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <CheckCircle2
          size={24}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

            قائمة التحقق قبل فتح حساب تداول

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            استخدم القائمة لمراجعة الشروط المالية قبل الإيداع.

          </p>

        </div>

      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-5">

        {brokerChecklist.map((item) => {

          const Icon = item.icon;

          return (

            <label
              key={item.title}
              className="flex cursor-pointer items-start gap-3 py-4"
            >

              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#176ac8]"
                aria-label={item.title}
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                  {item.title}

                </div>

                <div className="mt-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                  {item.description}

                </div>

              </div>

              <Icon
                size={22}
                className="mt-1 hidden shrink-0 text-[#176ac8] sm:block"
              />

            </label>

          );

        })}

      </div>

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
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "كيف أسحب الأموال من حساب التداول؟",

    answer:
      "سجل الدخول إلى منطقة العميل لدى شركة التداول، وانتقل إلى قسم السحب، وحدد الحساب ووسيلة الدفع والمبلغ المطلوب. بعد تأكيد العملية، تابع حالة الطلب حتى وصول الأموال إلى وسيلة الدفع المختارة.",
  },
  {
    question:
      "كم يستغرق سحب الأموال من حساب التداول؟",

    answer:
      "لا توجد مدة موحدة لدى جميع شركات التداول. تعتمد سرعة السحب على وسيلة الدفع وإجراءات التحقق وسياسة الوسيط والبنك أو مزود الدفع. وقد تختلف مدة معالجة الشركة عن المدة اللازمة لوصول الأموال فعلياً.",
  },
  {
    question:
      "هل يمكن سحب أرباح التداول في أي وقت؟",

    answer:
      "يمكن عادة تقديم طلب سحب الأرباح عندما تكون الأموال متاحة للسحب، وفق شروط الحساب والوسيط. وقد تتأثر الأهلية بالصفقات المفتوحة والهامش والمكافآت وحدود وسائل الدفع وإجراءات التحقق.",
  },
  {
    question:
      "هل يمكن سحب الأموال مباشرة من MT4 أو MT5؟",

    answer:
      "منصتا MetaTrader 4 وMetaTrader 5 مخصصتان أساساً للتداول. تتم إدارة السحب عادة عبر منطقة العميل أو تطبيق شركة الوساطة، وقد توفر بعض الشركات تكاملاً داخل المنصة يوجه العميل إلى خدمات الدفع الخاصة بها.",
  },
  {
    question:
      "هل يجب إغلاق جميع الصفقات قبل سحب الأموال؟",

    answer:
      "ليس بالضرورة. تسمح بعض الشركات بالسحب مع وجود صفقات مفتوحة ضمن حدود معينة. لكن السحب يقلل حقوق الملكية والهامش الحر، وقد يزيد خطر الإغلاق الإجباري إذا تحرك السوق ضد الصفقات.",
  },
  {
    question:
      "ماذا أفعل إذا رفضت شركة التداول سحب أموالي؟",

    answer:
      "اطلب سبب الرفض مكتوباً، واحتفظ برقم العملية والإيصالات والمراسلات، ثم استخدم إجراءات الشكاوى الرسمية لدى الوسيط. إذا لم تُحل المشكلة، تحقق من الجهة الرقابية المختصة بالكيان القانوني الذي تتعامل معه. عند الاشتباه في الاحتيال، تواصل أيضاً مع البنك أو مزود الدفع ولا ترسل أموالاً إضافية لفك الحجز عن رصيدك.",
  },
  {
    question:
      "هل تفرض شركات التداول رسوماً على سحب الأرباح؟",

    answer:
      "تختلف رسوم السحب بحسب الشركة ووسيلة الدفع ودولة العميل. حتى إذا لم يفرض الوسيط رسوم سحب، فقد يفرض البنك أو مزود الدفع رسوماً مستقلة، وقد تترتب تكاليف لتحويل العملات.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TradingAccountWithdrawalPage() {

  const brokers =
    await getBrokers();

  const firstGroup =
    selectBrokers(
      brokers,
      FIRST_BROKER_GROUP
    );

  const secondGroup =
    selectBrokers(
      brokers,
      SECOND_BROKER_GROUP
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

            يعد سحب الأموال والأرباح من حساب
            التداول من أهم العمليات التي يحتاج
            المتداول إلى فهمها قبل إيداع أمواله
            لدى أي شركة فوركس.

            ورغم أن إجراءات السحب أصبحت إلكترونية
            لدى معظم الوسطاء، فإن طرق السحب
            والرسوم ومدد المعالجة تختلف من شركة
            إلى أخرى.

          </Paragraph>

          <Paragraph>

            يوضح{" "}

            <Strong>بروكر العرب</Strong>

            {" "}في هذا الدليل كيفية سحب الأموال
            من حساب التداول، والعوامل التي تحدد
            المبلغ المتاح للسحب، وأسباب رفض
            الطلبات، والإجراءات التي يمكن اتخاذها
            عند مواجهة مشكلة مع شركة الوساطة.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          WITHDRAWAL STEPS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-steps"
        eyebrow="دليل الإيداع والسحب"
        title="كيفية سحب الأموال من حساب التداول خطوة بخطوة"
      >

        <Paragraph>

          تتم عملية سحب الأموال عادة من خلال
          منطقة العميل لدى شركة التداول، وليس
          من خلال شاشة تنفيذ صفقات الفوركس نفسها.

          وقد توفر الشركة أيضاً تطبيقاً خاصاً
          لإدارة الحسابات والإيداعات والسحوبات.

        </Paragraph>

        <WithdrawalSteps />

        <Note title="هل يمكن سحب الأموال من منصة ميتاتريدر؟">

          تستخدم منصات MT4 وMT5 بصورة أساسية
          لتنفيذ الصفقات وإدارة التداول.

          أما عمليات السحب فتتم عادة عبر الموقع
          أو التطبيق الرسمي للوسيط، أو من خلال
          خدمة دفع مدمجة يقدمها الوسيط داخل المنصة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          PAYMENT METHODS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-methods"
        eyebrow="وسائل الدفع"
        title="ما هي طرق سحب الأموال لدى شركات التداول؟"
      >

        <Paragraph>

          توفر شركات الفوركس مجموعة متنوعة
          من وسائل الدفع، إلا أن توفر كل وسيلة
          يعتمد على دولة إقامة العميل والكيان
          القانوني الذي يقدم خدمات التداول.

          ولا يعني توفر طريقة للإيداع أنها
          متاحة بالضرورة لسحب الأرباح.

        </Paragraph>

        <PaymentMethods />

        <SubHeading>

          هل يجب السحب باستخدام وسيلة الإيداع نفسها؟

        </SubHeading>

        <Paragraph>

          تطبق بعض شركات التداول قواعد تتطلب
          إعادة الأموال المودعة إلى وسيلة الدفع
          الأصلية، وفق إجراءات التحقق ومكافحة
          غسل الأموال.

          وقد يسمح الوسيط بسحب الأرباح أو المبالغ
          التي تتجاوز الإيداعات الأصلية عبر
          وسائل أخرى مؤهلة.

        </Paragraph>

        <Paragraph>

          لهذا السبب ينبغي مراجعة سياسة الإيداع
          والسحب الخاصة بالشركة، والتأكد من توفر
          وسيلة مناسبة قبل تمويل حساب التداول.

        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          title="تعرف على طرق الدفع لدى شركات التداول"
          description="استعرض تقييمات الشركات وتعرف على حساباتها ورسومها وسياسات الإيداع والسحب."
        />

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL TIME AND FEES
      ====================================================== */}

      <ArticleSection
        id="withdrawal-time-fees"
        eyebrow="مدة المعالجة وتكاليف السحب"
        title="كم يستغرق سحب الأموال من حساب التداول؟"
      >

        <Paragraph>

          تختلف مدة سحب الأموال بحسب طريقة
          الدفع وإجراءات المراجعة لدى الوسيط
          والبنك أو مزود الخدمة المالية.

          وقد تتم معالجة بعض الطلبات إلكترونياً
          بسرعة، بينما تحتاج عمليات أخرى إلى
          مراجعة إضافية أو عدة أيام عمل حتى
          تصل الأموال إلى العميل.

        </Paragraph>

        <WithdrawalTimeline />

        <DataTable
          headers={[
            "طريقة السحب",
            "العوامل المؤثرة في مدة وصول الأموال",
          ]}
          rows={[
            [
              "التحويل البنكي",
              "أيام العمل البنكية والبنوك الوسيطة والتحويلات الدولية.",
            ],
            [
              "البطاقات البنكية",
              "إجراءات الوسيط وشبكة البطاقة والبنك المصدر.",
            ],
            [
              "المحافظ الإلكترونية",
              "توفر الخدمة والتحقق من المعاملة وسياسة مزود الدفع.",
            ],
            [
              "وسائل الدفع المحلية",
              "قواعد شبكة الدفع المحلية والبنك والوسيط.",
            ],
          ]}
          caption="لا توجد مدة ثابتة لجميع الشركات. راجع الوقت المتوقع الظاهر في منطقة العميل قبل تقديم طلب السحب."
        />

        <SubHeading>

          هل توجد رسوم على سحب أرباح التداول؟

        </SubHeading>

        <Paragraph>

          قد تتيح بعض الشركات عمليات سحب
          دون رسوم مباشرة من جانبها، لكن
          ذلك لا يعني بالضرورة أن العملية
          مجانية بالكامل.

          فقد يفرض البنك أو مزود الدفع
          رسوماً خاصة، إضافة إلى تكاليف
          تحويل العملات عند اختلاف عملة
          حساب التداول عن عملة الاستلام.

        </Paragraph>

        <ArticleList
          items={[
            "رسوم السحب التي تفرضها شركة التداول، إن وجدت.",
            "رسوم البنك أو البنوك الوسيطة.",
            "عمولات مزود خدمة الدفع.",
            "تكاليف تحويل العملات.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          AVAILABLE WITHDRAWAL AMOUNT
      ====================================================== */}

      <ArticleSection
        id="withdrawal-amount"
        eyebrow="الرصيد والهامش الحر"
        title="كم يمكنك سحبه من حساب التداول؟"
      >

        <Paragraph>

          لا يكون رصيد حساب التداول الظاهر
          على المنصة مساوياً دائماً للمبلغ
          المتاح للسحب، خصوصاً عند وجود
          صفقات مفتوحة أو مكافآت تداول
          أو مبالغ تخضع لقيود معينة.

        </Paragraph>

        <Paragraph>

          يمثل الهامش الحر الفرق بين حقوق
          الملكية والهامش المستخدم للصفقات.

          وتستخدم بعض شركات الوساطة هذا
          المؤشر ضمن القواعد التي تحدد
          المبلغ المتاح للسحب.

        </Paragraph>

        <AvailableWithdrawalExample />

        <Note title="انتبه إلى الصفقات المفتوحة">

          قد يؤدي سحب الأموال أثناء وجود
          صفقات مفتوحة إلى انخفاض مستوى
          الهامش وزيادة احتمالية الإغلاق
          الإجباري للصفقات.

          تحقق من الرصيد القابل للسحب
          وتأثير العملية على حسابك قبل
          تأكيد الطلب.

        </Note>

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL REJECTION
      ====================================================== */}

      <ArticleSection
        id="withdrawal-rejection"
        eyebrow="مشكلات السحب"
        title="ما أسباب رفض أو تأخر سحب الأموال من حساب التداول؟"
      >

        <Paragraph>

          قد يحدث تأخير أو رفض لطلب السحب
          نتيجة إجراءات التحقق أو قيود
          الحساب أو بيانات الدفع غير الصحيحة.

          ولا يعني رفض عملية واحدة بالضرورة
          أن شركة التداول غير موثوقة،
          لكن من المهم معرفة السبب والحصول
          على توضيح من الشركة.

        </Paragraph>

        <WithdrawalProblemsTable />

        <SubHeading>

          ما الفرق بين الطلب المعلق والمرفوض والمكتمل؟

        </SubHeading>

        <DataTable
          headers={[
            "حالة طلب السحب",
            "ماذا تعني؟",
          ]}
          rows={[
            [
              <span
                key="pending"
                className="font-black text-amber-600"
              >
                قيد المعالجة – Pending
              </span>,
              "لم تكتمل معالجة الطلب لدى الوسيط أو مزود الدفع.",
            ],
            [
              <span
                key="rejected"
                className="font-black text-red-600"
              >
                مرفوض – Rejected
              </span>,
              "لم تنفذ العملية، ويجب معرفة سبب الرفض.",
            ],
            [
              <span
                key="completed"
                className="font-black text-emerald-600"
              >
                مكتمل – Completed
              </span>,
              "أكمل الوسيط معالجة العملية وفق نظامه، وقد يتبقى وقت لوصول الأموال.",
            ],
          ]}
          caption="قد تختلف تسميات حالات السحب ومعانيها التفصيلية من وسيط إلى آخر."
        />

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL COMPLAINTS AND FRAUD
      ====================================================== */}

      <ArticleSection
        id="withdrawal-complaints"
        eyebrow="حقوق المتداول والشكاوى"
        title="ماذا تفعل إذا رفضت شركة التداول سحب أموالك؟"
      >

        <Paragraph>

          إذا تجاوز طلب السحب المدة المعلنة
          أو تعرض للرفض دون تفسير واضح،
          فمن المهم توثيق المشكلة واستخدام
          قنوات التواصل الرسمية لدى الشركة.

          ويمكن تصعيد الشكوى وفق الإجراءات
          المتاحة للكيان القانوني الذي
          يقدم خدمات التداول.

        </Paragraph>

        <ComplaintSteps />

        <FraudWarning />

        <Paragraph>

          عند تقديم شكوى، لا يكفي الاعتماد
          على الاسم التجاري للوسيط.

          يجب تحديد الكيان القانوني الذي
          يتضمنه عقد فتح الحساب، والتحقق
          من صلاحية ترخيصه والجهة المختصة
          باستقبال الشكاوى.

          ولا يضمن تقديم الشكوى استرداد الأموال،
          إذ تختلف صلاحيات الجهات الرقابية
          وإجراءات تسوية النزاعات.

        </Paragraph>

        <LicenseVerificationCard />

      </ArticleSection>

      {/* =====================================================
          CHOOSING A FOREX BROKER
      ====================================================== */}

      <ArticleSection
        id="choosing-broker"
        eyebrow="مقارنة شركات الفوركس"
        title="كيف تختار شركة تداول توفر وسائل سحب مناسبة؟"
      >

        <Paragraph>

          ينبغي مراجعة شروط الإيداع والسحب
          قبل اختيار شركة التداول، بدلاً من
          اكتشاف القيود بعد تمويل الحساب.

          ولا يكفي الاعتماد على عبارة
          السحب الفوري في الإعلانات،
          لأن مدة وصول الأموال والرسوم
          قد تختلف بحسب وسيلة الدفع
          والكيان القانوني.

        </Paragraph>

        <BrokerSelectionChecklist />

        <BrokerShowcase
          brokers={secondGroup}
          title="شركات تداول يمكنك مقارنة شروطها المالية"
          description="راجع تقييمات الوسطاء والتراخيص والرسوم ووسائل الدفع قبل اختيار حساب التداول."
        />

        <Paragraph>

          يمكنك أيضاً الاطلاع على دليل{" "}

          <InternalLink href={LINKS.chooseBroker}>

            كيفية اختيار أفضل وسيط فوركس

          </InternalLink>

          {" "}للتعرف على معايير المقارنة
          الأساسية، أو استعراض{" "}

          <InternalLink href={LINKS.brokers}>

            تقييمات شركات التداول

          </InternalLink>

          {" "}في بروكر العرب.

        </Paragraph>

        <Note title="خلاصة بروكر العرب">

          اختيار وسيط مناسب لا يعتمد على
          سرعة السحب وحدها.

          من المهم مراعاة الترخيص والكيان
          القانوني وتكاليف التداول وشروط
          الإيداع والسحب ومدى وضوح الإجراءات
          المتعلقة بأموال العملاء.

          تحقق من هذه المعلومات قبل إيداع
          أموالك، ولا تعتبر التقييم المرتفع
          ضماناً لعدم مواجهة مشكلات مستقبلية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول سحب الأموال من حساب التداول"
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
        eyebrow="المراجع"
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

              {" "}المحتوى لأغراض تعليمية
              ومعلوماتية ولا يمثل توصية
              بالتداول أو فتح حساب.

              تختلف شروط الإيداع والسحب
              والرسوم ومدد المعالجة بحسب
              الوسيط والكيان القانوني
              ودولة العميل ووسيلة الدفع.

              ينطوي تداول الفوركس وعقود
              الفروقات باستخدام الرافعة
              المالية على مخاطر مرتفعة،
              وقد يخسر المتداول رأس المال
              المستثمر.

              قد يحصل بروكر العرب على
              مقابل من بعض روابط الإحالة
              التجارية.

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