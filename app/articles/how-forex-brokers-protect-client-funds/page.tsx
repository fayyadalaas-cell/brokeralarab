import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Landmark,
  Wallet,
  Building2,
  LockKeyhole,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ArrowDown,
  ExternalLink,
  CreditCard,
  FileText,
  Search,
  Star,
  Info,
  CircleDollarSign,
  BookOpen,
  Layers3,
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
   HOW FOREX BROKERS PROTECT CLIENT FUNDS
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "how-forex-brokers-protect-client-funds";

const HERO_IMAGE =
  "/articles/how-forex-brokers-protect-client-funds.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const ARTICLE = {
  title:
    "كيف تحمي شركات التداول أموال العملاء؟",

  seoTitle:
    "كيف تحمي شركات التداول أموال العملاء؟",

  shortTitle:
    "حماية أموال العملاء لدى شركات التداول",

  titleMain:
    "كيف تحمي شركات التداول",

  titleHighlight:
    "أموال العملاء؟",

  description:
    "تعرف على كيفية حماية شركات الفوركس لأموال العملاء، وفصل الأموال، والحماية من الرصيد السلبي، وصناديق تعويض المستثمرين، ومصير أموالك عند إفلاس الوسيط.",

  subcategory: CATEGORY,

  articleType:
    "دليل حماية أموال المتداولين",

  breadcrumb:
    "حماية أموال العملاء",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "حماية أموال المتداولين لدى شركات الفوركس وفصل أموال العملاء والحماية المالية والرقابة التنظيمية",

  heroCaption:
    "تعتمد حماية أموال العملاء لدى شركات التداول على مجموعة من الإجراءات المالية والتنظيمية والتقنية التي تختلف باختلاف الكيان القانوني والجهة الرقابية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  licenses: "/licenses",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestBrokers: "/best-brokers",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  complaint:
    "/articles/how-to-file-forex-broker-complaint",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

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
    "حماية أموال العملاء",
    "شركات التداول",
    "شركات الفوركس",
    "حماية المستثمرين",
    "فصل أموال العملاء",
    "الحماية من الرصيد السلبي",
  ],

  keywords: [
    "كيف تحمي شركات التداول أموال العملاء",
    "حماية أموال العملاء في الفوركس",
    "حماية أموال المتداولين",
    "فصل أموال العملاء",
    "الحسابات المصرفية المنفصلة",
    "الحماية من الرصيد السلبي",
    "صندوق تعويض المستثمرين",
    "ماذا يحدث عند إفلاس شركة التداول",
    "هل أموال التداول آمنة",
    "حماية المستثمرين في الفوركس",
    "تأمين أموال العملاء",
    "أمان شركات التداول",
    "شركات الفوركس المرخصة",
    "Segregated Accounts",
    "Negative Balance Protection",
    "Investor Compensation Fund",
    "Client Funds Protection",
  ],

  about: [
    {
      "@type": "Thing",
      name: "حماية أموال العملاء",
    },
    {
      "@type": "Thing",
      name: "فصل أموال العملاء",
    },
    {
      "@type": "Thing",
      name: "الحماية من الرصيد السلبي",
    },
    {
      "@type": "Thing",
      name: "صناديق تعويض المستثمرين",
    },
    {
      "@type": "Thing",
      name: "الرقابة المالية على شركات الفوركس",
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
    id: "client-funds-protection",
    label: "كيف تحمي شركات التداول أموال العملاء؟",
  },
  {
    id: "segregated-client-funds",
    label: "فصل أموال العملاء عن أموال الشركة",
  },
  {
    id: "negative-balance-protection",
    label: "الحماية من الرصيد السلبي",
  },
  {
    id: "investor-compensation",
    label: "صناديق تعويض المستثمرين",
  },
  {
    id: "financial-regulation",
    label: "دور الهيئات الرقابية في حماية الأموال",
  },
  {
    id: "payment-account-security",
    label: "حماية الإيداع والسحب وحسابات التداول",
  },
  {
    id: "broker-bankruptcy",
    label: "ماذا يحدث لأموالك إذا أفلست شركة التداول؟",
  },
  {
    id: "broker-protection-comparison",
    label: "آليات حماية الأموال لدى شركات تداول مختارة",
  },
  {
    id: "check-your-funds-protection",
    label: "كيف تتأكد من حماية أموالك قبل الإيداع؟",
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

    features: [
      "فصل أموال العملاء",
      "الحماية من الرصيد السلبي",
    ],

    description:
      "تعلن إكسنس عن فصل أموال العملاء عن أموالها التشغيلية، وإجراء مراجعات دورية للأرصدة، وتطبيق سياسة الحماية من الرصيد السلبي وفق شروط الحساب والكيان القانوني.",
  },
  {
    name: "آي سي ماركتس",
    nameEn: "IC Markets",
    aliases: [
      "icmarkets",
      "ic-markets",
      "ic-markets-global",
    ],

    features: [
      "حسابات منفصلة",
      "حماية تختلف حسب الكيان",
    ],

    description:
      "تنص اتفاقيات عدد من كيانات IC Markets على الاحتفاظ بأموال العملاء في حسابات منفصلة، بينما تختلف شروط الحماية من الرصيد السلبي والتعويض باختلاف الكيان وتصنيف العميل.",
  },
  {
    name: "إكس إس",
    nameEn: "XS",
    aliases: [
      "xs",
      "xs-com",
      "xs-group",
    ],

    features: [
      "فصل أموال العملاء",
      "برنامج تأمين وفق الشروط",
    ],

    description:
      "تعلن XS عن فصل أموال العملاء وبرنامج تأمين إضافي للمسؤولية المدنية يخضع لشروط التغطية والاستثناءات، ولا يمثل ضماناً لاسترداد كامل رصيد التداول.",
  },
];

