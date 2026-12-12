import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  Calculator,
  Wallet,
  Coins,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Info,
  Scale,
  Target,
  Activity,
  BarChart3,
  BookOpen,
  Layers3,
  Monitor,
  Clock3,
  Settings2,
  Percent,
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

import CentAccountCalculator from "./CentAccountCalculator";

/* =========================================================
   BROKER ALARAB
   ARABIC ARTICLE — FOREX CENT ACCOUNTS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "forex-cent-accounts";

const HERO_IMAGE =
  "/articles/forex-cent-accounts.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "حسابات السنت في الفوركس – المزايا والعيوب",

  seoTitle:
    "حساب السنت في الفوركس – المزايا والعيوب",

  shortTitle:
    "حسابات السنت في الفوركس",

  titleMain:
    "حسابات السنت في الفوركس",

  titleHighlight:
    "المزايا والعيوب",

  description:
    "تعرف على حساب السنت في الفوركس، وكيفية حساب اللوت والأرباح والخسائر بالسنت، ومزاياه وعيوبه، والفرق بين حساب Cent وMicro وStandard، مع أمثلة وحاسبة تفاعلية.",

  subcategory:
    "أدلة التداول",

  articleType:
    "دليل حسابات التداول",

  breadcrumb:
    "حسابات السنت في الفوركس",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-11",

  modified:
    "2026-12-11",

  heroAlt:
    "شرح حسابات السنت في الفوركس ومقارنة أحجام اللوت والرصيد بالدولار والسنت ومزايا وعيوب حسابات التداول الصغيرة",

  heroCaption:
    "تتيح حسابات السنت التداول بأموال حقيقية وأحجام عقود صغيرة، لكنها لا تلغي مخاطر الفوركس والرافعة المالية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  centAccounts:
    "/best-brokers/accounts/cent",

  standardAccounts:
    "/best-brokers/accounts/standard",

  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  bestBrokers:
    "/best-brokers",

  licenses:
    "/licenses",

  tools:
    "/tools",

  lotCalculator:
    "/tools/lot-size-calculator",

  leverageCalculator:
    "/tools/leverage-calculator",

  lotGuide:
    "/learn-trading/lot",

  leverageGuide:
    "/learn-trading/leverage",

  economicCalendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  learnTrading:
    "/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  exness:
    "https://get.exness.help/hc/en-us/articles/17537782786588-Standard-Cent-account",

  exnessDeposit:
    "https://get.exness.help/hc/en-us/articles/360011554840-What-is-the-minimum-amount-needed-to-start-trading",

  xs:
    "https://www.xs.com/en/accounts/account-types/preferred/cent-account/",

  hfm:
    "https://www.hfm.com/int/ar/trading-accounts/cent-account",

  ultima:
    "https://www.ultimamarkets.com/ar/cent-account/",

  ultimaAccounts:
    "https://www.ultimamarkets.com/account-types/",

  equiti:
    "https://www.equiti.com/sc-en/accounts/",

  equitiHelp:
    "https://equitigroup2.my.site.com/equitiseychelleshelpcenter/s/article/What-are-the-difference-between-the-accounts-1749143597467?language=en_US",
};

const sources = [
  {
    title:
      "Exness Help Center – المواصفات الرسمية لحساب Standard Cent",

    url: RESEARCH.exness,
  },
  {
    title:
      "Exness Help Center – الحد الأدنى للإيداع وبدء التداول",

    url: RESEARCH.exnessDeposit,
  },
  {
    title:
      "XS – المواصفات الرسمية لحساب Cent",

    url: RESEARCH.xs,
  },
  {
    title:
      "HFM – مواصفات حساب السنت وحجم العقد",

    url: RESEARCH.hfm,
  },
  {
    title:
      "Ultima Markets – حسابات Standard Cent وECN Cent",

    url: RESEARCH.ultima,
  },
  {
    title:
      "Ultima Markets – مقارنة أنواع حسابات التداول",

    url: RESEARCH.ultimaAccounts,
  },
  {
    title:
      "Equiti – أنواع حسابات التداول وحساب Micro",

    url: RESEARCH.equiti,
  },
  {
    title:
      "Equiti Help Center – اختلاف الحسابات والأسواق المؤهلة",

    url: RESEARCH.equitiHelp,
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Exness",

    aliases: ["exness"],

    account: "Standard Cent",

    currency: "USC",

    description:
      "حساب سنت بأحجام تداول صغيرة، مع عرض الرصيد بوحدات السنت.",

    source: RESEARCH.exness,

    type: "cent",
  },
  {
    name: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],

    account: "Cent",

    currency: "USC",

    description:
      "حساب سنت مستقل يختلف عن حساب Micro المتاح لدى الشركة.",

    source: RESEARCH.xs,

    type: "cent",
  },
  {
    name: "HFM",

    aliases: [
      "hfm",
      "hotforex",
      "hf-markets",
      "hfmarkets",
    ],

    account: "Cent",

    currency: "USC",

    description:
      "حساب سنت بحجم عقد فوركس يبلغ 1,000 وحدة لكل لوت وفق المواصفات المنشورة.",

    source: RESEARCH.hfm,

    type: "cent",
  },
] as const;

const BROKER_GROUP_TWO = [
  {
    name: "Ultima Markets",

    aliases: [
      "ultima-markets",
      "ultimamarkets",
      "ultima",
    ],

    account: "ECN Cent",

    currency: "USC",

    description:
      "حساب سنت يعتمد على السبريد والعمولة المقومة بالسنت، وفق شروط الحساب.",

    source: RESEARCH.ultima,

    type: "cent",
  },
  {
    name: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],

    account: "Micro",

    currency: "USD",

    description:
      "حساب Micro متاح في أسواق محددة، ويُعرض هنا كبديل للحسابات الصغيرة وليس كحساب سنت.",

    source: RESEARCH.equiti,

    type: "micro",
  },
] as const;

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

type BrokerSelection = {
  name: string;
  aliases: readonly string[];
  account: string;
  currency: string;
  description: string;
  source: string;
  type: "cent" | "micro";
};

type PreparedBroker = Broker & {
  displayName: string;
  account: string;
  currency: string;
  description: string;
  source: string;
  type: "cent" | "micro";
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

function selectBrokerGroup(
  brokers: Broker[],
  group: readonly BrokerSelection[]
): PreparedBroker[] {
  return group
    .map((item) => {
      const broker = brokers.find(
        (broker) => {
          const slug =
            normalizeName(broker.slug);

          const name =
            normalizeName(broker.name);

          const nameEn =
            normalizeName(broker.name_en);

          const selectedName =
            normalizeName(item.name);

          return (
            Boolean(broker.slug) &&
            (
              item.aliases.some(
                (alias) =>
                  normalizeName(alias) === slug
              ) ||
              name === selectedName ||
              nameEn === selectedName
            )
          );
        }
      );

      if (!broker) {
        return null;
      }

      return {
        ...broker,

        displayName: item.name,

        account: item.account,

        currency: item.currency,

        description: item.description,

        source: item.source,

        type: item.type,
      };
    })
    .filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
}

/* =========================================================
   SINGLE SUPABASE REQUEST
========================================================= */

async function getBrokerGroups(): Promise<{
  firstGroup: PreparedBroker[];
  secondGroup: PreparedBroker[];
}> {
  try {
    const supabase =
      await createClient();

    const { data, error } =
      await supabase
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
        "[Forex Cent Accounts AR]",
        error.message
      );

      return {
        firstGroup: [],
        secondGroup: [],
      };
    }

    const brokers =
      (data ?? []) as Broker[];

    const firstGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_ONE
      );

    const usedSlugs = new Set(
      firstGroup.map(
        (broker) => broker.slug
      )
    );

    const secondGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_TWO
      ).filter(
        (broker) =>
          !usedSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };
  } catch (error) {
    console.error(
      "[Forex Cent Accounts AR]",
      error
    );

    return {
      firstGroup: [],
      secondGroup: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما هو حساب السنت في الفوركس؟",

    answer:
      "حساب السنت هو حساب تداول حقيقي يتم فيه عرض الرصيد والأرباح والخسائر بوحدات السنت بدلاً من الدولار الكامل، ويتيح عادةً تداول الفوركس بأحجام عقود أصغر من الحسابات القياسية. فعند إيداع 10 دولارات في حساب مقوم بالسنت الأمريكي يظهر الرصيد بقيمة 1,000 USC.",
  },
  {
    question:
      "كم يساوي 1000 سنت في حساب التداول؟",

    answer:
      "يساوي 1,000 سنت أمريكي 10 دولارات أمريكية، بينما يساوي 10,000 سنت 100 دولار. ولتحويل الرصيد من USC إلى USD يتم تقسيمه على 100، مع افتراض عدم وجود رسوم تحويل أو إيداع.",
  },
  {
    question:
      "كم يساوي 1 لوت في حساب السنت؟",

    answer:
      "في كثير من حسابات السنت يبلغ حجم عقد الفوركس 1,000 وحدة من العملة الأساسية لكل سنت لوت، وهو ما يعادل 0.01 لوت قياسي إذا كان العقد القياسي 100,000 وحدة. يجب مراجعة مواصفات العقد لدى الوسيط لأن أحجام العقود قد تختلف.",
  },
  {
    question:
      "كم تبلغ قيمة النقطة في حساب السنت؟",

    answer:
      "في زوج EUR/USD، وبافتراض أن حجم عقد السنت لوت الواحد 1,000 وحدة، تبلغ قيمة البيب الواحد 0.10 دولار أو 10 سنتات عند تداول 1 سنت لوت، وتبلغ 0.01 دولار عند تداول 0.10 سنت لوت. تختلف القيمة مع اختلاف الزوج وحجم العقد وعملة الحساب.",
  },
  {
    question:
      "ما الفرق بين حساب السنت وحساب المايكرو؟",

    answer:
      "حساب السنت يعرض الرصيد بوحدات السنت، بينما قد يعرض حساب Micro الرصيد بالدولار ويتيح التداول بأحجام عقود صغيرة. لذلك لا يعني وجود كلمة Micro في اسم الحساب أنه حساب سنت، ويجب التحقق من عملة الحساب وحجم العقد الفعلي.",
  },
  {
    question:
      "هل حساب السنت مناسب للمبتدئين؟",

    answer:
      "قد يساعد حساب السنت المبتدئين على تجربة التداول الحقيقي بأحجام صغيرة بعد التعلم على الحساب التجريبي. لكنه لا يضمن الربح أو حماية رأس المال، ويمكن أن يتعرض المتداول لخسارة كامل الرصيد عند استخدام أحجام صفقات أو رافعة مالية غير مناسبة.",
  },
  {
    question:
      "هل يمكن تداول الذهب في حساب السنت؟",

    answer:
      "نعم، تتوفر أدوات الذهب في بعض حسابات السنت لدى شركات الفوركس، لكن ذلك يعتمد على الوسيط والكيان التنظيمي. ويجب التحقق من حجم عقد الذهب وقيمة حركة السعر والحد الأدنى للصفقة، وعدم استخدام معادلات الفوركس نفسها دون مراجعة مواصفات الأداة.",
  },
  {
    question:
      "هل يمكن سحب الأرباح من حساب السنت؟",

    answer:
      "حساب السنت حساب حقيقي ويمكن عادةً سحب الأموال المتاحة وفق شروط الوسيط وإجراءات التحقق ومتطلبات السحب. فإذا بلغ الربح 500 سنت أمريكي، فإن قيمته المالية تساوي 5 دولارات قبل أي رسوم أو تحويلات مطبقة.",
  },
  {
    question:
      "ما هي عيوب حساب السنت في الفوركس؟",

    answer:
      "تشمل العيوب المحتملة محدودية الأدوات المالية، واختلاف تكاليف التداول والتنفيذ عن الحسابات الأخرى، وصعوبة تقييم النتائج إذا خلط المتداول بين الدولار والسنت. كما أن الحساب لا يلغي مخاطر الرافعة المالية أو الانزلاق السعري.",
  },
  {
    question:
      "ما هي شركات التداول التي توفر حساب سنت؟",

    answer:
      "تشمل الشركات التي تنشر مواصفات لحسابات سنت حقيقية Exness وXS وHFM وUltima Markets. وتختلف إتاحة الحسابات حسب الدولة والكيان القانوني. أما حساب Micro لدى Equiti فهو بديل للحسابات الصغيرة في أسواق محددة، وليس بالضرورة حساباً مقوماً بالسنت.",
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
    "حساب السنت",
    "حسابات الفوركس",
    "حساب المايكرو",
    "حجم اللوت",
    "قيمة النقطة",
    "إدارة المخاطر",
    "تعليم الفوركس",
    "حسابات التداول",
  ],

  keywords: [
    "حساب السنت في الفوركس",
    "ما هو حساب السنت",
    "حسابات السنت",
    "حساب سنت فوركس",
    "مزايا حساب السنت",
    "عيوب حساب السنت",
    "شرح حساب السنت",
    "حساب Cent",
    "حساب سنت للمبتدئين",
    "الفرق بين حساب السنت والستاندرد",
    "الفرق بين حساب السنت والمايكرو",
    "حساب اللوت في حساب السنت",
    "قيمة النقطة في حساب السنت",
    "حساب أرباح حساب السنت",
    "تحويل السنت إلى دولار",
    "1000 سنت كم دولار",
    "10000 سنت كم دولار",
    "تداول الذهب بحساب سنت",
    "حاسبة حساب السنت",
    "شركات الفوركس بحساب سنت",
    "Forex Cent Account",
    "Cent Lot",
    "Micro Account",
    "USC Trading Account",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Cent Accounts",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Micro Trading Accounts",
    },
    {
      "@type": "Thing",
      name: "Forex Lot Size",
    },
    {
      "@type": "Thing",
      name: "Trading Risk Management",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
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
    id: "what-is-cent-account",
    label: "ما هو حساب السنت في الفوركس؟",
  },
  {
    id: "how-cent-accounts-work",
    label: "كيف يعمل حساب السنت؟",
  },
  {
    id: "cent-balance",
    label: "تحويل الرصيد من السنت إلى الدولار",
  },
  {
    id: "cent-lot-size",
    label: "حساب اللوت وقيمة النقطة",
  },
  {
    id: "cent-brokers",
    label: "شركات الفوركس التي توفر حساب سنت",
  },
  {
    id: "cent-account-benefits",
    label: "مزايا حسابات السنت",
  },
  {
    id: "cent-account-disadvantages",
    label: "عيوب حسابات السنت",
  },
  {
    id: "account-types-comparison",
    label: "الفرق بين Cent وMicro وStandard وDemo",
  },
  {
    id: "cent-profit-loss",
    label: "حساب الأرباح والخسائر وحاسبة السنت",
  },
  {
    id: "gold-cent-account",
    label: "تداول الذهب بحساب سنت",
  },
  {
    id: "scalping-and-ea",
    label: "السكالبينج والتداول الآلي",
  },
  {
    id: "cent-account-deposit",
    label: "كم تحتاج من المال للبدء؟",
  },
  {
    id: "cent-account-risk",
    label: "الرافعة المالية وإدارة المخاطر",
  },
  {
    id: "compare-cent-brokers",
    label: "كيفية مقارنة حسابات السنت",
  },
  {
    id: "moving-to-standard",
    label: "متى تنتقل إلى الحساب العادي؟",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "sources",
    label: "المصادر والمراجع",
  },
];

