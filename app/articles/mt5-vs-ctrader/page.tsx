import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Globe2,
  ChartCandlestick,
  BarChart3,
  Layers,
  Bot,
  Code2,
  Cloud,
  Wallet,
  Calculator,
  Users,
  CheckCircle2,
  ShieldCheck,
  Info,
  Clock,
  Activity,
  SlidersHorizontal,
  Zap,
  FileText,
  Star,
  Scale,
  TrendingUp,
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
   ARABIC ARTICLE — MT5 VS CTRADER
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "mt5-vs-ctrader";

const HERO_IMAGE =
  "/articles/mt5-vs-ctrader.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "الفرق بين منصتي MT5 وcTrader",

  seoTitle:
    "MT5 أم cTrader؟ مقارنة منصات التداول",

  titleMain:
    "الفرق بين منصتي",

  titleHighlight:
    "MT5 وcTrader",

  description:
    "مقارنة شاملة بين منصتي MetaTrader 5 وcTrader من حيث التحليل الفني وتنفيذ الأوامر والتداول الآلي والرسوم وعمق السوق، وأهم شركات التداول التي تدعم المنصتين.",

  subcategory: CATEGORY,

  articleType:
    "دليل مقارنة منصات التداول",

  breadcrumb:
    "مقارنة MT5 وcTrader",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-22",

  modified:
    "2026-12-22",

  heroAlt:
    "مقارنة منصتي ميتاتريدر 5 وسي تريدر وأدوات التحليل الفني وتنفيذ أوامر التداول في الأسواق المالية",

  heroCaption:
    "تختلف منصتا MetaTrader 5 وcTrader في تجربة الاستخدام وأدوات التداول الآلي والتحليل الفني وإدارة الصفقات.",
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

  ecnStp:
    "/articles/ecn-vs-stp-forex-brokers",

  copyTrading:
    "/articles/what-is-copy-trading",

  spread:
    "/learn-trading/spread",

  fixedVariableSpread:
    "/articles/fixed-vs-variable-spread",

  swap:
    "/articles/forex-swap-fees-calculation",

  leverage:
    "/articles/high-leverage-trading-risks",

  margin:
    "/articles/forex-balance-vs-free-margin",

  stocks:
    "/articles/stocks-vs-cfds",

  icmarkets:
    "/brokers/icmarkets",

  pepperstone:
    "/brokers/pepperstone",

  fxpro:
    "/brokers/fxpro",
};

/* =========================================================
   OFFICIAL PLATFORM LINKS
========================================================= */

const PLATFORM_LINKS = {
  mt5:
    "https://www.metatrader5.com/",

  ctrader:
    "https://ctrader.com/",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "MetaTrader 5 — أدوات التداول والتحليل الفني",

    url:
      "https://www.metatrader5.com/en/trading-platform/technical-analysis",
  },

  {
    title:
      "cTrader — مركز التوثيق الرسمي للمنصة والتداول الآلي",

    url:
      "https://help.ctrader.com/",
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "IC Markets",

    aliases: [
      "icmarkets",
      "ic-markets",
      "ic-markets-global",
    ],

    description:
      "قارن حسابات Raw Spread ومنصتي MT5 وcTrader والعمولات المتاحة على كل منصة.",
  },

  {
    name: "Pepperstone",

    aliases: [
      "pepperstone",
    ],

    description:
      "تعرف على حسابات Standard وRazor ومنصات التداول وتكاليف تنفيذ الصفقات.",
  },

  {
    name: "FxPro",

    aliases: [
      "fxpro",
      "fx-pro",
    ],

    description:
      "قارن حسابات MT5 وcTrader وشروط التداول والرسوم والأدوات المالية المتاحة.",
  },
];

/* =========================================================
   BROKER TYPES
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
  description: string;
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
   GET BROKERS FROM SUPABASE
========================================================= */

async function getBrokers(): Promise<
  PreparedBroker[]
