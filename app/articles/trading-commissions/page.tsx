import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Receipt,
  Calculator,
  DollarSign,
  ArrowLeftRight,
  ArrowLeft,
  ExternalLink,
  Percent,
  Clock,
  Monitor,
  Info,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
  Coins,
  Layers,
  Wallet,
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
   ARABIC ARTICLE — TRADING COMMISSIONS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "trading-commissions";

const HERO_IMAGE =
  "/articles/trading-commissions.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "ما هي عمولات التداول وكيف يتم احتسابها؟",

  seoTitle:
    "عمولات التداول وكيفية احتسابها",

  titleMain:
    "ما هي عمولات التداول",

  titleHighlight:
    "وكيف يتم احتسابها؟",

  description:
    "تعرف على عمولات التداول وكيفية حسابها في الفوركس والذهب والأسهم، والفرق بين عمولة فتح وإغلاق الصفقة، مع مقارنة رسوم شركات التداول وأمثلة عملية.",

  subcategory:
    "حسابات التداول وتكاليفه",

  articleType:
    "دليل تكاليف التداول",

  breadcrumb:
    "عمولات التداول وكيفية حسابها",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-13",

  modified:
    "2026-12-13",

  heroAlt:
    "عمولات التداول وكيفية احتساب رسوم صفقات الفوركس والذهب والأسهم ومقارنة تكاليف شركات التداول",

  heroCaption:
    "دليل لفهم طرق احتساب عمولات التداول والرسوم التي يدفعها المتداول عند تنفيذ الصفقات.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",
  compare: "/compare",
  compareAccounts: "/compare-accounts",
  lowestSpread: "/lowest-spread-brokers",
  licenses: "/licenses",
  tools: "/tools",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  goldProfitLoss:
    "/articles/gold-trading-profit-loss-calculation",

  platforms:
    "/articles/mt4-vs-mt5",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  exness:
    "https://get.exness.help/hc/en-us/articles/17537767270556-Raw-Spread-account",

  xs:
    "https://www.xs.com/en/accounts/account-types/professional/elite-account/",

  icmarkets:
    "https://cdn.icmarkets.com/uploads/FSA/Forex-Product-Specificiation-Sheet.pdf",

  pepperstone:
    "https://pepperstone.com/en-ae/trading/costs-and-fees",

  tickmill:
    "https://www.tickmill.com/trading/raw-account",

  mt4:
    "https://www.metatrader4.com/en/trading-platform/help/overview/terminal/terminal_account_history",

  mt5:
    "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",

  mt5History:
    "https://www.metatrader5.com/en/mobile-trading/iphone/help/history",
};