/* =========================================================
   SHARED LOCAL UI HELPERS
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

function ExternalSource({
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />
    </a>
  );
}

function Value({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

function SourceCaption({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mt-3 flex items-start gap-2 text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

      <Info
        size={15}
        className="mt-0.5 shrink-0 text-[#176ac8]"
      />

      <div className="min-w-0 flex-1">
        {children}
      </div>

    </div>
  );
}

/* =========================================================
   CENT ACCOUNT QUICK SUMMARY
========================================================= */

function CentAccountSummary() {
  const items = [
    {
      title: "عملة الحساب",

      value: "USC",

      description:
        "السنت الأمريكي بدلاً من الدولار الكامل",

      icon: Coins,
    },
    {
      title: "القيمة المالية",

      value: "100 USC = $1",

      description:
        "تغيير وحدة العرض لا يزيد رأس المال",

      icon: DollarSign,
    },
    {
      title: "حجم العقد الشائع",

      value: "1,000",

      description:
        "وحدة من العملة الأساسية لكل سنت لوت",

      icon: Layers3,
    },
    {
      title: "طبيعة الحساب",

      value: "Live Account",

      description:
        "أموال حقيقية وأرباح وخسائر فعلية",

      icon: Wallet,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[18px] border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Wallet
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[21px]">
            حساب السنت في نظرة سريعة
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            أهم الخصائص التي تميز حسابات السنت في الفوركس
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-11 sm:w-11">

                  <Icon
                    size={23}
                    className="text-[#176ac8]"
                  />

                </div>

                <div className="min-w-0 text-[11px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

              </div>

              <div
                dir="ltr"
                className="mt-4 text-center text-[18px] font-black leading-8 text-[#176ac8] sm:text-[27px]"
              >
                {item.value}
              </div>

              <div className="mt-2 flex-1 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3 sm:px-4">

        <SourceCaption>
          تختلف مواصفات العقود حسب الوسيط
          والأداة المالية. حجم العقد المذكور
          مثال شائع في حسابات السنت وليس
          قاعدة إلزامية لجميع الشركات.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   BALANCE VISUAL COMPARISON
========================================================= */

function BalanceComparison() {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            ماذا يحدث عند إيداع 50 دولاراً؟
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            نفس رأس المال بوحدتين مختلفتين
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-5">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
            الحساب العادي
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] text-slate-500"
          >
            Standard
          </div>

          <Value className="mt-5 text-[32px] text-[#176ac8] sm:text-[48px]">
            $50
          </Value>

          <div className="mt-2 text-[11px] font-bold text-slate-500">
            USD
          </div>

          <div className="mt-4 rounded-lg bg-[#edf4fc] px-2 py-3 text-[11px] font-bold text-[#176ac8] sm:text-[13px]">
            50 دولاراً أمريكياً
          </div>

        </div>

        <div className="rounded-xl border border-[#c9e6da] bg-white p-3 text-center sm:p-5">

          <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
            حساب السنت
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] text-slate-500"
          >
            Cent
          </div>

          <Value className="mt-5 text-[32px] text-[#14876b] sm:text-[48px]">
            5,000
          </Value>

          <div className="mt-2 text-[11px] font-bold text-slate-500">
            USC
          </div>

          <div className="mt-4 rounded-lg bg-[#edf8f4] px-2 py-3 text-[11px] font-bold text-[#14876b] sm:text-[13px]">
            50 دولاراً أمريكياً
          </div>

        </div>

      </div>

      <div className="flex items-center justify-center gap-2 border-t border-[#dce6ef] bg-white px-3 py-4 text-center">

        <CheckCircle2
          size={21}
          className="shrink-0 text-[#14876b]"
        />

        <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
          القيمة المالية الفعلية متساوية تماماً
        </span>

      </div>

    </div>
  );
}

/* =========================================================
   HOW CENT ACCOUNTS WORK
========================================================= */