> {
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
        "[MT5 vs cTrader AR]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(
          broker.slug
        );

        const name = normalizeName(
          broker.name
        );

        const nameEn = normalizeName(
          broker.name_en
        );

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            name === normalizeName(item.name) ||
            nameEn === normalizeName(item.name)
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

          displayName:
            item.name,

          description:
            item.description,
        });
      }
    }

    return selected;
  } catch (error) {
    console.error(
      "[MT5 vs cTrader AR]",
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
      "ما الفرق بين منصتي MT5 وcTrader؟",

    answer:
      "ميتاتريدر 5 وسي تريدر منصتان للتداول الإلكتروني تدعمان التحليل الفني وإدارة الصفقات والتداول الآلي. تتميز MT5 بمنظومة المستشارين الخبراء ولغة MQL5، بينما توفر cTrader أدوات متقدمة لعمق السوق وتطوير روبوتات التداول باستخدام C# وPython وإمكانية تشغيلها سحابياً وفق الشروط المتاحة.",
  },

  {
    question:
      "هل منصة cTrader أسرع من MetaTrader 5؟",

    answer:
      "لا يمكن اعتبار إحدى المنصتين أسرع دائماً. تعتمد سرعة التنفيذ وجودته على البنية التقنية للوسيط وموقع خوادمه ومصادر السيولة والاتصال بالإنترنت ونوع الأمر وظروف السوق.",
  },

  {
    question:
      "أيهما أسهل للمبتدئين MT5 أم cTrader؟",

    answer:
      "تعتمد سهولة الاستخدام على تفضيلات المتداول وخبرته السابقة. توفر cTrader واجهة حديثة وأدوات واضحة لإدارة الصفقات، بينما تتميز MT5 بتوفر عدد كبير من الشروحات والمواد التعليمية. ويمكن تجربة المنصتين باستخدام الحساب التجريبي.",
  },

  {
    question:
      "هل منصة cTrader مجانية؟",

    answer:
      "يتوفر تطبيق cTrader عادة دون رسوم مباشرة لتنزيل المنصة واستخدام وظائف التداول الأساسية، كما هو الحال مع MT5. ولكن قد تترتب تكاليف على التداول أو بعض الإضافات والروبوتات وخدمات النسخ والاستضافة وفق شروط مقدم الخدمة.",
  },

  {
    question:
      "هل يمكن استخدام حساب MT5 على cTrader؟",

    answer:
      "لا يمكن عادة تسجيل الدخول إلى cTrader باستخدام بيانات حساب MT5 مباشرة، لأن المنصتين تعملان بأنظمة مختلفة. وقد يحتاج العميل إلى فتح حساب تداول منفصل مخصص لمنصة cTrader لدى الوسيط نفسه.",
  },

  {
    question:
      "أيهما أقل في السبريد والعمولات MT5 أم cTrader؟",

    answer:
      "لا توجد منصة أقل تكلفة في جميع الحالات. تختلف الرسوم والسبريد والعمولات حسب شركة التداول ونوع الحساب والأداة المالية وحجم الصفقة. وقد تختلف طريقة احتساب العمولة بين المنصتين لدى الوسيط نفسه.",
  },

  {
    question:
      "هل تدعم منصة cTrader التداول الآلي؟",

    answer:
      "نعم، تدعم cTrader التداول الآلي باستخدام روبوتات cBots التي يمكن تطويرها بلغتي C# وPython، إلى جانب أدوات اختبار الاستراتيجيات وتحسينها، وإمكانية تشغيل الروبوتات في بيئة سحابية وفق الشروط المتاحة.",
  },

  {
    question:
      "هل يمكن تشغيل روبوتات MT5 على cTrader؟",

    answer:
      "لا تعمل روبوتات Expert Advisors الخاصة بمنصة MT5 مباشرة على cTrader، لأن المنصتين تستخدمان بيئات برمجية وواجهات مختلفة. يتطلب نقل الاستراتيجية عادة إعادة تطويرها واختبارها بما يتوافق مع المنصة الجديدة.",
  },

  {
    question:
      "ما شركات التداول التي توفر MT5 وcTrader؟",

    answer:
      "من أمثلة شركات التداول التي توفر المنصتين IC Markets وPepperstone وFxPro. وقد يختلف توفر المنصات والحسابات وفق دولة إقامة العميل والكيان القانوني الذي يقدم الخدمة.",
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
    "MetaTrader 5",
    "cTrader",
    "منصات التداول",
    "التداول الآلي",
    "التحليل الفني",
    "عمق السوق",
  ],

  keywords: [
    "الفرق بين MT5 وcTrader",
    "مقارنة MT5 وcTrader",
    "الفرق بين ميتاتريدر 5 وسي تريدر",
    "مميزات منصة cTrader",
    "مميزات منصة MT5",
    "عيوب منصة cTrader",
    "عيوب منصة ميتاتريدر 5",
    "أفضل منصة تداول للمبتدئين",
    "التداول الآلي على cTrader",
    "شركات تداول تدعم cTrader",
    "مقارنة منصات التداول",
  ],

  about: [
  {
    "@type": "Thing",
    name: "MetaTrader 5",
  },
  {
    "@type": "Thing",
    name: "cTrader",
  },
  {
    "@type": "Thing",
    name: "Algorithmic Trading",
  },
  {
    "@type": "Thing",
    name: "Depth of Market",
  },
  {
    "@type": "Thing",
    name: "Trading Platforms",
  },
],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 11 SECTIONS
========================================================= */

const contents = [
  {
    id: "main-difference",
    label:
      "الفرق بين MT5 وcTrader",
  },

  {
    id: "platform-comparison",
    label:
      "جدول مقارنة المنصتين",
  },

  {
    id: "technical-analysis",
    label:
      "الرسوم البيانية والتحليل الفني",
  },

  {
    id: "trading-orders",
    label:
      "أوامر التداول وإدارة الصفقات",
  },

  {
    id: "market-depth",
    label:
      "عمق السوق وسرعة التنفيذ",
  },

  {
    id: "automated-trading",
    label:
      "التداول الآلي والروبوتات",
  },

  {
    id: "copy-trading",
    label:
      "نسخ التداول على المنصتين",
  },

  {
    id: "trading-costs",
    label:
      "السبريد والعمولات وتكاليف التداول",
  },

  {
    id: "advantages-disadvantages",
    label:
      "مزايا وعيوب كل منصة",
  },

  {
    id: "supported-brokers",
    label:
      "شركات التداول التي تدعم المنصتين",
  },

  {
    id: "faq",
    label:
      "الأسئلة الشائعة",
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
   VISUAL PANEL
========================================================= */

function VisualPanel({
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
    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 text-[14px] font-black !leading-6 !text-white sm:text-[18px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer ? (
        <div className="border-t border-[#dce5ed] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================
   REUSABLE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  feature: string;
  mt5: string;
  ctrader: string;
};

function PlatformTable({
  title,
  icon,
  rows,
  footer,
}: {
  title: string;
  icon: ReactNode;
  rows: ComparisonRow[];
  footer?: string;
}) {
  return (
    <VisualPanel
      title={title}
      icon={icon}
      footer={footer}
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[34%] px-2 py-3 text-right text-[10px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                وجه المقارنة
              </th>

              <th
                dir="ltr"
                className="w-[33%] px-1.5 py-3 text-center text-[11px] font-black text-[#176ac8] sm:px-4 sm:text-[14px]"
              >
                MT5
              </th>

              <th
                dir="ltr"
                className="w-[33%] px-1.5 py-3 text-center text-[11px] font-black text-[#087c62] sm:px-4 sm:text-[14px]"
              >
                cTrader
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.feature}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fa]"
                }`}
              >
                <td className="break-words px-2 py-2.5 text-right text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px] sm:leading-6">
                  {row.feature}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                  <bdi>{row.mt5}</bdi>
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                  <bdi>{row.ctrader}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PLATFORM OVERVIEW
========================================================= */

function PlatformOverview() {
  const items = [
    {
      name: "MetaTrader 5",

      developer: "MetaQuotes",

      icon: <BarChart3 size={26} />,

      theme:
        "border-blue-100 bg-[#eaf2fc]",

      color:
        "text-[#176ac8]",

      features: [
        "التداول في أسواق متعددة",
        "المستشارون الخبراء EA",
        "لغة البرمجة MQL5",
        "اختبار وتحسين الاستراتيجيات",
        "سوق المؤشرات والروبوتات",
      ],

      website: PLATFORM_LINKS.mt5,
    },

    {
      name: "cTrader",

      developer: "Spotware",

      icon: <ChartCandlestick size={26} />,

      theme:
        "border-emerald-100 bg-[#eaf8f3]",

      color:
        "text-[#087c62]",

      features: [
        "واجهة تداول حديثة",
        "ثلاثة أنماط لعمق السوق",
        "روبوتات التداول cBots",
        "البرمجة باستخدام C# وPython",
        "التشغيل السحابي للروبوتات",
      ],

      website: PLATFORM_LINKS.ctrader,
    },
  ];

  return (
    <VisualPanel
      title="نظرة سريعة على منصتي التداول"
      icon={<ArrowLeftRight size={22} />}
      footer="المنصتان برامج للتداول وليستا شركتي وساطة، وتختلف الأدوات المالية والحسابات المتاحة حسب الوسيط."
    >
      <div className="grid grid-cols-2 items-stretch gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.name}
            className={`flex min-w-0 flex-col rounded-xl border p-2.5 sm:p-5 ${item.theme}`}
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12 ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div
                  dir="ltr"
                  className={`text-right text-[12px] font-black leading-6 sm:text-[22px] ${item.color}`}
                >
                  {item.name}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[9px] font-bold text-slate-500 sm:text-[12px]"
                >
                  {item.developer}
                </div>
              </div>
            </div>

            <div className="my-3 flex-1 space-y-2 sm:my-4 sm:space-y-3">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-1 shrink-0 ${item.color}`}
                  />

                  <div className="text-[10px] font-medium leading-5 text-slate-700 sm:text-[13px] sm:leading-6">
                    {feature}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`!flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-white bg-white px-2 text-center text-[10px] font-black !no-underline sm:min-h-[43px] sm:text-[12px] ${item.color}`}
            >
              الموقع الرسمي

              <ExternalLink
                size={13}
                className="shrink-0"
              />
            </a>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MAIN COMPARISON DATA
========================================================= */

const mainComparison: ComparisonRow[] = [
  {
    feature: "الشركة المطورة",
    mt5: "MetaQuotes",
    ctrader: "Spotware",
  },
  {
    feature: "التداول اليدوي",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "التداول الآلي",
    mt5: "Expert Advisors",
    ctrader: "cBots",
  },
  {
    feature: "لغة البرمجة الأساسية",
    mt5: "MQL5",
    ctrader: "C# وPython",
  },
  {
    feature: "عمق السوق",
    mt5: "متاح حسب السوق",
    ctrader: "ثلاثة أنماط عرض",
  },
  {
    feature: "أوامر التداول",
    mt5: "Market / Limit / Stop",
    ctrader: "Market / Limit / Stop",
  },
  {
    feature: "أوامر Stop Limit",
    mt5: "متاحة",
    ctrader: "متاحة",
  },
  {
    feature: "اختبار الاستراتيجيات",
    mt5: "Strategy Tester",
    ctrader: "Backtesting",
  },
  {
    feature: "نسخ التداول",
    mt5: "Trading Signals",
    ctrader: "cTrader Copy",
  },
  {
    feature: "تشغيل الروبوتات",
    mt5: "محلي أو استضافة VPS",
    ctrader: "محلي أو سحابي",
  },
  {
    feature: "المؤشرات المخصصة",
    mt5: "متاحة",
    ctrader: "متاحة",
  },
  {
    feature: "تحديد حجم الصفقة",
    mt5: "اللوت",
    ctrader: "اللوت أو الوحدات",
  },
  {
    feature: "سطح المكتب والويب",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Android وiOS",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "الحساب التجريبي",
    mt5: "حسب الوسيط",
    ctrader: "حسب الوسيط",
  },
];

/* =========================================================
   TECHNICAL ANALYSIS
========================================================= */

function TechnicalAnalysisCards() {
  const items = [
    {
      title: "الأطر الزمنية",

      mt5: "21 إطاراً زمنياً",

      ctrader: "أطر زمنية وفترات بديلة",

      icon: <Clock size={22} />,
    },

    {
      title: "المؤشرات الفنية",

      mt5: "38 مؤشراً مدمجاً",

      ctrader: "مؤشرات مدمجة ومخصصة",

      icon: <Activity size={22} />,
    },

    {
      title: "أدوات الرسم",

      mt5: "44 أداة تحليلية",

      ctrader: "أدوات رسم وتحليل متعددة",

      icon: <TrendingUp size={22} />,
    },

    {
      title: "أنواع الرسوم",

      mt5: "شموع وخطوط وأعمدة",

      ctrader: "شموع ورسوم Tick وRenko وRange",

      icon: <ChartCandlestick size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="أدوات التحليل الفني في MT5 وcTrader"
      icon={<ChartCandlestick size={22} />}
      footer="تشير أرقام MT5 إلى مواصفات التحليل الفني القياسية في الوثائق الرسمية. تختلف الوظائف بحسب إصدار المنصة والجهاز والإضافات."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="rounded-lg bg-[#eaf2fc] px-2 py-2">
                <div
                  dir="ltr"
                  className="text-right text-[9px] font-black text-[#176ac8] sm:text-[11px]"
                >
                  MT5
                </div>

                <div className="mt-1 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]">
                  {item.mt5}
                </div>
              </div>

              <div className="rounded-lg bg-[#eaf8f3] px-2 py-2">
                <div
                  dir="ltr"
                  className="text-right text-[9px] font-black text-[#087c62] sm:text-[11px]"
                >
                  cTrader
                </div>

                <div className="mt-1 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]">
                  {item.ctrader}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING ORDER TYPES
========================================================= */

const orderComparison: ComparisonRow[] = [
  {
    feature: "Market Order",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Limit Order",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Stop Order",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Stop Limit",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Stop Loss",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Take Profit",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "Trailing Stop",
    mt5: "متاح",
    ctrader: "متاح",
  },
  {
    feature: "الإغلاق الجزئي",
    mt5: "حسب الحساب",
    ctrader: "حسب الحساب",
  },
];

/* =========================================================
   LOTS VS UNITS
========================================================= */

function VolumeExample() {
  const values = [
    {
      lots: "0.01",
      units: "1,000",
    },
    {
      lots: "0.10",
      units: "10,000",
    },
    {
      lots: "0.50",
      units: "50,000",
    },
    {
      lots: "1.00",
      units: "100,000",
    },
    {
      lots: "2.00",
      units: "200,000",
    },
  ];

  return (
    <VisualPanel
      title="مقارنة حجم الصفقة باللوت والوحدات"
      icon={<Calculator size={22} />}
      footer="المثال خاص بأزواج الفوركس التي يبلغ فيها حجم العقد القياسي 100,000 وحدة من العملة الأساسية. تختلف أحجام العقود للذهب والمؤشرات والأدوات المالية الأخرى."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table
          dir="ltr"
          className="!m-0 w-full table-fixed border-collapse"
        >
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="px-3 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[15px]">
                Lots
              </th>

              <th className="px-3 py-3 text-center text-[12px] font-black text-[#087c62] sm:text-[15px]">
                Units
              </th>
            </tr>
          </thead>

          <tbody>
            {values.map((item, index) => (
              <tr
                key={item.lots}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fa]"
                }`}
              >
                <td className="px-3 py-3 text-center text-[13px] font-black text-[#176ac8] sm:text-[16px]">
                  {item.lots}
                </td>

                <td className="px-3 py-3 text-center text-[13px] font-black text-[#087c62] sm:text-[16px]">
                  {item.units}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   DEPTH OF MARKET
========================================================= */

function MarketDepthCards() {
  const items = [
    {
      title: "Standard DOM",

      subtitle: "عمق السوق القياسي",

      description:
        "يعرض مستويات الأسعار وكميات السيولة المتاحة عند كل مستوى.",

      icon: <Layers size={24} />,
    },

    {
      title: "Price DOM",

      subtitle: "عمق السوق حسب السعر",

      description:
        "يعرض السيولة عند مستويات الأسعار مع إمكانية إدخال بعض أوامر التداول وإدارة الصفقات مباشرة.",

      icon: <BarChart3 size={24} />,
    },

    {
      title: "VWAP DOM",

      subtitle: "متوسط السعر المرجح بالحجم",

      description:
        "يعرض متوسط سعر التنفيذ المتوقع لأحجام تداول مختلفة، وفق السيولة المتاحة.",

      icon: <Activity size={24} />,
    },
  ];

  return (
    <VisualPanel
      title="أنواع عمق السوق في منصة cTrader"
      icon={<Layers size={22} />}
      footer="تعتمد بيانات عمق السوق المعروضة على مصدر السيولة والسوق والوسيط، ولا تمثل بالضرورة جميع أوامر سوق الفوركس العالمي."
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce5ed] bg-white p-3.5 sm:flex-col sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf8f3] text-[#087c62] sm:h-12 sm:w-12">
              {item.icon}
            </div>

            <div className="min-w-0">
              <div
                dir="ltr"
                className="text-right text-[14px] font-black text-[#087c62] sm:text-[17px]"
              >
                {item.title}
              </div>

              <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[14px]">
                {item.subtitle}
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   EXECUTION QUALITY FACTORS
========================================================= */

function ExecutionFactors() {
  const items = [
    {
      title: "خوادم شركة التداول",
      icon: <Zap size={21} />,
    },

    {
      title: "مصادر السيولة",
      icon: <Layers size={21} />,
    },

    {
      title: "الاتصال بالإنترنت",
      icon: <Globe2 size={21} />,
    },

    {
      title: "ظروف السوق",
      icon: <Activity size={21} />,
    },
  ];

  return (
    <VisualPanel
      title="العوامل المؤثرة في سرعة تنفيذ الصفقات"
      icon={<Zap size={22} />}
      footer="استخدام منصة معينة لا يضمن سرعة تنفيذ أفضل أو انزلاقاً سعرياً أقل."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-[#dce5ed] bg-white p-3 sm:flex-col sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-center sm:text-[13px]">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   AUTOMATED TRADING COMPARISON
========================================================= */

const algoComparison: ComparisonRow[] = [
  {
    feature: "روبوتات التداول",
    mt5: "Expert Advisors",
    ctrader: "cBots",
  },

  {
    feature: "بيئة التطوير",
    mt5: "MetaEditor",
    ctrader: "cTrader Algo",
  },

  {
    feature: "لغة البرمجة",
    mt5: "MQL5",
    ctrader: "C# وPython",
  },

  {
    feature: "تكامل Python",
    mt5: "واجهة تكامل خارجية",
    ctrader: "تطوير الخوارزميات",
  },

  {
    feature: "اختبار الاستراتيجيات",
    mt5: "Strategy Tester",
    ctrader: "Backtesting",
  },

  {
    feature: "تحسين المعاملات",
    mt5: "متاح",
    ctrader: "متاح",
  },

  {
    feature: "المؤشرات المخصصة",
    mt5: "متاحة",
    ctrader: "متاحة",
  },

  {
    feature: "التشغيل المحلي",
    mt5: "متاح",
    ctrader: "متاح",
  },

  {
    feature: "التشغيل عن بُعد",
    mt5: "Virtual Hosting / VPS",
    ctrader: "Cloud / VPS",
  },
];

/* =========================================================
   AUTOMATED TRADING WORKFLOW
========================================================= */

function AlgoWorkflow() {
  const steps = [
    {
      number: "1",
      title: "تطوير الاستراتيجية",
      icon: <Code2 size={22} />,
    },

    {
      number: "2",
      title: "اختبار البيانات التاريخية",
      icon: <BarChart3 size={22} />,
    },

    {
      number: "3",
      title: "تحسين إعدادات الروبوت",
      icon: <SlidersHorizontal size={22} />,
    },

    {
      number: "4",
      title: "التشغيل والمتابعة",
      icon: <Bot size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="مراحل تطوير روبوت التداول"
      icon={<Bot size={22} />}
      footer="نجاح الاختبار التاريخي لا يضمن تحقيق نتائج مماثلة عند التداول في السوق الحقيقي."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative flex min-w-0 flex-col items-center rounded-xl border border-[#dce5ed] bg-white px-2 py-4 sm:px-3 sm:py-5"
          >
            <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#102747] text-[10px] font-black text-white">
              {step.number}
            </div>

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="text-center text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">
              {step.title}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   COPY TRADING COMPARISON
========================================================= */

function CopyTradingComparison() {
  const items = [
    {
      title: "MetaTrader Signals",

      theme: "border-blue-100 bg-[#eaf2fc]",

      color: "text-[#176ac8]",

      features: [
        "الاشتراك في إشارات التداول",
        "متابعة إحصاءات مزودي الإشارات",
        "نسخ الصفقات إلى حساب المشترك",
        "إشارات مجانية أو مدفوعة",
      ],
    },

    {
      title: "cTrader Copy",

      theme: "border-emerald-100 bg-[#eaf8f3]",

      color: "text-[#087c62]",

      features: [
        "تخصيص أموال لاستراتيجية معينة",
        "عرض سجل الأداء وإحصاءات المخاطر",
        "احتساب الأحجام وفق نسبة Equity",
        "رسوم تعتمد على شروط الاستراتيجية",
      ],
    },
  ];

  return (
    <VisualPanel
      title="نسخ التداول على MT5 وcTrader"
      icon={<Users size={22} />}
      footer="قد يختلف سعر تنفيذ الصفقة وحجمها ونتيجتها بين مزود الاستراتيجية والمتداول الذي يقوم بالنسخ."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-3 sm:p-5 ${item.theme}`}
          >
            <div
              dir="ltr"
              className={`mb-3 text-center text-[12px] font-black sm:text-[18px] ${item.color}`}
            >
              {item.title}
            </div>

            <div className="space-y-2.5">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-1 shrink-0 ${item.color}`}
                  />

                  <div className="text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-7">
                    {feature}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING COSTS EXAMPLE
========================================================= */

function TradingCostsExample() {
  const accounts = [
    {
      platform: "MT5",

      spread: "1.0 Pip",

      spreadCost: "$10.00",

      commissionPerSide: "$0.00",

      totalCommission: "$0.00",

      total: "$10.00",

      theme: "bg-[#eaf2fc]",

      color: "text-[#176ac8]",
    },

    {
      platform: "cTrader",

      spread: "0.2 Pip",

      spreadCost: "$2.00",

      commissionPerSide: "$3.50",

      totalCommission: "$7.00",

      total: "$9.00",

      theme: "bg-[#eaf8f3]",

      color: "text-[#087c62]",
    },
  ];

  return (
    <VisualPanel
      title="مثال افتراضي لمقارنة تكلفة صفقة EUR/USD"
      icon={<Calculator size={22} />}
      footer="مثال تعليمي وليس أسعاراً فعلية لأي منصة أو شركة تداول. يفترض المثال صفقة بحجم لوت قياسي واحد، وقيمة نقطة قدرها 10 دولارات، دون احتساب التبييت أو الانزلاق السعري."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#dce5ed] bg-white p-2 text-center sm:p-3">
          <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
            الأداة المالية
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-black text-[#102747] sm:text-[15px]"
          >
            EUR/USD
          </div>
        </div>

        <div className="rounded-lg border border-[#dce5ed] bg-white p-2 text-center sm:p-3">
          <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
            حجم الصفقة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-black text-[#102747] sm:text-[15px]"
          >
            1.00 Lot
          </div>
        </div>

        <div className="rounded-lg border border-[#dce5ed] bg-white p-2 text-center sm:p-3">
          <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
            قيمة النقطة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-black text-[#102747] sm:text-[15px]"
          >
            $10.00
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {accounts.map((account) => (
          <div
            key={account.platform}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-white"
          >
            <div
              dir="ltr"
              className={`px-3 py-3 text-center text-[15px] font-black sm:text-[19px] ${account.theme} ${account.color}`}
            >
              {account.platform}
            </div>

            <div className="space-y-3 p-2.5 sm:p-4">
              {[
                {
                  label: "السبريد",
                  value: account.spread,
                },
                {
                  label: "تكلفة السبريد",
                  value: account.spreadCost,
                },
                {
                  label: "عمولة كل جانب",
                  value: account.commissionPerSide,
                },
                {
                  label: "إجمالي العمولة",
                  value: account.totalCommission,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-100 pb-2"
                >
                  <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
                    {item.label}
                  </div>

                  <div
                    dir="ltr"
                    className="text-[11px] font-black text-[#102747] sm:text-[14px]"
                  >
                    {item.value}
                  </div>
                </div>
              ))}

              <div
                className={`rounded-xl p-3 text-center ${account.theme}`}
              >
                <div className="text-[10px] font-black text-slate-600 sm:text-[12px]">
                  التكلفة الإجمالية
                </div>

                <div
                  dir="ltr"
                  className={`mt-1 text-[24px] font-black sm:text-[32px] ${account.color}`}
                >
                  {account.total}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

function PlatformProsCons() {
  const platforms = [
    {
      name: "MetaTrader 5",

      color: "text-[#176ac8]",

      theme: "bg-[#eaf2fc]",

      pros: [
        "انتشار واسع لدى شركات التداول",
        "منظومة كبيرة للمؤشرات والروبوتات",
        "أدوات متقدمة لاختبار الاستراتيجيات",
        "دعم التداول في أسواق متعددة",
        "توفر مواد تعليمية وشروحات كثيرة",
      ],

      cons: [
        "قد تحتاج الواجهة إلى وقت للتعود عليها",
        "تطوير المستشارين الخبراء يتطلب تعلم MQL5",
        "التشغيل المستمر خارج الجهاز قد يحتاج إلى استضافة",
      ],
    },

    {
      name: "cTrader",

      color: "text-[#087c62]",

      theme: "bg-[#eaf8f3]",

      pros: [
        "واجهة حديثة قابلة للتخصيص",
        "أدوات متقدمة لعرض عمق السوق",
        "دعم تطوير الروبوتات بلغتي C# وPython",
        "إمكانية تشغيل الروبوتات سحابياً",
        "تنوع طرق عرض الرسوم البيانية",
      ],

      cons: [
        "توفرها لدى عدد أقل من الوسطاء مقارنة بمنصات MetaTrader",
        "لا تعمل روبوتات MT5 عليها مباشرة",
        "قد تختلف بعض المزايا حسب الجهاز والوسيط",
      ],
    },
  ];

  return (
    <VisualPanel
      title="مزايا وعيوب MT5 وcTrader"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-white"
          >
            <div
              dir="ltr"
              className={`px-4 py-3.5 text-center text-[17px] font-black sm:text-[20px] ${platform.theme} ${platform.color}`}
            >
              {platform.name}
            </div>

            <div className="p-3.5 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-emerald-700">
                <CheckCircle2 size={19} />
                المزايا
              </div>

              <div className="space-y-2.5">
                {platform.pros.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-1 shrink-0 text-emerald-600"
                    />

                    <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-[#e2e8f0]" />

              <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-amber-700">
                <Info size={19} />
                العيوب والقيود
              </div>

              <div className="space-y-2.5">
                {platform.cons.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <Info
                      size={15}
                      className="mt-1 shrink-0 text-amber-600"
                    />

                    <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PLATFORM SELECTION BY TRADER TYPE
========================================================= */

function TraderSelection() {
  const items = [
    {
      title: "المتداول المبتدئ",

      icon: <Users size={22} />,

      description:
        "المنصتان مناسبتان للتعلم. تتميز MT5 بوفرة الشروحات، بينما قد يفضل بعض المتداولين واجهة cTrader.",
    },

    {
      title: "المتداول اليدوي",

      icon: <Monitor size={22} />,

      description:
        "تستحق cTrader التجربة لمن يهتم بطريقة عرض الصفقات وعمق السوق. كما توفر MT5 أدوات تداول يدوي متكاملة.",
    },

    {
      title: "متداول السكالبينج",

      icon: <Zap size={22} />,

      description:
        "يمكن استخدام المنصتين، لكن تكاليف الحساب وسرعة التنفيذ والانزلاق السعري أكثر أهمية من اسم المنصة.",
    },

    {
      title: "مستخدم روبوتات التداول",

      icon: <Bot size={22} />,

      description:
        "MT5 ملائمة للمستشارين الخبراء EA، بينما توفر cTrader بيئة cBots مع خيارات للتشغيل السحابي.",
    },

    {
      title: "مطور الاستراتيجيات",

      icon: <Code2 size={22} />,

      description:
        "يعتمد الاختيار على لغة البرمجة وأدوات التطوير والاختبار التي يحتاجها المطور.",
    },

    {
      title: "متداول الهاتف المحمول",

      icon: <Smartphone size={22} />,

      description:
        "تتوفر المنصتان على الهواتف الذكية، مع اختلاف الواجهة وبعض الوظائف بين تطبيقات الهاتف وسطح المكتب.",
    },
  ];

  return (
    <VisualPanel
      title="اختيار منصة التداول حسب احتياجات المتداول"
      icon={<Users size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   SUPPORTED BROKERS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return (
      <VisualPanel
        title="شركات تداول توفر MT5 وcTrader"
        icon={<ShieldCheck size={22} />}
      >
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              name: "IC Markets",
              href: LINKS.icmarkets,
            },
            {
              name: "Pepperstone",
              href: LINKS.pepperstone,
            },
            {
              name: "FxPro",
              href: LINKS.fxpro,
            },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce5ed] bg-white p-3 text-center !no-underline"
            >
              <span
                dir="ltr"
                className="text-[12px] font-black text-[#102747] sm:text-[17px]"
              >
                {item.name}
              </span>

              <span className="mt-2 text-[10px] font-bold text-[#176ac8] sm:text-[12px]">
                تقييم الشركة
              </span>
            </Link>
          ))}
        </div>
      </VisualPanel>
    );
  }

  return (
    <VisualPanel
      title="شركات تداول توفر MT5 وcTrader"
      icon={<ShieldCheck size={22} />}
      footer="قد يختلف توفر المنصتين ونوع الحسابات وشروط التداول حسب دولة إقامة العميل والكيان القانوني لشركة التداول."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {brokers.map((broker) => {
          const brokerHref =
            `/brokers/${broker.slug}`;

          const rating = formatRating(
            broker.rating
          );

          const hasReferral =
            hasValidReferral(broker);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
            >
              {/* LOGO AND RATING */}

              <div className="flex items-center justify-between gap-3 sm:flex-col sm:justify-center sm:gap-1">
                <Link
                  href={brokerHref}
                  className="flex h-[72px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[90px] sm:w-full sm:flex-none"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${broker.displayName}`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[190px] !max-w-full !rounded-none object-contain scale-[1.65] sm:scale-[1.65] lg:scale-[1.8] sm:!h-[80px] sm:!w-[210px]"
                    />
                  ) : (
                    <span
                      dir="ltr"
                      className="text-[18px] font-black text-[#102747] sm:text-[21px]"
                    >
                      {broker.displayName}
                    </span>
                  )}
                </Link>

                {rating !== "—" && (
                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#edf7ec] px-3 py-2">
                    <Star
                      size={15}
                      fill="currentColor"
                      className="text-amber-500"
                    />

                    <span
                      dir="ltr"
                      className="text-[15px] font-black text-emerald-700"
                    >
                      {rating}
                    </span>
                  </div>
                )}
              </div>

              {/* SUPPORTED PLATFORMS */}

              <div
                dir="ltr"
                className="my-3 grid grid-cols-2 gap-2"
              >
                <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#eaf2fc] px-2 py-2 text-[11px] font-black text-[#176ac8] sm:text-[12px]">
                  <CheckCircle2 size={13} />
                  MT5
                </div>

                <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#eaf8f3] px-2 py-2 text-[11px] font-black text-[#087c62] sm:text-[12px]">
                  <CheckCircle2 size={13} />
                  cTrader
                </div>
              </div>

              {/* BROKER DESCRIPTION */}

              <div className="mb-4 hidden flex-1 text-center text-[12px] leading-7 text-slate-600 sm:block">
                {broker.description}
              </div>

              {/* BROKER ACTIONS */}

              <div
                className={`mt-auto grid gap-2 ${
                  hasReferral
                    ? "grid-cols-2 sm:grid-cols-1"
                    : "grid-cols-1"
                }`}
              >
                <Link
                  href={brokerHref}
                  className="flex min-h-[39px] items-center justify-center gap-1.5 rounded-lg border border-[#cfddea] bg-[#edf4fc] px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[44px] sm:text-[13px]"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {hasReferral && (
                  <a
                    href={broker.real_account_url!}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[39px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1057a7] sm:min-h-[44px] sm:text-[13px]"
                  >
                    فتح حساب تداول

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   RELATED COMPARISON LINKS
========================================================= */

function RelatedComparisonLinks() {
  const items = [
    {
      title: "مقارنة شركات التداول",

      description:
        "قارن التراخيص والمنصات وشروط التداول.",

      href: LINKS.compare,

      icon: <ArrowLeftRight size={23} />,
    },

    {
      title: "مقارنة حسابات التداول",

      description:
        "قارن السبريد والعمولات ومواصفات الحسابات.",

      href: LINKS.compareAccounts,

      icon: <Wallet size={23} />,
    },
  ];

  return (
    <div
      dir="rtl"
      className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] hover:bg-[#f5f9fd] sm:p-5"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-11 sm:w-11">
              {item.icon}
            </div>

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>
          </div>

          <div className="my-3 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>

          <div className="mt-auto flex items-center gap-1.5 text-[11px] font-black text-[#176ac8] sm:text-[13px]">
            عرض المقارنة

            <ArrowLeft
              size={15}
              className="shrink-0 transition group-hover:-translate-x-1"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialSources() {
  return (
    <VisualPanel
      title="المصادر والمراجع الرسمية"
      icon={<FileText size={22} />}
    >
      <div className="space-y-2">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              <Globe2 size={19} />
            </div>

            <span className="min-w-0 flex-1 text-[11px] font-black leading-6 text-[#176ac8] sm:text-[13px]">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-slate-400"
            />
          </a>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function MT5VsCTraderArabicPage() {
  const brokers = await getBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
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
            عند فتح حساب لدى إحدى شركات التداول،
            قد تجد أمامك خيارين من أشهر منصات
            التداول الإلكترونية، وهما منصة{" "}
            <Strong>MetaTrader 5 (MT5)</Strong>{" "}
            ومنصة <Strong>cTrader</Strong>.
            وعلى الرغم من أن المنصتين توفران
            إمكانية تداول العملات والذهب وعقود
            الفروقات، فإنهما تختلفان في عدد من
            الخصائص التقنية وطريقة إدارة الصفقات
            وتجربة الاستخدام.
          </Paragraph>

          <Paragraph>
            فهل تتميز cTrader بسرعة تنفيذ
            أعلى؟ وهل توفر MT5 أدوات أفضل
            للتحليل الفني والتداول الآلي؟
            وهل يمكن أن يؤثر اختيار المنصة
            على السبريد والعمولات التي يدفعها
            المتداول؟
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نستعرض الفرق بين منصتي MT5 وcTrader
            من الناحية العملية، بدءاً من أدوات
            التحليل الفني وأوامر التداول، وصولاً
            إلى الروبوتات وعمق السوق والتكاليف،
            مع توضيح كيفية تقييم مدى ملاءمة
            كل منصة لاحتياجات المتداول.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1 — MAIN DIFFERENCES
      ====================================================== */}

      <ArticleSection
        id="main-difference"
        eyebrow="نظرة عامة"
        title="ما الفرق بين منصتي MT5 وcTrader؟"
      >
        <Paragraph>
          يتمثل الفرق الأساسي بين MT5 وcTrader
          في بيئة التداول وطريقة الوصول إلى
          الأدوات الفنية والبرمجية. وتتميز
          MetaTrader 5، التي طورتها شركة
          MetaQuotes، بمنظومة واسعة للمؤشرات
          الفنية والمستشارين الخبراء والتداول
          متعدد الأصول.
        </Paragraph>

        <Paragraph>
          أما cTrader، التي طورتها شركة
          Spotware، فتركز على تجربة الاستخدام
          وإدارة الصفقات وأدوات عرض عمق السوق،
          إلى جانب إمكانيات متقدمة للتداول
          الآلي باستخدام روبوتات cBots.
        </Paragraph>

        <PlatformOverview />

        <Paragraph>
          وتدعم المنصتان التداول اليدوي
          والتداول الآلي والوصول إلى الأسواق
          عبر الكمبيوتر والهاتف والمتصفح،
          مع اختلاف بعض الوظائف بحسب الجهاز
          وإصدار المنصة.
        </Paragraph>

        <Note
          title="الفرق بين منصة التداول وشركة الوساطة"
          tone="blue"
        >
          MT5 وcTrader ليستا شركتي وساطة.
          فالوسيط هو الذي يحدد الحسابات
          والأدوات المالية والرافعة المالية
          وتكاليف التداول المتاحة للعميل،
          بينما توفر المنصة الواجهة التقنية
          لإدارة الأوامر والصفقات.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2 — COMPARISON TABLE
      ====================================================== */}

      <ArticleSection
        id="platform-comparison"
        eyebrow="مقارنة المواصفات"
        title="جدول مقارنة شامل بين MT5 وcTrader"
      >
        <Paragraph>
          يوضح الجدول التالي أبرز أوجه
          الاختلاف والتشابه بين المنصتين،
          بما في ذلك التداول اليدوي والآلي،
          ولغات البرمجة وأنواع الأوامر
          والأجهزة المدعومة.
        </Paragraph>

        <PlatformTable
          title="مقارنة مواصفات منصتي التداول"
          icon={<ArrowLeftRight size={22} />}
          rows={mainComparison}
          footer="قد تختلف بعض الوظائف والأدوات المالية المتاحة وفق إصدار المنصة ونظام التشغيل وشروط شركة التداول."
        />

        <Paragraph>
          يتضح من المقارنة أن المنصتين تشتركان
          في معظم وظائف التداول الأساسية.
          إلا أن الاختلاف يصبح أكثر وضوحاً
          عند استخدام الأدوات المتخصصة مثل
          التداول الخوارزمي وعمق السوق
          والمؤشرات المخصصة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3 — TECHNICAL ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="أدوات التحليل الفني"
        title="الفرق بين MT5 وcTrader في الرسوم البيانية والتحليل الفني"
      >
        <Paragraph>
          توفر المنصتان مجموعة متنوعة من
          المؤشرات الفنية وأدوات رسم خطوط
          الاتجاه ومستويات الدعم والمقاومة
          وتصحيحات فيبوناتشي، مما يتيح
          للمتداولين تطبيق أساليب مختلفة
          لتحليل حركة الأسعار.
        </Paragraph>

        <TechnicalAnalysisCards />

        <SubHeading>
          التحليل الفني في MetaTrader 5
        </SubHeading>

        <Paragraph>
          تتضمن منصة MT5 في مواصفاتها
          القياسية 38 مؤشراً فنياً و44 أداة
          تحليلية و21 إطاراً زمنياً. كما
          يمكن توسيع إمكانياتها من خلال
          تحميل مؤشرات مخصصة أو تطوير
          أدوات جديدة باستخدام لغة MQL5.
        </Paragraph>

        <SubHeading>
          التحليل الفني في cTrader
        </SubHeading>

        <Paragraph>
          توفر cTrader أدوات رسم ومؤشرات
          فنية وطرقاً متعددة لعرض الأسعار،
          بما في ذلك الرسوم الزمنية التقليدية
          ورسوم Tick وRenko وRange Bars
          على الإصدارات التي تدعمها.
        </Paragraph>

        <Paragraph>
          تختلف هذه الرسوم عن الشموع الزمنية،
          إذ يمكن لبعضها الاعتماد على عدد
          تحديثات السعر أو مقدار تحركه بدلاً
          من تكوين شمعة جديدة خلال مدة زمنية
          ثابتة. ويمنح ذلك المتداول طرقاً
          إضافية لدراسة تحركات السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4 — TRADING ORDERS
      ====================================================== */}

      <ArticleSection
        id="trading-orders"
        eyebrow="إدارة الصفقات"
        title="أنواع أوامر التداول وإدارة الصفقات في MT5 وcTrader"
      >
        <Paragraph>
          تدعم كلتا المنصتين أوامر السوق
          الفورية والأوامر المعلقة وأوامر
          وقف الخسارة وجني الأرباح، بالإضافة
          إلى وظائف إدارة المراكز المفتوحة
          وتعديل الأوامر.
        </Paragraph>

        <PlatformTable
          title="مقارنة أنواع أوامر التداول"
          icon={<SlidersHorizontal size={22} />}
          rows={orderComparison}
          footer="تعتمد إمكانية استخدام بعض الأوامر وشروطها على الأداة المالية ونوع الحساب وإعدادات الوسيط."
        />

        <SubHeading>
          الفرق في تحديد حجم الصفقة
        </SubHeading>

        <Paragraph>
          يعتمد المتداول في MT5 عادة على
          اللوت (Lot) عند تحديد حجم الصفقة،
          بينما تتيح cTrader عرض حجم التداول
          باللوت أو بوحدات الأداة المالية
          وفق إعدادات المنصة.
        </Paragraph>

        <VolumeExample />

        <Paragraph>
          لا يعني اختلاف طريقة عرض حجم التداول
          أن إحدى المنصتين تتطلب رأس مال أكبر.
          فعلى سبيل المثال، يمثل 0.10 لوت
          على زوج EUR/USD نحو 10,000 وحدة
          من اليورو، بافتراض أن حجم العقد
          القياسي يبلغ 100,000 وحدة.
        </Paragraph>

        <Note
          title="حجم الصفقة والهامش المطلوب"
          tone="blue"
        >
          لا يمثل حجم الصفقة المبلغ الذي
          يدفعه المتداول بالكامل عند فتح
          مركز باستخدام الرافعة المالية.
          ويمكن معرفة المزيد من خلال دليل{" "}
          <InternalLink href={LINKS.margin}>
            الفرق بين الرصيد والهامش المتاح
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5 — MARKET DEPTH
      ====================================================== */}

      <ArticleSection
        id="market-depth"
        eyebrow="السيولة وتنفيذ الأوامر"
        title="الفرق بين MT5 وcTrader في عمق السوق وسرعة التنفيذ"
      >
        <Paragraph>
          يشير عمق السوق، المعروف باسم{" "}
          <Strong>
            Depth of Market (DOM)
          </Strong>
          ، إلى معلومات الأسعار والكميات
          المتاحة عند مستويات سعرية مختلفة.
          وتساعد هذه البيانات على فهم السيولة
          المعروضة بدلاً من الاكتفاء بمشاهدة
          أفضل سعري شراء وبيع فقط.
        </Paragraph>

        <Paragraph>
          تدعم منصة MT5 عرض عمق السوق حيث
          تتوفر بياناته، بينما تتميز cTrader
          بإمكانية عرضه باستخدام ثلاثة أنماط
          مختلفة، لكل منها وظيفة محددة.
        </Paragraph>

        <MarketDepthCards />

        <SubHeading>
          هل cTrader أسرع من MT5؟
        </SubHeading>

        <Paragraph>
          لا يمكن الجزم بأن cTrader أسرع
          دائماً من MT5 أو العكس، إذ تعتمد
          سرعة تنفيذ الصفقات على عدة عوامل
          تتجاوز تصميم المنصة نفسها.
        </Paragraph>

        <ExecutionFactors />

        <Paragraph>
          قد تختلف سرعة التنفيذ والانزلاق
          السعري حتى عند استخدام المنصة نفسها
          لدى شركتين مختلفتين. كما يمكن أن
          تتأثر النتائج بموقع خوادم الوسيط
          وتقلبات السوق ونوع أمر التداول
          والسيولة المتوفرة لحظة التنفيذ.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على بعض الاختلافات
          المتعلقة بنماذج تنفيذ الأوامر من
          خلال دليل{" "}
          <InternalLink href={LINKS.ecnStp}>
            الفرق بين شركات التداول ECN وSTP
          </InternalLink>
          .
        </Paragraph>

        <Note
          title="هل تعكس بيانات عمق السوق كامل السيولة العالمية؟"
          tone="blue"
        >
          سوق الفوركس الفوري سوق لامركزي،
          ولذلك لا يعني عرض مستويات السيولة
          داخل المنصة أنها تمثل جميع أوامر
          الشراء والبيع الموجودة عالمياً.
          كما أن وجود أداة DOM لا يثبت
          بحد ذاته أن الوسيط يستخدم نموذج
          تنفيذ معيناً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6 — AUTOMATED TRADING
      ====================================================== */}

      <ArticleSection
        id="automated-trading"
        eyebrow="التداول الخوارزمي"
        title="الفرق بين MT5 وcTrader في التداول الآلي والروبوتات"
      >
        <Paragraph>
          يعد التداول الآلي من أبرز المجالات
          التي تختلف فيها المنصتان. ففي حين
          تعتمد MT5 على المستشارين الخبراء
          Expert Advisors، تعتمد cTrader على
          روبوتات التداول المعروفة باسم cBots.
        </Paragraph>

        <PlatformTable
          title="مقارنة إمكانيات التداول الآلي"
          icon={<Bot size={22} />}
          rows={algoComparison}
          footer="تختلف إمكانيات التطوير والاختبار والتشغيل بحسب الجهاز وإصدار المنصة وخصائص الروبوت."
        />

        <SubHeading>
          التداول الآلي باستخدام MT5
        </SubHeading>

        <Paragraph>
          تتيح MT5 تطوير المستشارين الخبراء
          والمؤشرات المخصصة باستخدام لغة
          MQL5، كما توفر أداة Strategy Tester
          لاختبار الاستراتيجيات وتحسين
          إعداداتها باستخدام البيانات
          التاريخية.
        </Paragraph>

        <Paragraph>
          ويمكن أيضاً استخدام واجهة تكامل
          Python للتواصل مع منصة MT5،
          إلا أن تطوير المستشارين الخبراء
          التقليديين يعتمد بصورة أساسية
          على لغة MQL5.
        </Paragraph>

        <SubHeading>
          التداول الآلي باستخدام cTrader
        </SubHeading>

        <Paragraph>
          تتيح بيئة cTrader Algo تطوير روبوتات
          التداول cBots باستخدام لغتي C#
          وPython، بالإضافة إلى اختبار
          الاستراتيجيات وتعديل معاملاتها
          قبل تشغيلها.
        </Paragraph>

        <AlgoWorkflow />

        <div
          dir="rtl"
          className="!my-5 flex items-start gap-3 rounded-xl border border-[#d4e6df] bg-[#edf8f3] p-4 sm:p-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#087c62]">
            <Cloud size={25} />
          </div>

          <div>
            <div className="font-black text-[#087c62]">
              التشغيل السحابي للروبوتات
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
              توفر cTrader إمكانية تشغيل
              الروبوتات المتوافقة في البيئة
              السحابية دون الحاجة إلى إبقاء
              الكمبيوتر مفتوحاً، وفق القيود
              والشروط المتاحة. ويمكن لمستخدمي
              MT5 تشغيل المستشارين الخبراء
              باستمرار باستخدام الاستضافة
              الافتراضية أو خدمات VPS المناسبة.
            </div>
          </div>
        </div>

        <SubHeading>
          هل تعمل روبوتات MT5 على cTrader؟
        </SubHeading>

        <Paragraph>
          لا يمكن تشغيل المستشارين الخبراء
          المطورين لمنصة MT5 مباشرة على cTrader،
          لأن المنصتين تستخدمان لغات برمجة
          وواجهات مختلفة. ويتطلب نقل الاستراتيجية
          عادة إعادة تطوير الكود واختباره
          في البيئة الجديدة.
        </Paragraph>

        <Note
          title="مخاطر التداول الآلي"
          tone="blue"
        >
          لا يضمن استخدام روبوت تداول تحقيق
          أرباح أو الحماية من الخسائر.
          وقد تختلف نتائج الروبوت في السوق
          الحقيقي بسبب تغير الأسعار والسيولة
          وتكاليف التداول، حتى إذا أظهر
          نتائج إيجابية خلال الاختبار التاريخي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7 — COPY TRADING
      ====================================================== */}

      <ArticleSection
        id="copy-trading"
        eyebrow="التداول الاجتماعي"
        title="الفرق بين MT5 وcTrader في نسخ التداول"
      >
        <Paragraph>
          توفر المنصتان حلولاً تسمح للمتداول
          بمتابعة استراتيجيات متداولين آخرين
          ونسخ صفقاتهم بصورة آلية،
          إلا أن طريقة الاشتراك وتخصيص
          الأموال واحتساب الرسوم تختلف
          بين النظامين.
        </Paragraph>

        <CopyTradingComparison />

        <Paragraph>
          تعتمد خدمة MetaTrader Signals
          على الاشتراك في إشارات التداول
          التي يقدمها متداولون آخرون.
          أما cTrader Copy فتتيح تخصيص
          أموال لاستراتيجية معينة، مع احتساب
          حجم الصفقات المنسوخة وفق نسبة
          حقوق الملكية بين حساب مزود
          الاستراتيجية وحساب النسخ.
        </Paragraph>

        <Paragraph>
          قد تشمل تكاليف cTrader Copy رسوم
          الأداء أو الإدارة أو حجم التداول،
          بينما قد تعتمد إشارات MetaTrader
          على رسوم الاشتراك، وفق شروط الخدمة
          والاستراتيجية المختارة.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على دليل{" "}
          <InternalLink href={LINKS.copyTrading}>
            ما هو التداول بالنسخ وكيف يعمل؟
          </InternalLink>{" "}
          للتعرف على آلية النسخ والمخاطر
          التي يجب مراعاتها قبل استخدام
          هذه الخدمات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8 — TRADING COSTS
      ====================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="السبريد والعمولات"
        title="أيهما أقل تكلفة في التداول: MT5 أم cTrader؟"
      >
        <Paragraph>
          لا توجد إجابة ثابتة حول أي المنصتين
          أقل تكلفة، لأن السبريد والعمولات
          ورسوم تبييت الصفقات تحددها في المقام
          الأول شركة التداول ونوع الحساب
          والأداة المالية.
        </Paragraph>

        <Paragraph>
          وقد تقدم الشركة نفسها حساباً على
          MT5 بسبريد يشمل تكاليف التنفيذ،
          وحساباً آخر على cTrader بسبريد
          منخفض وعمولة منفصلة على كل جانب
          من الصفقة، أو تقدم نموذج التسعير
          نفسه على المنصتين.
        </Paragraph>

        <TradingCostsExample />

        <Paragraph>
          في المثال السابق بلغت تكلفة الصفقة
          على حساب MT5 نحو 10 دولارات،
          مقابل 9 دولارات على حساب cTrader.
          لكن هذه النتيجة مرتبطة بالأسعار
          الافتراضية المستخدمة في المثال،
          ولا تعني أن cTrader أقل تكلفة
          في جميع الحالات.
        </Paragraph>

        <SubHeading>
          ما الرسوم التي يجب مقارنتها؟
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            {
              title: "السبريد (Spread)",

              description:
                "الفرق بين سعري الشراء والبيع، مع مراعاة متوسط السبريد خلال أوقات التداول وليس الحد الأدنى فقط.",
            },

            {
              title: "عمولة التداول (Commission)",

              description:
                "العمولة على فتح الصفقة وإغلاقها، وطريقة احتسابها بحسب حجم العقد أو قيمة التداول.",
            },

            {
              title: "رسوم التبييت (Swap)",

              description:
                "تكاليف أو مبالغ التبييت المرتبطة بالاحتفاظ ببعض الصفقات بعد وقت الترحيل المحدد.",
            },

            {
              title: "الانزلاق السعري (Slippage)",

              description:
                "الفرق بين السعر المتوقع والسعر الذي تنفذ عنده الصفقة فعلياً، وقد يكون إيجابياً أو سلبياً.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce5ed] bg-[#f7f9fc] p-3.5 sm:p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <CheckCircle2 size={19} />
              </div>

              <div>
                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          للمزيد من التفاصيل، يمكن الرجوع إلى
          دليل{" "}
          <InternalLink
            href={LINKS.fixedVariableSpread}
          >
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>{" "}
          ودليل{" "}
          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9 — ADVANTAGES AND DISADVANTAGES
      ====================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="اختيار منصة التداول"
        title="مزايا وعيوب MT5 وcTrader وأيهما تناسب احتياجاتك؟"
      >
        <Paragraph>
          تمتلك كل منصة مجموعة من المزايا
          والقيود التي تختلف أهميتها حسب
          أسلوب التداول ومستوى الخبرة
          ونوعية الأدوات التي يستخدمها
          المتداول.
        </Paragraph>

        <PlatformProsCons />

        <SubHeading>
          أي المنصتين تناسب كل نوع من المتداولين؟
        </SubHeading>

        <TraderSelection />

        <Paragraph>
          قد يفضل المتداول الذي يعتمد على
          المستشارين الخبراء والمؤشرات
          المطورة بلغة MQL5 الاستمرار
          باستخدام MT5، بينما قد يجد
          المتداول المهتم بعمق السوق أو
          روبوتات C# وPython أن cTrader
          تلبي احتياجاته بصورة أفضل.
        </Paragraph>

        <Paragraph>
          وتعد تجربة الحساب التجريبي على
          المنصتين وسيلة عملية للتعرف على
          طريقة إدخال الأوامر وتعديل الصفقات
          والرسوم البيانية، مع الانتباه إلى
          أن ظروف التنفيذ في الحساب الحقيقي
          قد تختلف عن الحساب التجريبي.
        </Paragraph>

        <Note
          title="اختيار المنصة لا يلغي مخاطر التداول"
          tone="blue"
        >
          لا تقلل منصة التداول بحد ذاتها
          مخاطر الرافعة المالية أو تقلبات
          الأسعار. تعرف على{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>{" "}
          قبل استخدام حسابات التداول
          بالهامش.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10 — SUPPORTED BROKERS
      ====================================================== */}

      <ArticleSection
        id="supported-brokers"
        eyebrow="منصات شركات التداول"
        title="شركات التداول التي تدعم MT5 وcTrader"
      >
        <Paragraph>
          توفر عدة شركات تداول إمكانية
          الاختيار بين MetaTrader 5 وcTrader،
          مما يسمح للعميل بمقارنة المنصتين
          ومواصفات الحسابات المتاحة لدى
          شركة الوساطة نفسها.
        </Paragraph>

        <Paragraph>
          من أمثلة هذه الشركات IC Markets
          وPepperstone وFxPro، التي توفر
          المنصتين ضمن مجموعة من خيارات
          حسابات التداول، مع اختلاف الشروط
          والأدوات المالية بحسب الحساب
          والكيان القانوني.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          عند المقارنة بين شركات التداول،
          لا ينبغي الاعتماد على المنصة وحدها.
          فمن المهم أيضاً مراجعة تراخيص
          الشركة والجهة الرقابية التي تشرف
          على حساب العميل، إلى جانب تكاليف
          التداول وسياسات السحب والتنفيذ.
        </Paragraph>

        <Paragraph>
          يوفر بروكر العرب أدوات متخصصة
          لمراجعة{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          ومقارنة شروط الحسابات والمنصات
          والعمولات لدى شركات الوساطة المختلفة.
        </Paragraph>

        <RelatedComparisonLinks />

        <Note
          title="الخلاصة: MT5 أم cTrader؟"
          tone="blue"
        >
          تتميز MT5 بمنظومتها الواسعة
          للتداول الآلي والمؤشرات المخصصة
          وانتشارها لدى شركات الوساطة،
          بينما توفر cTrader تجربة استخدام
          حديثة وأدوات متقدمة لعمق السوق
          وبيئة تطوير تدعم C# وPython.
          ويعتمد الاختيار بينهما على أسلوب
          التداول واحتياجات المتداول وشروط
          الحساب الذي يوفره الوسيط، وليس
          على اسم المنصة وحده.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11 — FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول الفرق بين MT5 وcTrader"
      >
        {FAQs.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}
      </ArticleSection>

      {/* =====================================================
          OFFICIAL SOURCES
      ====================================================== */}

      <OfficialSources />

    </ArticleLayout>
  );
}