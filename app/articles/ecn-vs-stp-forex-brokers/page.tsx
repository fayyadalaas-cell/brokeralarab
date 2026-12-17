import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowDown,
  ArrowLeftRight,
  Network,
  Building2,
  Landmark,
  Zap,
  ShieldCheck,
  BarChart3,
  Wallet,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Star,
  Info,
  Layers3,
  BookOpen,
  Target,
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

/* =========================================================
   BROKER ALARAB
   ECN VS STP FOREX BROKERS
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "ecn-vs-stp-forex-brokers";

const HERO_IMAGE =
  "/articles/ecn-vs-stp-forex-brokers.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const ARTICLE = {
  title:
    "الفرق بين شركات التداول ECN وSTP",

  seoTitle:
    "الفرق بين شركات التداول ECN وSTP",

  shortTitle:
    "الفرق بين شركات ECN وSTP",

  titleMain:
    "الفرق بين شركات التداول",

  titleHighlight:
    "ECN وSTP",

  description:
    "تعرف على الفرق بين شركات التداول ECN وSTP وصناع السوق، وآليات تنفيذ الأوامر والسيولة والسبريد والعمولات، وكيف تختار حساب التداول المناسب لاستراتيجيتك.",

  subcategory: CATEGORY,

  articleType:
    "دليل شركات التداول وتنفيذ الأوامر",

  breadcrumb:
    "الفرق بين ECN وSTP",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "مقارنة بين شركات تداول الفوركس ECN وSTP وشبكات السيولة وتنفيذ أوامر التداول في الأسواق المالية",

  heroCaption:
    "تختلف نماذج تنفيذ أوامر الفوركس من حيث آلية الوصول إلى السيولة والتسعير وإدارة مخاطر الصفقات، ولا يمثل اسم الحساب وحده دليلاً على نموذج التنفيذ الفعلي.",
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

  lowestSpread:
    "/lowest-spread-brokers",

  licenses:
    "/licenses",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  standardVsRaw:
    "/articles/standard-vs-raw-spread",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  swapFees:
    "/articles/forex-swap-fees-calculation",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",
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
    "شركات ECN",
    "شركات STP",
    "تنفيذ أوامر التداول",
    "مزودو السيولة",
    "سبريد الفوركس",
    "شركات التداول",
  ],

  keywords: [
    "الفرق بين شركات التداول ECN وSTP",
    "الفرق بين ECN وSTP",
    "شركات تداول ECN",
    "شركات تداول STP",
    "ما هو حساب ECN",
    "ما هو حساب STP",
    "أفضل شركات ECN",
    "حساب ECN في الفوركس",
    "حساب STP في الفوركس",
    "الفرق بين ECN وMarket Maker",
    "شركات الفوركس بدون غرفة تداول",
    "مزودي السيولة في الفوركس",
    "تنفيذ أوامر الفوركس",
    "السبريد والعمولات في الفوركس",
    "أفضل حساب للسكالبينج",
    "ECN vs STP",
    "Electronic Communication Network",
    "Straight Through Processing",
    "No Dealing Desk",
  ],

  about: [
    {
      "@type": "Thing",
      name: "شبكات التداول الإلكترونية ECN",
    },
    {
      "@type": "Thing",
      name: "معالجة أوامر التداول STP",
    },
    {
      "@type": "Thing",
      name: "صناع السوق Market Makers",
    },
    {
      "@type": "Thing",
      name: "سيولة سوق الفوركس",
    },
    {
      "@type": "Thing",
      name: "تكاليف تنفيذ صفقات الفوركس",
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
    id: "ecn-vs-stp",
    label: "ما الفرق بين شركات التداول ECN وSTP؟",
  },
  {
    id: "what-is-ecn",
    label: "ما هي شركات التداول ECN؟",
  },
  {
    id: "what-is-stp",
    label: "ما هي شركات التداول STP؟",
  },
  {
    id: "ecn-stp-comparison",
    label: "جدول مقارنة بين ECN وSTP",
  },
  {
    id: "ecn-stp-market-maker",
    label: "الفرق بين ECN وSTP وصناع السوق",
  },
  {
    id: "spreads-and-commissions",
    label: "مقارنة السبريد والعمولات والتكاليف",
  },
  {
    id: "execution-and-liquidity",
    label: "سرعة التنفيذ والسيولة والانزلاق السعري",
  },
  {
    id: "selected-brokers",
    label: "شركات تداول توفر حسابات بسبريد منخفض",
  },
  {
    id: "which-model-is-better",
    label: "أيهما أفضل حسب استراتيجية التداول؟",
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
    name: "آي سي ماركتس",
    nameEn: "IC Markets",

    aliases: [
      "icmarkets",
      "ic-markets",
      "ic-markets-global",
    ],

    account: "Raw Spread",

    spread: "0.0 Pips",

    spreadLabel: "السبريد يبدأ من",

    commission: "$7",

    description:
      "حساب Raw Spread على منصات MetaTrader، يوفر تسعيراً بسبريد خام متغير وعمولة تداول منفصلة، مع تجميع الأسعار من مصادر سيولة متعددة.",
  },
  {
    name: "ألتيما ماركتس",
    nameEn: "Ultima Markets",

    aliases: [
      "ultima",
      "ultimamarkets",
      "ultima-markets",
    ],

    account: "ECN",

    spread: "0.0 Pips",

    spreadLabel: "السبريد يبدأ من",

    commission: "$5",

    description:
      "توفر Ultima Markets حساباً يحمل اسم ECN، مع سبريد يبدأ من صفر نقطة وعمولة منفصلة وتنفيذ سوقي عبر منصات التداول المتاحة.",
  },
  {
    name: "إكس إس",
    nameEn: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xs-group",
    ],

    account: "Elite",

    spread: "0.1 Pips",

    spreadLabel: "متوسط EUR/USD المعلن",

    commission: "$6",

    description:
      "يوفر حساب Elite لدى XS سبريداً خاماً متغيراً مع عمولة تداول منفصلة وتنفيذ سوقي عبر منصتي MetaTrader 4 وMetaTrader 5.",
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
  account: string;
  spread: string;
  spreadLabel: string;
  commission: string;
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
        "ECN STP AR broker query:",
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

        account: item.account,

        spread: item.spread,

        spreadLabel: item.spreadLabel,

        commission: item.commission,

        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "ECN STP AR broker data:",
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
                className="break-words border-b border-slate-100 px-1.5 py-2.5 text-right text-[11px] font-black leading-5 text-[#102747] sm:px-3 sm:py-3 sm:text-[13px]"
              >
                {row.label}
              </th>

              {row.values.map((value, i) => (
                <td
                  key={i}
                  className="break-words border-b border-slate-100 px-1.5 py-2.5 text-center text-[10px] leading-5 text-slate-600 sm:px-3 sm:py-3 sm:text-[12px] sm:leading-6"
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
   ECN AND STP OVERVIEW
========================================================= */