function CentAccountSteps() {
  const steps = [
    {
      number: "01",

      title: "إيداع الأموال",

      description:
        "إيداع مبلغ حقيقي وفق وسائل الدفع والحد الأدنى المتاح لدى الوسيط.",

      icon: Wallet,
    },
    {
      number: "02",

      title: "عرض الرصيد بالسنت",

      description:
        "يظهر الدولار الواحد بوصفه 100 سنت أمريكي إذا كانت عملة الحساب USC.",

      icon: Coins,
    },
    {
      number: "03",

      title: "تحديد حجم الصفقة",

      description:
        "اختيار حجم العقد بناءً على قيمة النقطة ورأس المال ومسافة وقف الخسارة.",

      icon: Layers3,
    },
    {
      number: "04",

      title: "احتساب نتيجة التداول",

      description:
        "تضاف الأرباح أو تخصم الخسائر من الرصيد بوحدات السنت وفق نتيجة الصفقة.",

      icon: Activity,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {steps.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.number}
            className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747]">

                <Icon
                  size={23}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  المرحلة {item.number}
                </div>

              </div>

              <span className="text-[24px] font-black text-[#c4d5e6]">
                {item.number}
              </span>

            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   CENT CONVERSION TABLE
========================================================= */

const CONVERSION_AMOUNTS = [
  1,
  5,
  10,
  25,
  50,
  100,
  250,
  500,
  1000,
];

function CentConversionTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Calculator
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[18px]">
            جدول تحويل الدولار إلى سنت
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            USD to USC
          </div>

        </div>

      </div>

      <table className="!m-0 w-full border-collapse text-center">

        <thead className="bg-[#edf4fc]">

          <tr>

            <th className="px-2 py-3 text-[12px] text-[#102747]">
              الإيداع بالدولار
            </th>

            <th className="px-2 py-3 text-[12px] text-[#102747]">
              الرصيد بالسنت
            </th>

          </tr>

        </thead>

        <tbody>

          {CONVERSION_AMOUNTS.map(
            (amount, index) => (
              <tr
                key={amount}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-3">

                  <Value className="text-[15px] text-[#176ac8] sm:text-[18px]">
                    ${amount.toLocaleString("en-US")}
                  </Value>

                </td>

                <td className="px-2 py-3">

                  <Value className="text-[15px] text-[#14876b] sm:text-[18px]">
                    {(amount * 100).toLocaleString("en-US")} USC
                  </Value>

                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

      <div className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-[#edf4fc] p-3 sm:grid-cols-2">

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            الدولار إلى السنت
          </div>

          <Value className="mt-2 text-[19px] text-[#176ac8]">
            USD × 100
          </Value>

        </div>

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            السنت إلى الدولار
          </div>

          <Value className="mt-2 text-[19px] text-[#14876b]">
            USC ÷ 100
          </Value>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   LOT SIZE COMPARISON
========================================================= */

const LOT_SIZES = [
  {
    volume: "1.00",
    standardUnits: 100000,
    centUnits: 1000,
    standardPip: 10,
    centPip: 0.1,
  },
  {
    volume: "0.50",
    standardUnits: 50000,
    centUnits: 500,
    standardPip: 5,
    centPip: 0.05,
  },
  {
    volume: "0.10",
    standardUnits: 10000,
    centUnits: 100,
    standardPip: 1,
    centPip: 0.01,
  },
  {
    volume: "0.01",
    standardUnits: 1000,
    centUnits: 10,
    standardPip: 0.1,
    centPip: 0.001,
  },
];

function LotSizeVisual() {
  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <Layers3
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            حجم اللوت القياسي مقابل سنت لوت
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            مقارنة عدد وحدات العملة الأساسية
          </div>

        </div>

      </div>

      <div className="mt-6 space-y-5">

        {[
          {
            name: "Standard Lot",

            label: "اللوت القياسي",

            value: "100,000",

            color: "#176ac8",

            width: "100%",
          },
          {
            name: "Mini Lot",

            label: "ميني لوت",

            value: "10,000",

            color: "#587fa9",

            width: "10%",
          },
          {
            name: "Cent Lot",

            label: "سنت لوت في هذا المثال",

            value: "1,000",

            color: "#14876b",

            width: "1%",
          },
        ].map((item) => (
          <div key={item.name}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <div>

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[10px] text-slate-500"
                >
                  {item.name}
                </div>

              </div>

              <Value className="text-[20px] text-[#102747] sm:text-[26px]">
                {item.value}
              </Value>

            </div>

            <div
              dir="ltr"
              className="h-6 overflow-hidden rounded-md bg-[#edf2f7] sm:h-9"
            >

              <div
                className="h-full rounded-md"
                style={{
                  width: item.width,

                  backgroundColor:
                    item.color,
                }}
              />

            </div>

          </div>
        ))}

      </div>

      <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#edf8f4] p-4">

        <div>

          <div className="text-[12px] font-black text-[#14876b] sm:text-[15px]">
            حجم سنت لوت مقارنة بالقياسي
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            وفق أحجام العقود المستخدمة في المثال
          </div>

        </div>

        <Value className="text-[30px] text-[#14876b] sm:text-[38px]">
          1%
        </Value>

      </div>

      <SourceCaption>
        حجم العقد القياسي المفترض 100,000
        وحدة، وحجم عقد السنت 1,000 وحدة.
        راجع مواصفات{" "}

        <ExternalSource href={RESEARCH.exness}>
          Exness
        </ExternalSource>

        {" "}و{" "}

        <ExternalSource href={RESEARCH.hfm}>
          HFM
        </ExternalSource>

        {" "}لأمثلة فعلية على أحجام العقود.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   PIP VALUE TABLE
========================================================= */

function PipValueTable() {
  function formatPip(value: number) {
    return value < 0.01
      ? value.toFixed(3)
      : value.toFixed(2);
  }

  return (
    <div className="!my-6">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <BarChart3
            size={25}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[14px] font-black !text-white sm:text-[18px]">
              قيمة النقطة في حساب السنت
            </div>

            <div className="mt-1 text-[10px] text-slate-300">
              EUR/USD — Pip Value
            </div>

          </div>

        </div>

        <div className="hidden sm:block">

          <table className="!m-0 w-full border-collapse text-center">

            <thead className="bg-[#edf4fc]">

              <tr>

                <th className="px-2 py-3 text-[11px] text-[#102747]">
                  الحجم على المنصة
                </th>

                <th className="px-2 py-3 text-[11px] text-[#102747]">
                  وحدات الحساب العادي
                </th>

                <th className="px-2 py-3 text-[11px] text-[#102747]">
                  قيمة البيب – عادي
                </th>

                <th className="px-2 py-3 text-[11px] text-[#102747]">
                  وحدات حساب السنت
                </th>

                <th className="px-2 py-3 text-[11px] text-[#102747]">
                  قيمة البيب – سنت
                </th>

              </tr>

            </thead>

            <tbody>

              {LOT_SIZES.map((item, index) => (
                <tr
                  key={item.volume}
                  className={`border-t border-[#dce6ef] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}
                >

                  <td className="px-2 py-4">

                    <Value className="text-[14px] text-[#102747]">
                      {item.volume}
                    </Value>

                  </td>

                  <td className="px-2 py-4 text-[12px] font-bold text-slate-600">
                    {item.standardUnits.toLocaleString("en-US")}
                  </td>

                  <td className="px-2 py-4">

                    <Value className="text-[15px] text-[#176ac8]">
                      ${formatPip(item.standardPip)}
                    </Value>

                  </td>

                  <td className="px-2 py-4 text-[12px] font-bold text-slate-600">
                    {item.centUnits.toLocaleString("en-US")}
                  </td>

                  <td className="px-2 py-4">

                    <Value className="text-[15px] text-[#14876b]">
                      ${formatPip(item.centPip)}
                    </Value>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <div className="space-y-3 bg-[#f5f8fc] p-3 sm:hidden">

          {LOT_SIZES.map((item) => (
            <div
              key={item.volume}
              className="overflow-hidden rounded-lg border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center justify-between bg-[#edf4fc] px-3 py-2.5">

                <span className="text-[11px] font-black text-[#102747]">
                  حجم الصفقة على المنصة
                </span>

                <Value className="text-[15px] text-[#102747]">
                  {item.volume} Lot
                </Value>

              </div>

              <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[#dce6ef] p-3 text-center">

                <div className="min-w-0 px-1">

                  <div className="text-[10px] font-bold text-slate-500">
                    الحساب العادي
                  </div>

                  <Value className="mt-2 text-[21px] text-[#176ac8]">
                    ${formatPip(item.standardPip)}
                  </Value>

                  <div className="mt-2 text-[10px] text-slate-500">
                    {item.standardUnits.toLocaleString("en-US")} وحدة
                  </div>

                </div>

                <div className="min-w-0 px-1">

                  <div className="text-[10px] font-bold text-slate-500">
                    حساب السنت
                  </div>

                  <Value className="mt-2 text-[21px] text-[#14876b]">
                    ${formatPip(item.centPip)}
                  </Value>

                  <div className="mt-2 text-[10px] text-slate-500">
                    {item.centUnits.toLocaleString("en-US")} وحدة
                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <SourceCaption>
        القيم بالدولار الأمريكي لكل بيب،
        بافتراض أن حجم العقد القياسي
        100,000 وحدة وعقد السنت 1,000 وحدة
        لزوج EUR/USD، وحجم البيب 0.0001.
        يجب تعديل الحساب عند اختلاف مواصفات
        العقد أو الزوج أو عملة الحساب.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   CENT ACCOUNT BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "cent",
}: {
  brokers: PreparedBroker[];
  variant?: "cent" | "alternatives";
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

        <Wallet
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {variant === "cent"
              ? "شركات تداول توفر حسابات سنت"
              : "حسابات سنت وحسابات تداول صغيرة إضافية"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">

            {variant === "cent"
              ? "استكشف الحسابات والتقييمات والتراخيص"
              : "قارن حسابات ECN Cent وMicro ومواصفات التداول"}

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

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain max-sm:scale-[1.55] sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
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

              <div className="flex min-h-[65px] w-[87px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !==
                    "—" && (
                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>
                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

              </div>

            </div>

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="min-w-0 rounded-lg bg-[#edf4fc] p-2.5 text-center">

                <div className="text-[10px] text-slate-500">
                  نوع الحساب
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[12px] font-black leading-5 text-[#176ac8]"
                >
                  {broker.account}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-2.5 text-center">

                <div className="text-[10px] text-slate-500">
                  عملة الحساب المذكور
                </div>

                <Value className="mt-1 text-[15px] text-[#102747]">
                  {broker.currency}
                </Value>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            {broker.type === "micro" && (
              <div className="mt-3 rounded-md bg-amber-50 px-2 py-2 text-[10px] leading-5 text-amber-800">
                حساب Micro وليس حساب Cent،
                ويخضع للتوفر حسب الدولة.
              </div>
            )}

            <div className="mt-2">

              <ExternalSource href={broker.source}>
                مواصفات الحساب الرسمية
              </ExternalSource>

            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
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
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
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
          href={LINKS.centAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <Wallet
            size={16}
            className="shrink-0"
          />

          مقارنة حسابات السنت

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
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
          الشركات معروضة لأغراض المقارنة
          دون ترتيب تفضيلي. التقييم المعروض
          هو تقييم الشركة وليس نتيجة تقييم
          حساب السنت. قد يحصل بروكر العرب
          على مقابل من بعض روابط الإحالة.
          تختلف إتاحة الحسابات والمنتجات
          وشروط التداول حسب الدولة والكيان
          التنظيمي.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   CENT ACCOUNT BENEFITS
========================================================= */

const BENEFITS = [
  {
    icon: Wallet,

    title: "التداول برأس مال محدود",

    description:
      "إمكانية تجربة التداول الحقيقي دون الحاجة إلى تعرض مالي كبير، بشرط اختيار حجم صفقة مناسب.",

    subtitle:
      "مرونة أكبر في بداية التداول",
  },
  {
    icon: Target,

    title: "مرونة تحديد حجم الصفقة",

    description:
      "يمكن أن تساعد أحجام العقود الصغيرة في ضبط قيمة النقطة بصورة أدق مقارنة ببعض الحسابات القياسية.",

    subtitle:
      "تحكم أفضل في التعرض المالي",
  },
  {
    icon: Activity,

    title: "اختبار الاستراتيجيات",

    description:
      "إمكانية مراقبة أداء استراتيجية التداول في ظروف حقيقية تشمل تكاليف التنفيذ والسبريد.",

    subtitle:
      "اختبار عملي بأموال حقيقية",
  },
  {
    icon: Monitor,

    title: "التعرف على منصة التداول",

    description:
      "التدرب على فتح الصفقات وإغلاقها وإدارة الأوامر دون استخدام أحجام تداول كبيرة.",

    subtitle:
      "خبرة عملية في المنصة",
  },
  {
    icon: Settings2,

    title: "اختبار التداول الآلي",

    description:
      "تقييم سلوك المستشارين الخبراء والأنظمة الآلية بأحجام صغيرة عند سماح الوسيط بذلك.",

    subtitle:
      "تجربة Expert Advisors",
  },
  {
    icon: ShieldCheck,

    title: "التدرج في التعرض للمخاطر",

    description:
      "يساعد الحساب على اختبار التعامل مع الأرباح والخسائر الحقيقية قبل زيادة حجم رأس المال المعرض للسوق.",

    subtitle:
      "انتقال تدريجي من الحساب التجريبي",
  },
];

function BenefitCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {BENEFITS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex flex-col rounded-xl border border-[#c9e6da] bg-[#f2faf6] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">

                <Icon
                  size={23}
                  className="text-[#14876b]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-[#14876b] sm:text-[11px]">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   CENT ACCOUNT DISADVANTAGES
========================================================= */

const DISADVANTAGES = [
  {
    icon: Scale,

    title: "قد لا يكون الأقل تكلفة",

    description:
      "يمكن أن تختلف فروق الأسعار والعمولات عن حسابات Standard أو Raw Spread، ولذلك لا يضمن العقد الصغير سعراً أفضل.",

    subtitle:
      "ضرورة مقارنة التكلفة الفعلية",
  },
  {
    icon: Layers3,

    title: "محدودية الأدوات المالية",

    description:
      "قد تقتصر بعض حسابات السنت على العملات والمعادن، ولا تتوفر فيها جميع الأسهم والمؤشرات والسلع.",

    subtitle:
      "تغطية مختلفة حسب الشركة",
  },
  {
    icon: Coins,

    title: "الخلط بين السنت والدولار",

    description:
      "قد يظن المتداول أن رصيد 10,000 USC يعادل 10,000 دولار، رغم أن قيمته الفعلية 100 دولار فقط.",

    subtitle:
      "خطأ شائع في قراءة الرصيد",
  },
  {
    icon: AlertTriangle,

    title: "الإفراط في استخدام الرافعة",

    description:
      "قد يشجع الرصيد المعروض بأرقام كبيرة على فتح صفقات كثيرة أو استخدام تعرض مالي يفوق قدرة الحساب.",

    subtitle:
      "خطر الإفراط في التداول",
  },
  {
    icon: Settings2,

    title: "اختلاف مواصفات العقود",

    description:
      "قد يؤدي نقل إعدادات استراتيجية أو روبوت تداول من حساب عادي إلى حساب سنت دون تعديلها إلى نتائج غير متوقعة.",

    subtitle:
      "ضرورة مراجعة حجم العقد",
  },
  {
    icon: TrendingDown,

    title: "الأرباح المطلقة قد تكون صغيرة",

    description:
      "عند استخدام تعرض مالي محدود تكون الأرباح والخسائر النقدية صغيرة عادةً، حتى إذا كانت حركة السعر كبيرة.",

    subtitle:
      "حجم التعرض يحدد قيمة النتيجة",
  },
];

function DisadvantageCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {DISADVANTAGES.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex flex-col rounded-xl border border-[#eed1d1] bg-[#fdf5f5] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">

                <Icon
                  size={23}
                  className="text-[#b94c4c]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-[#b94c4c] sm:text-[11px]">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   ACCOUNT TYPES COMPARISON
========================================================= */

const ACCOUNT_TYPES = [
  {
    name: "Cent",

    arabic: "حساب السنت",

    currency: "USC غالباً",

    funds: "حقيقية",

    contract: "1,000 وحدة في نموذج شائع",

    purpose:
      "التعرض الصغير والتداول التجريبي بأموال حقيقية",

    risk: "خسارة مالية فعلية",

    color: "#14876b",

    icon: Coins,
  },
  {
    name: "Micro",

    arabic: "حساب المايكرو",

    currency: "USD أو عملات أخرى",

    funds: "حقيقية",

    contract: "يختلف حسب الوسيط",

    purpose:
      "الوصول إلى أحجام تداول صغيرة",

    risk: "خسارة مالية فعلية",

    color: "#176ac8",

    icon: Layers3,
  },
  {
    name: "Standard",

    arabic: "الحساب العادي",

    currency: "USD أو عملات أخرى",

    funds: "حقيقية",

    contract: "100,000 وحدة غالباً",

    purpose:
      "التداول باستخدام العقود القياسية وأجزائها",

    risk: "خسارة مالية فعلية",

    color: "#102747",

    icon: BarChart3,
  },
  {
    name: "Demo",

    arabic: "الحساب التجريبي",

    currency: "رصيد افتراضي",

    funds: "افتراضية",

    contract: "حسب الحساب المحاكى",

    purpose:
      "تعلم المنصة واختبار الأفكار دون أموال حقيقية",

    risk: "لا خسارة مباشرة لرأس مال حقيقي",

    color: "#64748b",

    icon: Monitor,
  },
];

function AccountTypesComparison() {
  return (
    <div className="!my-6">

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">

        <table className="!m-0 w-full table-fixed border-collapse text-center">

          <thead>

            <tr className="bg-[#102747]">

              <th className="w-[20%] px-2 py-4 text-[11px] !text-white">
                المقارنة
              </th>

              {ACCOUNT_TYPES.map((item) => (
                <th
                  key={item.name}
                  className="px-2 py-4 text-[12px] !text-white"
                >

                  <span dir="ltr">
                    {item.name}
                  </span>

                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {[
              {
                key: "currency",
                label: "عملة الحساب",
              },
              {
                key: "funds",
                label: "نوع الأموال",
              },
              {
                key: "contract",
                label: "حجم العقد",
              },
              {
                key: "purpose",
                label: "الاستخدام",
              },
              {
                key: "risk",
                label: "المخاطر",
              },
            ].map((row, index) => (
              <tr
                key={row.key}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-4 text-[11px] font-black text-[#102747]">
                  {row.label}
                </td>

                {ACCOUNT_TYPES.map((item) => (
                  <td
                    key={item.name}
                    className="break-words px-2 py-4 text-[11px] leading-6 text-slate-600"
                  >
                    {item[
                      row.key as
                        | "currency"
                        | "funds"
                        | "contract"
                        | "purpose"
                        | "risk"
                    ]}
                  </td>
                ))}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className="grid grid-cols-1 gap-3 sm:hidden">

        {ACCOUNT_TYPES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-3 px-4 py-3"
                style={{
                  backgroundColor:
                    item.color,
                }}
              >

                <Icon
                  size={24}
                  className="shrink-0 text-white"
                />

                <div className="flex-1">

                  <div className="text-[14px] font-black !text-white">
                    {item.arabic}
                  </div>

                  <div className="mt-1 text-[10px] text-white/80">
                    {item.name}
                  </div>

                </div>

              </div>

              <div className="divide-y divide-[#dce6ef] px-3">

                {[
                  ["عملة الحساب", item.currency],
                  ["نوع الأموال", item.funds],
                  ["حجم العقد", item.contract],
                  ["الاستخدام", item.purpose],
                  ["المخاطر", item.risk],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[90px_1fr] items-center gap-4 py-3"
                  >

                    <span className="text-[11px] font-bold text-[#102747]">
                      {label}
                    </span>

                    <span className="text-left text-[11px] leading-6 text-slate-600">
  {value}
</span>

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        مقارنة تعليمية للخصائص الشائعة.
        لا توجد مواصفات موحدة لحساب Micro
        لدى جميع الوسطاء. وقد تسمح الحسابات
        القياسية أيضاً بالتداول بأجزاء صغيرة
        من اللوت.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

function ProfitLossExample() {
  const items = [
    {
      title: "صفقة رابحة",

      movement: "+50 Pips",

      resultUSD: "+$0.50",

      resultUSC: "+50 USC",

      balance: "5,050 USC",

      color: "#14876b",

      background: "#edf8f4",

      icon: TrendingUp,
    },
    {
      title: "صفقة خاسرة",

      movement: "-50 Pips",

      resultUSD: "-$0.50",

      resultUSC: "-50 USC",

      balance: "4,950 USC",

      color: "#b94c4c",

      background: "#fdf2f2",

      icon: TrendingDown,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Calculator
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            مثال على الأرباح والخسائر
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            حساب سنت برصيد 50 دولاراً
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#edf4fc] p-3 sm:grid-cols-4">

        {[
          ["الرصيد", "5,000 USC"],
          ["زوج العملات", "EUR/USD"],
          ["حجم الصفقة", "0.10 Lot"],
          ["قيمة البيب", "$0.01"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-white p-3 text-center"
          >

            <div className="text-[10px] text-slate-500">
              {label}
            </div>

            <Value className="mt-1 text-[14px] text-[#102747] sm:text-[17px]">
              {value}
            </Value>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-2 p-3"
                style={{
                  backgroundColor:
                    item.background,
                }}
              >

                <Icon
                  size={23}
                  className="shrink-0"
                  style={{
                    color: item.color,
                  }}
                />

                <span
                  className="text-[12px] font-black sm:text-[15px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.title}
                </span>

              </div>

              <div className="p-3 text-center sm:p-5">

                <div className="text-[10px] text-slate-500">
                  حركة السعر لصالح الصفقة أو ضدها
                </div>

                <Value className="mt-2 text-[15px] text-[#102747]">
                  {item.movement}
                </Value>

                <div
                  dir="ltr"
                  className="mt-4 text-[27px] font-black sm:text-[36px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.resultUSD}
                </div>

                <Value className="mt-1 text-[14px] text-slate-500">
                  {item.resultUSC}
                </Value>

                <div className="mt-4 border-t border-[#dce6ef] pt-3">

                  <div className="text-[10px] text-slate-500">
                    الرصيد بعد إغلاق الصفقة
                  </div>

                  <Value className="mt-2 text-[17px] text-[#102747] sm:text-[22px]">
                    {item.balance}
                  </Value>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          مثالان مستقلان، يبدأ كل منهما
          برصيد 50 دولاراً. حجم العقد
          المفترض 1,000 وحدة لكل سنت لوت.
          لا تشمل الحسابات السبريد والعمولة
          ورسوم التمويل أو الانزلاق السعري.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   GOLD CONTRACT EXAMPLE
========================================================= */

function GoldContractExample() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Coins
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            مثال توضيحي لتداول الذهب
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            XAU/USD — عقد افتراضي بحجم أونصة واحدة
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

        {[
          {
            label: "حجم العقد المفترض",
            value: "1 oz",
          },
          {
            label: "حجم الصفقة",
            value: "0.10 Lot",
          },
          {
            label: "التعرض الفعلي للذهب",
            value: "0.10 oz",
          },
          {
            label: "حركة سعر الذهب",
            value: "$10",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <Value className="mt-2 text-[22px] text-[#102747] sm:text-[28px]">
              {item.value}
            </Value>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-[#dce6ef] bg-white p-3 sm:p-4">

        <div className="rounded-lg bg-[#edf8f4] p-3 text-center">

          <div className="text-[11px] font-bold text-[#14876b]">
            حركة لصالح الصفقة
          </div>

          <Value className="mt-2 text-[27px] text-[#14876b]">
            +$1.00
          </Value>

          <div className="mt-1 text-[11px] text-slate-500">
            +100 USC
          </div>

        </div>

        <div className="rounded-lg bg-[#fdf2f2] p-3 text-center">

          <div className="text-[11px] font-bold text-[#b94c4c]">
            حركة ضد الصفقة
          </div>

          <Value className="mt-2 text-[27px] text-[#b94c4c]">
            -$1.00
          </Value>

          <div className="mt-1 text-[11px] text-slate-500">
            -100 USC
          </div>

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          المثال افتراضي لتوضيح العلاقة
          بين حجم العقد وحركة السعر.
          لا يمثل مواصفات الذهب لدى جميع
          شركات حسابات السنت. يجب الرجوع
          إلى مواصفات XAU/USD الفعلية
          لدى الوسيط قبل الحساب.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   DEPOSIT AND RISK EXAMPLES
========================================================= */

const DEPOSIT_EXAMPLES = [
  10,
  25,
  50,
  100,
  250,
];

function DepositRiskTable() {
  return (
    <div className="!my-6">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <Wallet
            size={25}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[14px] font-black !text-white sm:text-[18px]">
              رأس المال والمخاطرة المالية
            </div>

            <div className="mt-1 text-[10px] text-slate-300">
              أمثلة حسابية باستخدام مخاطرة افتراضية 1%
            </div>

          </div>

        </div>

        <table className="!m-0 w-full border-collapse text-center">

          <thead className="bg-[#edf4fc]">

            <tr>

              <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
                الإيداع
              </th>

              <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
                الرصيد بالسنت
              </th>

              <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
                مخاطرة 1%
              </th>

            </tr>

          </thead>

          <tbody>

            {DEPOSIT_EXAMPLES.map(
              (amount, index) => (
                <tr
                  key={amount}
                  className={`border-t border-[#dce6ef] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}
                >

                  <td className="px-2 py-4">

                    <Value className="text-[14px] text-[#102747] sm:text-[17px]">
                      ${amount}
                    </Value>

                  </td>

                  <td className="px-2 py-4">

                    <Value className="text-[12px] text-[#176ac8] sm:text-[16px]">
                      {(amount * 100).toLocaleString("en-US")} USC
                    </Value>

                  </td>

                  <td className="px-2 py-4">

                    <Value className="text-[14px] text-[#b94c4c] sm:text-[17px]">
                      ${(amount * 0.01).toFixed(2)}
                    </Value>

                    <div className="mt-1 text-[9px] text-slate-500">
                      {amount} USC
                    </div>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      <SourceCaption>
        نسبة 1% افتراض تعليمي وليست توصية
        شخصية أو ضماناً لحد أقصى للخسارة.
        لا تمثل مبالغ الإيداع حدوداً دنيا
        موصى بها لبدء التداول.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   LEVERAGE EXPLANATION
========================================================= */

function LeverageExample() {
  const exposure = 110;

  const examples = [
    {
      leverage: "1:10",
      margin: exposure / 10,
    },
    {
      leverage: "1:30",
      margin: exposure / 30,
    },
    {
      leverage: "1:100",
      margin: exposure / 100,
    },
    {
      leverage: "1:500",
      margin: exposure / 500,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Scale
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            تأثير الرافعة المالية على الهامش
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            نفس الصفقة باستخدام رافعات مالية مختلفة
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#edf4fc] p-3 sm:grid-cols-3">

        {[
          ["حجم الصفقة", "0.10 Cent Lot"],
          ["سعر افتراضي لليورو", "1.1000"],
          ["قيمة التعرض", "$110"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-white p-3 text-center"
          >

            <div className="text-[10px] text-slate-500">
              {label}
            </div>

            <Value className="mt-2 text-[15px] text-[#102747] sm:text-[19px]">
              {value}
            </Value>

          </div>
        ))}

      </div>

      {examples.map((item, index) => (
        <div
          key={item.leverage}
          className={`grid grid-cols-2 items-center gap-3 border-t border-[#dce6ef] p-4 ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div>

            <div className="text-[10px] text-slate-500">
              الرافعة المالية
            </div>

            <Value className="mt-1 text-[23px] text-[#102747]">
              {item.leverage}
            </Value>

          </div>

          <div className="text-left">

            <div className="text-[10px] text-slate-500">
              الهامش المطلوب نظرياً
            </div>

            <Value className="mt-1 text-[23px] text-[#176ac8]">
              ${item.margin.toFixed(2)}
            </Value>

          </div>

        </div>
      ))}

      <div className="flex items-start gap-3 border-t border-[#dce6ef] bg-amber-50 p-4">

        <AlertTriangle
          size={21}
          className="mt-1 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[13px]">

          <strong>
            انتبه:
          </strong>

          {" "}انخفاض الهامش المطلوب لا يخفض
          قيمة النقطة أو الخسارة الناتجة عن
          حركة السعر إذا بقي حجم الصفقة نفسه.
          مستويات الرافعة أعلاه أمثلة حسابية
          وليست بالضرورة متاحة في بلدك.

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   CENT ACCOUNT COMPARISON CTA
========================================================= */

function CentAccountsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="bg-[#102747] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-14 sm:w-14">

            <Wallet
              size={29}
              className="text-[#e8bd64]"
            />

          </div>

          <div className="min-w-0">

            <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">
              أفضل شركات الفوركس بحساب سنت
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              مقارنة متخصصة بين حسابات التداول الصغيرة
            </div>

          </div>

        </div>

        <div className="mt-4 text-[12px] leading-7 text-slate-200 sm:text-[14px]">
          استعرض صفحة المقارنة المخصصة
          لحسابات السنت والمايكرو في بروكر
          العرب، وقارن التكاليف والحد الأدنى
          للإيداع وتقييم الحسابات ومعلومات
          شركات التداول في مكان واحد.
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-4">

        {[
          "مقارنة السبريد والعمولات",
          "مراجعة الحد الأدنى للإيداع",
          "مقارنة أنواع الحسابات",
          "مراجعة التراخيص والتقييمات",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-3"
          >

            <CheckCircle2
              size={17}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
              {item}
            </span>

          </div>
        ))}

      </div>

      <div className="px-3 pb-4 sm:px-4">

        <Link
          href={LINKS.centAccounts}
          className="!flex min-h-[48px] items-center justify-center gap-3 rounded-xl bg-[#176ac8] px-3 py-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1259a9] sm:text-[15px]"
        >

          عرض مقارنة حسابات السنت

          <ArrowLeft
            size={19}
            className="shrink-0"
          />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   ACCOUNT SELECTION CHECKLIST
========================================================= */

const SELECTION_FACTORS = [
  {
    title: "عملة الحساب",

    description:
      "هل يظهر الرصيد بوحدات USC أم بالدولار؟ لا تعتمد على اسم Cent أو Micro وحده.",
  },
  {
    title: "حجم العقد",

    description:
      "تحقق من عدد الوحدات التي يمثلها اللوت الواحد لكل أداة مالية.",
  },
  {
    title: "الحد الأدنى للصفقة",

    description:
      "تأكد من أن أقل حجم تداول متاح يسمح بالتعرض المالي المطلوب.",
  },
  {
    title: "السبريد والعمولة",

    description:
      "راجع متوسط السبريد ووحدة العمولة وما إذا كانت لكل جانب أو للدورة الكاملة.",
  },
  {
    title: "التراخيص والكيان القانوني",

    description:
      "تحقق من الشركة التي ستتعاقد معها والجهة الرقابية والحماية المتاحة.",
  },
  {
    title: "الأدوات ومنصات التداول",

    description:
      "راجع العملات والذهب والأدوات الأخرى المتاحة على نوع الحساب المحدد.",
  },
  {
    title: "شروط الحساب الإسلامي",

    description:
      "تأكد من الأهلية والأدوات المشمولة وأي رسوم إدارية أو شروط بديلة للتبييت.",
  },
  {
    title: "الإيداع والسحب",

    description:
      "تحقق من الحدود الدنيا والرسوم وتحويل العملات ووسائل الدفع في بلدك.",
  },
];

function SelectionChecklist() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <ShieldCheck
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            قائمة التحقق قبل فتح حساب سنت
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            ثمانية عناصر للمقارنة
          </div>

        </div>

      </div>

      {SELECTION_FACTORS.map(
        (item, index) => (
          <div
            key={item.title}
            className={`flex items-start gap-3 border-t border-[#dce6ef] p-3 sm:p-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

              <span className="text-[12px] font-black text-[#176ac8]">
                {String(index + 1).padStart(2, "0")}
              </span>

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        )
      )}

    </div>
  );
}

/* =========================================================
   INTERNAL TRADING TOOLS
========================================================= */

function TradingToolsShowcase() {
  const tools = [
    {
      title: "حاسبة حجم اللوت",

      subtitle:
        "حساب حجم الصفقة",

      description:
        "احسب حجم التداول وفق قيمة المخاطرة ومسافة وقف الخسارة، مع مراعاة اختلاف حجم عقد السنت.",

      href: LINKS.lotCalculator,

      icon: Calculator,
    },
    {
      title: "حاسبة الرافعة المالية",

      subtitle:
        "الهامش والتعرض المالي",

      description:
        "تعرف على العلاقة بين قيمة الصفقة والرافعة المالية والهامش المطلوب.",

      href: LINKS.leverageCalculator,

      icon: Scale,
    },
    {
      title: "مقارنة حسابات التداول",

      subtitle:
        "مواصفات الحسابات والتكاليف",

      description:
        "قارن أنواع الحسابات المتاحة لدى شركات الفوركس وفق المعلومات المنشورة.",

      href: LINKS.compareAccounts,

      icon: ArrowLeftRight,
    },
    {
      title: "تراخيص شركات التداول",

      subtitle:
        "التحقق من الرقابة المالية",

      description:
        "تعرف على الجهات الرقابية وطرق التحقق من تراخيص شركات التداول.",

      href: LINKS.licenses,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <div
            key={tool.href}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

                <Icon
                  size={24}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {tool.subtitle}
                </div>

              </div>

            </div>

            <div className="my-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {tool.description}
            </div>

            <Link
              href={tool.href}
              className="!flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
            >

              استكشف الأداة

              <ArrowLeft
                size={16}
                className="shrink-0"
              />

            </Link>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   TRANSITION TO STANDARD ACCOUNT
========================================================= */

function AccountTransition() {
  const stages = [
    {
      number: "01",

      title: "الحساب التجريبي",

      name: "Demo",

      description:
        "تعلم المنصة وفهم الأوامر واختبار القواعد الأساسية للاستراتيجية.",

      icon: Monitor,

      color: "#64748b",
    },
    {
      number: "02",

      title: "حساب السنت",

      name: "Cent",

      description:
        "تجربة التنفيذ والتكاليف والتعامل مع الأموال الحقيقية بأحجام صغيرة.",

      icon: Coins,

      color: "#14876b",
    },
    {
      number: "03",

      title: "الحساب العادي",

      name: "Standard",

      description:
        "إعادة تقييم نوع الحساب وحجم العقد والتكاليف عند الحاجة إلى خصائص مختلفة.",

      icon: BarChart3,

      color: "#176ac8",
    },
  ];

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

        {stages.map((stage) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.number}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-3 p-3"
                style={{
                  backgroundColor:
                    stage.color,
                }}
              >

                <Icon
                  size={25}
                  className="shrink-0 text-white"
                />

                <div>

                  <div className="text-[13px] font-black !text-white">
                    {stage.title}
                  </div>

                  <div className="mt-1 text-[10px] text-white/80">
                    {stage.name}
                  </div>

                </div>

              </div>

              <div className="flex-1 p-4 text-[12px] leading-7 text-slate-600">
                {stage.description}
              </div>

              <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-4 py-3 text-[11px] font-black text-[#102747]">
                المرحلة {stage.number}
              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        مسار تعليمي محتمل وليس مراحل
        إلزامية. لا توجد ضرورة للانتقال
        إلى حساب أكبر إذا كانت خصائص
        الحساب الحالي تناسب احتياجات
        المتداول وقدرته على تحمل المخاطر.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]">

      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group !flex items-center gap-3 px-3 py-3.5 !no-underline transition hover:bg-blue-50 sm:px-4 ${
            index !== sources.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[11px] font-black text-[#176ac8]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 !text-[#176ac8] group-hover:underline sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-400"
          />

        </a>
      ))}

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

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
        __html:
          JSON.stringify(schema).replace(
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

export default async function ForexCentAccountsPage() {
  const {
    firstGroup,
    secondGroup,
  } = await getBrokerGroups();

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
              ما هو حساب السنت في الفوركس،
              وما الفرق بينه وبين حساب التداول العادي؟
            </Strong>{" "}
            حساب السنت هو حساب تداول حقيقي
            يُعرض فيه الرصيد والأرباح والخسائر
            بوحدات السنت بدلاً من الدولار الكامل،
            ويتيح عادةً التداول بأحجام عقود
            صغيرة مقارنة بالحسابات القياسية.
          </Paragraph>

          <Paragraph>
            فعند إيداع 50 دولاراً في حساب
            مقوم بالسنت الأمريكي، يظهر الرصيد
            بقيمة 5,000 USC. وعلى الرغم من
            زيادة الرقم الظاهر داخل المنصة،
            فإن القيمة المالية الفعلية لرأس
            المال تبقى 50 دولاراً فقط.
          </Paragraph>

          <Paragraph>
            يستعرض هذا الدليل مزايا وعيوب
            حسابات السنت، وكيفية حساب اللوت
            وقيمة النقطة والأرباح والخسائر،
            والفرق بين حسابات Cent وMicro
            وStandard، مع حاسبة تفاعلية
            وأمثلة عملية لمساعدتك على فهم
            هذا النوع من حسابات الفوركس.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1 — CENT ACCOUNT DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-cent-account"
        eyebrow="فهم أنواع حسابات الفوركس"
        title="ما هو حساب السنت في الفوركس؟"
      >

        <Paragraph>
          حساب السنت، المعروف باسم Cent Account،
          هو أحد أنواع حسابات التداول الحقيقية
          التي تقدمها بعض شركات الفوركس، ويتميز
          بطريقة عرض الرصيد وإمكانية استخدام
          أحجام تداول صغيرة.
        </Paragraph>

        <CentAccountSummary />

        <Paragraph>
          تشير عملة الحساب USC إلى السنت
          الأمريكي، حيث يساوي كل 100 سنت
          دولاراً أمريكياً واحداً. وتظهر
          نتائج الصفقات والرصيد وحقوق الملكية
          عادةً بالوحدة نفسها داخل الحساب.
        </Paragraph>

        <Paragraph>
          وتكمن الفائدة الأساسية لحساب السنت
          في حجم العقد والحد الأدنى للصفقة،
          وليس في زيادة عدد الأرقام الظاهرة
          على شاشة التداول.
        </Paragraph>

        <BalanceComparison />

        <Note title="حساب السنت ليس حساباً تجريبياً">

          الأموال المستخدمة في حساب السنت
          حقيقية، وكذلك الأرباح والخسائر.
          يمكن أن يخسر المتداول كامل رصيده،
          وقد تتجاوز الخسارة الإيداع في بعض
          الظروف إذا لم تتوفر حماية مناسبة
          من الرصيد السلبي.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2 — HOW CENT ACCOUNTS WORK
      ===================================================== */}

      <ArticleSection
        id="how-cent-accounts-work"
        eyebrow="آلية عمل حسابات السنت"
        title="كيف يعمل حساب السنت في الفوركس؟"
      >

        <Paragraph>
          يعمل حساب السنت بطريقة مشابهة
          للحسابات الحقيقية الأخرى من حيث
          فتح الصفقات ومتابعة الأسعار
          واستخدام أوامر الشراء والبيع
          ووقف الخسارة وجني الأرباح.
          لكن وحدة عرض الرصيد وحجم العقد
          قد يختلفان عن الحساب العادي.
        </Paragraph>

        <CentAccountSteps />

        <Paragraph>
          عند إغلاق صفقة رابحة، تضاف
          الأرباح إلى الرصيد بوحدات السنت.
          وعند إغلاق صفقة خاسرة، تخصم
          الخسارة بالطريقة نفسها بعد
          احتساب التكاليف المطبقة.
        </Paragraph>

        <Paragraph>
          إذا أودع المتداول 20 دولاراً
          وأصبح رصيده 2,000 سنت، ثم
          حقق ربحاً صافياً يبلغ 150 سنتاً،
          فإن قيمة هذا الربح تساوي
          1.50 دولار، ليصبح إجمالي
          الرصيد 21.50 دولاراً.
        </Paragraph>

        <Paragraph>
          أما إذا انخفض الرصيد إلى
          1,800 سنت، فإن القيمة المالية
          المتبقية تبلغ 18 دولاراً.
          وبالتالي يكون المتداول قد
          خسر دولارين من رأس ماله الأصلي.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 — CENT BALANCE CONVERSION
      ===================================================== */}

      <ArticleSection
        id="cent-balance"
        eyebrow="الدولار والسنت الأمريكي"
        title="كيفية تحويل رصيد حساب السنت إلى الدولار"
      >

        <Paragraph>
          يمكن تحويل رصيد الحساب المقوم
          بالسنت الأمريكي إلى الدولار
          بقسمة الرصيد على 100.
          ولتحويل مبلغ بالدولار إلى سنت
          يتم ضرب المبلغ في 100.
        </Paragraph>

        <CentConversionTable />

        <SubHeading>
          كم يساوي 10,000 سنت بالدولار؟
        </SubHeading>

        <Paragraph>
          يساوي 10,000 سنت أمريكي
          100 دولار أمريكي فقط. وإذا
          أظهر الحساب ربحاً قدره 2,000
          سنت، فإن قيمة الربح تساوي
          20 دولاراً، وليس ألفي دولار.
        </Paragraph>

        <SubHeading>
          هل يمكن سحب الأرباح من حساب السنت؟
        </SubHeading>

        <Paragraph>
          يمكن عادةً سحب الأموال المتاحة
          من حساب السنت وفق شروط شركة
          التداول ومتطلبات التحقق من الهوية
          والحد الأدنى للسحب ووسائل الدفع.
          ويجب التمييز بين رصيد الحساب
          والهامش الحر والمبلغ المتاح
          فعلياً للسحب أثناء وجود صفقات مفتوحة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 — CENT LOT AND PIP VALUE
      ===================================================== */}

      <ArticleSection
        id="cent-lot-size"
        eyebrow="حجم العقد وقيمة النقطة"
        title="كيفية حساب اللوت وقيمة النقطة في حساب السنت"
      >

        <Paragraph>
          يمثل حجم اللوت عدد وحدات الأصل
          المالي التي يتعرض لها المتداول
          عند فتح الصفقة. وفي الفوركس،
          يتكون اللوت القياسي عادةً من
          100,000 وحدة من العملة الأساسية.
        </Paragraph>

        <Paragraph>
          في نموذج شائع لحسابات السنت،
          يمثل سنت لوت واحد 1,000 وحدة.
          ولذلك يعادل تداول 1 سنت لوت
          في هذا النموذج تداول 0.01
          لوت قياسي من حيث حجم التعرض.
        </Paragraph>

        <LotSizeVisual />

        <SubHeading>
          كم يساوي 0.01 لوت في حساب السنت؟
        </SubHeading>

        <Paragraph>
          إذا كان حجم عقد السنت لوت
          الواحد 1,000 وحدة، فإن فتح
          صفقة بحجم 0.01 سنت لوت
          يعني تعرضاً يعادل 10 وحدات
          من العملة الأساسية.
        </Paragraph>

        <Paragraph>
          أما الحجم نفسه على حساب
          قياسي بعقد 100,000 وحدة،
          فيعني تعرضاً يبلغ 1,000 وحدة.
          لذلك لا يكفي النظر إلى رقم
          اللوت داخل المنصة دون معرفة
          حجم العقد.
        </Paragraph>

        <PipValueTable />

        <SubHeading>
          معادلة حساب قيمة البيب في EUR/USD
        </SubHeading>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">

          <div className="flex items-center gap-3">

            <Calculator
              size={24}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747]">
              قيمة البيب بالدولار
            </div>

          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg border border-[#dce6ef] bg-white px-3 py-4 text-center text-[13px] font-black leading-8 text-[#176ac8] sm:text-[19px]"
          >
            Lot × Contract Size × 0.0001
          </div>

          <div className="mt-3 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
            مثال: عند تداول 0.10 سنت لوت
            بعقد حجمه 1,000 وحدة، تكون
            قيمة البيب 0.01 دولار أمريكي.
          </div>

        </div>

        <Paragraph>
          يمكن الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.lotGuide}>
            ما هو اللوت في التداول
          </InternalLink>

          {" "}واستخدام{" "}

          <InternalLink href={LINKS.lotCalculator}>
            حاسبة حجم اللوت
          </InternalLink>

          {" "}لفهم العلاقة بين قيمة النقطة
          والمخاطرة، مع تحويل النتائج إلى
          أحجام عقود السنت وفق مواصفات الوسيط.
        </Paragraph>

        <Note title="البيب Pip ليس دائماً أصغر حركة سعر">

          في أزواج العملات المسعرة بخمس
          منازل عشرية، قد تساوي أصغر
          حركة سعرية عشر بيب واحد.
          كما تختلف طريقة حساب النقاط
          في أزواج الين والذهب والأدوات
          المالية الأخرى.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 — CENT BROKERS
      ===================================================== */}

      <ArticleSection
        id="cent-brokers"
        eyebrow="شركات الفوركس وأنواع الحسابات"
        title="شركات الفوركس التي توفر حسابات السنت"
      >

        <Paragraph>
          تتوفر حسابات السنت لدى عدد
          من شركات التداول الدولية، لكن
          مواصفاتها ليست متطابقة.
          فقد تختلف الشركات من حيث
          المنصة والسبريد والعمولة
          والأدوات المتاحة والحد الأدنى
          للإيداع والتداول.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="cent"
        />

        <Paragraph>
          يقدم كل من Exness وXS وHFM
          حسابات مقومة بالسنت وفق
          المواصفات المنشورة لدى
          الشركات. ويجب التحقق من
          توفر نوع الحساب في بلد
          الإقامة والكيان الذي يقدم الخدمة.
        </Paragraph>

        <CentAccountsCTA />

        <Paragraph>
          تعرض صفحة{" "}

          <InternalLink href={LINKS.centAccounts}>
            أفضل شركات الفوركس بحساب سنت
          </InternalLink>

          {" "}مقارنة متخصصة بين الحسابات،
          بينما يركز هذا الدليل على آلية
          عمل الحساب وطريقة حساب حجم
          الصفقة والأرباح والمخاطر.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 — ADVANTAGES
      ===================================================== */}

      <ArticleSection
        id="cent-account-benefits"
        eyebrow="إيجابيات حسابات التداول الصغيرة"
        title="ما هي مزايا حساب السنت في الفوركس؟"
      >

        <Paragraph>
          قد توفر حسابات السنت مرونة
          إضافية للمتداولين الذين
          يحتاجون إلى اختبار التداول
          بأحجام صغيرة، خصوصاً عند
          الانتقال من الحساب التجريبي
          إلى حساب يستخدم أموالاً حقيقية.
        </Paragraph>

        <BenefitCards />

        <SubHeading>
          هل حساب السنت أفضل للتعلم؟
        </SubHeading>

        <Paragraph>
          يسمح الحساب التجريبي بتعلم
          استخدام المنصة دون خسارة
          مالية مباشرة، لكن التداول
          الحقيقي قد يقدم تجربة مختلفة
          من حيث التعامل مع الضغط النفسي
          والتنفيذ والتكاليف الفعلية.
        </Paragraph>

        <Paragraph>
          يمكن لحساب السنت أن يكون مرحلة
          إضافية لاختبار هذه الجوانب،
          دون أن يعني ذلك أن المتداول
          أصبح جاهزاً لزيادة رأس المال
          أو تحمل مخاطر أكبر.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 — DISADVANTAGES
      ===================================================== */}

      <ArticleSection
        id="cent-account-disadvantages"
        eyebrow="سلبيات حساب السنت"
        title="ما هي عيوب حسابات السنت في الفوركس؟"
      >

        <Paragraph>
          على الرغم من المزايا التعليمية
          والمرونة المرتبطة بالعقود الصغيرة،
          فإن حسابات السنت قد تكون محدودة
          في بعض الخصائص مقارنة بأنواع
          الحسابات الأخرى.
        </Paragraph>

        <DisadvantageCards />

        <SubHeading>
          هل حساب السنت أقل تكلفة من Standard؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. يجب التمييز
          بين صغر المبلغ الناتج عن
          السبريد بسبب حجم الصفقة،
          وبين انخفاض تكلفة التداول
          لكل وحدة من التعرض المالي.
        </Paragraph>

        <Paragraph>
          فقد تبلغ تكلفة صفقة صغيرة
          بضعة سنتات فقط، لكن ذلك لا
          يعني أن السبريد أو العمولة
          أكثر تنافسية من حساب Standard
          أو Raw Spread عند مقارنة
          حجم التعرض نفسه.
        </Paragraph>

        <Note title="صغر الحساب لا يعني انخفاض المخاطر تلقائياً">

          يمكن أن يتعرض حساب سنت
          برصيد 10 دولارات لمخاطر
          مرتفعة جداً إذا فتح المتداول
          صفقات كبيرة مقارنة برأس المال.
          يجب تقييم المخاطرة كنسبة من
          رأس المال الحقيقي وليس بحسب
          عدد السنتات الظاهرة داخل المنصة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 — ACCOUNT TYPES
      ===================================================== */}

      <ArticleSection
        id="account-types-comparison"
        eyebrow="مقارنة أنواع حسابات الفوركس"
        title="الفرق بين حساب Cent وMicro وStandard وDemo"
      >

        <Paragraph>
          توجد عدة أنواع من الحسابات
          التي تسمح بالتداول بأحجام
          مختلفة، إلا أن أسماء الحسابات
          لا تتبع معياراً موحداً لدى
          جميع شركات الفوركس.
        </Paragraph>

        <AccountTypesComparison />

        <SubHeading>
          الفرق بين حساب السنت وحساب Micro
        </SubHeading>

        <Paragraph>
          يصف حساب السنت عادةً وحدة
          عرض الرصيد، بينما يشير اسم
          Micro في كثير من الحالات
          إلى حساب يسمح بأحجام تداول
          صغيرة أو يستخدم مواصفات
          عقود مختلفة.
        </Paragraph>

        <Paragraph>
          قد يعرض حساب Micro الرصيد
          بالدولار الأمريكي بدلاً من
          السنت، ولذلك يجب عدم اعتبار
          حسابات Micro وCent متطابقة
          دون مراجعة المواصفات الفعلية.
        </Paragraph>

        <SubHeading>
          الفرق بين حساب السنت والحساب العادي
        </SubHeading>

        <Paragraph>
          قد يتيح حساب السنت أحجاماً
          أصغر من الحد الأدنى المتاح
          على الحساب القياسي. لكن بعض
          الحسابات القياسية تسمح أيضاً
          بالتداول بأجزاء صغيرة من
          اللوت، ولذلك يجب مقارنة
          التعرض الفعلي وليس رقم اللوت وحده.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على{" "}

          <InternalLink href={LINKS.standardAccounts}>
            مقارنة حسابات Standard
          </InternalLink>

          {" "}ومقارنتها مع حسابات السنت
          لفهم الفروق في خصائص الحسابات
          وتكاليف التداول.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 — PROFIT AND LOSS
      ===================================================== */}

      <ArticleSection
        id="cent-profit-loss"
        eyebrow="أمثلة وحسابات تداول عملية"
        title="كيفية حساب الأرباح والخسائر في حساب السنت"
      >

        <Paragraph>
          تعتمد الأرباح والخسائر في
          حساب السنت على حركة السعر
          وحجم العقد وحجم الصفقة،
          بالإضافة إلى السبريد والعمولات
          والتكاليف الأخرى التي يطبقها الوسيط.
        </Paragraph>

        <Paragraph>
          بالنسبة لزوج EUR/USD،
          يمكن حساب النتيجة بالدولار
          عن طريق ضرب عدد البيبات
          التي تحركها السعر لصالح
          الصفقة أو ضدها في القيمة
          النقدية للبيب الواحد.
        </Paragraph>

        <ProfitLossExample />

        <SubHeading>
          حاسبة حساب السنت في الفوركس
        </SubHeading>

        <Paragraph>
          استخدم الحاسبة التالية لتجربة
          مبالغ إيداع وأحجام صفقات
          مختلفة، والتعرف على الرصيد
          بالسنت وقيمة البيب والنتيجة
          المالية النظرية للصفقة.
          تم تصميم الحاسبة لزوج EUR/USD
          مع إمكانية تعديل حجم العقد.
        </Paragraph>

        <CentAccountCalculator />

        <Paragraph>
          تظهر نتيجة الصفقة بالدولار
          وبالسنت لتوضيح القيمة المالية
          الحقيقية. كما تعرض الحاسبة
          نسبة تغير رأس المال بالنسبة
          إلى الرصيد المدخل.
        </Paragraph>

        <Note title="حدود الحاسبة">

          النتائج تقديرات تعليمية
          قبل تكاليف التداول، ولا
          تحاكي نداء الهامش أو الإغلاق
          الإجباري أو الانزلاق السعري.
          وقد تختلف النتيجة الفعلية
          بحسب ظروف السوق والوسيط.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 — GOLD TRADING
      ===================================================== */}

      <ArticleSection
        id="gold-cent-account"
        eyebrow="الذهب والمعادن الثمينة"
        title="هل يمكن تداول الذهب باستخدام حساب السنت؟"
      >

        <Paragraph>
          تتيح بعض شركات التداول أدوات
          الذهب ضمن حسابات السنت،
          لكن مواصفات عقود الذهب قد
          تختلف عن عقود العملات،
          وكذلك عن مواصفات الذهب
          على الحسابات القياسية.
        </Paragraph>

        <Paragraph>
          لذلك لا ينبغي افتراض أن
          حجم عقد الذهب في حساب
          السنت يساوي دائماً حجماً
          معيناً لدى جميع الوسطاء.
          ويجب مراجعة عدد الأونصات
          التي يمثلها اللوت الواحد
          قبل حساب الأرباح والخسائر.
        </Paragraph>

        <GoldContractExample />

        <Paragraph>
          إذا كان اللوت يمثل أونصة
          واحدة في المثال الافتراضي،
          فإن صفقة بحجم 0.10 لوت
          تمثل تعرضاً قدره 0.10 أونصة.
          وعند حركة السعر بمقدار
          10 دولارات للأونصة، تكون
          نتيجة الصفقة دولاراً واحداً
          قبل التكاليف، حسب اتجاه الحركة.
        </Paragraph>

        <Paragraph>
          يتميز الذهب بإمكانية تسجيل
          تحركات سعرية كبيرة خلال
          الأخبار الاقتصادية. ويمكن
          استخدام{" "}

          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>

          {" "}لمتابعة الأحداث المؤثرة
          على الأسواق، مثل بيانات
          التضخم وقرارات الفائدة الأمريكية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11 — SCALPING AND EA
      ===================================================== */}

      <ArticleSection
        id="scalping-and-ea"
        eyebrow="استراتيجيات التداول"
        title="هل حساب السنت مناسب للسكالبينج والتداول الآلي؟"
      >

        <Paragraph>
          يمكن استخدام بعض حسابات
          السنت لاختبار استراتيجيات
          التداول قصيرة الأجل أو
          المستشارين الخبراء،
          إذا سمحت شروط الوسيط
          ونوع الحساب والمنصة بذلك.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              icon: Clock3,

              title: "السكالبينج",

              subtitle:
                "Scalping",

              points: [
                "مراجعة متوسط السبريد الفعلي.",
                "مراقبة الانزلاق السعري وسرعة التنفيذ.",
                "التحقق من شروط الصفقات قصيرة الأجل.",
                "احتساب تأثير التكلفة على الصفقات المتكررة.",
              ],
            },
            {
              icon: Settings2,

              title: "التداول الآلي",

              subtitle:
                "Expert Advisors",

              points: [
                "التحقق من سماح الوسيط بالتداول الآلي.",
                "تعديل إعدادات حجم العقد واللوت.",
                "مراجعة طريقة احتساب الرصيد بالسنت.",
                "اختبار حدود عدد الصفقات والتعرض الإجمالي.",
              ],
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
              >

                <div className="flex items-center gap-3 bg-[#102747] p-4">

                  <Icon
                    size={25}
                    className="shrink-0 text-[#e8bd64]"
                  />

                  <div>

                    <div className="text-[15px] font-black !text-white">
                      {item.title}
                    </div>

                    <div className="mt-1 text-[10px] text-slate-300">
                      {item.subtitle}
                    </div>

                  </div>

                </div>

                <div className="space-y-3 p-4">

                  {item.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2"
                    >

                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#176ac8]"
                      />

                      <span className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                        {point}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

        <Paragraph>
          لا يضمن نجاح استراتيجية على
          حساب سنت تحقيق النتائج نفسها
          عند نقلها إلى حساب Standard،
          فقد تختلف شروط التنفيذ والتكاليف
          وحجم العقد والسيولة وظروف السوق.
        </Paragraph>

        <Paragraph>
          يجب أيضاً الانتباه إلى أن
          بعض أنظمة التداول الآلي تعتمد
          على مضاعفة حجم الصفقات أو فتح
          عدة مراكز متزامنة. ويمكن أن
          يؤدي ذلك إلى تراكم تعرض مالي
          كبير حتى على حساب صغير.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12 — INITIAL CAPITAL
      ===================================================== */}

      <ArticleSection
        id="cent-account-deposit"
        eyebrow="رأس المال والحد الأدنى للإيداع"
        title="كم تحتاج من المال لبدء التداول بحساب سنت؟"
      >

        <Paragraph>
          لا يوجد مبلغ موحد لبدء التداول
          بحساب سنت، إذ تختلف الحدود
          الدنيا للإيداع ووسائل الدفع
          وأحجام الصفقات بين الشركات
          والدول والكيانات التنظيمية.
        </Paragraph>

        <Paragraph>
          كما أن الحد الأدنى المسموح
          بإيداعه لدى الوسيط لا يعني
          بالضرورة أن المبلغ كافٍ لتنفيذ
          استراتيجية معينة أو تحمل
          التقلبات والتكاليف.
        </Paragraph>

        <DepositRiskTable />

        <SubHeading>
          هل يمكن بدء التداول بعشرة دولارات؟
        </SubHeading>

        <Paragraph>
          قد يكون إيداع 10 دولارات
          ممكناً لدى بعض الوسطاء،
          حسب طريقة الدفع والبلد.
          لكن صلاحية هذا الرصيد للتداول
          تعتمد على أقل حجم للصفقة
          وقيمة النقطة والهامش المطلوب
          ومسافة وقف الخسارة.
        </Paragraph>

        <Paragraph>
          في حساب برصيد 10 دولارات،
          تعادل خسارة دولار واحد
          10% من رأس المال. لذلك فإن
          صغر مبلغ الخسارة بالدولار
          لا يعني بالضرورة أن نسبة
          المخاطرة منخفضة.
        </Paragraph>

        <Note title="الحد الأدنى للإيداع ليس معياراً كافياً">

          راجع الحد الأدنى للصفقة
          والتعرض الفعلي وتكاليف السحب
          والإيداع والهامش. لا يمكن
          تحديد مبلغ مناسب للجميع
          بناءً على اسم الحساب فقط.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 13 — LEVERAGE AND RISK
      ===================================================== */}

      <ArticleSection
        id="cent-account-risk"
        eyebrow="إدارة رأس المال"
        title="الرافعة المالية وإدارة المخاطر في حساب السنت"
      >

        <Paragraph>
          تتيح الرافعة المالية فتح
          صفقات بقيمة اسمية أكبر من
          المبلغ المحجوز كهامش.
          وقد يؤدي استخدام رافعة مرتفعة
          إلى السماح بفتح تعرض مالي
          كبير مقارنة برصيد الحساب.
        </Paragraph>

        <Paragraph>
          لا تتغير قيمة البيب لمجرد
          تغيير الرافعة المالية طالما
          بقي حجم الصفقة نفسه.
          التأثير المباشر للرافعة
          يكون على مقدار الهامش
          المطلوب لفتح المركز.
        </Paragraph>

        <LeverageExample />

        <SubHeading>
          مثال على حساب المخاطرة في حساب سنت
        </SubHeading>

        <Paragraph>
          لنفترض أن رصيد الحساب
          يبلغ 50 دولاراً، وأن
          المخاطرة الافتراضية للصفقة
          الواحدة تساوي 1% من الرصيد،
          أي 0.50 دولار.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

          <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

            <Target
              size={26}
              className="shrink-0 text-[#e8bd64]"
            />

            <div>

              <div className="text-[15px] font-black !text-white sm:text-[19px]">
                حساب حجم الصفقة وفق المخاطرة
              </div>

              <div className="mt-1 text-[10px] text-slate-300">
                EUR/USD — مثال حسابي
              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

            {[
              ["رصيد الحساب", "$50"],
              ["نسبة المخاطرة", "1%"],
              ["قيمة المخاطرة", "$0.50"],
              ["وقف الخسارة", "50 Pips"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
              >

                <div className="text-[11px] text-slate-500">
                  {label}
                </div>

                <Value className="mt-2 text-[23px] text-[#102747] sm:text-[28px]">
                  {value}
                </Value>

              </div>
            ))}

          </div>

          <div className="bg-white px-3 py-4 sm:px-4">

            <div
              dir="ltr"
              className="rounded-lg bg-[#edf4fc] p-4 text-center text-[18px] font-black text-[#176ac8] sm:text-[24px]"
            >
              0.50 ÷ (50 × 0.10) = 0.10
            </div>

            <div className="mt-4 text-center">

              <div className="text-[11px] font-bold text-slate-500">
                حجم الصفقة النظري
              </div>

              <Value className="mt-2 text-[36px] text-[#14876b]">
                0.10
              </Value>

              <div className="mt-1 text-[12px] text-slate-500">
                Cent Lot
              </div>

            </div>

            <SourceCaption>
              يفترض المثال عقد سنت بحجم
              1,000 وحدة وقيمة بيب تبلغ
              0.10 دولار لكل سنت لوت كامل.
              لا يتضمن المثال تكاليف التداول
              أو احتمالات تجاوز سعر وقف الخسارة.
            </SourceCaption>

          </div>

        </div>

        <Paragraph>
          يمكن أن تختلف الخسارة الفعلية
          عن المخاطرة النظرية بسبب
          الانزلاق السعري أو فجوات السوق
          أو رسوم التداول. ولذلك لا
          يمثل وقف الخسارة العادي
          ضماناً مطلقاً لمقدار الخسارة.
        </Paragraph>

        <TradingToolsShowcase />

      </ArticleSection>

      {/* =====================================================
          SECTION 14 — BROKER COMPARISON
      ===================================================== */}

      <ArticleSection
        id="compare-cent-brokers"
        eyebrow="مقارنة حسابات التداول"
        title="كيف تختار وتقارن شركات الفوركس بحساب سنت؟"
      >

        <Paragraph>
          لا يكفي أن تعلن شركة التداول
          عن توفير حساب Cent أو Micro.
          فمن المهم تقييم مواصفات الحساب
          الفعلية ومدى توافقها مع طريقة
          التداول ورأس المال والمنتجات
          المالية المطلوبة.
        </Paragraph>

        <SelectionChecklist />

        <SubHeading>
          حسابات ECN Cent وMicro كخيارات إضافية
        </SubHeading>

        <Paragraph>
          توجد اختلافات مهمة بين حسابات
          السنت التي تعتمد على السبريد
          وحسابات ECN Cent التي قد
          تفرض عمولات منفصلة، وكذلك
          حسابات Micro المقومة بالدولار.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="alternatives"
        />

        <Paragraph>
          تنشر Ultima Markets مواصفات
          لحسابي Standard Cent وECN Cent،
          وتعرض العمولة على حساب ECN Cent
          بوحدة USC. لذلك يجب الانتباه
          إلى أن 5 USC تساوي 0.05 دولار،
          وليست 5 دولارات، مع مراجعة
          أساس احتساب العمولة لكل صفقة.
        </Paragraph>

        <Paragraph>
          أما Equiti فتقدم حساب Micro
          بالدولار في أسواق محددة وفق
          معلوماتها المنشورة. ويُعرض
          الحساب هنا باعتباره خياراً
          للمقارنة مع الحسابات الصغيرة،
          وليس باعتباره حساب سنت حقيقياً.
        </Paragraph>

        <Paragraph>
          عند مقارنة الوسطاء، خصوصاً
          في السعودية والإمارات والكويت
          وقطر والأردن، يجب التحقق من
          الكيان القانوني الذي يقدم
          الخدمة في بلد الإقامة، وعدم
          الاكتفاء بالتراخيص العامة
          التابعة للمجموعة.
        </Paragraph>

        <Paragraph>
          يمكن الاستفادة من قسم{" "}

          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>

          {" "}وصفحة{" "}

          <InternalLink href={LINKS.compare}>
            مقارنة شركات الفوركس
          </InternalLink>

          {" "}لمراجعة المعلومات التنظيمية
          والخدمات المتاحة لدى الوسطاء.
        </Paragraph>

        <CentAccountsCTA />

      </ArticleSection>

      {/* =====================================================
          SECTION 15 — TRANSITION TO STANDARD
      ===================================================== */}

      <ArticleSection
        id="moving-to-standard"
        eyebrow="تطوير تجربة التداول"
        title="متى تنتقل من حساب السنت إلى الحساب العادي؟"
      >

        <Paragraph>
          لا توجد مدة زمنية ثابتة
          يجب بعدها مغادرة حساب السنت.
          ويعتمد تغيير نوع الحساب
          على الحاجة إلى مواصفات
          مختلفة، وليس بالضرورة
          على تحقيق عدد معين من
          الصفقات الرابحة.
        </Paragraph>

        <AccountTransition />

        <Paragraph>
          قبل تغيير الحساب، من المهم
          معرفة ما إذا كانت الاستراتيجية
          تعتمد على حجم عقد محدد،
          وهل يمكن تطبيقها باستخدام
          الحد الأدنى للصفقة في الحساب
          الجديد، وكيف ستتغير التكاليف
          وقيمة النقطة والتعرض المالي.
        </Paragraph>

        <Paragraph>
          يمكن أن يظل حساب السنت
          مفيداً للمتداول ذي الخبرة
          عند اختبار إعدادات أو
          استراتيجيات جديدة. ولا يمثل
          استخدامه دليلاً على أن
          المتداول مبتدئ بالضرورة.
        </Paragraph>

        <Note title="زيادة رأس المال ليست شرطاً للتطور">

          لا ينبغي زيادة حجم التداول
          لمجرد تحقيق أرباح قصيرة الأجل.
          يعتمد تقييم الأداء على مجموعة
          كافية من الصفقات، والتكاليف،
          وأقصى تراجع في رأس المال،
          والقدرة على الالتزام بقواعد
          إدارة المخاطر.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 16 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول حسابات السنت في الفوركس"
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
          SECTION 17 — CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="هل حساب السنت مناسب للتداول في الفوركس؟"
      >

        <Paragraph>
          توفر حسابات السنت طريقة
          لتجربة التداول الحقيقي
          بأحجام عقود صغيرة، وتساعد
          على فهم قيمة النقطة والتكاليف
          وطريقة التعامل مع نتائج
          الصفقات الفعلية.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

          <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

            <CheckCircle2
              size={27}
              className="shrink-0 text-[#e8bd64]"
            />

            <div className="text-[15px] font-black !text-white sm:text-[19px]">
              أهم المعلومات التي يجب تذكرها
            </div>

          </div>

          <div className="space-y-3 bg-[#f5f8fc] p-4">

            {[
              "كل 100 سنت أمريكي تساوي دولاراً واحداً.",
              "تختلف أحجام العقود حسب شركة التداول والأداة المالية.",
              "حساب Micro ليس بالضرورة حساب سنت.",
              "الرافعة المالية لا تخفض قيمة النقطة عند ثبات حجم الصفقة.",
              "الحسابات الصغيرة لا تلغي احتمالات الخسارة.",
              "يجب مقارنة التراخيص والتكاليف ومواصفات الحساب.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-lg border border-[#dce6ef] bg-white p-3"
              >

                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#14876b]"
                />

                <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>

        <Paragraph>
          تعتمد ملاءمة حساب السنت
          على مواصفات التداول والهدف
          من استخدام الحساب والحد
          الأدنى للتعرض المالي، وليس
          على صغر الإيداع أو عدد
          السنتات الظاهرة في المنصة.
        </Paragraph>

        <Paragraph>
          لمعرفة الاختلافات بين
          الحسابات المتاحة، يمكن
          الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.centAccounts}>
            أفضل شركات الفوركس بحساب سنت
          </InternalLink>

          {" "}ومراجعة شروط كل حساب
          من المصادر الرسمية قبل
          اتخاذ أي قرار مالي.
        </Paragraph>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={23}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              تحذير مخاطر التداول
            </div>

            <div className="mt-2 text-[11px] leading-7 text-amber-900 sm:text-[12px]">

              تقدم هذه المقالة معلومات
              تعليمية عامة ولا تمثل
              توصية استثمارية أو دعوة
              لفتح حساب تداول. ينطوي
              تداول الفوركس وعقود الفروقات
              باستخدام الرافعة المالية
              على مخاطر مرتفعة، وقد يؤدي
              إلى خسارة كامل رأس المال
              أو أكثر في بعض الظروف.
              تختلف الحماية التنظيمية
              وشروط الحسابات بحسب البلد
              والكيان القانوني للوسيط.

            </div>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 18 — SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر الرسمية والمراجع"
        title="مصادر ومراجع حسابات السنت في الفوركس"
      >

        <Paragraph>
          تم الرجوع إلى المواصفات
          الرسمية المنشورة لدى شركات
          التداول للتحقق من أنواع
          الحسابات وعملاتها وأحجام
          العقود المتاحة.
          أما الأمثلة الرقمية والحاسبة
          فقد أعدت لأغراض تعليمية
          باستخدام المعادلات الموضحة
          داخل المقالة.
        </Paragraph>

        <ArticleSources />

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <BookOpen
            size={24}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              آخر مراجعة للمصادر والمواصفات
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
              11 ديسمبر 2026 – فريق تحرير بروكر العرب
            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}