import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Users,
  UserRound,
  ArrowDown,
  ArrowLeftRight,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  CircleDollarSign,
  Wallet,
  Copy,
  Layers,
  Settings,
  Clock3,
  CheckCircle2,
  XCircle,
  ExternalLink,
  BookOpen,
  Activity,
  Target,
  PauseCircle,
  Percent,
  Landmark,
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
   TRADING GUIDES
   COPY TRADING EXPLAINED — ARABIC
========================================================= */

const SLUG = "what-is-copy-trading";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/what-is-copy-trading.webp";

const ARTICLE = {
  title: "ما هو التداول بالنسخ وكيف يعمل؟",

  seoTitle: "ما هو التداول بالنسخ؟ طريقة العمل والرسوم والمخاطر",

  shortTitle: "شرح التداول بالنسخ",

  description:
    "تعرف على التداول بالنسخ Copy Trading وكيفية نسخ صفقات الفوركس، وحساب الأرباح ورسوم الأداء، وتقييم المتداولين، ومخاطر النسخ والشركات التي توفر هذه الخدمة.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  leverage:
    "/learn-trading/leverage",

  leverageRisks:
    "/articles/high-leverage-trading-risks",

  spread:
    "/learn-trading/spread",

  commissions:
    "/articles/trading-commissions",

  swap:
    "/articles/forex-swap-fees-calculation",

  margin:
    "/articles/forex-balance-vs-free-margin",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  leverageCalculator:
    "/tools/leverage-calculator",

  brokers:
    "/brokers",

  saudiArabia:
    "/best-brokers/saudi-arabia",

  uae:
    "/best-brokers/uae",

  kuwait:
    "/best-brokers/kuwait",

  qatar:
    "/best-brokers/qatar",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "Financial Conduct Authority (FCA) – Copy Trading",

    url:
      "https://www.fca.org.uk/firms/copy-trading",

    description:
      "الإطار التنظيمي لخدمات التداول بالنسخ وإدارة المحافظ.",
  },
  {
    title:
      "European Securities and Markets Authority (ESMA)",

    url:
      "https://www.esma.europa.eu/press-news/esma-news/esma-provides-guidance-supervision-copy-trading-services",

    description:
      "الإرشادات الرقابية المتعلقة بخدمات نسخ التداول وحماية المستثمرين.",
  },
  {
    title:
      "cTrader Copy – Official Documentation",

    url:
      "https://help.ctrader.com/ctrader-copy/faq/",

    description:
      "آلية احتساب أحجام الصفقات ورسوم النسخ وإعدادات الحسابات.",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "التداول بالنسخ Copy Trading ونسخ صفقات الفوركس وتحليل أداء مزودي استراتيجيات التداول",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "التداول بالنسخ",
    "نسخ التداول",
    "Copy Trading",
    "التداول الاجتماعي",
    "إدارة المخاطر",
    "شركات الفوركس",
    "رسوم الأداء",
  ],

  keywords: [
    "ما هو التداول بالنسخ",
    "ما هو نسخ التداول",
    "شرح التداول بالنسخ",
    "نسخ صفقات الفوركس",
    "كيفية نسخ التداول",
    "كيف يعمل التداول بالنسخ",
    "هل التداول بالنسخ مربح",
    "مخاطر التداول بالنسخ",
    "رسوم نسخ التداول",
    "منصات نسخ التداول",
    "شركات التداول بالنسخ",
    "نسخ التداول للمبتدئين",
    "نسخ التداول في السعودية",
    "نسخ التداول في الإمارات",
    "نسخ التداول في الكويت",
    "كيفية اختيار متداول للنسخ",
    "الفرق بين نسخ التداول والتداول الاجتماعي",
    "Copy Trading",
    "Forex Copy Trading",
    "Performance Fee",
    "Maximum Drawdown",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Copy Trading",
    },
    {
      "@type": "Thing",
      name: "Social Trading",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Investment Risk Management",
    },
    {
      "@type": "Thing",
      name: "Performance Fee",
    },
    {
      "@type": "Thing",
      name: "Maximum Drawdown",
    },
    {
      "@type": "Organization",
      name: "Financial Conduct Authority",
      url: "https://www.fca.org.uk/",
    },
    {
      "@type": "Organization",
      name: "European Securities and Markets Authority",
      url: "https://www.esma.europa.eu/",
    },
  ],

  sources: sources.map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-copy-trading",
    label: "ما هو التداول بالنسخ؟",
  },
  {
    id: "how-copy-trading-works",
    label: "كيف يعمل التداول بالنسخ؟",
  },
  {
    id: "copy-trading-types",
    label: "أنواع وأساليب نسخ التداول",
  },
  {
    id: "copy-trading-comparison",
    label: "الفرق بين النسخ وطرق التداول الأخرى",
  },
  {
    id: "choosing-a-trader",
    label: "كيفية تقييم المتداول الذي تنسخ صفقاته",
  },
  {
    id: "copy-trading-profitability",
    label: "هل التداول بالنسخ مربح؟",
  },
  {
    id: "copy-trading-fees",
    label: "رسوم وتكاليف نسخ التداول",
  },
  {
    id: "advantages-disadvantages",
    label: "مزايا وعيوب التداول بالنسخ",
  },
  {
    id: "copy-trading-risks",
    label: "مخاطر نسخ التداول والأخطاء الشائعة",
  },
  {
    id: "copy-trading-brokers",
    label: "شركات التداول التي توفر نسخ الصفقات",
  },
  {
    id: "getting-started",
    label: "كيفية البدء وإيقاف نسخ التداول",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const faqs = [
  {
    question: "ما هو التداول بالنسخ Copy Trading؟",

    answer:
      "التداول بالنسخ هو نظام يسمح بتكرار صفقات متداول آخر تلقائياً داخل حسابك، وفق حجم الأموال المخصصة وإعدادات النسخ والمخاطر. وقد تختلف نتائج الحساب الناسخ عن نتائج مزود الاستراتيجية بسبب الرسوم وشروط التنفيذ.",
  },
  {
    question: "هل التداول بالنسخ مربح للمبتدئين؟",

    answer:
      "لا يضمن التداول بالنسخ تحقيق الأرباح، سواء للمبتدئين أو للمتداولين ذوي الخبرة. وتعتمد نتائجه على أداء الاستراتيجية وحجم المخاطر والتكاليف وظروف السوق. وقد يؤدي إلى خسارة رأس المال المخصص للنسخ.",
  },
  {
    question: "كم أحتاج من المال للبدء في نسخ التداول؟",

    answer:
      "لا يوجد حد أدنى موحد لجميع منصات النسخ، إذ يعتمد المبلغ المطلوب على شروط الشركة والاستراتيجية المختارة والحد الأدنى لأحجام الصفقات. كما أن إمكانية بدء النسخ بمبلغ صغير لا تعني أن هذا المبلغ كافٍ لتحمل مخاطر الاستراتيجية.",
  },
  {
    question: "هل يمكن نسخ أكثر من متداول في الوقت نفسه؟",

    answer:
      "تتيح بعض المنصات تخصيص الأموال لأكثر من استراتيجية. ومع ذلك، فإن نسخ عدة متداولين يستخدمون الأدوات المالية نفسها أو أساليب متشابهة قد يؤدي إلى تراكم المخاطر بدلاً من توزيعها.",
  },
  {
    question: "هل يجب أن يكون جهازي متصلاً بالإنترنت طوال الوقت؟",

    answer:
      "يعتمد ذلك على آلية النسخ. فالخدمات التي تعمل على خوادم الشركة قد تستمر دون تشغيل جهازك، بينما قد تحتاج بعض برامج النسخ المحلية أو الإشارات المرتبطة بمنصة التداول إلى اتصال مستمر أو خادم VPS.",
  },
  {
    question: "هل يمكن إيقاف نسخ التداول في أي وقت؟",

    answer:
      "توفر منصات عديدة إمكانية إيقاف النسخ أو إلغاء الاشتراك في الاستراتيجية. لكن طريقة التعامل مع الصفقات المفتوحة تختلف؛ فقد تُغلق تلقائياً، أو تبقى مفتوحة لإدارتها يدوياً، وفق شروط المنصة.",
  },
  {
    question: "هل التداول بالنسخ مجاني؟",

    answer:
      "تتوفر استراتيجيات مجانية وأخرى تفرض رسوم أداء أو اشتراك أو إدارة أو رسوماً مرتبطة بحجم التداول. وحتى عند عدم وجود رسوم خاصة بالنسخ، قد يتحمل المستخدم السبريد والعمولات ورسوم التبييت.",
  },
  {
    question: "لماذا تختلف أرباحي عن أرباح المتداول الذي أنسخه؟",

    answer:
      "قد تختلف النتائج بسبب أحجام الصفقات والرافعة المالية وتوقيت بدء النسخ وأسعار التنفيذ والانزلاق السعري والرسوم، إضافة إلى احتمال عدم نسخ بعض الصفقات بسبب عدم توفر هامش كافٍ.",
  },
  {
    question: "هل التداول بالنسخ قانوني في الدول العربية؟",

    answer:
      "تختلف القواعد التنظيمية بحسب الدولة والكيان القانوني الذي يقدم الخدمة وطبيعتها. وقد تتطلب بعض أشكال النسخ الآلي صلاحيات تنظيمية إضافية مرتبطة بإدارة المحافظ أو الاستثمار. لذلك فإن ترخيص الوسيط لتقديم التداول لا يعني بالضرورة حصوله على جميع الصلاحيات المطلوبة لتقديم خدمات النسخ.",
  },
];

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
      className="font-bold !text-[#176ac8] transition hover:underline"
    >
      {children}
    </Link>
  );
}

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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] hover:underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />
    </a>
  );
}