function ExecutionOverview() {
  return (
    <Panel
      title="ECN مقابل STP"
      icon={<ArrowLeftRight size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-5">
        <div className="min-w-0 rounded-xl border border-blue-200 bg-white p-3 sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <Network
              size={25}
              className="shrink-0 text-[#176ac8]"
            />

            <span className="text-[23px] font-black text-[#176ac8] sm:text-[32px]">
              ECN
            </span>
          </div>

          <div className="mt-2 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
            شبكة تداول إلكترونية
          </div>

          <div
            dir="ltr"
            className="mt-1 text-center text-[9px] leading-4 text-slate-500 sm:text-[11px]"
          >
            Electronic Communication Network
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3 text-center text-[11px] leading-5 text-slate-600 sm:text-[13px] sm:leading-6">
            تجمع عروض الأسعار أو تطابق
            الأوامر عبر شبكة إلكترونية
            بحسب آلية السوق والتنفيذ.
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-emerald-200 bg-white p-3 sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <Zap
              size={25}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[23px] font-black text-[#14876b] sm:text-[32px]">
              STP
            </span>
          </div>

          <div className="mt-2 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
            معالجة الأوامر آلياً
          </div>

          <div
            dir="ltr"
            className="mt-1 text-center text-[9px] leading-4 text-slate-500 sm:text-[11px]"
          >
            Straight Through Processing
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3 text-center text-[11px] leading-5 text-slate-600 sm:text-[13px] sm:leading-6">
            تعتمد على المعالجة الإلكترونية
            وتوجيه الأوامر أو معاملات
            التحوط وفق نظام الوسيط.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EXECUTION FLOW DIAGRAM
========================================================= */

function ExecutionFlow({
  model,
}: {
  model: "ECN" | "STP";
}) {
  const isECN = model === "ECN";

  return (
    <Panel
      title={`آلية العمل المبسطة لنموذج ${model}`}
      icon={
        isECN
          ? <Network size={25} />
          : <Zap size={25} />
      }
      footer="رسم توضيحي مبسط لمسار الأوامر أو الأسعار والتنفيذ. قد يبقى وسيط عقود الفروقات الطرف المقابل للعميل حتى عند الاستعانة بمزودي سيولة خارجيين."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-5">
        <div className="mx-auto flex max-w-[270px] items-center justify-center gap-2 rounded-xl bg-[#102747] px-3 py-3 text-[12px] font-black !text-white sm:text-[14px]">
          <BarChart3 size={22} />

          المتداول
        </div>

        <div className="flex h-7 items-center justify-center text-[#176ac8]">
          <ArrowDown size={22} />
        </div>

        <div
          className={`mx-auto flex max-w-[320px] items-center justify-center gap-2 rounded-xl px-3 py-3 text-center text-[12px] font-black !text-white sm:text-[14px] ${
            isECN
              ? "bg-[#176ac8]"
              : "bg-[#14876b]"
          }`}
        >
          {isECN
            ? <Network size={23} />
            : <Zap size={23} />}

          {isECN
            ? "الوسيط / شبكة ECN"
            : "الوسيط / نظام STP"}
        </div>

        <div className="flex h-7 items-center justify-center text-[#176ac8]">
          <ArrowDown size={22} />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              name: "المؤسسات المالية",
              icon: Landmark,
            },
            {
              name: "مزودو السيولة",
              icon: Building2,
            },
            {
              name: isECN
                ? "مشاركون آخرون"
                : "جهات التنفيذ",
              icon: Network,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-white px-1.5 py-3 text-center sm:p-4"
              >
                <Icon
                  size={25}
                  className="mx-auto text-[#176ac8] sm:h-8 sm:w-8"
                />

                <div className="mt-2 text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function ModelFeatures({
  advantages,
  limitations,
}: {
  advantages: string[];
  limitations: string[];
}) {
  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-4">
      <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3 sm:p-4">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-black text-[#14876b] sm:text-[15px]">
          <CheckCircle2
            size={20}
            className="shrink-0"
          />

          المزايا المحتملة
        </div>

        <div className="space-y-2.5">
          {advantages.map((item) => (
            <div
              key={item}
              className="flex items-start gap-1.5 text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-6"
            >
              <CheckCircle2
                size={14}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-black text-amber-800 sm:text-[15px]">
          <AlertTriangle
            size={20}
            className="shrink-0"
          />

          نقاط يجب مراعاتها
        </div>

        <div className="space-y-2.5">
          {limitations.map((item) => (
            <div
              key={item}
              className="flex items-start gap-1.5 text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-6"
            >
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-amber-700"
              />

              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ECN VS STP COMPARISON
========================================================= */

function ExecutionComparison() {
  return (
    <Panel
      title="جدول المقارنة بين ECN وSTP"
      icon={<ArrowLeftRight size={25} />}
      footer="تعكس المقارنة الخصائص الشائعة لهذه النماذج، وليست شروطاً ثابتة تنطبق على جميع الوسطاء أو الحسابات."
    >
      <CompactTable
        headers={[
          "عنصر المقارنة",
          "ECN",
          "STP",
        ]}
        rows={[
          {
            label: "آلية العمل",
            values: [
              "شبكة إلكترونية للأسعار والأوامر",
              "معالجة وتوجيه إلكتروني",
            ],
          },
          {
            label: "مصادر السيولة",
            values: [
              "مشاركون ومصادر متعددة",
              "مزود واحد أو عدة مزودين",
            ],
          },
          {
            label: "السبريد",
            values: [
              "خام ومتغير غالباً",
              "متغير وقد يتضمن هامشاً",
            ],
          },
          {
            label: "العمولات",
            values: [
              "منفصلة غالباً",
              "مع عمولة أو دونها",
            ],
          },
          {
            label: "سرعة التنفيذ",
            values: [
              "حسب الشبكة والسيولة",
              "حسب نظام الوسيط والسيولة",
            ],
          },
          {
            label: "الانزلاق السعري",
            values: [
              "ممكن",
              "ممكن",
            ],
          },
          {
            label: "السكالبينج",
            values: [
              "حسب التكلفة والشروط",
              "حسب التكلفة والشروط",
            ],
          },
          {
            label: "الحد الأدنى للإيداع",
            values: [
              "حسب الحساب",
              "حسب الحساب",
            ],
          },
          {
            label: "التنظيم المالي",
            values: [
              "حسب ترخيص الوسيط",
              "حسب ترخيص الوسيط",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   EXECUTION MODELS
========================================================= */

const executionModels = [
  {
    title: "ECN",
    name: "شبكات التداول الإلكترونية",
    description:
      "الوصول إلى الأسعار أو مطابقة الأوامر عبر شبكة إلكترونية وفق بنية التنفيذ.",
    icon: Network,
    color: "text-[#176ac8]",
    background: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    title: "STP",
    name: "المعالجة المباشرة للأوامر",
    description:
      "معالجة وتوجيه الأوامر أو معاملات التحوط باستخدام أنظمة إلكترونية.",
    icon: Zap,
    color: "text-[#14876b]",
    background: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    title: "Market Maker",
    name: "صانع السوق",
    description:
      "قد يكون الوسيط الطرف المقابل للصفقة مع إدارة المخاطر داخلياً أو عبر التحوط الخارجي.",
    icon: Building2,
    color: "text-amber-700",
    background: "bg-amber-50",
    border: "border-amber-100",
  },
];

function ExecutionModels() {
  return (
    <Panel
      title="نماذج تنفيذ أوامر الفوركس"
      icon={<Layers3 size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {executionModels.map((model) => {
          const Icon = model.icon;

          return (
            <div
              key={model.title}
              className={`grid min-w-0 grid-cols-[44px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-xl border p-3 sm:grid-cols-[48px_minmax(0,1fr)] sm:content-start sm:gap-y-2 sm:p-4 ${model.background} ${model.border}`}
            >
              <div
                className={`col-start-1 row-span-3 row-start-1 flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-lg bg-white sm:row-span-1 sm:h-12 sm:w-12 ${model.color}`}
              >
                <Icon size={25} />
              </div>

              <div
                dir="ltr"
                className={`col-start-2 row-start-1 min-w-0 text-right text-[17px] font-black leading-6 sm:text-[17px] lg:text-[20px] ${model.color}`}
              >
                {model.title}
              </div>

              <div className="col-start-2 row-start-2 text-[11px] font-black leading-5 text-[#102747] sm:col-span-2 sm:col-start-1 sm:text-[13px]">
                {model.name}
              </div>

              <div className="col-start-2 row-start-3 text-[10px] leading-5 text-slate-600 sm:col-span-2 sm:col-start-1 sm:text-[12px] sm:leading-6">
                {model.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING COST EXAMPLE
========================================================= */

function TradingCostExample() {
  return (
    <Panel
      title="مقارنة تكاليف تنفيذ عقد واحد على EUR/USD"
      icon={<Calculator size={25} />}
      footer="مثال تعليمي افتراضي لعقد قياسي واحد وحساب بالدولار الأمريكي. لا يشمل رسوم التبييت والانزلاق السعري. لا ترتبط الأرقام بشروط شركة محددة."
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-blue-200 bg-white p-3 text-center sm:p-5">
          <div
            dir="ltr"
            className="text-[20px] font-black text-[#176ac8] sm:text-[25px]"
          >
            ECN
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            تكلفة الصفقة الافتراضية
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black text-[#14876b] sm:text-[42px]"
          >
            $9
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
          <div
            dir="ltr"
            className="text-[20px] font-black text-[#102747] sm:text-[25px]"
          >
            STP
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            تكلفة الصفقة الافتراضية
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black text-[#102747] sm:text-[42px]"
          >
            $12
          </div>
        </div>
      </div>

      <CompactTable
        headers={[
          "العنصر",
          "ECN",
          "STP",
        ]}
        rows={[
          {
            label: "حجم الصفقة",
            values: [
              "1 Lot",
              "1 Lot",
            ],
          },
          {
            label: "قيمة النقطة",
            values: [
              "$10",
              "$10",
            ],
          },
          {
            label: "السبريد",
            values: [
              "0.2 Pips",
              "1.2 Pips",
            ],
          },
          {
            label: "تكلفة السبريد",
            values: [
              "$2",
              "$12",
            ],
          },
          {
            label: "العمولة الكاملة",
            values: [
              "$7",
              "$0",
            ],
          },
          {
            label: "إجمالي التكلفة",
            values: [
              <b
                key="ecn"
                dir="ltr"
                className="text-[15px] text-[#14876b]"
              >
                $9
              </b>,
              <b
                key="stp"
                dir="ltr"
                className="text-[15px] text-[#102747]"
              >
                $12
              </b>,
            ],
          },
        ]}
      />

      <div className="bg-[#f8fafc] p-3 sm:p-4">
        <div className="mb-3 text-[12px] font-black text-[#102747] sm:text-[14px]">
          توزيع التكلفة
        </div>

        <div dir="ltr" className="space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-[11px] font-black text-[#102747]">
              <span>ECN</span>
              <span>$9</span>
            </div>

            <div className="flex h-8 w-full overflow-hidden rounded-lg bg-slate-100">
              <div className="flex h-full w-[16.67%] items-center justify-center bg-[#176ac8] text-[10px] font-black !text-white">
                $2
              </div>

              <div className="flex h-full w-[58.33%] items-center justify-center bg-[#14876b] text-[10px] font-black !text-white">
                $7
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[11px] font-black text-[#102747]">
              <span>STP</span>
              <span>$12</span>
            </div>

            <div className="flex h-8 w-full overflow-hidden rounded-lg bg-slate-100">
              <div className="flex h-full w-full items-center justify-center bg-[#176ac8] text-[10px] font-black !text-white">
                $12
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-4 text-[10px] font-bold text-slate-600 sm:text-[12px]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />

            السبريد
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#14876b]" />

            العمولة
          </span>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EXECUTION QUALITY FEATURES
========================================================= */

const executionFactors = [
  {
    title: "السيولة",
    description:
      "توفر الأسعار والكميات القابلة للتنفيذ في السوق.",
    icon: Network,
  },
  {
    title: "الانزلاق السعري",
    description:
      "الفرق بين السعر المتوقع وسعر التنفيذ الفعلي.",
    icon: ArrowLeftRight,
  },
  {
    title: "زمن التنفيذ",
    description:
      "المدة بين إرسال الأمر وتأكيد تنفيذه.",
    icon: Clock3,
  },
  {
    title: "استقرار السبريد",
    description:
      "مدى تغير فروق الأسعار خلال ظروف السوق المختلفة.",
    icon: BarChart3,
  },
];

function ExecutionQuality() {
  return (
    <Panel
      title="العوامل المؤثرة على جودة تنفيذ الصفقات"
      icon={<Target size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {executionFactors.map((item) => {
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
          استعرض شركات التداول وأنواع الحسابات المتاحة
        </InternalLink>
      </div>
    );
  }

  return (
    <Panel
      title="شركات تداول توفر حسابات بسبريد منخفض"
      icon={<Building2 size={25} />}
      footer="البيانات وفق مواصفات الحسابات المعلنة بتاريخ 16 ديسمبر 2026. العمولات بالدولار لكل عقد فوركس قياسي ذهاباً وإياباً، وفق شروط الحساب المشار إليه. تختلف الأسعار والعمولات حسب الكيان والأداة والمنصة. قد يحصل بروكر العرب على مقابل عند الإحالة لبعض الشركات."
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

            <div
              dir="ltr"
              className="mt-2.5 rounded-lg bg-[#102747] px-2 py-2 text-center text-[12px] font-black !text-white"
            >
              {broker.account}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="min-w-0 rounded-lg border border-emerald-100 bg-emerald-50 px-1.5 py-2.5 text-center">
                <div className="flex min-h-[30px] items-center justify-center text-[9px] font-bold leading-4 text-slate-500">
                  {broker.spreadLabel}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[18px] font-black text-[#14876b] sm:text-[20px]"
                >
                  {broker.spread}
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-blue-100 bg-blue-50 px-1.5 py-2.5 text-center">
                <div className="flex min-h-[30px] items-center justify-center text-[9px] font-bold leading-4 text-slate-500">
                  العمولة الكاملة / اللوت
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[20px] font-black text-[#176ac8]"
                >
                  {broker.commission}
                </div>
              </div>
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
   TRADING STRATEGIES
========================================================= */

const tradingStyles = [
  {
    title: "السكالبينج",
    description:
      "التركيز على إجمالي تكلفة الصفقة وسرعة التنفيذ والانزلاق السعري.",
    icon: Zap,
  },
  {
    title: "التداول اليومي",
    description:
      "مقارنة السبريد والعمولات وفق معدل الصفقات وظروف السيولة.",
    icon: Clock3,
  },
  {
    title: "التداول طويل الأجل",
    description:
      "مراجعة تكاليف التبييت بالإضافة إلى تكاليف فتح وإغلاق الصفقات.",
    icon: BarChart3,
  },
  {
    title: "المتداول المبتدئ",
    description:
      "اختيار شروط واضحة وحساب تجريبي وتكاليف يسهل فهمها.",
    icon: BookOpen,
  },
];

function TradingStyles() {
  return (
    <Panel
      title="ما الذي يجب التركيز عليه حسب أسلوب التداول؟"
      icon={<Target size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {tradingStyles.map((item) => {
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

                <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   COMPARE ACCOUNTS CTA
========================================================= */

function CompareAccountsCTA() {
  return (
    <div className="!my-5 rounded-2xl bg-[#102747] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <ArrowLeftRight
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[14px] font-black leading-6 !text-white sm:text-[17px]">
          قارن حسابات التداول قبل الاختيار
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
        قارن السبريد والعمولات والحد الأدنى
        للإيداع والمنصات وشروط حسابات التداول
        لدى مختلف شركات الفوركس على بروكر العرب.
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          مقارنة الحسابات

          <ArrowLeft
            size={14}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.lowestSpread}
          className="!flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/10 sm:text-[13px]"
        >
          أقل الشركات سبريد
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
        "الفرق بين Standard وRaw Spread",
      href: LINKS.standardVsRaw,
      icon: ArrowLeftRight,
    },
    {
      title:
        "كيف تختار أفضل وسيط فوركس؟",
      href: LINKS.chooseBroker,
      icon: Building2,
    },
    {
      title:
        "كيف تحمي شركات التداول أموال العملاء؟",
      href: LINKS.clientFunds,
      icon: ShieldCheck,
    },
    {
      title:
        "رسوم تبييت صفقات الفوركس وكيفية حسابها",
      href: LINKS.swapFees,
      icon: Wallet,
    },
  ];

  return (
    <Panel
      title="أدلة مرتبطة بحسابات وشركات التداول"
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
   REGULATORY AND TECHNICAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "الهيئة الأوروبية للأوراق المالية والأسواق – ESMA",

      description:
        "إيضاحات تنظيمية حول نماذج تنفيذ معاملات عقود الفروقات والفوركس والتحوط الإلكتروني لدى المؤسسات المالية.",

      url:
        "https://api-handbook.fca.org.uk/files/L3G/MIFID/esma35-36-794_qa_on_cfds_and_other_speculative_products_mifid.pdf",
    },
    {
      name:
        "IC Markets Global – سياسة تنفيذ الأوامر",

      description:
        "مثال عملي على سياسة الحصول على الأسعار والسيولة وتنفيذ المعاملات والاستعانة بمزودي السيولة الخارجيين.",

      url:
        "https://cdn.icmarkets.com/uploads/FSA/Order_Execution_Policy_FSA.pdf",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        مراجع تنظيمية وفنية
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
      "ما الفرق بين شركات التداول ECN وSTP؟",

    answer:
      "يشير ECN إلى شبكة إلكترونية يمكن من خلالها تجميع عروض الأسعار ومطابقة الأوامر، بينما يشير STP إلى المعالجة الإلكترونية المباشرة للأوامر أو توجيه المعاملات. ويمكن أن يجمع الوسيط بين التقنيتين وفق نموذج التنفيذ وإدارة المخاطر الخاص به.",
  },
  {
    question:
      "هل حساب ECN أفضل من حساب STP؟",

    answer:
      "ليس بالضرورة. تعتمد أفضلية الحساب على إجمالي تكاليف التداول وجودة التنفيذ والسيولة وشروط الحساب والترخيص المالي، وليس على اسم الحساب وحده.",
  },
  {
    question:
      "هل حساب ECN يعني أن السبريد صفر دائماً؟",

    answer:
      "لا. قد يبدأ السبريد من صفر نقطة في ظروف معينة، لكنه يظل متغيراً وقد يتسع أثناء الأخبار الاقتصادية أو انخفاض السيولة. وقد تفرض الشركة عمولة تداول منفصلة حتى عندما يكون السبريد صفراً.",
  },
  {
    question:
      "هل شركات STP تتداول ضد العملاء؟",

    answer:
      "لا يمكن تحديد ذلك من مسمى STP وحده. فقد يكون وسيط عقود الفروقات الطرف المقابل قانونياً لمعاملات العميل، مع استخدام المعالجة الإلكترونية والتحوط لدى مزودي السيولة. ويجب الرجوع إلى اتفاقية العميل وسياسة تنفيذ الأوامر.",
  },
  {
    question:
      "هل جميع حسابات Raw Spread تعتبر حسابات ECN؟",

    answer:
      "لا. يشير Raw Spread أساساً إلى نموذج التسعير الذي يقدم سبريداً خاماً أو منخفضاً مع عمولة منفصلة، بينما يشير ECN إلى بنية إلكترونية مرتبطة بالأسعار والتنفيذ. ولا يثبت وجود سبريد خام أن الوسيط يعمل وفق نموذج ECN حقيقي.",
  },
  {
    question:
      "أيهما أفضل للسكالبينج ECN أم STP؟",

    answer:
      "قد تكون الحسابات منخفضة التكلفة مناسبة من ناحية تنفيذ الصفقات قصيرة الأجل، لكن الاختيار يعتمد على إجمالي السبريد والعمولات والانزلاق السعري وسرعة التنفيذ والسماح بالسكالبينج ضمن شروط الوسيط.",
  },
  {
    question:
      "كيف أتأكد من نموذج التنفيذ الحقيقي لدى شركة التداول؟",

    answer:
      "راجع سياسة تنفيذ الأوامر واتفاقية العميل، وتحقق من صفة الوسيط القانونية والطرف المقابل للمعاملات ومصادر التسعير والعمولات. كما يمكن تقييم شروط التنفيذ المتاحة على الحساب التجريبي، مع الانتباه إلى أن نتائج التنفيذ الفعلي قد تختلف على الحساب الحقيقي.",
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

export default async function ECNvsSTPPage() {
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
            عند البحث عن شركة تداول فوركس،
            قد تجد العديد من الوسطاء يستخدمون
            مصطلحات مثل ECN وSTP وNo Dealing
            Desk لوصف آلية تنفيذ الصفقات
            والوصول إلى السيولة في الأسواق
            المالية.
          </Paragraph>

          <Paragraph>
            وعلى الرغم من ارتباط هذه
            المصطلحات غالباً بالسبريد المنخفض
            والتنفيذ الإلكتروني، فإنها لا
            تعني بالضرورة أن جميع شركات
            التداول التي تستخدمها تعمل
            بالطريقة نفسها أو تقدم ظروف
            تداول متطابقة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب
            نشرح{" "}
            <Strong>
              الفرق بين شركات التداول ECN وSTP
            </Strong>
            ، وكيفية تنفيذ الأوامر، والفرق
            بين هذه النماذج وصناع السوق،
            مع مقارنة عملية لتكاليف التداول
            وبعض الحسابات المتاحة لدى
            شركات الفوركس.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="ecn-vs-stp"
        eyebrow="نماذج تنفيذ أوامر الفوركس"
        title="ما الفرق بين شركات التداول ECN وSTP؟"
      >
        <Paragraph>
          يتمثل الفرق الأساسي بين ECN وSTP
          في طبيعة التقنية المستخدمة للوصول
          إلى السيولة ومعالجة الأوامر.
          حيث يشير ECN إلى شبكة تداول
          إلكترونية، بينما يشير STP إلى
          عملية معالجة وتوجيه المعاملات
          بصورة إلكترونية.
        </Paragraph>

        <ExecutionOverview />

        <Paragraph>
          وفي سوق الفوركس المخصص للأفراد،
          تستخدم بعض الشركات هذه المصطلحات
          أيضاً للتمييز بين أنواع حساباتها،
          خصوصاً الحسابات التي توفر سبريداً
          منخفضاً مع عمولة منفصلة عن الحسابات
          التي تدمج تكلفة التداول داخل السبريد.
        </Paragraph>

        <Paragraph>
          لكن لا ينبغي الخلط بين نموذج
          تنفيذ الأوامر ونموذج تسعير الحساب،
          فقد توفر الشركة أكثر من نوع حساب
          تحت بنية تنفيذ واحدة، كما يمكن
          أن تستخدم تقنيات ECN وSTP معاً.
        </Paragraph>

        <Note title="ECN وSTP ليسا ترخيصين ماليين">
          لا يشير أي من المصطلحين إلى
          ترخيص رقابي أو ضمان لجودة التنفيذ
          أو حماية أموال المتداولين.
          يجب التحقق من الشروط القانونية
          والتنظيمية للوسيط بصورة مستقلة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="what-is-ecn"
        eyebrow="شبكات التداول الإلكترونية"
        title="ما هي شركات التداول ECN وكيف تعمل؟"
      >
        <Paragraph>
          يرمز ECN إلى{" "}
          <Strong>
            Electronic Communication Network
          </Strong>
          ، أي شبكة اتصال إلكترونية يمكن
          استخدامها لربط المشاركين في
          الأسواق المالية وعرض الأسعار
          أو مطابقة أوامر البيع والشراء
          وفق بنية الشبكة.
        </Paragraph>

        <Paragraph>
          وتستفيد الشركات التي تستخدم
          بنية تنفيذ إلكترونية مرتبطة
          بمصادر سيولة متعددة من إمكانية
          تجميع عروض الأسعار القادمة
          من مؤسسات مالية ومزودي سيولة
          مختلفين.
        </Paragraph>

        <ExecutionFlow model="ECN" />

        <SubHeading>
          كيف تحقق شركات ECN إيراداتها؟
        </SubHeading>

        <Paragraph>
          تقدم العديد من الحسابات التي
          تحمل اسم ECN سبريداً خاماً
          أو منخفضاً، مقابل عمولة منفصلة
          على تنفيذ الصفقات. وقد تحصل
          الشركة أيضاً على إيرادات من
          خدمات أو رسوم أخرى وفق شروطها.
        </Paragraph>

        <ModelFeatures
          advantages={[
            "إمكانية الوصول إلى أسعار تنافسية.",
            "سبريد منخفض في ظروف معينة.",
            "وضوح العمولة المنفصلة.",
          ]}
          limitations={[
            "إضافة عمولة إلى تكلفة السبريد.",
            "اتساع السبريد عند ضعف السيولة.",
            "احتمال حدوث انزلاق سعري.",
          ]}
        />

        <Paragraph>
          لا يعني وصف الحساب بأنه ECN
          أن المتداول يحصل بالضرورة على
          وصول مباشر ومستقل إلى سوق ما
          بين البنوك، أو أن الوسيط ليس
          طرفاً مقابلاً قانونياً في
          معاملات عقود الفروقات.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="what-is-stp"
        eyebrow="المعالجة الإلكترونية للأوامر"
        title="ما هي شركات التداول STP وكيف تعمل؟"
      >
        <Paragraph>
          يرمز STP إلى{" "}
          <Strong>
            Straight Through Processing
          </Strong>
          ، وهو مفهوم يشير إلى المعالجة
          الإلكترونية للمعاملات دون الحاجة
          إلى تدخل يدوي في كل مرحلة من
          مراحل التنفيذ.
        </Paragraph>

        <Paragraph>
          وفي صناعة الفوركس وعقود الفروقات،
          قد يستخدم الوسيط تقنية STP
          لتوجيه الأوامر أو تنفيذ معاملات
          التحوط مع مزودي السيولة والجهات
          المالية الخارجية بحسب سياسة
          التنفيذ وإدارة المخاطر.
        </Paragraph>

        <ExecutionFlow model="STP" />

        <SubHeading>
          كيف تحقق شركات STP إيراداتها؟
        </SubHeading>

        <Paragraph>
          قد تضيف الشركة هامشاً سعرياً
          إلى الأسعار التي تحصل عليها
          من مزودي السيولة، ويظهر هذا
          الهامش ضمن السبريد الذي يدفعه
          المتداول. كما قد تفرض عمولة
          منفصلة، أو تجمع بين الطريقتين.
        </Paragraph>

        <ModelFeatures
          advantages={[
            "معالجة الأوامر إلكترونياً.",
            "إمكانية توفر حسابات دون عمولة منفصلة.",
            "تنوع خيارات التسعير والحسابات.",
          ]}
          limitations={[
            "قد يتضمن السبريد هامشاً إضافياً.",
            "تختلف الجودة حسب مصادر السيولة.",
            "لا يضمن غياب الانزلاق السعري.",
          ]}
        />

        <Paragraph>
          لا يشترط أن يكون حساب STP
          أعلى تكلفة من حساب ECN، فقد
          تتوفر حسابات STP بظروف تداول
          تنافسية، خصوصاً عندما تكون
          تكلفتها الإجمالية أقل بعد
          احتساب جميع الرسوم.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="ecn-stp-comparison"
        eyebrow="مقارنة نماذج التنفيذ"
        title="جدول مقارنة بين شركات ECN وSTP"
      >
        <Paragraph>
          على الرغم من استخدام المصطلحين
          بصورة متكررة لوصف شركات الفوركس،
          فإن هناك اختلافات محتملة في
          طبيعة المعالجة والتسعير والعمولات،
          إلى جانب العديد من الخصائص
          المشتركة.
        </Paragraph>

        <ExecutionComparison />

        <SubHeading>
          هل ECN هو نفسه Raw Spread؟
        </SubHeading>

        <Paragraph>
          لا. يشير Raw Spread إلى نموذج
          تسعير الحساب، بينما يشير ECN
          إلى بنية إلكترونية تتعلق
          بالأسعار وتنفيذ الأوامر.
          ولذلك لا يكفي وجود سبريد يبدأ
          من صفر نقطة لإثبات استخدام
          شركة التداول لنموذج ECN.
        </Paragraph>

        <Paragraph>
          ويمكنك الاطلاع على دليل{" "}
          <InternalLink href={LINKS.standardVsRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>{" "}
          للتعرف بصورة أوسع على نماذج
          التسعير المختلفة داخل شركات
          الفوركس.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="ecn-stp-market-maker"
        eyebrow="صناع السوق وغرف التداول"
        title="الفرق بين ECN وSTP وصناع السوق Market Maker"
      >
        <Paragraph>
          صانع السوق، المعروف باسم{" "}
          <Strong>Market Maker</Strong>
          ، هو جهة توفر أسعار شراء
          وبيع، وقد تتعامل بصفتها
          الطرف المقابل للمتداول
          في المعاملات المالية.
        </Paragraph>

        <Paragraph>
          وفي عقود الفروقات، قد يدير
          الوسيط بعض المخاطر داخلياً،
          أو يقوم بالتحوط من تعرضه
          للسوق لدى مؤسسات مالية
          ومزودي سيولة خارجيين.
        </Paragraph>

        <ExecutionModels />

        <SubHeading>
          هل شركات ECN وSTP لا تتداول ضد العميل؟
        </SubHeading>

        <Paragraph>
          تعتبر هذه إحدى أكثر العبارات
          التسويقية انتشاراً بين شركات
          التداول، لكنها بحاجة إلى
          التمييز بين الطرف المقابل
          قانونياً للصفقة والطريقة
          التي يدير بها الوسيط مخاطرها.
        </Paragraph>

        <Paragraph>
          فقد يكون الوسيط الطرف المقابل
          لمعاملة العميل، وفي الوقت
          نفسه يتحوط من تعرضه المالي
          لدى مزود سيولة خارجي باستخدام
          تقنيات إلكترونية.
        </Paragraph>

        <Note title="لا تحكم على الوسيط من نموذج التنفيذ وحده">
          قد يقدم صانع سوق مرخص شروط
          تداول مناسبة، بينما لا يضمن
          استخدام مسمى ECN أو STP سلامة
          الأموال أو نزاهة التنفيذ.
          اقرأ دليل{" "}
          <InternalLink href={LINKS.clientFunds}>
            كيف تحمي شركات التداول أموال العملاء
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="spreads-and-commissions"
        eyebrow="تكاليف تنفيذ الصفقات"
        title="مقارنة السبريد والعمولات بين ECN وSTP"
      >
        <Paragraph>
          تعتبر تكلفة التداول من أهم
          العوامل التي يجب دراستها عند
          مقارنة شركات ECN وSTP، خصوصاً
          للمتداولين الذين يفتحون ويغلقون
          عدداً كبيراً من الصفقات.
        </Paragraph>

        <TradingCostExample />

        <Paragraph>
          في المثال السابق، بلغت تكلفة
          حساب ECN الافتراضي 9 دولارات،
          بينما بلغت تكلفة حساب STP
          الافتراضي 12 دولاراً، بفارق
          3 دولارات للعقد القياسي.
        </Paragraph>

        <Paragraph>
          ولكن إذا اتسع السبريد في
          حساب ECN وأصبح 0.6 نقطة،
          فإن تكلفة السبريد تصبح
          6 دولارات، لتبلغ التكلفة
          الإجمالية مع العمولة 13 دولاراً،
          أي أعلى من الحساب الآخر
          في المثال نفسه.
        </Paragraph>

        <SubHeading>
          متى تتساوى تكلفة الحسابين؟
        </SubHeading>

        <Paragraph>
          في هذا المثال، تتساوى التكلفة
          عندما يبلغ سبريد حساب ECN
          مقدار 0.5 نقطة، لأن تكلفة
          السبريد تصبح 5 دولارات،
          تضاف إليها عمولة 7 دولارات،
          ليصبح الإجمالي 12 دولاراً.
        </Paragraph>

        <Note title="احسب التكلفة الإجمالية وليس السبريد وحده">
          يجب احتساب السبريد والعمولة
          الكاملة لفتح وإغلاق الصفقة،
          ومع مراعاة{" "}
          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس
          </InternalLink>{" "}
          عند الاحتفاظ بالصفقات مفتوحة،
          بالإضافة إلى أثر الانزلاق السعري.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="execution-and-liquidity"
        eyebrow="السيولة وجودة التنفيذ"
        title="سرعة التنفيذ والانزلاق السعري في حسابات ECN وSTP"
      >
        <Paragraph>
          لا تعتمد جودة تنفيذ الصفقات
          على اسم الحساب فقط، وإنما
          تتأثر بالبنية التقنية للوسيط،
          ومصادر السيولة، والاتصال
          بخوادم التداول، وظروف السوق.
        </Paragraph>

        <ExecutionQuality />

        <SubHeading>
          هل حساب ECN يمنع الانزلاق السعري؟
        </SubHeading>

        <Paragraph>
          لا. يمكن أن يحدث الانزلاق
          السعري في حسابات ECN وSTP
          عندما يتغير السعر بين لحظة
          إرسال الأمر ولحظة تنفيذه.
          وقد يكون الانزلاق إيجابياً
          أو سلبياً بحسب حركة الأسعار
          والسيولة المتاحة.
        </Paragraph>

        <SubHeading>
          هل توفر هذه الحسابات تنفيذاً أسرع دائماً؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة، فسرعة التنفيذ
          تتأثر بعوامل متعددة، مثل موقع
          خادم التداول، والمسافة بين
          المتداول والخادم، وكفاءة
          أنظمة معالجة الأوامر، وحجم
          الصفقة والسيولة المتاحة.
        </Paragraph>

        <WarningBox title="التنفيذ أثناء الأخبار الاقتصادية">
          قد تتسع فروق الأسعار وتزداد
          احتمالات الانزلاق السعري
          أثناء صدور البيانات الاقتصادية
          المهمة، حتى لدى الوسطاء
          الذين يقدمون حسابات بسبريد
          خام أو يستخدمون تقنيات
          تنفيذ إلكترونية متقدمة.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="selected-brokers"
        eyebrow="شركات وحسابات التداول"
        title="شركات تداول توفر حسابات بسبريد خام ومنخفض"
      >
        <Paragraph>
          توفر العديد من شركات الفوركس
          حسابات مخصصة للمتداولين الذين
          يفضلون سبريداً منخفضاً مع
          عمولة تداول منفصلة، سواء
          كانت هذه الحسابات تحمل
          اسم ECN أو Raw Spread أو
          أسماء تجارية أخرى.
        </Paragraph>

        <Paragraph>
          فيما يلي ثلاثة أمثلة على
          شركات تداول مدرجة ضمن
          دليل بروكر العرب، مع بعض
          مواصفات حساباتها المعلنة.
        </Paragraph>

        <SelectedBrokers brokers={brokers} />

        <Paragraph>
          يجب الانتباه إلى أن السبريد
          الذي يبدأ من صفر نقطة يختلف
          عن متوسط السبريد الفعلي.
          ولذلك لا يمكن اعتبار الحد
          الأدنى للسبريد لدى شركة
          أفضل بالضرورة من متوسط
          السبريد المعلن لدى شركة أخرى.
        </Paragraph>

        <Paragraph>
          كما أن وجود اسم ECN أو Raw
          Spread على الحساب لا يمثل
          بحد ذاته إثباتاً لنموذج
          تنفيذ الصفقات الحقيقي.
          ينبغي مراجعة وثائق التداول
          واتفاقية العميل والكيان
          القانوني المسؤول عن الحساب.
        </Paragraph>

        <CompareAccountsCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="which-model-is-better"
        eyebrow="اختيار حساب التداول"
        title="أيهما أفضل ECN أم STP حسب استراتيجية التداول؟"
      >
        <Paragraph>
          لا توجد إجابة واحدة تناسب
          جميع المتداولين. فالاختيار
          يعتمد على عدد الصفقات
          ومدتها وحجمها والأدوات
          المتداولة والتكلفة الإجمالية
          وشروط التنفيذ لدى الوسيط.
        </Paragraph>

        <TradingStyles />

        <SubHeading>
          كيف تختار بين حساب ECN وحساب STP؟
        </SubHeading>

        <Paragraph>
          ابدأ بمقارنة التكاليف الفعلية،
          ثم راجع شروط تنفيذ الأوامر
          ومدى سماح الشركة باستراتيجيتك،
          ولا تكتف بمقارنة الحد الأدنى
          للسبريد أو سرعة التنفيذ المعلنة.
        </Paragraph>

        <Paragraph>
          ومن المهم أيضاً التحقق
          من سياسة الشركة المتعلقة
          بالانزلاق السعري والعمولات
          والرافعة المالية، إلى جانب{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          والجهة الرقابية التي تشرف
          على الكيان المسؤول عن حسابك.
        </Paragraph>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          تركز شبكات ECN على الربط
          الإلكتروني بين مصادر الأسعار
          والمشاركين أو مطابقة الأوامر،
          بينما تركز تقنية STP على
          معالجة وتوجيه المعاملات
          إلكترونياً حسب بنية التنفيذ.
        </Paragraph>

        <Paragraph>
          لكن هذه النماذج قد تتداخل
          في طريقة عمل شركات الفوركس،
          ولا يمثل أي منها ضماناً
          لانخفاض التكاليف أو سرعة
          التنفيذ أو أمان الأموال.
        </Paragraph>

        <Paragraph>
          لذلك فإن تقييم الوسيط
          بناءً على جودة التنفيذ
          الفعلية وإجمالي تكاليف التداول
          والرقابة المالية أكثر أهمية
          من اتخاذ القرار اعتماداً
          على المسمى التسويقي للحساب وحده.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول شركات ECN وSTP"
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
              الفروقات على مخاطر مالية
              مرتفعة وقد يؤدي إلى خسارة
              كامل رأس المال. لا يضمن
              أي نموذج لتنفيذ الأوامر
              تحقيق الأرباح أو الحماية
              من خسائر التداول. هذا المحتوى
              لأغراض تعليمية ولا يمثل
              توصية استثمارية.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}