const sources = [
  {
    title: "Exness — مواصفات حساب Raw Spread",
    url: RESEARCH.exness,
  },
  {
    title: "XS — مواصفات حساب Elite والعمولات",
    url: RESEARCH.xs,
  },
  {
    title: "IC Markets Global — مواصفات تداول الفوركس",
    url: RESEARCH.icmarkets,
  },
  {
    title: "Pepperstone — تكاليف ورسوم التداول",
    url: RESEARCH.pepperstone,
  },
  {
    title: "Tickmill — مواصفات حساب Raw",
    url: RESEARCH.tickmill,
  },
  {
    title: "MetaTrader 4 — دليل سجل الحساب",
    url: RESEARCH.mt4,
  },
  {
    title: "MetaTrader 5 — تنفيذ الصفقات واحتساب العمولات",
    url: RESEARCH.mt5,
  },
  {
    title: "MetaTrader 5 — سجل عمليات التنفيذ",
    url: RESEARCH.mt5History,
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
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
  if (!broker.real_account_url) {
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

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
========================================================= */

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Trading Commissions AR] Broker query:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);
        const nameEn = normalizeName(broker.name_en);
        const name = normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) => normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );
      });

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,
          displayName: item.name,
        });
      }
    }

    return selected;

  } catch (error) {
    console.error(
      "[Trading Commissions AR] Request:",
      error
    );

    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما هي عمولات التداول؟",

    answer:
      "عمولات التداول هي رسوم مباشرة قد يفرضها الوسيط مقابل تنفيذ عمليات الشراء والبيع. ويمكن احتسابها لكل لوت أو سهم أو عقد، أو كنسبة مئوية من قيمة العملية، أو كمبلغ ثابت لكل أمر منفذ.",
  },
  {
    question:
      "كم تبلغ عمولة اللوت الواحد في الفوركس؟",

    answer:
      "تختلف عمولة اللوت حسب شركة التداول والحساب والمنصة. فإذا كانت العمولة 3.50 دولار لكل جانب من الصفقة، فإن إجمالي عمولة فتح وإغلاق لوت واحد يبلغ 7 دولارات، قبل إضافة السبريد والرسوم الأخرى.",
  },
  {
    question:
      "هل التداول بدون عمولة يعني عدم وجود رسوم؟",

    answer:
      "لا. قد لا يفرض الوسيط عمولة منفصلة، ولكنه يحصل على مقابل ضمن السبريد أو يفرض رسوم تمويل وتبييت وتحويل عملات. لذلك يجب مراجعة التكلفة الإجمالية وليس العمولة وحدها.",
  },
  {
    question:
      "هل يتم خصم عمولة التداول من الصفقات الخاسرة؟",

    answer:
      "نعم. ترتبط عمولة التداول عادة بتنفيذ العملية وحجمها، وليس بتحقيق الربح. لذلك يمكن خصم العمولة سواء انتهت الصفقة بربح أو خسارة.",
  },
  {
    question:
      "هل تُخصم العمولة عند فتح الصفقة أم عند إغلاقها؟",

    answer:
      "يعتمد ذلك على نظام الوسيط. قد يتم خصم عمولة لكل جانب عند تنفيذه، أو خصم العمولة الكاملة عند فتح المركز، أو تسوية بعض العمولات بصورة دورية وفق شروط الحساب.",
  },
  {
    question:
      "هل تؤثر الرافعة المالية على عمولة التداول؟",

    answer:
      "لا يؤدي تغيير الرافعة المالية وحده بالضرورة إلى تغيير العمولة إذا بقي حجم الصفقة وطريقة التسعير ثابتين. لكن زيادة حجم المركز باستخدام الرافعة قد تؤدي إلى ارتفاع العمولة والمخاطر المالية.",
  },
  {
    question:
      "كيف أعرف عمولة التداول التي تم خصمها من حسابي؟",

    answer:
      "يمكن مراجعة سجل الحساب في MT4 أو سجل عمليات التنفيذ في MT5 والبحث عن خانة Commission. كما ينبغي مراجعة الرسوم المنفصلة وعمليات الرصيد وكشف الحساب الصادر عن الوسيط.",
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
    "عمولات التداول",
    "تكاليف التداول",
    "عمولات الفوركس",
    "حسابات التداول",
    "عمولة اللوت",
    "رسوم شركات التداول",
  ],

  keywords: [
    "ما هي عمولات التداول",
    "عمولات التداول",
    "كيفية حساب عمولات التداول",
    "حساب عمولة التداول",
    "عمولة اللوت الواحد",
    "عمولات الفوركس",
    "عمولة تداول الذهب",
    "عمولات تداول الأسهم",
    "عمولات شركات التداول",
    "رسوم التداول",
    "تكاليف التداول",
    "عمولة فتح الصفقة",
    "عمولة إغلاق الصفقة",
    "الفرق بين السبريد والعمولة",
    "حساب عمولة الفوركس",
    "الحد الأدنى لعمولة التداول",
    "Trading Commission",
    "Per Side Commission",
    "Round Turn Commission",
  ],

  about: [
  {
    "@type": "Thing",
    name: "Trading Commissions",
  },
  {
    "@type": "Thing",
    name: "Forex Trading",
  },
  {
    "@type": "Thing",
    name: "Transaction Costs",
  },
  {
    "@type": "Thing",
    name: "Contracts for Difference",
  },
  {
    "@type": "Thing",
    name: "MetaTrader 4",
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
    id: "what-are-commissions",
    label: "ما هي عمولات التداول؟",
  },
  {
    id: "commission-types",
    label: "أنواع عمولات التداول",
  },
  {
    id: "commission-calculation",
    label: "كيفية احتساب عمولات التداول",
  },
  {
    id: "lot-commission",
    label: "حساب العمولة حسب حجم اللوت",
  },
  {
    id: "broker-commissions",
    label: "مقارنة عمولات شركات التداول",
  },
  {
    id: "commission-deduction",
    label: "متى يتم خصم عمولة التداول؟",
  },
  {
    id: "platform-commissions",
    label: "معرفة العمولة في MT4 وMT5",
  },
  {
    id: "leverage-commissions",
    label: "تأثير الرافعة المالية على العمولة",
  },
  {
    id: "trading-costs",
    label: "كيف تقارن تكاليف التداول؟",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة والمصادر",
  },
];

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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   EXTERNAL SOURCE LINK
========================================================= */

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />
    </a>
  );
}