/* =========================================================
   BROKER TYPES AND DATA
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
  features: string[];
  description: string;
};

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
        "Client funds AR broker query:",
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

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn ===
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
        features: item.features,
        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Client funds AR broker data:",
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
   COMPACT RESPONSIVE TABLE
========================================================= */

type TableRow = {
  label: string;
  values: [ReactNode, ReactNode];
};

function CompactTable({
  headers,
  rows,
}: {
  headers: [string, string, string];
  rows: TableRow[];
}) {
  return (
    <div
      dir="rtl"
      className="w-full overflow-hidden"
    >
      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[35%]" />
          <col className="w-[35%]" />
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
                className="break-words border-b border-slate-100 px-1.5 py-3 text-right text-[10px] font-black leading-5 text-[#102747] sm:px-3 sm:text-[13px]"
              >
                {row.label}
              </th>

              {row.values.map((value, i) => (
                <td
                  key={i}
                  className="break-words border-b border-slate-100 px-1.5 py-3 text-center text-[10px] leading-5 text-slate-600 sm:px-3 sm:text-[12px] sm:leading-6"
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
   FUND PROTECTION FEATURES
========================================================= */

const protectionFeatures = [
  {
    title: "فصل الأموال",
    description:
      "فصل أموال المتداولين عن الأموال التشغيلية للشركة.",
    icon: Landmark,
  },
  {
    title: "حماية الرصيد السلبي",
    description:
      "الحد من المديونية الناتجة عن خسائر التداول وفق الشروط.",
    icon: ShieldCheck,
  },
  {
    title: "الرقابة المالية",
    description:
      "متطلبات مالية ومراجعات والتزامات تنظيمية.",
    icon: Scale,
  },
  {
    title: "تعويض المستثمرين",
    description:
      "تغطية بعض المطالبات المؤهلة عند تعثر الوسيط.",
    icon: Wallet,
  },
  {
    title: "أمان المدفوعات",
    description:
      "التحقق من الهوية وتأمين الإيداع والسحب.",
    icon: CreditCard,
  },
  {
    title: "حماية الحساب",
    description:
      "تأمين بيانات الدخول والتحقق من العمليات.",
    icon: LockKeyhole,
  },
];

function ProtectionFeatures() {
  return (
    <Panel
      title="أهم آليات حماية أموال المتداولين"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-2.5 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {protectionFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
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
   SEGREGATED FUNDS DIAGRAM
========================================================= */

function SegregatedFundsDiagram() {
  return (
    <Panel
      title="كيف يعمل فصل أموال العملاء؟"
      icon={<Layers3 size={25} />}
      footer="قد تضم الحسابات المنفصلة أموال عدة عملاء، مع الاحتفاظ بسجلات محاسبية تحدد مستحقات كل عميل."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-5">
        <div className="mx-auto flex max-w-[290px] items-center justify-center gap-2 rounded-xl bg-[#102747] px-3 py-3 text-center text-[12px] font-black !text-white sm:text-[14px]">
          <Building2 size={22} />

          شركة التداول
        </div>

        <div className="flex h-9 items-center justify-center text-[#176ac8]">
          <ArrowDown size={25} />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center sm:p-5">
            <ShieldCheck
              size={29}
              className="mx-auto text-[#14876b] sm:h-9 sm:w-9"
            />

            <div className="mt-2 text-[12px] font-black leading-5 text-[#14876b] sm:text-[15px]">
              أموال العملاء
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              الإيداعات والأرصدة المستحقة
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-5">
            <Building2
              size={29}
              className="mx-auto text-[#176ac8] sm:h-9 sm:w-9"
            />

            <div className="mt-2 text-[12px] font-black leading-5 text-[#176ac8] sm:text-[15px]">
              أموال الشركة
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              رأس المال والنفقات التشغيلية
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   NEGATIVE BALANCE EXAMPLE
========================================================= */

function NegativeBalanceExample() {
  return (
    <Panel
      title="مثال على الحماية من الرصيد السلبي"
      icon={<ShieldCheck size={25} />}
      footer="مثال افتراضي لحساب مؤهل للحماية. النتيجة الفعلية تخضع لاتفاقية الحساب والقواعد التنظيمية المطبقة."
    >
      <div className="grid grid-cols-3 gap-2 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {[
          {
            label: "رصيد الحساب",
            value: "$500",
            color: "text-[#176ac8]",
          },
          {
            label: "خسارة التداول",
            value: "-$650",
            color: "text-red-600",
          },
          {
            label: "الرصيد السلبي",
            value: "-$150",
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[20px] font-black sm:text-[32px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <CompactTable
        headers={[
          "النتيجة",
          "مع الحماية",
          "دون الحماية",
        ]}
        rows={[
          {
            label: "خسارة رأس المال",
            values: [
              "$500",
              "$500",
            ],
          },
          {
            label: "الدين الإضافي",
            values: [
              <b
                key="protected"
                dir="ltr"
                className="text-[#14876b]"
              >
                $0
              </b>,
              <b
                key="unprotected"
                dir="ltr"
                className="text-red-600"
              >
                $150
              </b>,
            ],
          },
          {
            label: "الرصيد النهائي",
            values: [
              <b
                key="zero"
                dir="ltr"
                className="text-[#14876b]"
              >
                $0
              </b>,
              <b
                key="negative"
                dir="ltr"
                className="text-red-600"
              >
                -$150
              </b>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   COMPENSATION EXAMPLE
========================================================= */

function CompensationExample() {
  return (
    <Panel
      title="مثال على صندوق تعويض المستثمرين"
      icon={<Landmark size={25} />}
      footer="مثال مبسط للنظام البريطاني FSCS، يفترض وجود مطالبة مؤهلة بالكامل وعدم وجود مبالغ مستردة من مصادر أخرى."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="https://flagcdn.com/w80/gb.png"
              alt="علم المملكة المتحدة"
              width={40}
              height={30}
              loading="lazy"
              className="h-7 w-10 shrink-0 rounded object-cover sm:h-9 sm:w-12"
            />

            <div>
              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                المملكة المتحدة
              </div>

              <div
                dir="ltr"
                className="text-[11px] text-slate-500"
              >
                FSCS
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-[9px] text-slate-500 sm:text-[11px]">
              الحد الأقصى للمطالبة المؤهلة
            </div>

            <div
              dir="ltr"
              className="text-[22px] font-black text-[#14876b] sm:text-[30px]"
            >
              £85,000
            </div>
          </div>
        </div>
      </div>

      <CompactTable
        headers={[
          "المطالبة المؤهلة",
          "الحد المحتمل للتعويض",
          "المبلغ غير المغطى",
        ]}
        rows={[
          {
            label: "£20,000",
            values: ["£20,000", "£0"],
          },
          {
            label: "£60,000",
            values: ["£60,000", "£0"],
          },
          {
            label: "£100,000",
            values: [
              <b
                key="covered"
                className="text-[#14876b]"
              >
                £85,000
              </b>,
              <b
                key="uncovered"
                className="text-red-600"
              >
                £15,000
              </b>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   PAYMENT AND ACCOUNT SECURITY
========================================================= */

const securityFeatures = [
  {
    title: "التحقق من الهوية",
    description:
      "مطابقة بيانات العميل والحد من انتحال الهوية.",
    icon: FileText,
  },
  {
    title: "المصادقة الثنائية",
    description:
      "طبقة إضافية لحماية تسجيل الدخول والعمليات.",
    icon: LockKeyhole,
  },
  {
    title: "ضوابط السحب",
    description:
      "التحقق من المستفيد وملكية وسيلة الدفع.",
    icon: Wallet,
  },
  {
    title: "تشفير البيانات",
    description:
      "حماية البيانات الحساسة أثناء نقلها ومعالجتها.",
    icon: ShieldCheck,
  },
];

function PaymentSecurityGrid() {
  return (
    <Panel
      title="أبرز إجراءات تأمين الحسابات والمدفوعات"
      icon={<LockKeyhole size={24} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {securityFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   BANKRUPTCY SCENARIOS
========================================================= */

function BankruptcyScenarios() {
  return (
    <Panel
      title="مصير الأموال في حالات تعثر الوسيط"
      icon={<Building2 size={25} />}
      footer="يتوقف ترتيب الحقوق والاسترداد على القانون المطبق، وطبيعة الأصول المحتفظ بها، وتوفر الأموال، وإجراءات التصفية."
    >
      <CompactTable
        headers={[
          "حالة الوسيط",
          "الحماية المحتملة",
          "المخاطر المتبقية",
        ]}
        rows={[
          {
            label: "أموال منفصلة",
            values: [
              "إمكانية استرداد المستحقات",
              "تأخير أو عجز في الأموال",
            ],
          },
          {
            label: "صندوق تعويض",
            values: [
              "تعويض المطالبات المؤهلة",
              "حدود وشروط التغطية",
            ],
          },
          {
            label: "تأمين إضافي",
            values: [
              "تغطية أخطار محددة",
              "استثناءات وثيقة التأمين",
            ],
          },
          {
            label: "وسيط غير مرخص",
            values: [
              "حماية تنظيمية محدودة",
              "صعوبة استرداد الأموال",
            ],
          },
        ]}
      />
    </Panel>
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
          className="block h-full w-full max-w-[210px] object-contain"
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
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-4">
        <InternalLink href={LINKS.brokers}>
          استعرض تقييمات شركات التداول وشروط الحماية
        </InternalLink>
      </div>
    );
  }

  return (
    <Panel
      title="حماية الأموال لدى شركات تداول مختارة"
      icon={<ShieldCheck size={25} />}
      footer="اختيار هذه الشركات يتضمن اعتبارات تجارية. قد يحصل بروكر العرب على مقابل عن بعض الإحالات. تختلف الحماية حسب الكيان القانوني ونوع الحساب، ولا يضمن ظهور الشركة هنا سلامة الأموال أو نتائج التداول."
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

            <div className="mt-3 space-y-1.5">
              {broker.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold leading-5 text-[#14876b]"
                >
                  <CheckCircle2
                    size={15}
                    className="shrink-0"
                  />

                  {feature}
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-1.5 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
              >
                التقييم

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
   BEFORE DEPOSIT CHECKLIST
========================================================= */

const checklist = [
  {
    title: "تحديد الكيان القانوني",
    description:
      "اقرأ اسم الشركة القانوني في اتفاقية فتح الحساب.",
  },
  {
    title: "التحقق من الترخيص",
    description:
      "طابق اسم الكيان ورقم الترخيص مع السجل الرقابي.",
  },
  {
    title: "مراجعة سياسة فصل الأموال",
    description:
      "تحقق من طريقة الاحتفاظ بأموال العملاء واستخدامها.",
  },
  {
    title: "الحماية من الرصيد السلبي",
    description:
      "تأكد من أهليتك للحماية ونطاقها والاستثناءات.",
  },
  {
    title: "التعويض والتأمين",
    description:
      "تحقق من وجود تغطية تشمل كيانك ونوع حسابك.",
  },
  {
    title: "شروط السحب",
    description:
      "راجع وسائل الدفع والرسوم والقيود ومتطلبات التحقق.",
  },
];

function BeforeDepositChecklist() {
  return (
    <Panel
      title="قائمة التحقق قبل إيداع الأموال"
      icon={<Search size={24} />}
    >
      <div className="divide-y divide-slate-100 px-3 sm:px-4">
        {checklist.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-2.5 py-3 sm:gap-3 sm:py-4"
          >
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   REGULATION CTA
========================================================= */

function RegulationCTA() {
  return (
    <div className="!my-5 rounded-2xl bg-[#102747] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <ShieldCheck
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[14px] font-black leading-6 !text-white sm:text-[17px]">
          تحقق من ترخيص شركة التداول
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
        استعرض الجهات الرقابية وبيانات تراخيص
        شركات الفوركس، ثم تحقق من الترخيص
        والكيان القانوني لدى الجهة المختصة.
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.licenses}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          تراخيص الشركات

          <ArrowLeft
            size={14}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.verifyLicense}
          className="!flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/10 sm:text-[13px]"
        >
          كيفية التحقق
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "كيف تختار أفضل وسيط فوركس؟",
      href: LINKS.chooseBroker,
      icon: Building2,
    },
    {
      title:
        "كيف تعرف شركة التداول النصابة؟",
      href: LINKS.scamBrokers,
      icon: ShieldAlert,
    },
    {
      title:
        "مخاطر التداول بالرافعة المالية العالية",
      href: LINKS.leverageRisk,
      icon: AlertTriangle,
    },
    {
      title:
        "كيفية تقديم شكوى ضد شركة تداول",
      href: LINKS.complaint,
      icon: Scale,
    },
  ];

  return (
    <Panel
      title="أدلة تساعدك على حماية أموالك"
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
   OFFICIAL SOURCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "هيئة السلوك المالي البريطانية – FCA",

      description:
        "القواعد التنظيمية المتعلقة بفصل أموال العملاء عن أموال الشركات المالية.",

      url:
        "https://handbook.fca.org.uk/handbook/cass7/cass7s20",
    },
    {
      name:
        "نظام تعويض الخدمات المالية البريطاني – FSCS",

      description:
        "شروط وحدود التعويض المطبقة على مطالبات الاستثمار المؤهلة.",

      url:
        "https://www.fscs.org.uk/what-we-cover/investments/",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        المصادر التنظيمية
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
      "هل أموالي آمنة لدى شركات التداول المرخصة؟",

    answer:
      "توفر التراخيص المالية إطاراً رقابياً قد يساعد على حماية أموال العملاء، لكنها لا تضمن سلامة الأموال بشكل مطلق. ويختلف مستوى الحماية حسب الجهة الرقابية والكيان القانوني ونوع الحساب والالتزام الفعلي بالقواعد التنظيمية.",
  },
  {
    question:
      "ما المقصود بفصل أموال العملاء؟",

    answer:
      "هو الاحتفاظ بأموال العملاء بصورة منفصلة عن الأموال الخاصة بالشركة، وفق القواعد التنظيمية واتفاقيات الحسابات. ويهدف هذا الإجراء إلى الحد من مخاطر استخدام أموال العملاء في تمويل أعمال الشركة والتزاماتها التشغيلية.",
  },
  {
    question:
      "هل يمكن أن أخسر أكثر من المبلغ المودع في حساب التداول؟",

    answer:
      "نعم، يمكن أن يحدث ذلك عندما لا تكون الحماية من الرصيد السلبي مطبقة أو لا تشمل الحساب المعني، خصوصاً خلال التحركات السعرية الحادة. أما الحسابات المؤهلة للحماية فقد تتم تسوية رصيدها السلبي وفق نطاق الحماية والشروط المطبقة.",
  },
  {
    question:
      "ماذا يحدث لأموالي إذا أفلست شركة الفوركس؟",

    answer:
      "يعتمد مصير الأموال على طريقة الاحتفاظ بها والقانون الذي يخضع له الوسيط ووجود أموال كافية وصناديق تعويض أو تأمين ينطبق على المطالبة. وقد تستغرق إجراءات استرداد الأموال وقتاً، ولا يضمن فصل الأموال الحصول على كامل الرصيد.",
  },
  {
    question:
      "هل يعوض صندوق حماية المستثمرين خسائر التداول؟",

    answer:
      "لا تعوض صناديق حماية المستثمرين عادة الخسائر الناتجة عن تحركات الأسواق أو القرارات الاستثمارية غير الناجحة، وإنما تستهدف مطالبات مؤهلة محددة، مثل عدم قدرة مؤسسة مالية مشمولة بالنظام على إعادة أموال أو أصول مستحقة للعملاء.",
  },
  {
    question:
      "هل جميع عملاء شركة التداول يحصلون على الحماية نفسها؟",

    answer:
      "لا. قد تعمل الشركة تحت عدة كيانات قانونية وتراخيص مختلفة، ولذلك يمكن أن تختلف الحماية المتاحة لعملائها حسب بلد الإقامة والكيان المتعاقد ونوع الحساب وتصنيف العميل.",
  },
  {
    question:
      "كيف أعرف ما إذا كانت أموالي مشمولة بالتأمين؟",

    answer:
      "اطلب معلومات مكتوبة عن الجهة المقدمة للتغطية والكيان المشمول والأخطار المغطاة وحدود التعويض والاستثناءات. ولا تعتمد على المبلغ المعلن في المواد التسويقية وحده، لأن هذا المبلغ قد يمثل الحد الإجمالي للوثيقة أو يخضع لشروط أهلية محددة.",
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

export default async function ClientFundsProtectionPage() {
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
            عندما يودع المتداول أمواله لدى شركة
            فوركس، فإنه لا يواجه مخاطر تقلبات
            الأسواق المالية فقط، بل يصبح معرضاً
            أيضاً لمخاطر مرتبطة بالوسيط نفسه،
            مثل التعثر المالي أو سوء إدارة الأموال
            أو المشكلات المتعلقة بعمليات السحب.
          </Paragraph>

          <Paragraph>
            ولهذا تعتمد شركات التداول على مجموعة
            من الإجراءات المالية والتنظيمية
            والتقنية التي تهدف إلى حماية أموال
            العملاء، ومن أبرزها الحسابات المنفصلة
            والحماية من الرصيد السلبي وصناديق
            تعويض المستثمرين.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نوضح{" "}
            <Strong>
              كيف تحمي شركات التداول أموال العملاء
            </Strong>
            ، وما الفرق بين وسائل الحماية المختلفة،
            وماذا يمكن أن يحدث لأموالك عند إفلاس
            الوسيط، وكيف تتأكد من مستوى الحماية
            المتاح لحسابك قبل الإيداع.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="client-funds-protection"
        eyebrow="حماية المستثمرين"
        title="كيف تحمي شركات التداول أموال العملاء؟"
      >
        <Paragraph>
          تعتمد حماية أموال العملاء لدى شركات
          الفوركس على مجموعة متكاملة من الإجراءات
          التي تستهدف الحد من المخاطر المالية
          والتشغيلية ومخاطر الاحتيال، بالإضافة
          إلى بعض المخاطر الناتجة عن التداول
          باستخدام الرافعة المالية.
        </Paragraph>

        <ProtectionFeatures />

        <Paragraph>
          لا تعمل جميع هذه الآليات بالطريقة
          نفسها. فالحسابات المنفصلة تهدف إلى
          حماية أموال العملاء من مخاطر استخدام
          الوسيط لها لأغراض تشغيلية، بينما
          تهدف الحماية من الرصيد السلبي إلى
          الحد من بعض الالتزامات المالية الناتجة
          عن خسائر التداول.
        </Paragraph>

        <Paragraph>
          أما صناديق التعويض والتأمين فقد توفر
          حماية إضافية في حالات محددة، وفق
          شروط الأهلية ونطاق التغطية والحدود
          المالية المقررة.
        </Paragraph>

        <Note title="حماية الأموال لا تعني ضمان رأس المال">
          يمكن للمتداول أن يخسر كامل المبلغ
          المخصص للتداول بسبب حركة الأسواق،
          حتى لو كانت شركة التداول مرخصة وتطبق
          عدداً من إجراءات حماية أموال العملاء.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="segregated-client-funds"
        eyebrow="الحسابات المنفصلة"
        title="فصل أموال العملاء عن أموال شركة التداول"
      >
        <Paragraph>
          يمثل فصل أموال العملاء، المعروف باسم{" "}
          <Strong>Segregated Accounts</Strong>
          ، إحدى أهم الآليات المستخدمة لحماية
          أموال المتداولين لدى المؤسسات
          الخاضعة لقواعد حماية أموال العملاء.
        </Paragraph>

        <Paragraph>
          تقوم الفكرة على الاحتفاظ بأموال
          العملاء بصورة منفصلة عن الأموال
          التي تستخدمها الشركة لتغطية
          رواتب الموظفين والإيجارات والإعلانات
          وغيرها من النفقات التشغيلية.
        </Paragraph>

        <SegregatedFundsDiagram />

        <SubHeading>
          هل يمتلك كل متداول حساباً مصرفياً منفصلاً؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. فقد تحتفظ شركة التداول
          بأموال عدد كبير من العملاء في حساب
          مصرفي جماعي مخصص لأموال العملاء،
          مع وجود سجلات محاسبية توضح قيمة
          الأموال والمستحقات الخاصة بكل عميل.
        </Paragraph>

        <Paragraph>
          وتكمن أهمية الفصل في الحد من اختلاط
          أموال العملاء بالأصول الخاصة بالشركة
          وتسهيل تحديد المستحقات عند وقوع
          مشكلات مالية.
        </Paragraph>

        <SubHeading>
          هل فصل الأموال يضمن استرداد كامل الرصيد؟
        </SubHeading>

        <Paragraph>
          لا. قد تظل الأموال معرضة لمخاطر
          تتعلق بالبنك الذي يحتفظ بها أو الأخطاء
          المحاسبية أو وجود عجز في الرصيد
          الإجمالي للحسابات المخصصة للعملاء.
          ولذلك يجب النظر إلى الفصل باعتباره
          إحدى طبقات الحماية وليس ضماناً مطلقاً.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="negative-balance-protection"
        eyebrow="الحماية من المديونية"
        title="ما هي الحماية من الرصيد السلبي؟"
      >
        <Paragraph>
          الحماية من الرصيد السلبي{" "}
          <Strong>
            Negative Balance Protection
          </Strong>{" "}
          هي آلية تهدف إلى الحد من التزامات
          العميل المالية عندما تتسبب خسائر
          التداول في انخفاض رصيد حسابه
          إلى ما دون الصفر، وذلك وفق نطاق
          الحماية المطبق.
        </Paragraph>

        <Paragraph>
          قد تحدث هذه الحالة أثناء الفجوات
          السعرية أو التحركات العنيفة في السوق،
          عندما لا يتم تنفيذ أوامر إغلاق
          الصفقات بالسعر المتوقع.
        </Paragraph>

        <NegativeBalanceExample />

        <Paragraph>
          في المثال السابق، تعرض حساب يحتوي
          على 500 دولار لخسائر بلغت 650 دولاراً.
          وإذا كانت الحماية مطبقة بالكامل
          على الحالة، يمكن تسوية الرصيد السلبي
          البالغ 150 دولاراً إلى الصفر.
        </Paragraph>

        <SubHeading>
          الفرق بين الحماية من الرصيد السلبي
          وأمر وقف الخسارة
        </SubHeading>

        <Paragraph>
          يهدف أمر وقف الخسارة إلى إغلاق
          الصفقة عند بلوغ مستوى سعري محدد،
          لكنه قد ينفذ بسعر مختلف عند وجود
          فجوات أو انزلاق سعري. أما الحماية
          من الرصيد السلبي فتتعلق بالالتزام
          المالي النهائي على الحساب.
        </Paragraph>

        <WarningBox title="الحماية ليست مبرراً لزيادة المخاطرة">
          لا تمنع الحماية من الرصيد السلبي
          خسارة كامل رأس المال، ولا ينبغي
          استخدامها كبديل عن إدارة المخاطر
          أو كسبب لاستخدام رافعة مالية مرتفعة.
          يمكنك الاطلاع على دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="investor-compensation"
        eyebrow="التعويض والتأمين"
        title="صناديق تعويض المستثمرين لدى شركات التداول"
      >
        <Paragraph>
          توجد في بعض الأنظمة المالية صناديق
          أو برامج تعويض تهدف إلى حماية
          العملاء المؤهلين عندما تتعثر
          مؤسسة مالية مشمولة بالنظام وتعجز
          عن الوفاء بمستحقاتهم.
        </Paragraph>

        <Paragraph>
          ولا يشمل هذا النوع من الحماية
          تلقائياً جميع شركات الفوركس،
          وإنما يعتمد على الترخيص والكيان
          القانوني ونوع النشاط المالي
          وأهلية العميل للمطالبة.
        </Paragraph>

        <SubHeading>
          مثال على نظام تعويض المستثمرين البريطاني
        </SubHeading>

        <Paragraph>
          يوفر نظام تعويض الخدمات المالية
          البريطاني{" "}
          <Strong>FSCS</Strong>{" "}
          تغطية قد تصل إلى 85 ألف جنيه
          إسترليني لكل شخص مؤهل لدى كل
          شركة مشمولة، بالنسبة إلى مطالبات
          الاستثمار المؤهلة عند تعثر الشركة
          منذ أبريل 2019.
        </Paragraph>

        <CompensationExample />

        <Paragraph>
          لكن حصول مجموعة وساطة عالمية على
          ترخيص بريطاني لا يعني أن جميع
          عملائها حول العالم يستفيدون من
          النظام البريطاني، فقد يكون المتداول
          مسجلاً لدى كيان تابع للمجموعة
          خارج المملكة المتحدة.
        </Paragraph>

        <SubHeading>
          الفرق بين صندوق التعويض والتأمين الخاص
        </SubHeading>

        <CompactTable
          headers={[
            "عنصر المقارنة",
            "صندوق التعويض",
            "التأمين الخاص",
          ]}
          rows={[
            {
              label: "مصدر الحماية",
              values: [
                "نظام أو برنامج تعويض",
                "وثيقة تأمين",
              ],
            },
            {
              label: "حد التغطية",
              values: [
                "وفق قواعد النظام",
                "وفق وثيقة التأمين",
              ],
            },
            {
              label: "الأهلية",
              values: [
                "الكيان والعميل والمطالبة",
                "الأخطار والمستفيدون المشمولون",
              ],
            },
            {
              label: "خسائر السوق",
              values: [
                "لا تشمل عادة",
                "لا تشمل عادة",
              ],
            },
          ]}
        />

        <Note title="انتبه إلى حدود التأمين المعلنة">
          قد يمثل مبلغ التأمين المعلن الحد
          الإجمالي للتغطية أو يخضع لمبالغ
          تحمل واستثناءات معينة. ولا يعني
          بالضرورة أن كل عميل يستطيع الحصول
          على كامل المبلغ بشكل مستقل.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="financial-regulation"
        eyebrow="التراخيص والرقابة"
        title="دور الهيئات الرقابية في حماية أموال المتداولين"
      >
        <Paragraph>
          تؤدي الجهات الرقابية المالية
          دوراً مهماً في وضع القواعد التي
          تنظم طريقة عمل شركات التداول
          والاحتفاظ بأموال العملاء وإدارة
          المخاطر المالية والتشغيلية.
        </Paragraph>

        <Paragraph>
          وقد تشمل المتطلبات التنظيمية
          الاحتفاظ بحد أدنى من رأس المال
          وإعداد التقارير المالية ومراجعة
          سجلات العملاء وتطبيق قواعد
          التعامل مع الشكاوى والمخاطر.
        </Paragraph>

        <Panel
          title="ماذا يمكن أن تفرض الجهات الرقابية؟"
          icon={<Scale size={24} />}
        >
          <CompactTable
            headers={[
              "المتطلب",
              "هدفه",
              "أهميته للعميل",
            ]}
            rows={[
              {
                label: "رأس المال التنظيمي",
                values: [
                  "تعزيز الملاءة المالية",
                  "تقليل مخاطر التعثر",
                ],
              },
              {
                label: "فصل الأموال",
                values: [
                  "حماية الأموال المستحقة",
                  "الحد من خلط الأموال",
                ],
              },
              {
                label: "المراجعة المالية",
                values: [
                  "التحقق من الالتزام",
                  "تحسين الرقابة",
                ],
              },
              {
                label: "معالجة الشكاوى",
                values: [
                  "تنظيم حل النزاعات",
                  "قنوات للمطالبة بالحقوق",
                ],
              },
            ]}
          />
        </Panel>

        <SubHeading>
          لماذا يعتبر الكيان القانوني أهم من اسم الشركة؟
        </SubHeading>

        <Paragraph>
          قد تحمل شركة تداول عالمية عدة
          تراخيص مالية، لكنها تفتح حسابات
          عملائها من الدول المختلفة تحت
          كيانات قانونية مختلفة.
        </Paragraph>

        <Paragraph>
          ولذلك لا يكفي العثور على شعار
          جهة رقابية معروفة في الموقع
          الإلكتروني للوسيط، بل يجب التأكد
          من أن الكيان الذي تتعاقد معه
          هو نفسه الكيان الحاصل على
          الترخيص الذي تعتمد عليه.
        </Paragraph>

        <RegulationCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="payment-account-security"
        eyebrow="الأمان المالي والتقني"
        title="كيف تحمي شركات الفوركس عمليات الإيداع والسحب؟"
      >
        <Paragraph>
          لا تقتصر حماية الأموال على طريقة
          الاحتفاظ بها داخل المؤسسات المالية،
          بل تشمل أيضاً تأمين الحسابات
          الشخصية وعمليات تحويل الأموال
          والحد من الوصول غير المصرح به.
        </Paragraph>

        <PaymentSecurityGrid />

        <Paragraph>
          قد تطلب شركات التداول مستندات
          إضافية عند إجراء عمليات السحب
          للتحقق من ملكية وسيلة الدفع
          ومطابقة بيانات العميل، خصوصاً
          عند تغيير المعلومات المصرفية
          أو ظهور نشاط غير معتاد.
        </Paragraph>

        <Paragraph>
          ولا يعني طلب التحقق الإضافي
          بالضرورة وجود مشكلة مالية لدى
          الوسيط. لكن تكرار التأخيرات
          غير المبررة أو فرض مبالغ إضافية
          لتحرير الرصيد يستدعي مزيداً
          من التحقق والحذر.
        </Paragraph>

        <WarningBox title="لا تشارك بيانات الدخول أو رموز التحقق">
          استخدم الموقع الرسمي والتطبيقات
          المعتمدة للشركة، ولا تسمح لأشخاص
          مجهولين بالوصول إلى جهازك أو
          حسابك المصرفي أو منصة التداول.
          كما ينبغي تجنب تحويل الأموال
          إلى حسابات شخصية لا ترتبط
          بالكيان القانوني للوسيط.
        </WarningBox>

        <Paragraph>
          اقرأ أيضاً دليل{" "}
          <InternalLink href={LINKS.withdrawal}>
            كيفية سحب الأموال من حساب التداول
          </InternalLink>{" "}
          للتعرف على الإجراءات المعتادة
          والمشكلات التي قد تواجه المتداول
          عند طلب السحب.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-bankruptcy"
        eyebrow="تعثر شركات التداول"
        title="ماذا يحدث لأموالك إذا أفلست شركة التداول؟"
      >
        <Paragraph>
          يعتبر إفلاس شركة التداول من أكثر
          المخاطر التي تثير قلق المتداولين،
          خصوصاً عندما يحتفظون بأرصدة كبيرة
          داخل حساباتهم لفترات طويلة.
        </Paragraph>

        <Paragraph>
          عند تعثر الوسيط، قد يتم تعيين
          جهة لإدارة أصول الشركة والتزاماتها
          وتحديد الأموال المستحقة للعملاء
          والدائنين، وفق الإجراءات القانونية
          المعمول بها.
        </Paragraph>

        <BankruptcyScenarios />

        <SubHeading>
          هل تتم إعادة الأموال فوراً؟
        </SubHeading>

        <Paragraph>
          قد يستغرق استرداد الأموال وقتاً
          نتيجة الحاجة إلى مراجعة سجلات
          العملاء والصفقات والأرصدة
          والمحافظ المالية، وتحديد وجود
          أي عجز أو مطالبات متعارضة.
        </Paragraph>

        <Paragraph>
          وإذا كان العميل مشمولاً بصندوق
          تعويض أو تأمين مناسب للحالة،
          فقد يحتاج إلى تقديم مطالبة
          منفصلة واستيفاء متطلبات الأهلية
          والمستندات المطلوبة.
        </Paragraph>

        <SubHeading>
          ماذا تفعل عند ظهور مشكلات مالية لدى الوسيط؟
        </SubHeading>

        <Paragraph>
          احتفظ بنسخ من كشوف الحساب
          وإيصالات الإيداع والسحب واتفاقية
          العميل والمراسلات الرسمية.
          وتابع إعلانات الجهة الرقابية
          والجهات المسؤولة عن إدارة
          إجراءات التعثر، بدلاً من الاعتماد
          على الشائعات أو الرسائل غير الرسمية.
        </Paragraph>

        <Note title="عند وجود نزاع مالي">
          يمكنك مراجعة دليل{" "}
          <InternalLink href={LINKS.complaint}>
            كيفية تقديم شكوى ضد شركة تداول
          </InternalLink>{" "}
          للتعرف على خطوات توثيق النزاع
          والجهات التي يمكن التواصل معها
          بحسب ترخيص الشركة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="broker-protection-comparison"
        eyebrow="مقارنة شركات التداول"
        title="آليات حماية الأموال لدى شركات تداول مختارة"
      >
        <Paragraph>
          عند مقارنة شركات الفوركس،
          ينبغي عدم الاكتفاء بالنظر
          إلى تكاليف التداول والسبريد
          والرافعة المالية وسرعة التنفيذ،
          بل يجب أيضاً دراسة الإجراءات
          التي تعتمدها كل شركة لحماية
          أموال العملاء.
        </Paragraph>

        <Paragraph>
          فيما يلي أمثلة على ثلاث شركات
          تداول مدرجة ضمن دليل بروكر العرب،
          مع بعض وسائل الحماية التي تعلن
          عنها الشركات أو تتضمنها اتفاقيات
          كياناتها القانونية.
        </Paragraph>

        <SelectedBrokers brokers={brokers} />

        <Paragraph>
          تختلف هذه الإجراءات حسب الكيان
          القانوني ونوع الحساب وبلد إقامة
          العميل. ولذلك فإن وجود حماية
          معلنة لدى إحدى الشركات لا يعني
          بالضرورة أنها تشمل جميع حساباتها
          أو عملاءها بالشروط نفسها.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على{" "}
          <InternalLink href={LINKS.brokers}>
            تقييمات شركات التداول
          </InternalLink>{" "}
          وقارن بين التراخيص والشروط
          التنظيمية وخيارات الحسابات
          قبل اتخاذ قرار فتح حساب حقيقي.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="check-your-funds-protection"
        eyebrow="قبل فتح حساب التداول"
        title="كيف تتأكد من حماية أموالك قبل الإيداع؟"
      >
        <Paragraph>
          أفضل وقت للتحقق من حماية أموالك
          هو قبل فتح الحساب وإجراء الإيداع،
          وليس بعد ظهور مشكلة في السحب
          أو نشوب نزاع مع شركة التداول.
        </Paragraph>

        <BeforeDepositChecklist />

        <SubHeading>
          هل من الضروري الاحتفاظ بجميع أموالك
          داخل حساب التداول؟
        </SubHeading>

        <Paragraph>
          حساب التداول ليس بالضرورة بديلاً
          عن الحساب المصرفي، كما أن الأموال
          المحتفظ بها لدى وسطاء الفوركس
          قد لا تتمتع بالحماية المصرفية
          المعتادة نفسها.
        </Paragraph>

        <Paragraph>
          لذلك ينبغي تقييم المبلغ الذي
          تحتاج فعلياً إلى الاحتفاظ به
          في حساب التداول، مع مراعاة
          قدرتك على تحمل الخسائر ومخاطر
          السوق والوسيط، وعدم استخدام
          الأموال المخصصة للنفقات الأساسية.
        </Paragraph>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          لا تعتمد حماية أموال العملاء
          على عامل واحد، وإنما على مجموعة
          من الإجراءات تبدأ بالترخيص
          الصحيح والرقابة المالية، وتشمل
          فصل الأموال وتأمين الحسابات
          والحماية من الرصيد السلبي،
          وقد تمتد إلى صناديق التعويض
          أو وثائق التأمين وفق شروط محددة.
        </Paragraph>

        <Paragraph>
          ويظل تحديد الكيان القانوني
          المسؤول عن حسابك والتحقق من
          حقوقك الفعلية أكثر أهمية من
          الاعتماد على شهرة العلامة
          التجارية أو المبالغ التأمينية
          المعلنة في الحملات التسويقية.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول حماية أموال العملاء"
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
              ينطوي تداول الفوركس وعقود الفروقات
              على مخاطر مالية مرتفعة وقد يؤدي
              إلى خسارة كامل رأس المال. لا
              تمثل إجراءات حماية أموال العملاء
              ضماناً ضد خسائر التداول أو
              استرداد الأموال في جميع الظروف.
              هذا المحتوى لأغراض تعليمية
              ومعلوماتية وليس توصية استثمارية.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}