function Panel({
  title,
  icon,
  children,
  caption,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div
      dir="rtl"
      className="!my-6 min-w-0 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white sm:!my-8"
    >
      <div className="flex items-center gap-2 bg-[#102747] px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>
      </div>

      <div className="min-w-0 bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

      {caption && (
        <div className="border-t border-[#dce6ef] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {caption}
        </div>
      )}
    </div>
  );
}

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
    >
      {children}
    </bdi>
  );
}

function InfoCard({
  title,
  english,
  description,
  icon,
  tone = "blue",
}: {
  title: string;
  english?: string;
  description: string;
  icon: ReactNode;
  tone?: "blue" | "green" | "amber" | "red";
}) {
  const tones = {
    blue:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",

    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",

    amber:
      "border-amber-100 bg-amber-50 text-amber-700",

    red:
      "border-red-100 bg-red-50 text-red-700",
  };

  return (
    <div
      className={`min-w-0 rounded-xl border p-3 sm:p-4 ${tones[tone]}`}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/90 sm:h-11 sm:w-11">
          {icon}
        </span>

        <div className="min-w-0">
          <div className="text-[12px] font-black leading-5 sm:text-[15px]">
            {title}
          </div>

          {english && (
            <div
              dir="ltr"
              className="mt-0.5 text-right text-[9px] font-bold opacity-80 sm:text-[11px]"
            >
              {english}
            </div>
          )}
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   COPY TRADING PARTICIPANTS
========================================================= */

function CopyTradingParticipants() {
  return (
    <Panel
      title="الأطراف الرئيسية في التداول بالنسخ"
      icon={<Users size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        <InfoCard
          title="مزود الاستراتيجية"
          english="Strategy Provider"
          description="المتداول الذي ينفذ الصفقات الأصلية ويتيح للآخرين نسخ استراتيجيته."
          icon={<UserRound size={21} />}
          tone="blue"
        />

        <InfoCard
          title="منصة نسخ التداول"
          english="Copy Trading Platform"
          description="النظام التقني المسؤول عن نقل أوامر التداول وتطبيق إعدادات النسخ."
          icon={<Copy size={21} />}
          tone="amber"
        />

        <InfoCard
          title="المتداول الناسخ"
          english="Follower / Copier"
          description="صاحب الحساب الذي يخصص الأموال لنسخ الصفقات ويتحمل نتائجها."
          icon={<Wallet size={21} />}
          tone="green"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING FLOW
========================================================= */

function CopyTradingFlow() {
  const followers = [
    {
      title: "المتداول الناسخ الأول",
      equity: "$1,000",
      ratio: "10%",
      lot: "0.20 Lot",
    },
    {
      title: "المتداول الناسخ الثاني",
      equity: "$500",
      ratio: "5%",
      lot: "0.10 Lot",
    },
  ];

  return (
    <Panel
      title="كيف تنتقل الصفقة من المزود إلى حسابات الناسخين؟"
      icon={<ArrowLeftRight size={21} />}
      caption="مثال افتراضي للنسخ النسبي بناءً على حقوق الملكية، بافتراض تطابق العملة ومواصفات العقود وتوافر الهامش."
    >
      <div className="mx-auto max-w-[1000px]">
        <div className="rounded-xl bg-[#102747] p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <UserRound
              size={21}
              className="text-[#dfb65a]"
            />

            <div className="text-[13px] font-black text-white sm:text-[16px]">
              مزود الاستراتيجية
            </div>
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            Strategy Provider
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/10 p-2.5">
              <div className="text-[10px] text-slate-300 sm:text-[12px]">
                حقوق ملكية الحساب
              </div>

              <div className="mt-1 text-[22px] font-black text-white sm:text-[30px]">
                <NumberValue>$10,000</NumberValue>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-300/20 bg-emerald-400/10 p-2.5">
              <div className="text-[10px] text-emerald-200 sm:text-[12px]">
                صفقة شراء EUR/USD
              </div>

              <div className="mt-1 text-[22px] font-black text-emerald-300 sm:text-[30px]">
                <NumberValue>2.00 Lot</NumberValue>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <ArrowDown
            size={23}
            className="text-[#176ac8]"
          />
        </div>

        <div className="flex items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#eaf2fc] px-3 py-3 text-[12px] font-black text-[#176ac8] sm:text-[15px]">
          <Settings
            size={19}
            className="shrink-0"
          />

          نظام نسخ الصفقات تلقائياً
        </div>

        <div className="grid grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="flex justify-center py-2"
            >
              <ArrowDown
                size={22}
                className="text-[#176ac8]"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {followers.map((follower) => (
            <div
              key={follower.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-center gap-1.5">
                <UserRound
                  size={17}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                  {follower.title}
                </div>
              </div>

              <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
                حقوق الملكية
              </div>

              <div className="mt-1 text-[23px] font-black text-[#102747] sm:text-[30px]">
                <NumberValue>
                  {follower.equity}
                </NumberValue>
              </div>

              <div className="mt-2 rounded-md bg-slate-50 py-1.5 text-[10px] text-slate-500 sm:text-[12px]">
                نسبة النسخ{" "}

                <NumberValue className="font-black text-[#176ac8]">
                  {follower.ratio}
                </NumberValue>
              </div>

              <div className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-2">
                <div className="text-[10px] text-emerald-700 sm:text-[12px]">
                  حجم الصفقة المنسوخة
                </div>

                <div className="mt-1 text-[19px] font-black text-emerald-700 sm:text-[25px]">
                  <NumberValue>
                    {follower.lot}
                  </NumberValue>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY VOLUME FORMULA
========================================================= */

function CopyVolumeFormula() {
  return (
    <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 sm:p-5">
      <div className="flex items-center gap-2">
        <BarChart3
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          معادلة حجم الصفقة في نموذج النسخ النسبي
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">
        <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[15px]">
          حجم الصفقة المنسوخة = حقوق ملكية الناسخ ÷
          حقوق ملكية المزود × حجم صفقة المزود
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[17px] font-black tabular-nums text-[#176ac8] sm:text-[23px]"
        >
          (1,000 ÷ 10,000) × 2 = 0.20 Lot
        </div>
      </div>

      <div className="mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
        تستخدم cTrader Copy نموذجاً يعتمد على نسبة حقوق
        ملكية الحسابين. وقد تستخدم منصات أخرى معادلات
        أو إعدادات مختلفة.
      </div>
    </div>
  );
}

/* =========================================================
   COPY TRADING METHODS
========================================================= */

function CopyMethods() {
  const methods = [
    {
      title: "النسخ النسبي",
      english: "Proportional Copying",
      description:
        "يتغير حجم الصفقة بحسب رأس المال أو حقوق الملكية والمعادلة التي تعتمدها المنصة.",
      original: "1.00 Lot",
      copied: "0.10 Lot",
      style:
        "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "النسخ بحجم ثابت",
      english: "Fixed Lot",
      description:
        "تحدد حجماً ثابتاً للصفقات المنسوخة بصرف النظر عن الحجم الأصلي ضمن حدود المنصة.",
      original: "1.00 Lot",
      copied: "0.05 Lot",
      style:
        "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
    {
      title: "النسخ باستخدام معامل",
      english: "Volume Multiplier",
      description:
        "تُعدل أحجام الصفقات باستخدام معامل تكبير أو تخفيض، بحسب آلية النسخ المتاحة.",
      original: "1.00 Lot",
      copied: "0.50 Lot",
      style:
        "border-amber-100 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="أبرز طرق تحديد حجم الصفقات المنسوخة"
      icon={<Layers size={21} />}
      caption="الأرقام أمثلة مستقلة لكل طريقة، وليست إعدادات متاحة بالضرورة في جميع المنصات."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {methods.map((method) => (
          <div
            key={method.english}
            className={`min-w-0 rounded-xl border p-3 sm:p-4 ${method.style}`}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                <Copy size={19} />
              </span>

              <div>
                <div className="text-[13px] font-black sm:text-[15px]">
                  {method.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[10px] font-bold"
                >
                  {method.english}
                </div>
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:min-h-[76px] sm:text-[12px]">
              {method.description}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/90 px-2 py-2 text-center">
                <div className="text-[10px] text-slate-500">
                  الصفقة الأصلية
                </div>

                <div className="mt-1 text-[15px] font-black sm:text-[18px]">
                  <NumberValue>
                    {method.original}
                  </NumberValue>
                </div>
              </div>

              <div className="rounded-lg bg-white/90 px-2 py-2 text-center">
                <div className="text-[10px] text-slate-500">
                  الصفقة المنسوخة
                </div>

                <div className="mt-1 text-[15px] font-black sm:text-[18px]">
                  <NumberValue>
                    {method.copied}
                  </NumberValue>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING METHODS COMPARISON
========================================================= */

const tradingMethods = [
  {
    name: "التداول بالنسخ",
    english: "Copy Trading",
    execution: "آلي غالباً",
    decision: "مزود الاستراتيجية",
    description: "تكرار صفقات متداول آخر داخل حساب الناسخ.",
  },
  {
    name: "التداول الاجتماعي",
    english: "Social Trading",
    execution: "يدوي أو آلي",
    decision: "المستخدم أو المزود",
    description: "متابعة الأفكار والمتداولين مع إمكانية النسخ.",
  },
  {
    name: "إشارات التداول",
    english: "Trading Signals",
    execution: "يدوي أو آلي",
    decision: "مزود الإشارة",
    description: "استقبال إشارات دخول وخروج وفق آلية الخدمة.",
  },
  {
    name: "الحسابات المدارة",
    english: "PAMM",
    execution: "بواسطة المدير",
    decision: "مدير الأموال",
    description: "تخصيص نتائج التداول وفق المشاركة وشروط الحساب.",
  },
  {
    name: "التداول الخوارزمي",
    english: "Algorithmic Trading",
    execution: "آلي",
    decision: "خوارزمية أو برنامج",
    description: "تنفيذ الصفقات بناءً على قواعد برمجية محددة.",
  },
];

function TradingMethodsComparison() {
  return (
    <Panel
      title="مقارنة التداول بالنسخ وطرق التداول الأخرى"
      icon={<Layers size={21} />}
    >
      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">
        <table className="!m-0 w-full table-fixed border-collapse text-right">
          <thead className="bg-[#e7f0fa] text-[#102747]">
            <tr>
              <th className="w-[24%] p-3 text-[12px] font-black">
                طريقة التداول
              </th>

              <th className="w-[17%] p-3 text-center text-[12px] font-black">
                التنفيذ
              </th>

              <th className="w-[23%] p-3 text-center text-[12px] font-black">
                مصدر القرار
              </th>

              <th className="w-[36%] p-3 text-[12px] font-black">
                آلية العمل
              </th>
            </tr>
          </thead>

          <tbody>
            {tradingMethods.map((item, index) => (
              <tr
                key={item.english}
                className={
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f4f8fc]"
                }
              >
                <td className="border-t border-slate-200 p-3">
                  <div className="text-[13px] font-black text-[#102747]">
                    {item.name}
                  </div>

                  <div className="mt-1 text-[11px] text-slate-500">
                    {item.english}
                  </div>
                </td>

                <td className="border-t border-slate-200 p-3 text-center">
                  <span className="inline-block rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-bold text-[#176ac8]">
                    {item.execution}
                  </span>
                </td>

                <td className="border-t border-slate-200 p-3 text-center text-[12px] font-bold text-[#102747]">
                  {item.decision}
                </td>

                <td className="border-t border-slate-200 p-3 text-[12px] leading-6 text-slate-600">
                  {item.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2 sm:hidden">
        {tradingMethods.map((item) => (
          <div
            key={item.english}
            className="rounded-lg border border-[#dce6ef] bg-white p-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[12px] font-black text-[#102747]">
                  {item.name}
                </div>

                <div className="text-[10px] text-slate-500">
                  {item.english}
                </div>
              </div>

              <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.execution}
              </span>
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGY PERFORMANCE METRICS
========================================================= */

const metrics = [
  {
    name: "العائد على الاستثمار",
    english: "ROI",
    description:
      "نسبة العائد خلال فترة محددة وفق طريقة الاحتساب المعتمدة.",
    icon: TrendingUp,
  },
  {
    name: "أقصى تراجع",
    english: "Max Drawdown",
    description:
      "أكبر انخفاض نسبي من قمة إلى قاع لاحق خلال الفترة المقاسة.",
    icon: TrendingDown,
  },
  {
    name: "نسبة الصفقات الرابحة",
    english: "Win Rate",
    description:
      "نسبة الصفقات الرابحة إلى إجمالي الصفقات المغلقة.",
    icon: Target,
  },
  {
    name: "معامل الربحية",
    english: "Profit Factor",
    description:
      "إجمالي أرباح الصفقات الرابحة مقسوماً على القيمة المطلقة لإجمالي خسائر الصفقات الخاسرة.",
    icon: BarChart3,
  },
  {
    name: "عمر الاستراتيجية",
    english: "Strategy Age",
    description:
      "مدة السجل المتاح لتقييم أداء الاستراتيجية.",
    icon: Clock3,
  },
  {
    name: "حقوق الملكية",
    english: "Equity",
    description:
      "قيمة الحساب بعد احتساب نتائج المراكز المفتوحة.",
    icon: Wallet,
  },
  {
    name: "النتائج العائمة",
    english: "Floating P&L",
    description:
      "الأرباح والخسائر غير المحققة للصفقات المفتوحة.",
    icon: Activity,
  },
  {
    name: "رسوم الأداء",
    english: "Performance Fee",
    description:
      "رسوم تعتمد على الأرباح المؤهلة للاحتساب وفق شروط الاستراتيجية.",
    icon: Percent,
  },
];

function PerformanceMetrics() {
  return (
    <Panel
      title="أهم مؤشرات تقييم مزود استراتيجية التداول"
      icon={<BarChart3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.english}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={18} />
                </span>

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {metric.name}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-2 text-right text-[10px] font-black text-[#176ac8] sm:text-[12px]"
              >
                {metric.english}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">
                {metric.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGY COMPARISON
========================================================= */

const strategyExamples = [
  {
    name: "الاستراتيجية A",
    returnValue: "+85%",
    drawdown: "65%",
    drawdownClass: "text-red-600",
    age: "3 أشهر",
    fee: "30%",
    description:
      "عائد ظاهر مرتفع مع تراجع تاريخي كبير وسجل قصير.",
    border: "border-amber-200",
    header: "bg-amber-50 text-amber-800",
  },
  {
    name: "الاستراتيجية B",
    returnValue: "+24%",
    drawdown: "9%",
    drawdownClass: "text-[#176ac8]",
    age: "18 شهراً",
    fee: "20%",
    description:
      "عائد ظاهر أقل وتراجع تاريخي أقل وسجل أطول.",
    border: "border-blue-200",
    header: "bg-[#edf5ff] text-[#176ac8]",
  },
];

function StrategyComparison() {
  return (
    <Panel
      title="لماذا لا يكفي اختيار صاحب أعلى عائد؟"
      icon={<Users size={21} />}
      caption="استراتيجيتان افتراضيتان لأغراض تعليمية. تختلف فترات قياس عوائدهما، ولا تمثل الأرقام توصية بنسخ أي منهما."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {strategyExamples.map((strategy) => (
          <div
            key={strategy.name}
            className={`min-w-0 overflow-hidden rounded-xl border bg-white ${strategy.border}`}
          >
            <div
              className={`flex items-center justify-center gap-2 p-2.5 font-black sm:p-4 ${strategy.header}`}
            >
              <UserRound
                size={19}
                className="shrink-0"
              />

              <div className="text-[12px] sm:text-[16px]">
                {strategy.name}
              </div>
            </div>

            <div className="p-2.5 sm:p-5">
              <div className="text-center">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  العائد التاريخي
                </div>

                <div className="mt-1 text-[27px] font-black text-emerald-700 sm:text-[38px]">
                  <NumberValue>
                    {strategy.returnValue}
                  </NumberValue>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:gap-3">
                <div className="rounded-lg bg-slate-50 p-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    أقصى تراجع
                  </div>

                  <div className={`mt-1 text-[18px] font-black sm:text-[25px] ${strategy.drawdownClass}`}>
                    <NumberValue>
                      {strategy.drawdown}
                    </NumberValue>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 p-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    رسوم الأداء
                  </div>

                  <div className="mt-1 text-[18px] font-black text-[#102747] sm:text-[25px]">
                    <NumberValue>
                      {strategy.fee}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-2 sm:px-3">
                <span className="text-[10px] text-slate-500 sm:text-[12px]">
                  عمر السجل
                </span>

                <span className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                  {strategy.age}
                </span>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {strategy.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   WIN RATE EXAMPLE
========================================================= */

function WinRateExample() {
  return (
    <Panel
      title="هل نسبة الصفقات الرابحة المرتفعة تعني الربحية؟"
      icon={<Target size={21} />}
      caption="مثال افتراضي قبل تكاليف التداول."
    >
      <div className="mb-3 rounded-xl border border-[#dce6ef] bg-white p-3 text-center">
        <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
          نسبة الصفقات الرابحة
        </div>

        <div className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[34px]">
          <NumberValue>90%</NumberValue>
        </div>

        <div className="mx-auto mt-3 grid max-w-[650px] grid-cols-10 gap-1 sm:gap-2">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className={`flex h-8 items-center justify-center rounded-md sm:h-10 ${
                index < 9
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {index < 9 ? (
                <CheckCircle2 size={15} />
              ) : (
                <XCircle size={15} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-emerald-700 sm:text-[12px]">
            9 صفقات رابحة
          </div>

          <div className="mt-1 text-[20px] font-black text-emerald-700 sm:text-[29px]">
            <NumberValue>+$90</NumberValue>
          </div>

          <div className="text-[10px] text-slate-500">
            10 دولارات لكل صفقة
          </div>
        </div>

        <div className="rounded-lg border border-red-100 bg-red-50 p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-red-700 sm:text-[12px]">
            صفقة واحدة خاسرة
          </div>

          <div className="mt-1 text-[20px] font-black text-red-600 sm:text-[29px]">
            <NumberValue>−$120</NumberValue>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-[#102747] sm:text-[12px]">
            النتيجة النهائية
          </div>

          <div className="mt-1 text-[20px] font-black text-red-600 sm:text-[29px]">
            <NumberValue>−$30</NumberValue>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DRAWDOWN RECOVERY CHART
========================================================= */

const drawdownData = [
  {
    loss: 10,
    recovery: 11.11,
    balance: "$900",
  },
  {
    loss: 20,
    recovery: 25,
    balance: "$800",
  },
  {
    loss: 30,
    recovery: 42.86,
    balance: "$700",
  },
  {
    loss: 50,
    recovery: 100,
    balance: "$500",
  },
  {
    loss: 75,
    recovery: 300,
    balance: "$250",
  },
];

function DrawdownRecoveryChart() {
  return (
    <Panel
      title="نسبة الربح اللازمة لتعويض خسائر التداول"
      icon={<TrendingDown size={21} />}
      caption="رأس المال الافتراضي 1,000 دولار. لا يتضمن المثال تكاليف التداول أو الإيداعات والسحوبات."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
        <div className="grid grid-cols-[65px_72px_1fr] items-center gap-2 bg-[#eaf2fc] px-2.5 py-3 text-[10px] font-black text-[#102747] sm:grid-cols-[125px_150px_1fr] sm:px-4 sm:text-[13px]">
          <div className="text-center">
            الخسارة
          </div>

          <div className="text-center">
            المتبقي
          </div>

          <div>
            الربح اللازم للتعويض
          </div>
        </div>

        {drawdownData.map((item, index) => (
          <div
            key={item.loss}
            className={`grid grid-cols-[65px_72px_1fr] items-center gap-2 border-t border-slate-100 px-2.5 py-3 sm:grid-cols-[125px_150px_1fr] sm:px-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f7f9fc]"
            }`}
          >
            <div className="text-center">
              <span className="inline-block rounded-md bg-red-50 px-2 py-1 text-[12px] font-black text-red-600 sm:text-[16px]">
                <NumberValue>
                  −{item.loss}%
                </NumberValue>
              </span>
            </div>

            <div className="text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
              <NumberValue>
                {item.balance}
              </NumberValue>
            </div>

            <div className="min-w-0">
              <div className="mb-1 flex justify-end text-[12px] font-black text-[#176ac8] sm:text-[15px]">
                <NumberValue>
                  +{item.recovery}%
                </NumberValue>
              </div>

              <div
                dir="ltr"
                className="h-3 overflow-hidden rounded-full bg-[#edf2f7] sm:h-4"
              >
                <div
                  className="h-full rounded-full bg-[#176ac8]"
                  style={{
                    width: `${(item.recovery / 300) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] leading-6 text-amber-900 sm:text-[13px]">
        عندما يخسر الحساب نصف قيمته، يحتاج إلى مضاعفة
        القيمة المتبقية للعودة إلى رأس المال الأصلي.
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING FEES
========================================================= */

function CopyTradingFees() {
  const fees = [
    {
      title: "رسوم الأداء",
      english: "Performance Fee",
      description:
        "نسبة من الأرباح المؤهلة للاحتساب، وفق شروط الاستراتيجية.",
      icon: Percent,
    },
    {
      title: "رسوم الإدارة",
      english: "Management Fee",
      description:
        "رسوم قد تُحسب على الأموال المخصصة للنسخ خلال فترة معينة.",
      icon: Wallet,
    },
    {
      title: "رسوم الاشتراك",
      english: "Subscription Fee",
      description:
        "مقابل دوري للوصول إلى الاستراتيجية أو خدمة النسخ، إن وجد.",
      icon: CalendarIcon,
    },
    {
      title: "رسوم حجم التداول",
      english: "Volume Fee",
      description:
        "رسوم إضافية قد تعتمد على حجم الصفقات المنسوخة.",
      icon: Layers,
    },
    {
      title: "السبريد والعمولات",
      english: "Trading Costs",
      description:
        "تكاليف تنفيذ الصفقات وفق نوع الحساب والأداة المالية.",
      icon: ArrowLeftRight,
    },
    {
      title: "رسوم التبييت",
      english: "Swap Fees",
      description:
        "تكاليف أو أرصدة قد تنتج عن إبقاء المراكز مفتوحة لليوم التالي.",
      icon: Clock3,
    },
  ];

  return (
    <Panel
      title="أنواع الرسوم المحتملة في التداول بالنسخ"
      icon={<CircleDollarSign size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {fees.map((fee) => {
          const Icon = fee.icon;

          return (
            <div
              key={fee.english}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={18} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                  {fee.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-2 text-right text-[10px] font-bold text-[#176ac8] sm:text-[12px]"
              >
                {fee.english}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {fee.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function CalendarIcon({
  size = 18,
}: {
  size?: number;
}) {
  return <Clock3 size={size} />;
}

/* =========================================================
   PERFORMANCE FEE EXAMPLE
========================================================= */

function PerformanceFeeExample() {
  const rows = [
    {
      label: "المبلغ المخصص لنسخ التداول",
      value: "$1,000",
      color: "text-[#102747]",
    },
    {
      label: "الأرباح بعد تكاليف التداول وقبل رسوم الأداء",
      value: "+$150",
      color: "text-emerald-700",
    },
    {
      label: "رسوم الأداء بنسبة 20%",
      value: "−$30",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="مثال على حساب رسوم الأداء وصافي الأرباح"
      icon={<CircleDollarSign size={21} />}
      caption="نسبة الرسوم افتراضية، بافتراض أن الأرباح مؤهلة بالكامل لاحتساب رسوم الأداء وعدم وجود رسوم إضافية."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 ${
              index !== 0
                ? "border-t border-slate-100"
                : ""
            }`}
          >
            <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
              {row.label}
            </div>

            <div
              className={`shrink-0 text-[20px] font-black sm:text-[26px] ${row.color}`}
            >
              <NumberValue>
                {row.value}
              </NumberValue>
            </div>
          </div>
        ))}

        <div className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-[#f5f8fc] p-2.5 sm:gap-3 sm:p-4">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center">
            <div className="text-[11px] font-bold text-emerald-700 sm:text-[13px]">
              صافي الربح
            </div>

            <div className="mt-1 text-[26px] font-black text-emerald-700 sm:text-[34px]">
              <NumberValue>$120</NumberValue>
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#eaf2fc] p-3 text-center">
            <div className="text-[11px] font-bold text-[#176ac8] sm:text-[13px]">
              قيمة الحساب النهائية
            </div>

            <div className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[34px]">
              <NumberValue>$1,120</NumberValue>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HIGH-WATER MARK
========================================================= */

function HighWaterMarkExample() {
  const stages = [
    {
      name: "بداية النسخ",
      equity: "$1,000",
      fees: "$0",
      note: "القيمة المرجعية الأولى",
      style: "text-[#102747]",
    },
    {
      name: "فترة خسارة",
      equity: "$900",
      fees: "$0",
      note: "أقل من القيمة المرجعية",
      style: "text-red-600",
    },
    {
      name: "استعادة الخسارة",
      equity: "$1,000",
      fees: "$0",
      note: "لا يوجد ربح جديد",
      style: "text-[#176ac8]",
    },
    {
      name: "تحقيق ربح جديد",
      equity: "$1,050",
      fees: "$10",
      note: "20% من الربح الجديد",
      style: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="كيف تعمل آلية High-Water Mark؟"
      icon={<TrendingUp size={21} />}
      caption="مثال مبسط دون إيداعات أو سحوبات أو رسوم أخرى. قيمة الحساب في المرحلة الأخيرة قبل خصم رسم الأداء."
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {stages.map((stage) => (
          <div
            key={stage.name}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >
            <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
              {stage.name}
            </div>

            <div
              className={`mt-2 text-[24px] font-black sm:text-[30px] ${stage.style}`}
            >
              <NumberValue>
                {stage.equity}
              </NumberValue>
            </div>

            <div className="mt-2 rounded-md bg-slate-50 px-1 py-2">
              <div className="text-[10px] text-slate-500">
                رسوم الأداء
              </div>

              <div className="mt-0.5 text-[17px] font-black text-[#102747]">
                <NumberValue>
                  {stage.fees}
                </NumberValue>
              </div>
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
              {stage.note}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3">
        <div className="text-[11px] font-black text-emerald-800 sm:text-[14px]">
          قيمة الحساب بعد رسوم المرحلة الأخيرة
        </div>

        <div className="shrink-0 text-[23px] font-black text-emerald-700 sm:text-[29px]">
          <NumberValue>$1,040</NumberValue>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

const advantages = [
  "تنفيذ الصفقات آلياً وفق إعدادات النسخ.",
  "إمكانية متابعة استراتيجيات مختلفة.",
  "تقليل الحاجة إلى إدخال كل أمر يدوياً.",
  "الاطلاع على سجل أداء المتداولين.",
  "إمكانية تخصيص الأموال لكل استراتيجية.",
];

const disadvantages = [
  "احتمال خسارة رأس المال المخصص.",
  "الاعتماد على قرارات متداول آخر.",
  "رسوم إضافية قد تقلل العائد الصافي.",
  "اختلاف التنفيذ عن الحساب الأصلي.",
  "إمكانية تغير أسلوب المزود دون توقع ذلك.",
];

function ProsAndCons() {
  return (
    <Panel
      title="إيجابيات وسلبيات التداول بالنسخ"
      icon={<ArrowLeftRight size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="min-w-0 overflow-hidden rounded-xl border border-emerald-200 bg-white">
          <div className="flex items-center gap-2 bg-emerald-50 p-3 sm:p-4">
            <CheckCircle2
              size={20}
              className="shrink-0 text-emerald-700"
            />

            <div className="text-[13px] font-black text-emerald-800 sm:text-[17px]">
              المزايا
            </div>
          </div>

          <div className="space-y-2 p-2.5 sm:p-4">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-600 sm:gap-2 sm:text-[13px] sm:leading-6"
              >
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-red-200 bg-white">
          <div className="flex items-center gap-2 bg-red-50 p-3 sm:p-4">
            <AlertTriangle
              size={20}
              className="shrink-0 text-red-600"
            />

            <div className="text-[13px] font-black text-red-700 sm:text-[17px]">
              العيوب
            </div>
          </div>

          <div className="space-y-2 p-2.5 sm:p-4">
            {disadvantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-600 sm:gap-2 sm:text-[13px] sm:leading-6"
              >
                <XCircle
                  size={14}
                  className="mt-0.5 shrink-0 text-red-500"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING RISKS
========================================================= */

function CopyTradingRisks() {
  const risks = [
    {
      title: "الرافعة المالية المرتفعة",
      english: "High Leverage",
      description:
        "قد يستخدم المزود أحجام صفقات كبيرة مقارنة بحقوق ملكية حسابه.",
      icon: Activity,
    },
    {
      title: "مضاعفة أحجام الصفقات",
      english: "Martingale",
      description:
        "قد تخفي سلسلة من الأرباح الصغيرة خطر خسائر كبيرة عند استمرار الحركة المعاكسة.",
      icon: Layers,
    },
    {
      title: "الانزلاق السعري",
      english: "Slippage",
      description:
        "قد تُفتح الصفقة لدى الناسخ بسعر مختلف عن سعر المزود.",
      icon: ArrowLeftRight,
    },
    {
      title: "عدم كفاية الهامش",
      english: "Insufficient Margin",
      description:
        "قد يتعذر نسخ بعض الصفقات بسبب اختلاف الرصيد والرافعة المالية.",
      icon: Wallet,
    },
    {
      title: "تركيز المخاطر",
      english: "Concentration Risk",
      description:
        "قد تتعرض عدة استراتيجيات للمخاطر نفسها عند تداول الأدوات المتشابهة.",
      icon: Target,
    },
    {
      title: "تغير الاستراتيجية",
      english: "Strategy Drift",
      description:
        "قد يغير المزود أسلوب التداول أو حجم المخاطرة بعد بدء المتابعة.",
      icon: Settings,
    },
  ];

  return (
    <Panel
      title="أهم ستة مخاطر عند نسخ صفقات التداول"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <InfoCard
              key={risk.english}
              title={risk.title}
              english={risk.english}
              description={risk.description}
              icon={<Icon size={19} />}
              tone="red"
            />
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CONFIGURATION
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const BROKER_SERVICES = [
  {
    slugs: ["xs"],
    service: "Copy Standard / Copy Pro",
    description:
      "توفر XS أنواع حسابات مخصصة لنسخ التداول عبر MT5، مع اختلاف شروط الحساب والأهلية.",
    source:
      "https://www.xs.com/en/accounts/account-types/copy-trading/",
  },
  {
    slugs: ["icmarkets", "ic-markets"],
    service: "cTrader Copy",
    description:
      "تتيح IC Markets Global الوصول إلى استراتيجيات النسخ النسبي وإحصائيات الأداء عبر cTrader Copy.",
    source:
      "https://www.icmarkets-global.com/en/forex-trading-platform-ctrader/ctrader-copy-trading",
  },
  {
    slugs: ["equiti"],
    service: "Equiti Copy",
    description:
      "توفر Equiti خدمة نسخ التداول للعملاء المؤهلين، مع إعدادات للتحكم في أحجام الصفقات وحدود المخاطر.",
    source:
      "https://www.equiti.com/sc-en/accounts/copy-trading/",
  },
];

async function getArticleBrokers(): Promise<
  ArticleBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in(
        "slug",
        BROKER_SERVICES.flatMap(
          (service) => service.slugs
        )
      )
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Copy trading brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SERVICES.map((service) =>
      brokers.find((broker) =>
        service.slugs.includes(broker.slug)
      )
    ).filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
  } catch (error) {
    console.error(
      "Copy trading article broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(
  url: string | null
) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   BROKER LOGO SCALE
========================================================= */

function getBrokerLogoScale(slug: string) {
  const normalized =
    slug.toLowerCase().replace(/-/g, "");

  if (normalized === "exness") {
    return "scale(0.95)";
  }

  if (normalized === "ultimamarkets") {
    return "scale(0.8)";
  }

  return "scale(1.4)";
}

/* =========================================================
   COPY TRADING BROKER SHOWCASE
========================================================= */

function CopyTradingBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <Copy
            size={24}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            شركات تداول توفر خدمات نسخ الصفقات
          </h3>
        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          تعرف على منصات نسخ التداول والحسابات المتاحة
          وشروط الخدمة لدى شركات التداول.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          const service = BROKER_SERVICES.find(
            (item) =>
              item.slugs.includes(broker.slug)
          );

          const rating =
            broker.rating !== null
              ? Number(broker.rating)
              : null;

          const validRating =
            rating !== null &&
            Number.isFinite(rating);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >
              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[115px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[150px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          getBrokerLogoScale(
                            broker.slug
                          ),

                        transformOrigin: "center",
                      }}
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

                <div className="flex h-[46px] w-[78px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[52px] sm:w-full">
                  <NumberValue className="text-[17px] font-black text-[#176ac8] sm:text-[23px]">
                    {validRating
                      ? rating!.toFixed(2)
                      : "—"}
                  </NumberValue>

                  <span className="text-[14px] text-amber-500">
                    ★
                  </span>

                  <span className="text-[9px] text-slate-500">
                    / 5
                  </span>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[15px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              <div className="mt-2 rounded-lg bg-[#edf5ff] px-2 py-2 text-center">
                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  خدمة نسخ التداول
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                >
                  {service?.service}
                </div>
              </div>

              <div className="hidden flex-1 py-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                {service?.description}
              </div>

              {service && (
                <div className="my-2 text-center text-[10px] sm:text-[11px]">
                  <SourceLink href={service.source}>
                    تفاصيل الخدمة الرسمية
                  </SourceLink>
                </div>
              )}

              <div className="mt-auto grid grid-cols-2 gap-2 sm:grid-cols-1">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    فتح حساب
                  </a>
                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  تقييم الشركة
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">
        الشركات المعروضة من دليل بروكر العرب، ولا تمثل
        ترتيباً لأفضل شركات نسخ التداول. قد يحصل الموقع
        على عمولة من روابط الإحالة. تختلف أهلية استخدام
        خدمات النسخ بحسب الدولة والكيان القانوني ونوع
        الحساب. تحقق من شروط الخدمة الحالية قبل التسجيل.
      </div>
    </aside>
  );
}

/* =========================================================
   ARAB COUNTRY LINKS
========================================================= */

const countries = [
  {
    name: "السعودية",
    code: "sa",
    href: LINKS.saudiArabia,
  },
  {
    name: "الإمارات",
    code: "ae",
    href: LINKS.uae,
  },
  {
    name: "الكويت",
    code: "kw",
    href: LINKS.kuwait,
  },
  {
    name: "قطر",
    code: "qa",
    href: LINKS.qatar,
  },
];

function CountryBrokerLinks() {
  return (
    <div className="!my-5 rounded-xl border border-blue-100 bg-[#f5f9fd] p-3 sm:p-5">
      <div className="flex items-center gap-2">
        <Landmark
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          دليل شركات التداول بحسب الدولة
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {countries.map((country) => (
          <Link
            key={country.code}
            href={country.href}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-3"
          >
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`علم ${country.name}`}
              loading="lazy"
              className="!m-0 !h-[23px] !w-[34px] shrink-0 rounded-[3px] object-cover sm:!h-[27px] sm:!w-[40px]"
            />

            <span className="text-[11px] font-black text-[#102747] sm:text-[14px]">
              {country.name}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-2 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        تتضمن هذه الأدلة شركات التداول وشروطها العامة
        بحسب الدولة، ولا تعني أن جميع الشركات توفر
        خدمات النسخ لجميع المقيمين فيها.
      </div>
    </div>
  );
}

/* =========================================================
   HOW TO START COPY TRADING
========================================================= */

const copySteps = [
  {
    title: "التحقق من الشركة والمنصة",
    description:
      "مراجعة الترخيص والكيان القانوني وشروط خدمة النسخ.",
  },
  {
    title: "فتح الحساب المناسب",
    description:
      "التأكد من أن نوع الحساب يدعم المنصة المطلوبة.",
  },
  {
    title: "دراسة مزودي الاستراتيجيات",
    description:
      "مراجعة العائد والتراجع والسجل والرسوم.",
  },
  {
    title: "تحديد الأموال المخصصة",
    description:
      "فهم الحد الأدنى للنسخ ونسبة الأموال المعرضة للمخاطر.",
  },
  {
    title: "مراجعة إعدادات النسخ",
    description:
      "التحقق من أحجام الصفقات وحدود الخسارة والإيقاف.",
  },
  {
    title: "متابعة النتائج",
    description:
      "مراقبة التنفيذ والتكاليف وتغير أسلوب الاستراتيجية.",
  },
];

function CopyTradingSteps() {
  return (
    <Panel
      title="المراحل الأساسية للبدء في نسخ التداول"
      icon={<Settings size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {copySteps.map((step, index) => (
          <div
            key={step.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[14px] font-black text-white sm:h-10 sm:w-10 sm:text-[17px]">
                {index + 1}
              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   STOP COPYING OPTIONS
========================================================= */

function StopCopyingOptions() {
  return (
    <Panel
      title="ماذا يحدث عند إيقاف نسخ التداول؟"
      icon={<PauseCircle size={21} />}
      caption="هذه خيارات محتملة تختلف بحسب منصة التداول وشروط مزود الخدمة."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        <InfoCard
          title="تعليق النسخ الجديد"
          english="Pause Copying"
          description="إيقاف نسخ الأوامر الجديدة مع احتمال بقاء المراكز المفتوحة."
          icon={<PauseCircle size={20} />}
          tone="amber"
        />

        <InfoCard
          title="إغلاق الصفقات"
          english="Close Positions"
          description="قد يؤدي إنهاء النسخ إلى إغلاق الصفقات المفتوحة بأسعار السوق المتاحة."
          icon={<XCircle size={20} />}
          tone="red"
        />

        <InfoCard
          title="الإدارة اليدوية"
          english="Manual Management"
          description="قد تسمح بعض المنصات بالاحتفاظ بالصفقات وإدارتها بصورة مستقلة."
          icon={<Settings size={20} />}
          tone="blue"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <div className="!my-4 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-3 p-3 !no-underline transition hover:bg-blue-50 sm:p-4 ${
            index > 0
              ? "border-t border-[#dce6ef]"
              : ""
          }`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-11 sm:w-11">
            <BookOpen size={19} />
          </span>

          <div className="min-w-0 flex-1">
            <div
              dir="ltr"
              className="text-right text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
            >
              {source.title}
            </div>

            <div className="mt-0.5 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {source.description}
            </div>
          </div>

          <ExternalLink
            size={15}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function CopyTradingArabicPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="دليل تداول"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }
      heroImageCaption="شرح التداول بالنسخ وآلية نسخ صفقات الفوركس وتقييم أداء المتداولين"
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            يتيح{" "}

            <Strong>
              التداول بالنسخ (Copy Trading)
            </Strong>

            {" "}للمتداولين تكرار صفقات متداول آخر
            تلقائياً داخل حساباتهم، بدلاً من اتخاذ جميع
            قرارات الشراء والبيع بصورة مستقلة.
          </Paragraph>

          <Paragraph>
            وقد انتشرت هذه الخدمة لدى عدد من شركات
            الفوركس ومنصات التداول، خصوصاً بين الأشخاص
            الذين لا يمتلكون الوقت الكافي لمتابعة الأسواق
            باستمرار، أو يرغبون في التعرف على استراتيجيات
            تداول مختلفة.
          </Paragraph>

          <Paragraph>
            لكن نسخ الصفقات لا يعني نسخ الأرباح بصورة
            مضمونة، ولا يعفي صاحب الحساب من تحمل
            الخسائر. يوضح هذا الدليل كيفية عمل التداول
            بالنسخ، وطرق تقييم مزودي الاستراتيجيات،
            وحساب الرسوم والأرباح والمخاطر المرتبطة به.
          </Paragraph>
        </>
      }
    >
      {/* ===================================================
          01. WHAT IS COPY TRADING?
      ==================================================== */}

      <ArticleSection
        id="what-is-copy-trading"
        eyebrow="مفهوم التداول بالنسخ"
        title="ما هو التداول بالنسخ Copy Trading؟"
      >
        <Paragraph>
          التداول بالنسخ هو آلية تسمح بنقل أوامر التداول
          من حساب متداول يسمى مزود الاستراتيجية إلى
          حسابات متداولين آخرين يسمون الناسخين أو
          المتابعين.
        </Paragraph>

        <Paragraph>
          عندما يفتح المزود صفقة شراء أو بيع، يحاول
          نظام النسخ تنفيذ صفقة مقابلة داخل حساب
          الناسخ، وفق حجم الأموال المخصصة وإعدادات
          التداول وشروط المنصة المستخدمة.
        </Paragraph>

        <CopyTradingParticipants />

        <SubHeading>
          هل يتداول المزود بأموالك مباشرة؟
        </SubHeading>

        <Paragraph>
          في أنظمة النسخ التي تنفذ الصفقات داخل حساب
          مستقل باسم العميل، لا يحتاج مزود الاستراتيجية
          عادة إلى استلام الأموال في حساب مصرفي شخصي،
          ولا إلى الحصول على كلمة مرور حساب المتداول.
          وتتولى المنصة الربط التقني وتنفيذ الصفقات.
        </Paragraph>

        <Note title="التداول بالنسخ ليس ضماناً لإدارة احترافية">
          قد يعرض مزود الاستراتيجية سجلاً إيجابياً
          دون أن يكون مدير استثمار مرخصاً. ويجب
          التمييز بين نتائج التداول التاريخية وبين
          المؤهلات والصلاحيات التنظيمية المطلوبة
          لتقديم الخدمة.
        </Note>
      </ArticleSection>

      {/* ===================================================
          02. HOW COPY TRADING WORKS
      ==================================================== */}

      <ArticleSection
        id="how-copy-trading-works"
        eyebrow="آلية تنفيذ الصفقات"
        title="كيف يعمل التداول بالنسخ؟"
      >
        <Paragraph>
          تعتمد طريقة عمل التداول بالنسخ على الربط
          بين حساب مزود الاستراتيجية والحسابات التي
          تتابعه. وعند تنفيذ أو تعديل أو إغلاق صفقة
          لدى المزود، يحاول النظام تطبيق العملية
          المقابلة بحسب قواعد النسخ.
        </Paragraph>

        <Paragraph>
          لا يشترط أن يمتلك جميع المتابعين رأس المال
          نفسه، إذ تستخدم بعض المنصات نموذجاً نسبياً
          لتحديد حجم الصفقة المنسوخة بناءً على حقوق
          ملكية الحسابين.
        </Paragraph>

        <CopyTradingFlow />

        <CopyVolumeFormula />

        <SubHeading>
          هل يتم نسخ الصفقة بالسعر نفسه؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. قد يختلف سعر الدخول أو الخروج
          نتيجة اختلاف زمن وصول الأوامر والسيولة
          والسبريد والانزلاق السعري.
        </Paragraph>

        <Paragraph>
          كذلك قد لا يتم نسخ الصفقة بالكامل إذا كان
          حجمها المحسوب أقل من الحد الأدنى الذي تسمح
          به المنصة، أو إذا لم يتوفر الهامش المطلوب.
        </Paragraph>

        <Paragraph>
          لفهم هذه التكاليف بصورة أفضل، يمكنك الرجوع
          إلى دليل{" "}

          <InternalLink href={LINKS.spread}>
            السبريد في الفوركس
          </InternalLink>

          {" "}وشرح{" "}

          <InternalLink href={LINKS.margin}>
            الفرق بين الرصيد والهامش المتاح
          </InternalLink>

          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          03. COPY TRADING TYPES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-types"
        eyebrow="إعدادات النسخ"
        title="أنواع وأساليب نسخ صفقات التداول"
      >
        <Paragraph>
          لا تعتمد جميع منصات التداول بالنسخ على
          طريقة واحدة لتحديد أحجام الصفقات، فقد توفر
          المنصة النسخ النسبي أو الحجم الثابت أو
          معاملات تعديل حجم التداول.
        </Paragraph>

        <CopyMethods />

        <SubHeading>
          أهمية اختيار إعدادات النسخ المناسبة
        </SubHeading>

        <Paragraph>
          يمكن أن يؤدي نسخ صفقة بالحجم الأصلي إلى
          تعرض مرتفع للغاية عندما يكون رأس مال
          الناسخ أقل من رأس مال مزود الاستراتيجية.
          ولذلك فإن تطابق عدد الصفقات لا يعني
          تطابق مستوى المخاطرة.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا كان رأس مال المزود
          عشرة آلاف دولار ورأس مال المتابع ألف دولار،
          فإن نسخ الحجم الأصلي دون تعديل قد يؤدي
          إلى تعرض نسبي أكبر بكثير في حساب المتابع.
        </Paragraph>

        <Note title="لا تخلط بين نسبة النسخ ونسبة المخاطرة">
          معامل النسخ يحدد طريقة حساب حجم الصفقة،
          لكنه لا يحدد وحده مقدار الخسارة المحتملة.
          تعتمد المخاطر أيضاً على حركة الأسعار
          والرافعة المالية ومسافة وقف الخسارة
          وإجمالي المراكز المفتوحة.
        </Note>
      </ArticleSection>

      {/* ===================================================
          04. COPY TRADING COMPARISON
      ==================================================== */}

      <ArticleSection
        id="copy-trading-comparison"
        eyebrow="طرق التداول الآلي والاجتماعي"
        title="الفرق بين التداول بالنسخ والتداول الاجتماعي والحسابات المدارة"
      >
        <Paragraph>
          تستخدم شركات التداول عدة مصطلحات مرتبطة
          بنقل قرارات التداول أو تنفيذها تلقائياً،
          وقد يخلط بعض المتداولين بين هذه الخدمات
          رغم اختلاف آلية كل منها.
        </Paragraph>

        <TradingMethodsComparison />

        <SubHeading>
          Copy Trading وSocial Trading
        </SubHeading>

        <Paragraph>
          التداول الاجتماعي مفهوم أوسع يشمل متابعة
          المتداولين وتبادل الأفكار والتحليلات ومناقشة
          الصفقات. وقد توفر المنصة الاجتماعية إمكانية
          النسخ الآلي، لكن ليس كل نشاط اجتماعي
          مرتبط بالتداول يؤدي إلى تنفيذ الصفقات.
        </Paragraph>

        <SubHeading>
          Copy Trading وPAMM
        </SubHeading>

        <Paragraph>
          تعتمد حسابات PAMM على إدارة وتوزيع نتائج
          التداول وفق مشاركة المستثمرين وشروط
          الخدمة، بينما يتضمن النسخ عادة تنفيذ
          أوامر مقابلة داخل حسابات المتابعين.
        </Paragraph>

        <Paragraph>
          كما تختلف حقوق التحكم بالأموال وآلية
          إيقاف الخدمة والرسوم والصلاحيات القانونية
          بين هذه النماذج، ولذلك لا ينبغي التعامل
          معها باعتبارها خدمة واحدة.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          05. CHOOSING A TRADER
      ==================================================== */}

      <ArticleSection
        id="choosing-a-trader"
        eyebrow="تحليل أداء الاستراتيجيات"
        title="كيفية تقييم المتداول الذي تنسخ صفقاته"
      >
        <Paragraph>
          تعرض منصات نسخ التداول قوائم تضم متداولين
          واستراتيجيات مختلفة، وقد يتم ترتيبها وفق
          العائد أو عدد المتابعين أو مدة النشاط.
        </Paragraph>

        <Paragraph>
          لكن ترتيب المتداول في قائمة المتصدرين
          لا يكفي لفهم طبيعة استراتيجيته أو حجم
          المخاطر التي يتحملها خلال التداول.
        </Paragraph>

        <PerformanceMetrics />

        <SubHeading>
          مقارنة العائد بالتراجع التاريخي
        </SubHeading>

        <Paragraph>
          من المهم دراسة العائد إلى جانب مقدار
          التراجع في الحساب والفترة التي تحقق
          خلالها هذا العائد، لأن التركيز على الأرباح
          وحدها قد يخفي التعرض لخسائر كبيرة.
        </Paragraph>

        <StrategyComparison />

        <Paragraph>
          توضح المقارنة أن الاستراتيجية التي حققت
          عائداً أعلى ليست بالضرورة الأقل مخاطرة،
          كما أن اختلاف مدة السجل يجعل المقارنة
          المباشرة بين إجمالي العوائد غير كافية.
        </Paragraph>

        <SubHeading>
          الفرق بين الرصيد وحقوق الملكية
        </SubHeading>

        <Paragraph>
          قد يبدو سجل المتداول مستقراً عندما يعتمد
          العرض على الصفقات المغلقة فقط، بينما
          يحتفظ الحساب بمراكز مفتوحة تحمل خسائر
          عائمة كبيرة.
        </Paragraph>

        <Paragraph>
          لذلك يساعد الاطلاع على منحنى حقوق الملكية
          Equity، إلى جانب منحنى الرصيد Balance،
          في فهم المخاطر التي لم تظهر بعد ضمن
          نتائج الصفقات المغلقة.
        </Paragraph>

        <Note title="عدد المتابعين ليس مقياساً كافياً لجودة الاستراتيجية">
          قد تعكس شعبية المتداول نتائج حديثة أو
          أسلوب تسويق جذاباً أو ترتيباً مرتفعاً
          في المنصة، لكنها لا تضمن استمرارية
          الأداء أو ملاءمة الاستراتيجية لمختلف
          الحسابات.
        </Note>
      </ArticleSection>

      {/* ===================================================
          06. COPY TRADING PROFITABILITY
      ==================================================== */}

      <ArticleSection
        id="copy-trading-profitability"
        eyebrow="الأرباح والخسائر"
        title="هل التداول بالنسخ مربح؟"
      >
        <Paragraph>
          يمكن أن يحقق التداول بالنسخ نتائج إيجابية
          أو سلبية حسب أداء الاستراتيجية وظروف السوق
          والتكاليف وإعدادات الحساب، ولا توجد نسبة
          أرباح شهرية مضمونة يمكن تعميمها على
          المتداولين.
        </Paragraph>

        <Paragraph>
          كذلك قد تحقق استراتيجية نسبة صفقات
          رابحة مرتفعة، لكنها تخسر الأموال إذا كانت
          قيمة الصفقات الخاسرة أكبر من مجموع
          أرباح الصفقات الناجحة.
        </Paragraph>

        <WinRateExample />

        <Paragraph>
          في المثال السابق، حققت الاستراتيجية
          تسع صفقات رابحة من أصل عشر صفقات،
          ومع ذلك بلغت خسارتها الإجمالية 30 دولاراً
          قبل احتساب تكاليف التداول.
        </Paragraph>

        <SubHeading>
          لماذا يعتبر التراجع Drawdown مؤشراً مهماً؟
        </SubHeading>

        <Paragraph>
          يقيس التراجع مقدار انخفاض قيمة الحساب
          من مستوى مرتفع إلى مستوى أدنى لاحق.
          وقد تعتمد المنصة على الرصيد أو حقوق
          الملكية في احتساب هذا المؤشر.
        </Paragraph>

        <Paragraph>
          وكلما ازدادت نسبة الخسارة، ارتفع العائد
          المطلوب على الأموال المتبقية لاستعادة
          القيمة الأصلية للحساب.
        </Paragraph>

        <DrawdownRecoveryChart />

        <Paragraph>
          لا يمكن اعتبار التراجع التاريخي حداً
          أقصى مضموناً للخسائر المستقبلية، فقد
          تتعرض الاستراتيجية لتراجع أكبر عند تغير
          ظروف السوق أو زيادة أحجام الصفقات.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          07. COPY TRADING FEES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-fees"
        eyebrow="تكاليف ورسوم النسخ"
        title="رسوم وتكاليف التداول بالنسخ وكيفية حسابها"
      >
        <Paragraph>
          تختلف تكاليف التداول بالنسخ من شركة إلى
          أخرى، كما قد تختلف بين الاستراتيجيات داخل
          المنصة نفسها. وتضاف بعض هذه الرسوم إلى
          تكاليف التداول التقليدية التي يتحملها
          صاحب الحساب.
        </Paragraph>

        <CopyTradingFees />

        <SubHeading>
          كيف يتم احتساب رسوم الأداء؟
        </SubHeading>

        <Paragraph>
          رسوم الأداء Performance Fee هي نسبة
          قد يحصل عليها مزود الاستراتيجية من الأرباح
          المؤهلة للاحتساب، وفق شروط المنصة ودورة
          تسوية الرسوم.
        </Paragraph>

        <PerformanceFeeExample />

        <Paragraph>
          لا تشترط جميع نماذج الرسوم أن يتحمل المزود
          جزءاً من خسائر المتابع. وقد يحصل على رسوم
          في فترات الأرباح دون تعويض المتداول عن
          الخسائر في الفترات الأخرى.
        </Paragraph>

        <SubHeading>
          ما هي آلية High-Water Mark؟
        </SubHeading>

        <Paragraph>
          تستخدم بعض منصات نسخ التداول آلية
          High-Water Mark لتحديد مستوى مرجعي
          للأرباح التي سبق احتساب رسوم الأداء عليها.
          وتهدف إلى تجنب فرض رسوم أداء جديدة
          على مجرد استعادة الخسائر السابقة.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا انخفض حساب النسخ
          من ألف دولار إلى 900 دولار ثم عاد إلى
          ألف دولار، فإن استعادة القيمة الأصلية
          لا تمثل ربحاً جديداً فوق المستوى المرجعي
          في المثال المبسط.
        </Paragraph>

        <HighWaterMarkExample />

        <Paragraph>
          ويمكن الاطلاع على المعالجة التفصيلية
          لاحتساب الرسوم والمستويات المرجعية في{" "}

          <SourceLink href="https://help.ctrader.com/ctrader-copy/high-water-mark-model/">
            وثائق High-Water Mark الرسمية
          </SourceLink>

          .
        </Paragraph>

        <SubHeading>
          تكاليف التداول التقليدية
        </SubHeading>

        <Paragraph>
          إضافة إلى رسوم النسخ، قد يتحمل الحساب
          تكاليف تنشأ عن السبريد والعمولات والتمويل
          الليلي، بحسب نوع الأداة المالية والحساب.
        </Paragraph>

        <Paragraph>
          ويمكن معرفة تفاصيل هذه التكاليف من خلال
          دليل{" "}

          <InternalLink href={LINKS.commissions}>
            عمولات التداول وكيفية احتسابها
          </InternalLink>

          {" "}ودليل{" "}

          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس
          </InternalLink>

          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          08. ADVANTAGES AND DISADVANTAGES
      ==================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="التقييم المتوازن"
        title="مزايا وعيوب التداول بالنسخ"
      >
        <Paragraph>
          يوفر التداول بالنسخ وسيلة تقنية لتكرار
          قرارات التداول، وقد يكون مفيداً للاطلاع
          على استراتيجيات متنوعة دون الحاجة إلى
          تنفيذ جميع الصفقات يدوياً.
        </Paragraph>

        <Paragraph>
          لكن سهولة استخدام المنصة لا تعني سهولة
          تحقيق الأرباح، إذ يظل المتداول معرضاً
          لمخاطر السوق وقرارات مزودي الاستراتيجيات
          وتكاليف التنفيذ.
        </Paragraph>

        <ProsAndCons />

        <SubHeading>
          هل يساعد التداول بالنسخ على تعلم الفوركس؟
        </SubHeading>

        <Paragraph>
          قد تتيح متابعة الصفقات فرصة لدراسة نقاط
          الدخول والخروج وأحجام المراكز وطريقة
          التعامل مع تحركات السوق.
        </Paragraph>

        <Paragraph>
          ومع ذلك، فإن مشاهدة صفقة دون معرفة
          الأسباب التحليلية وراء فتحها لا تكفي
          لاكتساب مهارة التداول بصورة مستقلة،
          خصوصاً عندما لا يشارك المزود تفاصيل
          استراتيجيته.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          09. RISKS AND COMMON MISTAKES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-risks"
        eyebrow="إدارة المخاطر"
        title="مخاطر التداول بالنسخ والأخطاء الشائعة"
      >
        <Paragraph>
          قد يتعرض المتداول الناسخ إلى المخاطر
          نفسها المرتبطة بتداول الفوركس وعقود
          الفروقات، بالإضافة إلى مخاطر خاصة
          باختلاف تنفيذ الصفقات والاعتماد على
          قرارات مزود الاستراتيجية.
        </Paragraph>

        <CopyTradingRisks />

        <SubHeading>
          استراتيجية المارتينجال في نسخ التداول
        </SubHeading>

        <Paragraph>
          تعتمد بعض الاستراتيجيات على زيادة
          أحجام الصفقات بعد الخسائر، أو بناء
          مراكز إضافية عند تحرك الأسعار في
          الاتجاه المعاكس.
        </Paragraph>

        <Paragraph>
          وقد تحقق هذه الأساليب سلسلة طويلة من
          الأرباح الصغيرة مع تراكم خسائر عائمة
          أو استهلاك نسبة كبيرة من الهامش، بحيث
          تؤدي حركة قوية في السوق إلى خسائر
          تتجاوز ما حققته الاستراتيجية سابقاً.
        </Paragraph>

        <Paragraph>
          ويزداد تأثير هذه المخاطر عند استخدام
          الرافعة المالية وفتح عدة مراكز مترابطة،
          وهو ما تناولناه بالتفصيل في مقال{" "}

          <InternalLink href={LINKS.leverageRisks}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>

          .
        </Paragraph>

        <SubHeading>
          هل توجد وسائل للحماية من خسائر النسخ؟
        </SubHeading>

        <Paragraph>
          تختلف أدوات التحكم بين المنصات، وقد
          تتضمن حداً لإجمالي حجم الصفقات، أو
          مستوى لإيقاف النسخ عند انخفاض حقوق
          الملكية، أو إمكانية تحديد الأموال
          المخصصة لكل استراتيجية.
        </Paragraph>

        <Paragraph>
          لكن هذه الإعدادات لا تضمن تنفيذ الإيقاف
          بالسعر المطلوب أثناء التقلبات الحادة أو
          الفجوات السعرية، ولا تلغي احتمال خسارة
          رأس المال المعرض للتداول.
        </Paragraph>

        <Note title="انتبه لعروض نسخ التداول المضللة">
          الوعود بتحقيق أرباح شهرية مضمونة،
          أو طلب تحويل الأموال إلى الحساب الشخصي
          لمزود الاستراتيجية، أو طلب كلمات المرور
          للتحكم بحسابك خارج القنوات الرسمية،
          من العلامات التي تستدعي التحقق والحذر.
        </Note>

        <Paragraph>
          لمعرفة المزيد عن هذه الحالات، اقرأ
          دليل{" "}

          <InternalLink href={LINKS.scamBrokers}>
            كيفية اكتشاف شركات التداول النصابة
          </InternalLink>

          {" "}ومقال{" "}

          <InternalLink href={LINKS.clientFunds}>
            كيف تحمي شركات التداول أموال العملاء؟
          </InternalLink>

          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          10. COPY TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="copy-trading-brokers"
        eyebrow="شركات ومنصات النسخ"
        title="شركات التداول التي توفر خدمة نسخ الصفقات"
      >
        <Paragraph>
          توفر بعض شركات الفوركس خدمات نسخ التداول
          عبر منصات مخصصة، بينما تدعم شركات أخرى
          حلولاً تقنية خارجية مثل cTrader Copy
          أو أنظمة النسخ المرتبطة بحسابات ميتاتريدر.
        </Paragraph>

        <Paragraph>
          ومن المهم التمييز بين فتح حساب فوركس
          تقليدي وبين فتح حساب مؤهل لاستخدام
          خدمة التداول بالنسخ، إذ قد تختلف شروط
          التسجيل والأهلية من شركة إلى أخرى.
        </Paragraph>

        <CopyTradingBrokerShowcase
          brokers={brokers}
        />

        <SubHeading>
          ما المعايير المهمة عند مقارنة منصات النسخ؟
        </SubHeading>

        <div className="!my-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            {
              title: "الترخيص والصلاحيات التنظيمية",
              text:
                "التحقق من الكيان الذي يقدم الخدمة ونطاق الأنشطة المصرح بها.",
            },
            {
              title: "شفافية سجل الأداء",
              text:
                "عرض النتائج والتراجع وحقوق الملكية ومدة الاستراتيجية.",
            },
            {
              title: "تكاليف التداول والنسخ",
              text:
                "وضوح الرسوم ونسب الأداء وشروط احتسابها.",
            },
            {
              title: "أدوات التحكم بالمخاطر",
              text:
                "معرفة إعدادات حجم الصفقة والإيقاف وحدود الخسارة.",
            },
            {
              title: "طريقة إيقاف النسخ",
              text:
                "معرفة ما سيحدث للمراكز المفتوحة عند إلغاء الخدمة.",
            },
            {
              title: "توفر الخدمة محلياً",
              text:
                "التأكد من قبول العملاء في الدولة ودعم الحساب المطلوب.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <ShieldCheck
                size={19}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="min-w-0">
                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <SubHeading>
          التداول بالنسخ في السعودية والإمارات والدول العربية
        </SubHeading>

        <Paragraph>
          يختلف توفر خدمات نسخ التداول للمتداولين
          المقيمين في السعودية والإمارات والكويت
          وقطر وغيرها من الدول العربية بحسب
          الكيان القانوني للوسيط وشروط التسجيل
          والأنظمة المالية المحلية.
        </Paragraph>

        <CountryBrokerLinks />

        <Paragraph>
          وتوضح هيئة السلوك المالي البريطانية FCA
          أن بعض أشكال النسخ التي تنفذ الصفقات
          دون تدخل يدوي من صاحب الحساب قد تخضع
          لمتطلبات إدارة المحافظ أو الاستثمار.
          كما أصدرت الهيئة الأوروبية ESMA إرشادات
          رقابية متخصصة بشأن خدمات نسخ التداول.
        </Paragraph>

        <Paragraph>
          لذلك من الضروري التحقق من نطاق ترخيص
          الشركة، وليس مجرد وجود رقم ترخيص معروض
          على موقعها. ويمكن الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.verifyLicense}>
            كيفية التحقق من ترخيص شركة التداول
          </InternalLink>

          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          11. GETTING STARTED
      ==================================================== */}

      <ArticleSection
        id="getting-started"
        eyebrow="البدء وإدارة حساب النسخ"
        title="كيفية البدء في التداول بالنسخ وإيقافه"
      >
        <Paragraph>
          تختلف طريقة تشغيل خدمة نسخ التداول
          بحسب المنصة والشركة، لكن يمكن تقسيم
          العملية إلى مراحل تشمل التحقق من
          الخدمة ودراسة الاستراتيجيات وضبط
          الإعدادات ومتابعة الحساب.
        </Paragraph>

        <CopyTradingSteps />

        <SubHeading>
          هل يجب إيداع جميع الأموال في استراتيجية واحدة؟
        </SubHeading>

        <Paragraph>
          تسمح بعض المنصات بتخصيص جزء من
          الأموال لكل استراتيجية بدلاً من ربط
          كامل رصيد الحساب بمزود واحد.
        </Paragraph>

        <Paragraph>
          ومع ذلك، فإن تقسيم الأموال بين عدة
          متداولين لا يضمن توزيع المخاطر إذا
          كانوا يتداولون أزواج العملات نفسها
          أو يستخدمون استراتيجيات متشابهة.
        </Paragraph>

        <SubHeading>
          هل يمكن إيقاف التداول بالنسخ؟
        </SubHeading>

        <Paragraph>
          تتيح منصات عديدة إيقاف النسخ، إلا أن
          التعامل مع الصفقات المفتوحة يختلف
          حسب إعدادات وآلية كل منصة.
        </Paragraph>

        <StopCopyingOptions />

        <Paragraph>
          على سبيل المثال، يؤدي إنهاء نسخ
          الاستراتيجية في cTrader Copy إلى
          إغلاق مراكز النسخ المفتوحة وفق
          آلية المنصة، بينما توفر Equiti Copy
          خيارات للتعليق أو إلغاء المتابعة
          مع اختلاف طريقة التعامل مع الصفقات.
        </Paragraph>

        <Note title="إيقاف النسخ لا يعوض الخسائر">
          يؤدي إيقاف الخدمة إلى وقف النسخ أو
          إنهاء المراكز وفق شروط المنصة، لكنه
          لا يعيد الأموال التي خسرتها الصفقات
          السابقة، وقد تترتب عليه تسوية رسوم
          مستحقة أو إغلاق مراكز بأسعار السوق.
        </Note>
      </ArticleSection>

      {/* ===================================================
          12. FAQ AND CONCLUSION
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول التداول بالنسخ"
      >
        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          التداول بالنسخ وسيلة لتنفيذ صفقات
          متداول آخر تلقائياً، وليس طريقة
          مضمونة لتحقيق الأرباح أو الحصول
          على دخل ثابت من الأسواق المالية.
        </Paragraph>

        <Paragraph>
          ويعتمد فهم الخدمة على تقييم العائد
          والتراجع وحقوق ملكية الحساب والرسوم،
          إلى جانب دراسة آلية النسخ ومعرفة
          المخاطر التي قد تنتج عن اختلاف
          أحجام الصفقات وشروط التنفيذ.
        </Paragraph>

        <Paragraph>
          كما يجب التمييز بين أداء مزود
          الاستراتيجية التاريخي وبين النتائج
          الفعلية التي قد يحققها المتداول
          الناسخ في المستقبل.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 sm:p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
              قارن شركات التداول وشروط الحسابات
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            اطلع على تقييمات شركات الفوركس والتراخيص
            وأنواع الحسابات والمنصات وتكاليف التداول
            من خلال دليل بروكر العرب.
          </div>

          <Link
            href={LINKS.brokers}
            className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:w-auto"
          >
            تصفح تقييمات شركات التداول

            <ExternalLink size={14} />
          </Link>
        </div>

        <SubHeading>
          المصادر الرسمية
        </SubHeading>

        <ResearchSources />

        <div className="!mt-5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle
              size={18}
              className="shrink-0 text-amber-700"
            />

            <div className="text-[13px] font-black text-[#102747]">
              تنبيه بشأن مخاطر التداول
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
            يقدم هذا المقال لأغراض تعليمية
            ومعلوماتية، ولا يتضمن توصية بنسخ
            متداول أو استراتيجية محددة. جميع
            الأمثلة الحسابية افتراضية ولا
            تمثل توقعات أو ضمانات مستقبلية.
            ينطوي تداول الفوركس وعقود الفروقات
            على مخاطر مرتفعة، وقد يؤدي نسخ
            الصفقات إلى خسارة كامل رأس المال
            المخصص للتداول. الأداء السابق
            ليس مؤشراً موثوقاً للنتائج المستقبلية.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}