/* =========================================================
   NUMERICAL VALUE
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
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: ReactNode;
}) {
  return (
    <figure className="!my-6 w-full min-w-0">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden sm:block">

          <table
            dir="rtl"
            className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center"
          >

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-2 py-3.5 !text-center text-[12px] font-black !leading-6 !text-white lg:px-3 lg:text-[14px]"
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
                  className="border-b border-[#dce6ef] odd:bg-white even:bg-[#f5f8fc] last:border-b-0"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-2 py-3.5 !text-center align-middle text-[12px] !leading-6 lg:px-3 lg:text-[13px] ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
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

        {/* MOBILE CARDS */}

        <div
          dir="rtl"
          className="divide-y divide-[#dce6ef] sm:hidden"
        >

          <div className="bg-[#102747] px-3 py-3 text-center text-[13px] font-black !text-white">
            {headers[0]}
          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-2 text-[13px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div className="grid grid-cols-2 gap-2">

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[10px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[12px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   TRADING COMMISSIONS SUMMARY
========================================================= */

function CommissionSummary() {

  const items = [
    {
      title: "عمولة لكل جانب",
      subtitle: "Per Side",
      value: "$3.50",
      description:
        "عمولة تنفيذ جانب واحد من صفقة بحجم لوت قياسي.",
      icon: Receipt,
    },
    {
      title: "العمولة الكاملة",
      subtitle: "Round Turn",
      value: "$7.00",
      description:
        "إجمالي عمولة فتح الصفقة وإغلاقها بالحجم نفسه.",
      icon: ArrowLeftRight,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <Receipt
            size={26}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-7 !text-white sm:text-[21px]">
            عمولات التداول في سطور
          </div>

          <div className="text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            مثال لاحتساب عمولة اللوت الواحد
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">

                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[11px] font-black !leading-5 text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[9px] font-semibold text-slate-500 sm:text-[11px]"
                  >
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[27px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[38px]"
              >
                {item.value}
              </div>

              <div className="mt-2 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Info
          size={18}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          مثال افتراضي لعمولة قدرها 3.50 دولار لكل
          لوت لكل جانب. لا تشمل الأرقام السبريد
          أو التبييت أو الرسوم الإضافية.
        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   COMMISSION TYPES
========================================================= */

function CommissionTypes() {

  const items = [
    {
      title: "عمولة لكل لوت",
      subtitle: "Per Lot",
      description:
        "مبلغ يعتمد على عدد اللوتات المنفذة، وهو شائع في حسابات الفوركس وبعض عقود الفروقات.",
      example: "$3.50 / Lot",
      icon: Layers,
    },
    {
      title: "عمولة بنسبة مئوية",
      subtitle: "Percentage Based",
      description:
        "نسبة من القيمة الاسمية للعملية، وقد تستخدم في تداول الأسهم والعملات الرقمية.",
      example: "0.10%",
      icon: Percent,
    },
    {
      title: "عمولة لكل سهم",
      subtitle: "Per Share",
      description:
        "مبلغ محدد لكل سهم يتم شراؤه أو بيعه، وقد يخضع لحد أدنى لكل أمر.",
      example: "$0.005 / Share",
      icon: BarChart3,
    },
    {
      title: "عمولة ثابتة",
      subtitle: "Fixed Commission",
      description:
        "رسم ثابت لكل أمر منفذ وفق سياسة الوسيط، بصرف النظر عن عدد الأسهم ضمن شروط التسعير.",
      example: "$2 / Order",
      icon: Wallet,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[10px] font-semibold text-[#176ac8] sm:text-[12px]"
                >
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div
              dir="ltr"
              className="mt-3 rounded-lg bg-[#f5f8fc] px-3 py-2 text-center text-[14px] font-black tabular-nums text-[#176ac8] sm:text-[16px]"
            >
              {item.example}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   STATIC FORMULA BOX
========================================================= */

function FormulaBox({
  title,
  formula,
  example,
  result,
}: {
  title: string;
  formula: string;
  example: string;
  result: string;
}) {
  return (
    <div className="!my-4 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-2 bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Calculator
          size={19}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
          {title}
        </div>

      </div>

      <div className="p-3 sm:p-4">

        <div className="text-center text-[12px] font-bold !leading-7 text-[#102747] sm:text-[15px]">
          {formula}
        </div>

        <div className="mt-3 flex flex-col items-center justify-between gap-2 rounded-lg bg-[#f5f8fc] px-3 py-3 sm:flex-row">

          <div
            dir="ltr"
            className="text-center text-[13px] font-semibold tabular-nums text-slate-600 sm:text-[16px]"
          >
            {example}
          </div>

          <div
            dir="ltr"
            className="text-[24px] font-black tabular-nums text-[#176ac8]"
          >
            {result}
          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   LOT COMMISSION TABLE
========================================================= */

function LotCommissionTable() {

  const sizes = [
    0.01,
    0.10,
    0.50,
    1,
    2,
    5,
  ];

  return (
    <DataTable
      headers={[
        "حجم الصفقة",
        "عمولة الفتح",
        "عمولة الإغلاق",
        "العمولة الكاملة",
      ]}
      widths={[
        "25%",
        "25%",
        "25%",
        "25%",
      ]}
      rows={sizes.map((size) => {

        const side = size * 3.5;

        return [
          <bdi
            key="lot"
            dir="ltr"
            className="font-black tabular-nums"
          >
            {size.toFixed(2)} Lot
          </bdi>,

          <Value key="open">
            ${side.toFixed(3).replace(/0$/, "")}
          </Value>,

          <Value key="close">
            ${side.toFixed(3).replace(/0$/, "")}
          </Value>,

          <Value key="total">
            ${(size * 7).toFixed(2)}
          </Value>,
        ];
      })}
      caption="أمثلة حسابية بافتراض عمولة 3.50 دولار لكل لوت لكل جانب، دون حد أدنى للعمولة أو تقريب إضافي يفرضه الوسيط."
    />
  );
}

/* =========================================================
   VERIFIED BROKER COMMISSIONS
========================================================= */

const BROKER_COMMISSIONS = [
  {
    name: "Exness",
    slug: "exness",
    account: "Raw Spread",
    platform: "MT4 / MT5",
    side: "حتى $3.50",
    total: "حتى $7.00",
    source: RESEARCH.exness,
  },
  {
    name: "XS",
    slug: "xs",
    account: "Elite",
    platform: "MT4 / MT5",
    side: "$3.00*",
    total: "$6.00",
    source: RESEARCH.xs,
  },
  {
    name: "IC Markets Global",
    slug: "ic-markets",
    account: "Raw Spread",
    platform: "MT4",
    side: "$3.50*",
    total: "$7.00",
    source: RESEARCH.icmarkets,
  },
  {
    name: "Pepperstone",
    slug: "pepperstone",
    account: "Razor",
    platform: "Pepperstone Platform",
    side: "$3.50",
    total: "$7.00",
    source: RESEARCH.pepperstone,
  },
  {
    name: "Tickmill",
    slug: "tickmill",
    account: "Raw",
    platform: "حسب الحساب",
    side: "$3.00",
    total: "$6.00",
    source: RESEARCH.tickmill,
  },
];

function BrokerCommissionTable() {

  return (
    <DataTable
      headers={[
        "شركة التداول",
        "الحساب والمنصة",
        "لكل جانب",
        "فتح وإغلاق",
        "المصدر",
      ]}
      widths={[
        "22%",
        "26%",
        "17%",
        "17%",
        "18%",
      ]}
      rows={BROKER_COMMISSIONS.map((item) => [

        <Link
  key="name"
  href={`/brokers/${item.slug}`}
  aria-label={`تقييم شركة ${item.name}`}
  className="!inline-flex items-center gap-1.5 text-[17px] font-black !leading-7 !text-[#176ac8] !no-underline transition hover:!underline sm:text-[16px] lg:text-[17px]"
>
  <bdi dir="ltr">
    {item.name}
  </bdi>

  <ArrowLeft
    size={15}
    className="shrink-0"
  />
</Link>,

        <div key="account">

          <div
            dir="ltr"
            className="font-bold text-[#102747]"
          >
            {item.account}
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-500">
            {item.platform}
          </div>

        </div>,

        <span
          key="side"
          className="font-bold tabular-nums text-slate-600"
        >
          {item.side}
        </span>,

        <span
          key="total"
          className="font-black tabular-nums text-[#176ac8]"
        >
          {item.total}
        </span>,

        <SourceLink
          key="source"
          href={item.source}
        >
          الرسوم الرسمية
        </SourceLink>,

      ])}
      caption={
        <>
          عمولات منشورة لحسابات مختارة عند تداول
          لوت قياسي من الفوركس وفق التسعير بالدولار
          الأمريكي. تمت مراجعة المصادر في 13 ديسمبر
          2026. الأرقام لا تشمل السبريد والرسوم الأخرى.
          <span className="mt-1 block">
            * قيمة مكافئة حسابياً لنصف العمولة الكاملة
            المنشورة، وليست تأكيداً لتوقيت الخصم.
            تخصم XS عمولة الجانبين عند فتح المركز.
          </span>
        </>
      }
    />
  );
}

/* =========================================================
   COMPACT BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {

  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">
            قارن حسابات شركات التداول
          </div>

          <div className="text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            التقييمات والعمولات وشروط الحسابات
          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LOGO AND RATING */}

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[95px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[100px] lg:!h-[90px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className="!m-0 !block !h-[95px] !w-[220px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[100px] sm:!w-[220px] lg:!h-[85px] lg:!w-[220px]"
                  />

                ) : (

                  <span
                    dir="ltr"
                    className="text-center text-[16px] font-black text-[#102747]"
                  >
                    {broker.displayName}
                  </span>

                )}

              </Link>

              <div className="flex min-h-[62px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[15px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-1.5 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

              </div>

            </div>

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "عمولات وتكاليف التداول",
                "أنواع الحسابات والمنصات",
                "التراخيص والرقابة",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
              >

                تقييم الشركة

                <ArrowLeft
                  size={14}
                  className="shrink-0"
                />

              </Link>

              {hasValidReferral(broker) ? (

                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`فتح حساب لدى ${broker.displayName}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  فتح حساب

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  الرابط غير متاح
                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة الشركات

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          مقارنة الحسابات

          <ArrowLeft
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          الشركات معروضة دون ترتيب تفضيلي.
          قد يحصل بروكر العرب على مقابل من بعض
          روابط الإحالة التجارية. تختلف الخدمات
          وشروط الحسابات حسب الدولة والكيان التنظيمي.
          ينطوي تداول عقود الفروقات على مخاطر مالية مرتفعة.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   COMMISSION DEDUCTION TIMING
========================================================= */

function CommissionDeduction() {

  const items = [
    {
      title: "الخصم عند كل تنفيذ",
      subtitle: "Per Side",
      description:
        "يُخصم جزء العمولة عند فتح المركز، والجزء الآخر عند إغلاقه وفق حجم التنفيذ.",
      opening: "$3.50",
      closing: "$3.50",
      total: "$7.00",
      icon: ArrowLeftRight,
    },
    {
      title: "خصم العمولة مقدماً",
      subtitle: "Upfront Round Turn",
      description:
        "تُخصم العمولة الكاملة للفتح والإغلاق عند فتح المركز وفق نظام الحساب.",
      opening: "$7.00",
      closing: "$0.00",
      total: "$7.00",
      icon: Clock,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[10px] text-[#176ac8] sm:text-[12px]"
                >
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="rounded-lg bg-[#f5f8fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  عند الفتح
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[22px] font-black tabular-nums text-[#102747]"
                >
                  {item.opening}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  عند الإغلاق
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[22px] font-black tabular-nums text-[#102747]"
                >
                  {item.closing}
                </div>

              </div>

            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#edf4fc] px-3 py-2.5">

              <div className="text-[12px] font-black text-[#102747]">
                إجمالي العمولة
              </div>

              <div
                dir="ltr"
                className="text-[21px] font-black tabular-nums text-[#176ac8]"
              >
                {item.total}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   METATRADER HISTORY GUIDE
========================================================= */

function PlatformHistoryGuide() {

  const platforms = [
    {
      name: "MetaTrader 4",
      subtitle: "MT4",
      steps: [
        "افتح نافذة Terminal من قائمة View أو باستخدام Ctrl+T.",
        "انتقل إلى تبويب Account History وحدد الفترة المطلوبة.",
        "راجع خانة Commission في سجل الصفقات وكشف الحساب.",
      ],
      source: RESEARCH.mt4,
    },
    {
      name: "MetaTrader 5",
      subtitle: "MT5",
      steps: [
        "افتح نافذة Toolbox باستخدام Ctrl+T.",
        "انتقل إلى History واختر عرض عمليات التنفيذ Deals.",
        "راجع Commission وFee وأي عمليات خصم منفصلة ضمن سجل الرصيد.",
      ],
      source: RESEARCH.mt5,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {platforms.map((platform) => (

        <div
          key={platform.name}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-3 bg-[#102747] px-4 py-3">

            <Monitor
              size={25}
              className="shrink-0 text-[#e8bd64]"
            />

            <div className="min-w-0 flex-1">

              <div
                dir="ltr"
                className="text-right text-[15px] font-black !text-white sm:text-[18px]"
              >
                {platform.name}
              </div>

              <div className="text-[10px] text-slate-300">
                مراجعة سجل التداول
              </div>

            </div>

          </div>

          <div className="flex-1 space-y-3 p-4">

            {platform.steps.map((step, index) => (

              <div
                key={step}
                className="flex items-start gap-2.5"
              >

                <div
                  dir="ltr"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]"
                >
                  {index + 1}
                </div>

                <div className="text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
                  {step}
                </div>

              </div>

            ))}

          </div>

          <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px]">

            <SourceLink href={platform.source}>
              دليل المنصة الرسمي
            </SourceLink>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   LEVERAGE AND COMMISSION TABLE
========================================================= */

function LeverageCommissionTable() {

  const leverageValues = [
    10,
    50,
    100,
    500,
  ];

  return (
    <DataTable
      headers={[
        "الرافعة المالية",
        "قيمة الصفقة",
        "الهامش المطلوب",
        "العمولة الكاملة",
      ]}
      rows={leverageValues.map((leverage) => [

        <bdi key="leverage" dir="ltr">
          1:{leverage}
        </bdi>,

        <Value key="notional">
          $100,000
        </Value>,

        <Value key="margin">
          ${(100000 / leverage).toLocaleString("en-US")}
        </Value>,

        <Value key="commission">
          $7.00
        </Value>,

      ])}
      caption="مثال تعليمي لصفقة بقيمة اسمية قدرها 100,000 دولار، بافتراض هامش ثابت وعمولة كاملة قدرها 7 دولارات. لا يمثل المثال توصية باستخدام رافعة مالية معينة."
    />
  );
}

/* =========================================================
   COST REVIEW CHECKLIST
========================================================= */

function CostReviewChecklist() {

  const items = [
    {
      title: "وحدة احتساب العمولة",
      description:
        "تحقق هل الرسوم لكل لوت أم سهم أم نسبة من قيمة العملية.",
      icon: Calculator,
    },
    {
      title: "توقيت الخصم",
      description:
        "راجع هل العمولة لكل جانب أم تُخصم بالكامل عند فتح الصفقة.",
      icon: Clock,
    },
    {
      title: "الحد الأدنى والتقريب",
      description:
        "تحقق من الحد الأدنى لكل أمر وقواعد تقريب الرسوم للأحجام الصغيرة.",
      icon: Coins,
    },
    {
      title: "الرسوم الإجمالية",
      description:
        "أضف السبريد والتبييت وتحويل العملات وأي رسوم تنفيذ أخرى.",
      icon: Receipt,
    },
    {
      title: "عملة الحساب والمنصة",
      description:
        "قد تختلف العمولة عند تغيير عملة الحساب أو منصة التداول.",
      icon: DollarSign,
    },
    {
      title: "الكيان التنظيمي",
      description:
        "راجع شروط الجهة القانونية التي ستفتح الحساب لديها، وليس العلامة التجارية فقط.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

              <Icon size={20} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="divide-y divide-[#dce6ef]">

        {sources.map((source, index) => (

          <div
            key={source.url}
            className="flex items-center gap-3 px-3 py-3 sm:px-4"
          >

            <div
              dir="ltr"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]"
            >
              {index + 1}
            </div>

            <div className="min-w-0 flex-1 text-[12px] !leading-6 sm:text-[14px]">

              <SourceLink href={source.url}>
                {source.title}
              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">
        تاريخ مراجعة المصادر: 13 ديسمبر 2026.
        قد تتغير الرسوم وشروط الحسابات بعد هذا التاريخ.
      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {

  const structuredData = {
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
        __html: JSON.stringify(
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TradingCommissionsPage() {

  const brokers = await getBrokers();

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
            <Strong>
              عمولات التداول
            </Strong>{" "}
            هي الرسوم المباشرة التي قد تفرضها
            شركة الوساطة مقابل تنفيذ صفقات الشراء
            والبيع في الأسواق المالية. وتختلف طريقة
            احتسابها حسب الأداة المالية ونوع الحساب
            وحجم الصفقة والمنصة المستخدمة.
          </Paragraph>

          <Paragraph>
            لا يكفي معرفة أن الوسيط يفرض عمولة
            قدرها 3 أو 7 دولارات، بل يجب معرفة ما إذا
            كان المبلغ يخص فتح الصفقة فقط أم يشمل
            فتحها وإغلاقها، وما إذا كانت هناك رسوم
            أخرى أو حدود دنيا للعمولة.
          </Paragraph>

          <Paragraph>
            يوضح فريق بروكر العرب في هذا الدليل
            كيفية احتساب عمولات التداول في الفوركس
            والذهب والأسهم، مع أمثلة عملية ومقارنة
            للرسوم المنشورة لدى عدد من شركات التداول،
            وشرح كيفية التحقق من المبالغ المخصومة
            فعلياً من حسابك.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          WHAT ARE TRADING COMMISSIONS?
      ===================================================== */}

      <ArticleSection
        id="what-are-commissions"
        title="ما هي عمولات التداول؟"
      >

        <Paragraph>
          تمثل عمولة التداول رسماً مرتبطاً بتنفيذ
          العملية، وقد تُحتسب بصورة منفصلة عن
          سعر الأداة المالية. ولا تعتمد عادة على
          نجاح الصفقة أو فشلها، إذ يمكن خصم العمولة
          من الصفقات الرابحة والخاسرة على حد سواء.
        </Paragraph>

        <CommissionSummary />

        <SubHeading>
          الفرق بين العمولة والسبريد
        </SubHeading>

        <Paragraph>
          العمولة رسم مباشر يظهر عادة في كشف الحساب،
          بينما يمثل السبريد الفرق بين سعري الشراء
          والبيع. وقد يجمع حساب التداول بين النوعين
          من التكلفة، بالإضافة إلى رسوم التبييت
          أو تحويل العملات عند انطباقها.
        </Paragraph>

        <Paragraph>
          وللتعرف بصورة أوسع على نماذج التسعير
          المختلفة، يمكنك قراءة دليلنا حول{" "}
          <InternalLink href={LINKS.standardRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>.
        </Paragraph>

        <Note title="ملاحظة مهمة">
          عدم وجود عمولة منفصلة لا يعني أن التداول
          مجاني، فقد تبقى هناك تكاليف مرتبطة
          بالسبريد أو التمويل أو التنفيذ.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          COMMISSION TYPES
      ===================================================== */}

      <ArticleSection
        id="commission-types"
        title="ما هي أنواع عمولات التداول؟"
      >

        <Paragraph>
          لا تستخدم جميع شركات الوساطة طريقة موحدة
          لتسعير العمولات. وتوجد أربعة نماذج رئيسية
          ينبغي التعرف عليها قبل مقارنة الرسوم.
        </Paragraph>

        <CommissionTypes />

        <SubHeading>
          الحد الأدنى للعمولة
        </SubHeading>

        <Paragraph>
          قد يحدد الوسيط حداً أدنى للعمولة لكل أمر،
          حتى إذا كانت الرسوم الناتجة عن المعادلة
          الأساسية أقل من ذلك الحد.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا كانت عمولة تداول
          الأسهم 0.005 دولار لكل سهم، فإن شراء
          100 سهم ينتج عنه رسم قدره 0.50 دولار.
          لكن إذا كان الحد الأدنى دولاراً واحداً،
          فستبلغ العمولة الفعلية دولاراً واحداً
          للعملية وفق هذا المثال.
        </Paragraph>

        <Note title="ملاحظة مهمة">
          جميع الأرقام الواردة في أمثلة طرق الحساب
          افتراضية، ولا تمثل عروضاً خاصة بشركات
          التداول الواردة لاحقاً.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          COMMISSION CALCULATION
      ===================================================== */}

      <ArticleSection
        id="commission-calculation"
        title="كيف يتم احتساب عمولات التداول؟"
      >

        <Paragraph>
          تعتمد المعادلة الصحيحة لحساب العمولة
          على وحدة التسعير التي يستخدمها الوسيط.
          وفيما يلي أمثلة على أكثر طرق الاحتساب
          شيوعاً في الأسواق المالية.
        </Paragraph>

        <SubHeading>
          أولاً: حساب عمولة تداول الفوركس
        </SubHeading>

        <Paragraph>
          لنفترض فتح صفقة بحجم لوتين على زوج
          اليورو مقابل الدولار، بعمولة قدرها
          3.50 دولار لكل لوت لكل جانب، ثم إغلاق
          المركز بالكامل.
        </Paragraph>

        <FormulaBox
          title="معادلة العمولة لكل لوت"
          formula="العمولة الكاملة = حجم اللوت × عمولة اللوت لكل جانب × 2"
          example="2 × $3.50 × 2"
          result="$14.00"
        />

        <Paragraph>
          أما إذا كانت الشركة تعرض عمولة قدرها
          7 دولارات بصيغة Round Turn، فيكفي ضرب
          حجم اللوت في هذا المبلغ دون مضاعفته مرة أخرى.
        </Paragraph>

        <SubHeading>
          ثانياً: حساب عمولة تداول الأسهم
        </SubHeading>

        <Paragraph>
          إذا اشترى المتداول أسهماً بقيمة 5,000 دولار،
          وكانت العمولة 0.10% من قيمة العملية،
          فإن عمولة الشراء تبلغ 5 دولارات.
          وإذا باع الأسهم لاحقاً بقيمة 5,200 دولار،
          فإن عمولة البيع ترتفع إلى 5.20 دولار.
        </Paragraph>

        <FormulaBox
          title="معادلة العمولة بالنسبة المئوية"
          formula="العمولة = قيمة العملية × نسبة العمولة ÷ 100"
          example="($5,000 × 0.10 ÷ 100) + ($5,200 × 0.10 ÷ 100)"
          result="$10.20"
        />

        <Paragraph>
          يوضح هذا المثال أن عمولتي الفتح والإغلاق
          قد تختلفان عندما تعتمد الرسوم على القيمة
          الفعلية لكل عملية، حتى إذا لم يتغير
          عدد الأسهم المتداولة.
        </Paragraph>

        <SubHeading>
          ثالثاً: حساب عمولة تداول الذهب
        </SubHeading>

        <Paragraph>
          إذا كان الوسيط يفرض عمولة قدرها 3 دولارات
          لكل لوت لكل جانب على الذهب، فإن فتح
          وإغلاق صفقة بحجم نصف لوت يكلف المتداول
          3 دولارات كعمولة إجمالية.
        </Paragraph>

        <FormulaBox
          title="مثال على عمولة تداول الذهب"
          formula="العمولة الكاملة = حجم الصفقة باللوت × العمولة لكل جانب × 2"
          example="0.50 × $3.00 × 2"
          result="$3.00"
        />

        <Paragraph>
          يجب التحقق من حجم عقد الذهب لدى الوسيط،
          لأن مواصفات العقود قد تختلف بين الشركات.
          ويمكنك الاطلاع على دليل{" "}
          <InternalLink href={LINKS.goldProfitLoss}>
            كيفية حساب أرباح وخسائر تداول الذهب
          </InternalLink>{" "}
          لفهم أثر حجم العقد وحركة السعر.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LOT COMMISSION TABLE
      ===================================================== */}

      <ArticleSection
        id="lot-commission"
        title="جدول حساب عمولات التداول حسب حجم اللوت"
      >

        <Paragraph>
          يوضح الجدول التالي كيف تتغير العمولة
          عند زيادة حجم الصفقة أو تقليله، بافتراض
          تسعير ثابت قدره 3.50 دولار لكل لوت
          لكل جانب من العملية.
        </Paragraph>

        <LotCommissionTable />

        <Paragraph>
          في هذا النموذج ترتفع العمولة بالتناسب مع
          حجم التداول. ومع ذلك، قد تختلف المبالغ
          الفعلية للصفقات الصغيرة بسبب الحد الأدنى
          للعمولة أو قواعد التقريب التي يطبقها الوسيط.
        </Paragraph>

        <Paragraph>
          وعلى سبيل المثال، فإن تنفيذ 20 صفقة مكتملة
          شهرياً بحجم لوت واحد وعمولة كاملة قدرها
          7 دولارات لكل صفقة ينتج عنه 140 دولاراً
          من العمولات الشهرية، أو 1,680 دولاراً
          سنوياً إذا استمر حجم التداول نفسه.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          BROKER COMMISSIONS
      ===================================================== */}

      <ArticleSection
        id="broker-commissions"
        title="مقارنة عمولات شركات تداول الفوركس"
      >

        <Paragraph>
          تختلف عمولات الفوركس بين الوسطاء وحتى
          بين الحسابات التابعة للشركة نفسها.
          ويعرض الجدول التالي أمثلة من الرسوم
          المنشورة رسمياً لحسابات محددة لدى
          خمس شركات تداول.
        </Paragraph>

        <BrokerCommissionTable />

        <Paragraph>
          لا يعني انخفاض العمولة أن الحساب هو الأقل
          تكلفة بالضرورة، لأن السبريد الفعلي وجودة
          التنفيذ ورسوم التمويل قد تؤثر على النتيجة
          النهائية.
        </Paragraph>

        <Paragraph>
          كما ينبغي التأكد من الشروط المتاحة
          للمتداولين في السعودية والإمارات والكويت
          وغيرها من الدول العربية، إذ قد تختلف
          الحسابات المتاحة والرسوم حسب الجهة القانونية
          التي تقدم الخدمة.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Note title="ملاحظة مهمة">
          المقارنة توضح العمولة المباشرة فقط،
          ولا تمثل ترتيباً لأفضل شركات التداول
          أو توصية بفتح حساب لدى شركة معينة.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          COMMISSION DEDUCTION
      ===================================================== */}

      <ArticleSection
        id="commission-deduction"
        title="متى يتم خصم عمولة التداول؟"
      >

        <Paragraph>
          تختلف طريقة احتساب العمولة عن توقيت
          خصمها. فقد يعلن الوسيط إجمالي تكلفة
          فتح وإغلاق الصفقة، لكنه يخصم المبلغ
          بالكامل عند فتح المركز بدلاً من تقسيمه
          على العمليتين.
        </Paragraph>

        <CommissionDeduction />

        <Paragraph>
          يوضح المثال السابق طريقتين مختلفتين
          لتحصيل العمولة الإجمالية نفسها.
          وفي بعض الحسابات قد تُجمع العمولات
          أو تُسوى بصورة دورية وفق إعدادات الوسيط.
        </Paragraph>

        <Paragraph>
          ومن الأمثلة الفعلية على الخصم المقدم،
          توضح شركة XS في{" "}
          <SourceLink href={RESEARCH.xs}>
            مواصفات حساب Elite
          </SourceLink>{" "}
          أن العمولة الكاملة للفتح والإغلاق
          تُخصم عند فتح المركز.
        </Paragraph>

        <Paragraph>
          وفي حال إغلاق الصفقة جزئياً أو زيادة
          حجم المركز، يجب مراجعة عمولة عمليات
          التنفيذ المرتبطة به، بدلاً من الاعتماد
          على عدد المراكز المفتوحة فقط.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          METATRADER HISTORY
      ===================================================== */}

      <ArticleSection
        id="platform-commissions"
        title="كيف تعرف عمولة التداول في MT4 وMT5؟"
      >

        <Paragraph>
          لا يحتاج المتداول إلى الاعتماد على
          الرسوم المعلنة في موقع الشركة وحدها،
          إذ يمكنه مراجعة سجل حسابه لمعرفة
          المبالغ التي تم خصمها بالفعل.
        </Paragraph>

        <PlatformHistoryGuide />

        <Paragraph>
          عند مراجعة سجل التداول، انتبه إلى الفرق
          بين Commission التي تشير إلى العمولة،
          وSwap المرتبطة بالتبييت، وFee التي قد
          تمثل رسوماً إضافية في بعض سجلات التنفيذ.
          وقد تظهر بعض العمولات أيضاً ضمن
          عمليات الرصيد المنفصلة.
        </Paragraph>

        <DataTable
          headers={[
            "بيانات العملية",
            "القيمة",
          ]}
          widths={[
            "60%",
            "40%",
          ]}
          rows={[
            [
              "الربح قبل الرسوم",
              <Value key="profit">$50.00</Value>,
            ],
            [
              "عمولة التداول",
              <Value key="commission">-$7.00</Value>,
            ],
            [
              "رسوم التبييت",
              <Value key="swap">-$2.00</Value>,
            ],
            [
              "صافي الربح",
              <Value key="net">$41.00</Value>,
            ],
          ]}
          caption="مثال توضيحي بافتراض أن الربح المعروض يعكس أسعار التنفيذ الفعلية، ولا يشمل العمولة والتبييت المذكورين."
        />

        <Paragraph>
          ويمكنك قراءة دليل{" "}
          <InternalLink href={LINKS.platforms}>
            الفرق بين منصتي MT4 وMT5
          </InternalLink>{" "}
          لمعرفة المزيد حول خصائص المنصتين.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          LEVERAGE
      ===================================================== */}

      <ArticleSection
        id="leverage-commissions"
        title="هل تؤثر الرافعة المالية على عمولات التداول؟"
      >

        <Paragraph>
          يرتبط احتساب العمولة عادة بحجم التداول
          أو القيمة الاسمية للصفقة، وليس بمقدار
          الهامش الذي يودعه المتداول لفتح المركز.
        </Paragraph>

        <Paragraph>
          لذلك فإن تغيير الرافعة المالية مع
          المحافظة على حجم الصفقة نفسه وشروط
          العمولة ذاتها لا يغير تكلفة العمولة
          في المثال التالي.
        </Paragraph>

        <LeverageCommissionTable />

        <Paragraph>
          لكن استخدام الرافعة لزيادة حجم المراكز
          يؤدي إلى ارتفاع العمولات المرتبطة بالحجم،
          وقد يضاعف أيضاً الخسائر المحتملة.
          فالقدرة على فتح صفقة بهامش منخفض
          لا تعني انخفاض تكلفتها أو مخاطرها.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          TOTAL TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="كيف تقارن عمولات وتكاليف التداول بصورة صحيحة؟"
      >

        <Paragraph>
          قبل اختيار حساب تداول، ينبغي مراجعة
          جدول الرسوم ومواصفات العقود وشروط
          التنفيذ، مع الانتباه إلى العناصر التالية.
        </Paragraph>

        <CostReviewChecklist />

        <Paragraph>
          يوفر بروكر العرب أدوات وصفحات متخصصة
          في{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>{" "}
          واستعراض{" "}
          <InternalLink href={LINKS.lowestSpread}>
            شركات التداول ذات السبريد المنخفض
          </InternalLink>.
          كما ننصح بالتحقق من{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          وعدم الاعتماد على انخفاض العمولة وحده
          عند تقييم الوسيط.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول عمولات التداول"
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

      {/* =====================================================
          SECTION 11
          CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="الخلاصة"
      >

        <Paragraph>
          يساعد فهم عمولات التداول على معرفة
          التكلفة الحقيقية لتنفيذ الصفقات، سواء
          كانت الرسوم محسوبة لكل لوت أو سهم أو
          كنسبة من قيمة العملية.
        </Paragraph>

        <Paragraph>
          ومن المهم التمييز بين العمولة لكل جانب
          والعمولة الكاملة، والتحقق من توقيت الخصم
          والحد الأدنى للرسوم، ومراجعة سجل الحساب
          بانتظام للتأكد من تطابق التكاليف الفعلية
          مع شروط التداول المعلنة.
        </Paragraph>

        <Paragraph>
          وأخيراً، فإن انخفاض العمولة لا يضمن
          انخفاض التكلفة الإجمالية أو جودة الوسيط.
          يجب مراعاة السبريد والتنفيذ والرقابة
          التنظيمية ومخاطر التداول قبل اتخاذ
          أي قرار متعلق بفتح حساب.
        </Paragraph>

        <SubHeading>
          المنهجية والمصادر الرسمية
        </SubHeading>

        <Paragraph>
          اعتمد هذا الدليل على مواصفات الحسابات
          وجداول الرسوم المنشورة لدى شركات التداول،
          بالإضافة إلى وثائق منصتي MetaTrader
          الرسمية. وقد تم الفصل بين الأمثلة الحسابية
          الافتراضية والرسوم المنشورة للشركات.
        </Paragraph>

        <ArticleSources />

        <Note title="ملاحظة مهمة">
          هذه المقالة لأغراض تعليمية ومعلوماتية،
          ولا تمثل نصيحة استثمارية أو توصية بالتداول.
          قد تتغير العمولات والرسوم حسب الأداة المالية
          والمنصة والكيان التنظيمي. ينطوي تداول
          الفوركس وعقود الفروقات على مخاطر مرتفعة
          وقد يؤدي إلى خسارة رأس المال.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}