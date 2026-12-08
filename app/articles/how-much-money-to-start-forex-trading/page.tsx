
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  Wallet,
  ShieldCheck,
  BookOpen,
  Coins,
  BarChart3,
  CheckCircle2,
  Info,
  AlertTriangle,
  Layers3,
  Globe2,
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
   ARABIC ARTICLE — FOREX STARTING CAPITAL
========================================================= */

export const revalidate = 3600;

const SLUG = "how-much-money-to-start-forex-trading";

const HERO_IMAGE =
  "/articles/how-much-money-to-start-forex-trading.webp";

const CATEGORY = "أدلة التداول";
const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title: "كم تحتاج من المال لبدء تداول الفوركس؟",

  seoTitle:
    "كم تحتاج من المال لبدء تداول الفوركس؟ دليل رأس المال والإيداع",

  titleMain: "كم تحتاج من المال",

  titleHighlight: "لبدء تداول الفوركس؟",

  description:
    "تعرف على رأس المال المطلوب لبدء تداول الفوركس، وهل يمكنك التداول بمبلغ 10 أو 50 أو 100 دولار، وقارن الحد الأدنى للإيداع وأنواع حسابات التداول لدى شركات الفوركس.",

  subcategory: "أدلة التداول",

  articleType: "دليل تداول الفوركس للمبتدئين",

  breadcrumb: "رأس المال المطلوب لتداول الفوركس",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-08",

  modified: "2026-12-08",

  heroAlt:
    "رأس المال المطلوب لبدء تداول الفوركس والحد الأدنى للإيداع لدى شركات التداول",

  heroCaption:
    "دليل عملي لفهم رأس مال تداول الفوركس والحد الأدنى للإيداع والهامش وإدارة المخاطر قبل فتح حساب حقيقي.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",
  compare: "/compare",
  compareAccounts: "/compare-accounts",
  lowestSpread: "/lowest-spread-brokers",
  bestBrokers: "/best-brokers",
  licenses: "/licenses",
  tools: "/tools",
  learnTrading: "/learn-trading",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  mt4Mt5:
    "/articles/mt4-vs-mt5",

  marketHours:
    "/tools/market-hours",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",
    nameEn: "Exness",
    aliases: ["exness"],
  },
  {
    name: "إكس إس",
    nameEn: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "ألتيما ماركتس",
    nameEn: "Ultima Markets",
    aliases: [
      "ultima",
      "ultima-markets",
      "ultimamarkets",
    ],
  },
  {
    name: "إيكويتي",
    nameEn: "Equiti",
    aliases: ["equiti", "equiti-group"],
  },
  {
    name: "كابيتال دوت كوم",
    nameEn: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
    ],
  },
];

/* =========================================================
   TYPES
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

type AccountData = {
  id: number;
  broker_id: number;
  account_name: string | null;
  min_deposit: string | number | null;
};

type PreparedAccount = AccountData & {
  deposit: number | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  displayNameEn: string;
  accounts: PreparedAccount[];
  lowestAccount: PreparedAccount | null;
  lowestDeposit: number | null;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function parseDeposit(
  value: string | number | null
): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0
      ? value
      : null;
  }

  const text = value.trim();

  if (!text) return null;

  const normalized = text.toLowerCase();

  if (
    /^(no minimum deposit|no minimum|no minimum required|بدون حد أدنى|لا يوجد حد أدنى)$/.test(
      normalized
    )
  ) {
    return 0;
  }

  /*
    Accept numeric values and explicit USD amounts.
    Do not convert other currencies into USD.
    Do not interpret ranges or conditional values
    as a confirmed fixed minimum deposit.
  */

  const cleaned = text
    .replace(/,/g, "")
    .replace(/\bUSD\b/gi, "")
    .replace(/\bUS\$/gi, "")
    .replace(/\$/g, "")
    .trim();

  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return null;
  }

  const amount = Number(cleaned);

  return Number.isFinite(amount) && amount >= 0
    ? amount
    : null;
}

function formatDeposit(
  value: number | null
) {
  if (value === null) {
    return "حسب شروط الحساب";
  }

  return `$${value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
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

function isRealAccount(account: AccountData) {
  const name = (account.account_name || "")
    .trim()
    .toLowerCase();

  if (!name) return false;

  return !/demo|practice|virtual|تجريبي|افتراضي/.test(
    name
  );
}

function hasValidReferral(broker: PreparedBroker) {
  return Boolean(
    broker.slug &&
    broker.real_account_url?.trim()
  );
}

/* =========================================================
   FETCH BROKERS AND ACCOUNT DATA
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  const supabase = await createClient();

  const brokersResult = await supabase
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

  if (brokersResult.error) {
    console.error(
      "Forex capital article: brokers query failed",
      brokersResult.error.message
    );

    return [];
  }

  const brokers =
    (brokersResult.data || []) as BrokerData[];

  const selected = SELECTED_BROKERS.map(
    (item) => {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);

        const nameEn = normalizeName(
          broker.name_en
        );

        const name = normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.nameEn) ||
            name === normalizeName(item.nameEn)
          )
        );
      });

      if (!broker) return null;

      return {
        ...broker,
        displayName: item.name,
        displayNameEn: item.nameEn,
      };
    }
  ).filter(
    (broker): broker is NonNullable<typeof broker> =>
      broker !== null
  );

  if (!selected.length) return [];

  const brokerIds = selected.map(
    (broker) => broker.id
  );

  const accountsResult = await supabase
    .from("broker_accounts")
    .select(`
      id,
      broker_id,
      account_name,
      min_deposit
    `)
    .in("broker_id", brokerIds);

  if (accountsResult.error) {
    console.error(
      "Forex capital article: accounts query failed",
      accountsResult.error.message
    );
  }

  const accounts =
    (accountsResult.data || []) as AccountData[];

  return selected.map((broker) => {
    const brokerAccounts = accounts
      .filter(
        (account) =>
          String(account.broker_id) ===
            String(broker.id) &&
          isRealAccount(account)
      )
      .map((account) => ({
        ...account,
        deposit: parseDeposit(
          account.min_deposit
        ),
      }))
      .sort((a, b) => {
        if (a.deposit === null) return 1;
        if (b.deposit === null) return -1;

        return a.deposit - b.deposit;
      });

    const lowestAccount =
      brokerAccounts.find(
        (account) => account.deposit !== null
      ) || null;

    return {
      ...broker,

      accounts: brokerAccounts,

      lowestAccount,

      lowestDeposit:
        lowestAccount?.deposit ?? null,
    };
  });
}

/* =========================================================
   FAQ
========================================================= */

const FAQs = [
  {
    question:
      "كم تحتاج من المال لبدء تداول الفوركس؟",

    answer:
      "لا يوجد مبلغ موحد لبدء تداول الفوركس. يعتمد رأس المال المطلوب على الحد الأدنى للإيداع لدى الوسيط، وحجم الصفقة، والهامش المطلوب، ومسافة وقف الخسارة، ونسبة المخاطرة. وقد يكون الحد الأدنى للإيداع أقل بكثير من الرصيد اللازم لإدارة صفقة معينة.",
  },
  {
    question:
      "هل يمكن بدء تداول الفوركس بمبلغ 10 دولارات؟",

    answer:
      "قد تسمح بعض حسابات التداول بإيداع 10 دولارات أو أقل، ولكن القدرة على فتح صفقة تعتمد على الحد الأدنى لحجم التداول والهامش ومواصفات العقد. وقد يكون الرصيد غير كافٍ لتحمل تحركات الأسعار والتكاليف.",
  },
  {
    question:
      "هل 50 دولاراً تكفي لتداول الفوركس؟",

    answer:
      "قد تكفي لفتح حساب لدى بعض الوسطاء، وقد تسمح بالتداول بأحجام صغيرة في بعض أنواع الحسابات. لكنها توفر مساحة محدودة لتحمل الخسائر، ولا تعني أن التداول بهذا المبلغ مناسب لجميع الأشخاص.",
  },
  {
    question:
      "هل يمكن تداول الفوركس برأس مال 100 دولار؟",

    answer:
      "يمكن ذلك إذا كانت شروط الحساب تسمح بهذا الإيداع وكانت متطلبات الهامش مناسبة. في عقد فوركس قياسي لزوج EUR/USD، فإن خسارة 30 نقطة على صفقة بحجم 0.01 لوت تعادل نحو 3 دولارات قبل التكاليف، أي 3% من رصيد قدره 100 دولار.",
  },
  {
    question:
      "ما الفرق بين الحد الأدنى للإيداع ورأس مال التداول؟",

    answer:
      "الحد الأدنى للإيداع هو المبلغ الذي تشترطه شركة التداول لتمويل الحساب، بينما رأس مال التداول هو الرصيد المتاح لتغطية الهامش وتحمل تغيرات الأسعار والخسائر وتكاليف التداول.",
  },
  {
    question:
      "كم يساوي حجم صفقة 0.01 لوت في الفوركس؟",

    answer:
      "في عقد فوركس قياسي حجمه 100,000 وحدة من العملة الأساسية، يمثل 0.01 لوت ألف وحدة. وتختلف القيمة الفعلية إذا كان الوسيط يستخدم مواصفات عقود مختلفة.",
  },
  {
    question:
      "هل حساب Cent مناسب لرأس المال الصغير؟",

    answer:
      "قد توفر بعض حسابات Cent إمكانية التداول بأحجام فعلية أصغر مقارنة بالحسابات القياسية. لكن يجب التحقق من وحدة اللوت وحجم العقد والحد الأدنى للصفقة، لأن عرض الرصيد بالسنت وحده لا يضمن انخفاض المخاطر.",
  },
  {
    question:
      "هل يمكن تداول الفوركس دون إيداع أموال؟",

    answer:
      "يمكن استخدام الحساب التجريبي للتعلم والتدرب بأموال افتراضية دون إيداع حقيقي. أما الحساب الحقيقي فيحتاج إلى تمويل مناسب وفق شروط الوسيط، ولا تمثل نتائج الحساب التجريبي ضماناً لنتائج التداول الحقيقي.",
  },
  {
    question:
      "هل الرافعة المالية تقلل رأس المال المطلوب؟",

    answer:
      "تقلل الرافعة المالية مقدار الهامش المطلوب لفتح حجم صفقة محدد، لكنها لا تقلل خسارة الصفقة الناتجة عن حركة السعر عند ثبات حجمها. وقد تزيد المخاطر إذا استخدمت لفتح صفقات أكبر من قدرة الحساب على التحمل.",
  },
  {
    question:
      "كم أحتاج من المال لتداول الذهب؟",

    answer:
      "يعتمد المبلغ على حجم عقد الذهب والحد الأدنى للصفقة والهامش ومسافة وقف الخسارة. إذا كان حجم العقد 100 أونصة لكل لوت، فإن 0.01 لوت يمثل أونصة واحدة، وتحرك السعر 10 دولارات يعادل ربحاً أو خسارة قدرها 10 دولارات قبل التكاليف.",
  },
  {
    question:
      "هل الحساب ذو الإيداع الأقل هو الأفضل؟",

    answer:
      "ليس بالضرورة. يجب مقارنة الترخيص والسبريد والعمولات والحد الأدنى للصفقة ومواصفات العقد وسياسة السحب والجهة التنظيمية، بدلاً من الاعتماد على الحد الأدنى للإيداع وحده.",
  },
  {
    question:
      "هل يمكن تحقيق دخل شهري ثابت من رأس مال صغير؟",

    answer:
      "لا توجد ضمانات لتحقيق دخل ثابت من تداول الفوركس، سواء كان رأس المال صغيراً أو كبيراً. التداول بالرافعة المالية ينطوي على مخاطر مرتفعة، وقد يؤدي إلى خسارة كامل الأموال المخصصة للتداول.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const sources = [
  {
    title: "MetaTrader 5 – Trading Specifications",
    url: "https://www.metatrader5.com/en/terminal/help",
  },
];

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
    "تداول الفوركس",
    "رأس مال التداول",
    "الحد الأدنى للإيداع",
    "فتح حساب تداول",
    "حسابات التداول",
    "الفوركس للمبتدئين",
    "إدارة المخاطر",
    "الرافعة المالية",
  ],

  keywords: [
    "كم تحتاج من المال لبدء تداول الفوركس",
    "رأس المال المطلوب لتداول الفوركس",
    "كم رأس المال المناسب للتداول",
    "بدء تداول الفوركس بمبلغ صغير",
    "أقل مبلغ للتداول في الفوركس",
    "الحد الأدنى للإيداع في الفوركس",
    "تداول الفوركس بمبلغ 10 دولار",
    "تداول الفوركس بمبلغ 50 دولار",
    "تداول الفوركس بمبلغ 100 دولار",
    "فتح حساب تداول بمبلغ صغير",
    "أفضل حساب تداول لرأس مال صغير",
    "حسابات الفوركس للمبتدئين",
    "كم أحتاج من المال للتداول",
    "الحد الأدنى للإيداع في إكسنس",
    "الحد الأدنى للإيداع في XS",
    "الحد الأدنى للإيداع في Ultima Markets",
    "الحد الأدنى للإيداع في إيكويتي",
    "الحد الأدنى للإيداع في Capital.com",
    "حساب سنت",
    "حساب Standard",
    "إدارة رأس المال في الفوركس",
    "الهامش في الفوركس",
    "الرافعة المالية",
    "Forex Starting Capital",
    "Forex Minimum Deposit",
  ],

  about: [
    {
      "@type": "Thing",
      name: "تداول العملات الأجنبية",
    },
    {
      "@type": "Thing",
      name: "رأس مال التداول",
    },
    {
      "@type": "Thing",
      name: "حسابات تداول الفوركس",
    },
    {
      "@type": "Thing",
      name: "إدارة المخاطر",
    },
    {
      "@type": "Thing",
      name: "الرافعة المالية",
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
    id: "forex-starting-capital",
    label: "كم تحتاج من المال لبدء الفوركس؟",
  },
  {
    id: "broker-minimum-deposit",
    label: "الحد الأدنى للإيداع لدى شركات التداول",
  },
  {
    id: "small-capital",
    label: "التداول بمبلغ 10 أو 50 أو 100 دولار",
  },
  {
    id: "deposit-vs-capital",
    label: "الفرق بين الإيداع ورأس المال",
  },
  {
    id: "forex-account-types",
    label: "أنواع الحسابات ورأس المال",
  },
  {
    id: "account-deposit-comparison",
    label: "مقارنة إيداعات حسابات التداول",
  },
  {
    id: "trading-with-100-dollars",
    label: "مثال عملي للتداول بمبلغ 100 دولار",
  },
  {
    id: "leverage-and-margin",
    label: "تأثير الرافعة المالية والهامش",
  },
  {
    id: "forex-vs-gold-capital",
    label: "رأس المال لتداول الفوركس والذهب",
  },
  {
    id: "trading-costs",
    label: "تأثير تكاليف التداول على رأس المال",
  },
  {
    id: "choose-forex-broker",
    label: "كيفية اختيار شركة التداول",
  },
  {
    id: "open-forex-account",
    label: "خطوات فتح حساب تداول",
  },
  {
    id: "beginner-mistakes",
    label: "أخطاء إدارة رأس المال",
  },
  {
    id: "forex-capital-faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
];

/* =========================================================
   INTERNAL ARTICLE LINK
========================================================= */

function InternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
  compact = false,
}: {
  broker: PreparedBroker;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/brokers/${broker.slug}`}
      aria-label={`تقييم شركة ${broker.displayName}`}
      className="!flex w-full items-center justify-center !no-underline"
    >
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`شعار ${broker.displayName}`}
          loading="lazy"
          className={
            compact
  ? "!m-0 !h-[65px] !w-[145px] !max-w-none !max-h-none !rounded-none object-contain sm:!h-[55px] sm:!w-[160px]"
              : "!m-0 !h-[55px] !w-[140px] !max-w-full !rounded-none object-contain md:!h-[75px] md:!w-[220px]"
          }
        />
      ) : (
        <span
          dir="ltr"
          className="text-[13px] font-black text-[#102747] sm:text-[16px]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </Link>
  );
}

/* =========================================================
   BROKER CTA BUTTONS
========================================================= */

function BrokerActions({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="grid w-full grid-cols-2 gap-2">

      <Link
        href={`/brokers/${broker.slug}`}
        className="!inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[40px] sm:text-[13px]"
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
          aria-label={`فتح حساب مع ${broker.displayName}`}
          className="!inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline transition hover:bg-[#10735b] sm:min-h-[40px] sm:text-[13px]"
        >
          فتح حساب

          <ExternalLink
            size={13}
            className="shrink-0"
          />
        </a>
      ) : (
        <span className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500 sm:text-[12px]">
          الرابط غير متاح
        </span>
      )}

    </div>
  );
}

/* =========================================================
   COMMERCIAL DISCLOSURE
========================================================= */

function BrokerDisclosure() {
  return (
    <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

      <Info
        size={15}
        className="mt-1 shrink-0 text-[#176ac8]"
      />

      <span>
        الشركات معروضة دون ترتيب تفضيلي. تعتمد
        بيانات الإيداع على الحسابات المسجلة لدى
        بروكر العرب، وقد تختلف حسب الدولة والكيان
        التنظيمي وطريقة الدفع. لا يمثل انخفاض
        الحد الأدنى للإيداع مؤشراً على انخفاض
        مخاطر التداول. قد يحصل بروكر العرب على
        مقابل مالي من بعض روابط الإحالة التجارية.
      </span>

    </div>
  );
}

/* =========================================================
   COMPARISON CTA
========================================================= */

function ComparisonLinks() {
  return (
    <div className="grid grid-cols-2 gap-2 border-t border-[#dce6ef] bg-[#edf4fc] p-3 sm:gap-3">

      <Link
        href={LINKS.compareAccounts}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
      >
        <ArrowLeftRight
          size={16}
          className="shrink-0"
        />

        مقارنة حسابات التداول
      </Link>

      <Link
        href={LINKS.compare}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
      >
        مقارنة شركات التداول

        <ArrowLeft
          size={16}
          className="shrink-0"
        />
      </Link>

    </div>
  );
}

/* =========================================================
   FIRST BROKER SHOWCASE
   MINIMUM DEPOSIT COMPARISON
========================================================= */

function BrokerDepositShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return (
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4 text-center">

        <p className="!m-0 text-[13px] text-slate-600">
          يمكنك الاطلاع على بيانات الإيداع
          والحسابات من قسم شركات التداول.
        </p>

        <Link
          href={LINKS.brokers}
          className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold !text-[#176ac8]"
        >
          عرض شركات التداول
          <ArrowLeft size={16} />
        </Link>

      </div>
    );
  }

  return (
    <aside
      dir="rtl"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-3.5 sm:px-5">

        <Wallet
          size={22}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[14px] font-black !text-white sm:text-[17px]">
            مقارنة الحد الأدنى للإيداع
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            بيانات حسابات التداول المسجلة لدى بروكر العرب
          </div>

        </div>

      </div>

      {/* DESKTOP AND TABLET */}

      <div className="hidden md:block">

        <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

          <thead>

            <tr className="bg-[#183858]">

              {[
                "شركة التداول",
                "أقل إيداع مسجل",
                "تقييم الشركة",
                "فتح حساب والتفاصيل",
              ].map((heading) => (
                <th
                  key={heading}
                  className="!w-1/4 !border-0 px-2 py-3 !text-center text-[13px] font-bold !text-white"
                >
                  {heading}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {brokers.map((broker, index) => (

              <tr
                key={broker.id}
                className={`border-b border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <BrokerLogo broker={broker} />

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div
                    dir="ltr"
                    className={`font-black text-[#102747] ${
                      broker.lowestDeposit === null
                        ? "text-[13px]"
                        : "text-[25px]"
                    }`}
                  >
                    {formatDeposit(
                      broker.lowestDeposit
                    )}
                  </div>

                  {broker.lowestAccount && (
                    <div
                      dir="ltr"
                      className="mt-1 text-[11px] font-medium text-slate-500"
                    >
                      {broker.lowestAccount.account_name}
                    </div>
                  )}

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-1.5"
                  >

                    <span className="text-[25px] font-black text-[#176ac8]">
                      {formatRating(broker.rating)}
                    </span>

                    <span className="text-[17px] text-amber-500">
                      ★
                    </span>

                  </div>

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div className="mx-auto max-w-[320px]">

                    <BrokerActions broker={broker} />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MOBILE CARDS */}

      <div className="divide-y divide-[#dce6ef] md:hidden">

        {brokers.map((broker, index) => (

          <div
            key={broker.id}
            className={`p-3 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="grid grid-cols-3 items-center gap-2">

              <BrokerLogo broker={broker} compact />

              <div className="text-center">

                <div className="text-[10px] text-slate-500">
                  أقل إيداع
                </div>

                <div
                  dir="ltr"
                  className={`mt-1 font-black text-[#102747] ${
                    broker.lowestDeposit === null
                      ? "text-[10px]"
                      : "text-[19px]"
                  }`}
                >
                  {formatDeposit(
                    broker.lowestDeposit
                  )}
                </div>

              </div>

              <div className="text-center">

                <div className="text-[10px] text-slate-500">
                  التقييم
                </div>

                <div
                  dir="ltr"
                  className="mt-1 flex items-center justify-center gap-1"
                >

                  <span className="text-[19px] font-black text-[#176ac8]">
                    {formatRating(broker.rating)}
                  </span>

                  <span className="text-[12px] text-amber-500">
                    ★
                  </span>

                </div>

              </div>

            </div>

            {broker.lowestAccount && (

              <div
                dir="ltr"
                className="mb-2 mt-1 text-center text-[10px] text-slate-500"
              >
                {broker.lowestAccount.account_name}
              </div>

            )}

            <div className="mt-2">

              <BrokerActions broker={broker} />

            </div>

          </div>

        ))}

      </div>

      <ComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   STARTING CAPITAL TABLE
========================================================= */

const CAPITAL_LEVELS = [
  {
    amount: "$10",
    account: "Cent / Micro",
    description:
      "رصيد محدود جداً، وقد لا يكفي لفتح صفقة أو تحمل تكاليفها.",
  },
  {
    amount: "$50",
    account: "Cent / Micro",
    description:
      "قد يسمح بأحجام تداول صغيرة وفق مواصفات العقد.",
  },
  {
    amount: "$100",
    account: "Cent / Standard",
    description:
      "تظل مساحة إدارة المخاطر محدودة عند استخدام العقود القياسية.",
  },
  {
    amount: "$250",
    account: "Standard",
    description:
      "مرونة حسابية أكبر نسبياً عند ثبات حجم الصفقة.",
  },
  {
    amount: "$500",
    account: "Standard / Raw",
    description:
      "قد تتوفر أنواع حسابات إضافية حسب شروط الوسيط.",
  },
  {
    amount: "$1,000",
    account: "Standard / Raw / Pro",
    description:
      "خيارات أوسع من حيث الحساب والهامش وحجم التداول.",
  },
];

function StartingCapitalTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="w-[22%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              رأس المال
            </th>

            <th className="w-[28%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              الحساب المحتمل
            </th>

            <th className="w-[50%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              الملاحظات
            </th>

          </tr>

        </thead>

        <tbody>

          {CAPITAL_LEVELS.map((row, index) => (

            <tr
              key={row.amount}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td className="!border-0 px-2 py-3 !text-center">

                <span
                  dir="ltr"
                  className="inline-block text-[15px] font-black text-[#176ac8] sm:text-[21px]"
                >
                  {row.amount}
                </span>

              </td>

              <td
                dir="ltr"
                className="!border-0 px-2 py-3 !text-center text-[10px] font-bold leading-5 text-[#102747] sm:text-[13px]"
              >
                {row.account}
              </td>

              <td className="!border-0 px-2 py-3 !text-center align-middle text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[13px]">
  {row.description}
</td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        أمثلة تعليمية توضح العلاقة بين الرصيد
        وأنواع الحسابات المحتملة. لا تمثل توصية
        بالإيداع، ولا تعني توفر كل نوع حساب لدى
        جميع الوسطاء.
      </div>

    </div>
  );
}

/* =========================================================
   ACCOUNT TYPE CARDS
========================================================= */

const ACCOUNT_TYPES = [
  {
    name: "Cent",
    title: "حساب السنت",
    description:
      "يعرض الرصيد عادةً بوحدات السنت، وقد يوفر أحجام عقود أصغر حسب مواصفات الوسيط.",
    features: [
      "رصيد معروض بوحدات أصغر",
      "قد يسمح بتداول أحجام فعلية صغيرة",
      "ضرورة التحقق من حجم العقد",
    ],
  },
  {
    name: "Standard",
    title: "الحساب الستاندرد",
    description:
      "من أنواع حسابات الفوركس الشائعة، وقد تكون تكاليف التداول مدمجة في السبريد وفق شروط الحساب.",
    features: [
      "مواصفات عقود تختلف حسب الأداة",
      "هيكل تكاليف أبسط في بعض الحالات",
      "الحد الأدنى للإيداع يختلف بين الوسطاء",
    ],
  },
  {
    name: "Raw Spread",
    title: "حساب السبريد الخام",
    description:
      "يقدم عادةً سبريد أقرب إلى أسعار السوق، مع عمولة منفصلة في كثير من الحالات.",
    features: [
      "سبريد متغير",
      "قد توجد عمولة منفصلة",
      "مقارنة إجمالي التكلفة ضرورية",
    ],
  },
];

function AccountTypeCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-3">

      {ACCOUNT_TYPES.map((account) => (

        <div
          key={account.name}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div
  dir="ltr"
  className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-4"
>
  <div className="text-[17px] font-black text-[#e8bd64] sm:text-[20px]">
    {account.name}
  </div>

  <div
    dir="rtl"
    className="text-right text-[12px] font-bold !text-white sm:text-[13px]"
  >
    {account.title}
  </div>
</div>

          <div className="p-4">

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {account.description}
            </p>

            <div className="mt-4 space-y-2.5">

              {account.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[11px] font-medium leading-6 text-[#102747] sm:text-[12px]"
                >

                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#14876b]"
                  />

                  {feature}

                </div>

              ))}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SECOND BROKER SHOWCASE
   ACTUAL ACCOUNT DEPOSITS
========================================================= */

function BrokerAccountComparison({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) return null;

  const maxAccounts = Math.max(
    1,
    ...brokers.map((broker) => broker.accounts.length)
  );

  return (
    <aside
      dir="rtl"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >
      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">
        <Layers3
          size={24}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>
          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            مقارنة إيداعات حسابات التداول
          </div>

          <div className="mt-1 text-[11px] text-slate-300 sm:text-[13px]">
            تعرف على الحد الأدنى للإيداع لكل حساب
            لدى شركات التداول
          </div>
        </div>
      </div>

      {/* BROKER CARDS */}

      <div className="grid grid-cols-1 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3 xl:grid-cols-5">

        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            {/* BROKER LOGO AND RATING */}

<div className="flex min-h-[110px] flex-col items-center justify-center border-b border-[#dce6ef] px-3 py-2 sm:min-h-[125px] sm:py-4">

  <Link
    href={`/brokers/${broker.slug}`}
    aria-label={`تقييم شركة ${broker.displayName}`}
    className="!flex h-[80px] w-full items-center justify-center !no-underline sm:h-[65px] lg:!h-[90px]"
  >

    {broker.logo ? (

      <img
        src={broker.logo}
        alt={`شعار ${broker.displayName}`}
        loading="lazy"
        className="!m-0 !h-[80px] !w-[260px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[65px] sm:!w-[175px] lg:!h-[90px] lg:!w-[220px]"
      />

    ) : (

      <span
        dir="ltr"
        className="text-[17px] font-black text-[#102747]"
      >
        {broker.displayNameEn}
      </span>

    )}

  </Link>

  <div
    dir="ltr"
    className="mt-2 flex items-center justify-center gap-1.5"
  >

    <span className="text-[23px] font-black text-[#176ac8]">
      {formatRating(broker.rating)}
    </span>

    <span className="text-[16px] text-amber-500">
      ★
    </span>

  </div>

</div>

            {/* ACCOUNT TABLE HEADER */}

            <div className="grid grid-cols-[1fr_95px] items-center border-b border-[#dce6ef] bg-[#edf4fc] px-2 py-3">

              <div className="text-center text-[11px] font-black text-[#102747] sm:text-[12px]">
                نوع الحساب
              </div>

              <div className="text-center text-[11px] font-black text-[#102747] sm:text-[12px]">
                أقل إيداع
              </div>

            </div>

            {/* ALL TRADING ACCOUNTS */}

            <div
              className="flex-1"
              style={{
                minHeight: `${maxAccounts * 48}px`,
              }}
            >

              {broker.accounts.length ? (

                broker.accounts.map((account, index) => (

                  <div
                    key={account.id}
                    className={`grid min-h-[48px] grid-cols-[1fr_95px] items-center gap-1 border-b border-[#e4ebf2] px-2 py-2 ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#f5f8fc]"
                    }`}
                  >

                    <div
                      dir="ltr"
                      className="break-words text-center text-[12px] font-bold leading-5 text-[#102747]"
                    >
                      {account.account_name}
                    </div>

                    <div
                      dir="ltr"
                      className="break-words text-center text-[15px] font-black leading-5 text-[#176ac8]"
                    >
                      {account.deposit !== null
                        ? formatDeposit(account.deposit)
                        : account.min_deposit || "غير محدد"}
                    </div>

                  </div>

                ))

              ) : (

                <div className="p-4 text-center text-[12px] leading-6 text-slate-500">
                  راجع تقييم الشركة لمعرفة
                  شروط الحسابات والإيداع.
                </div>

              )}

            </div>

            {/* BROKER ACTIONS */}

            <div className="mt-auto space-y-2 border-t border-[#dce6ef] bg-white p-3">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
              >
                تقييم الشركة

                <ArrowLeft
                  size={15}
                  className="shrink-0"
                />
              </Link>

              {hasValidReferral(broker) ? (

                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`فتح حساب مع ${broker.displayName}`}
                  className="!flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#14876b] px-2 text-center text-[12px] font-bold !text-white !no-underline transition hover:bg-[#10735b]"
                >
                  فتح حساب

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />
                </a>

              ) : (

                <span className="flex min-h-[40px] w-full items-center justify-center rounded-lg bg-slate-100 text-center text-[11px] font-bold text-slate-500">
                  الرابط غير متاح
                </span>

              )}

            </div>

          </div>
        ))}

      </div>

      <ComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   RISK EXAMPLE TABLE
========================================================= */

function RiskExampleTable() {
  const rows = [
    { pips: 10, loss: 1 },
    { pips: 20, loss: 2 },
    { pips: 30, loss: 3 },
    { pips: 50, loss: 5 },
    { pips: 100, loss: 10 },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-3.5">

        <div className="text-[14px] font-black !text-white">
          مثال: حساب تداول برصيد 100 دولار
        </div>

        <div
          dir="ltr"
          className="mt-1 text-right text-[11px] text-slate-300"
        >
          EUR/USD — 0.01 Lot
        </div>

      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#edf4fc]">

            {[
              "مسافة وقف الخسارة",
              "الخسارة قبل التكاليف",
              "نسبة الخسارة من الرصيد",
            ].map((heading) => (

              <th
                key={heading}
                className="!border-0 p-2.5 !text-center text-[10px] font-bold text-[#102747] sm:text-[13px]"
              >
                {heading}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.pips}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[13px] font-bold text-[#102747] sm:text-[16px]"
              >
                {row.pips} Pips
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[15px] font-black text-[#c34b45] sm:text-[19px]"
              >
                -${row.loss.toFixed(2)}
              </td>

              <td className="!border-0 p-3">

                <div
                  dir="ltr"
                  className="text-center text-[14px] font-black text-[#c34b45] sm:text-[19px]"
                >
                  {row.loss}%
                </div>

                <div
                  dir="ltr"
                  className="mx-auto mt-2 h-1.5 max-w-[140px] overflow-hidden rounded-full bg-slate-100"
                >

                  <div
                    className="h-full rounded-full bg-[#c34b45]"
                    style={{
                      width: `${row.loss}%`,
                    }}
                  />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        يفترض المثال حساباً بالدولار الأمريكي
        وعقداً قياسياً حجمه 100,000 وحدة.
        لا تشمل الأرقام العمولات أو الانزلاق
        السعري أو التكاليف الأخرى.
      </div>

    </div>
  );
}

/* =========================================================
   MARGIN TABLE
========================================================= */

function MarginComparisonTable() {
  const rows = [
    { leverage: "1:30", margin: 1100 / 30 },
    { leverage: "1:50", margin: 1100 / 50 },
    { leverage: "1:100", margin: 1100 / 100 },
    { leverage: "1:200", margin: 1100 / 200 },
    { leverage: "1:500", margin: 1100 / 500 },
    { leverage: "1:1000", margin: 1100 / 1000 },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              الرافعة المالية
            </th>

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              الهامش النظري المطلوب
            </th>

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              قيمة النقطة
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.leverage}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[14px] font-bold text-[#102747] sm:text-[17px]"
              >
                {row.leverage}
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[16px] font-black text-[#176ac8] sm:text-[20px]"
              >
                ${row.margin.toFixed(2)}
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[13px] font-bold text-slate-600 sm:text-[16px]"
              >
                $0.10
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        مثال افتراضي لزوج EUR/USD بسعر 1.1000
        وحجم 0.01 لوت وعقد قياسي. قد تختلف
        طريقة حساب الهامش والرافعة المتاحة
        حسب شركة التداول والجهة التنظيمية
        ونوع العميل.
      </div>

    </div>
  );
}

/* =========================================================
   GOLD VS FOREX TABLE
========================================================= */

function ForexGoldComparison() {
  const rows = [
    {
      label: "الأداة المالية",
      forex: "EUR/USD",
      gold: "XAU/USD",
    },
    {
      label: "حجم العقد المفترض",
      forex: "100,000 وحدة",
      gold: "100 أونصة",
    },
    {
      label: "حجم الصفقة",
      forex: "0.01 Lot",
      gold: "0.01 Lot",
    },
    {
      label: "حركة السعر",
      forex: "10 Pips",
      gold: "$10",
    },
    {
      label: "الربح أو الخسارة",
      forex: "$1",
      gold: "$10",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="w-[40%] !border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              المقارنة
            </th>

            <th className="w-[30%] !border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              الفوركس
            </th>

            <th className="w-[30%] !border-0 p-3 !text-center text-[11px] font-bold !text-[#e8bd64] sm:text-[14px]">
              الذهب
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.label}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td className="!border-0 p-3 text-[11px] font-bold text-[#102747] sm:text-[13px]">
                {row.label}
              </td>

              <td className="!border-0 p-3 !text-center text-[12px] font-bold text-[#176ac8] sm:text-[15px]">
                {row.forex}
              </td>

              <td className="!border-0 p-3 !text-center text-[12px] font-black text-[#a87924] sm:text-[15px]">
                {row.gold}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        مثالان لحركتين سعريتين مختلفتين قبل
        تكاليف التداول. لا تعني المقارنة أن
        الذهب دائماً أكثر خطورة من الفوركس،
        إذ يعتمد الخطر على حجم الصفقة والتقلبات
        ومواصفات العقد.
      </div>

    </div>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
  icon: Icon = BookOpen,
}: {
  href: string;
  title: string;
  description: string;
  icon?: typeof BookOpen;
}) {
  return (
    <Link
      href={href}
      className="!my-5 !flex items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-4 sm:p-5"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <Icon size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="mb-1 text-[10px] font-bold text-[#176ac8]">
          اقرأ أيضاً
        </div>

        <div className="text-[13px] font-black leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowLeft
        size={19}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   PLATFORM NAVIGATION CARDS
========================================================= */

const PLATFORM_SECTIONS = [
  {
    title: "تقييمات شركات التداول",
    description:
      "تعرف على التراخيص والحسابات والمنصات وشروط التداول.",
    href: LINKS.brokers,
    icon: ShieldCheck,
  },
  {
    title: "مقارنة شركات التداول",
    description:
      "قارن خصائص الشركات قبل اتخاذ قرار فتح الحساب.",
    href: LINKS.compare,
    icon: ArrowLeftRight,
  },
  {
    title: "مقارنة حسابات التداول",
    description:
      "قارن الإيداع والسبريد والعمولات ومواصفات الحسابات.",
    href: LINKS.compareAccounts,
    icon: Layers3,
  },
  {
    title: "أقل شركات التداول سبريد",
    description:
      "اطلع على تكاليف التداول لدى الشركات والحسابات المختلفة.",
    href: LINKS.lowestSpread,
    icon: BarChart3,
  },
  {
    title: "تراخيص شركات التداول",
    description:
      "تعرف على الجهات الرقابية وكيفية التحقق من التراخيص.",
    href: LINKS.licenses,
    icon: ShieldCheck,
  },
  {
    title: "أدوات وحاسبات التداول",
    description:
      "استخدم أدوات بروكر العرب لفهم بيانات التداول والأسواق.",
    href: LINKS.tools,
    icon: Coins,
  },
];

function PlatformNavigation() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {PLATFORM_SECTIONS.map((item) => {

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={22} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </div>

            </div>

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

const OPENING_STEPS = [
  {
    title: "حدد المبلغ الذي تستطيع تحمل خسارته",
    description:
      "افصل أموال التداول عن مصاريف المعيشة والالتزامات المالية والمدخرات المخصصة للطوارئ.",
  },
  {
    title: "تحقق من ترخيص شركة التداول",
    description:
      "راجع الكيان القانوني الذي سيفتح الحساب باسمه، وتأكد من الجهة التنظيمية التي تشرف عليه.",
  },
  {
    title: "قارن أنواع الحسابات",
    description:
      "تحقق من الحد الأدنى للإيداع وحجم العقد والحد الأدنى للصفقة والسبريد والعمولات.",
  },
  {
    title: "جرّب الحساب التجريبي",
    description:
      "تعرف على طريقة تنفيذ الأوامر وحساب الهامش ووضع وقف الخسارة قبل استخدام الأموال الحقيقية.",
  },
  {
    title: "استكمل التسجيل والتحقق من الهوية",
    description:
      "إذا قررت فتح حساب حقيقي، أكمل إجراءات التسجيل والتحقق وفق متطلبات الشركة والجهة التنظيمية.",
  },
  {
    title: "راجع شروط التمويل والسحب",
    description:
      "تحقق من وسائل الدفع المتاحة والرسوم والعملات المقبولة والحد الأدنى للإيداع والسحب قبل تحويل الأموال.",
  },
];

function AccountOpeningSteps() {
  return (
    <div className="!my-6 space-y-3">

      {OPENING_STEPS.map((step, index) => (

        <div
          key={step.title}
          className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
        >

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[15px] font-black text-white">

            {index + 1}

          </span>

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {step.title}
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {step.description}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl bg-[#102747] p-5 text-center sm:p-7">

      <Globe2
        size={30}
        className="mx-auto text-[#e8bd64]"
      />

      <div className="mt-3 text-[18px] font-black leading-8 !text-white sm:text-[23px]">
        قارن شركات وحسابات الفوركس قبل فتح حسابك
      </div>

      <p className="!mb-0 !mt-2 text-[12px] leading-7 !text-slate-300 sm:text-[14px]">
        تعرف على شروط الإيداع والتراخيص
        ومواصفات الحسابات وتكاليف التداول
        قبل اختيار شركة الوساطة.
      </p>

      <div className="mx-auto mt-5 grid max-w-[650px] grid-cols-2 gap-3">

        <Link
          href={LINKS.brokers}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-bold !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
        >
          تقييمات شركات التداول

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[12px] font-bold !text-[#102747] !no-underline hover:bg-blue-50 sm:text-[14px]"
        >
          مقارنة الحسابات

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />
        </Link>

      </div>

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
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function ForexStartingCapitalPage() {
  const brokers = await getSelectedBrokers();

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
              كم تحتاج من المال لبدء تداول الفوركس؟
            </Strong>{" "}
            وهل يمكن فتح حساب تداول بمبلغ 10
            أو 50 أو 100 دولار فقط؟ تعد هذه
            من أكثر الأسئلة التي يطرحها
            المتداولون المبتدئون عند التفكير
            في دخول سوق العملات الأجنبية.
          </Paragraph>

          <Paragraph>
            لا يوجد حد أدنى موحد لرأس المال
            المطلوب لتداول الفوركس. فقد تسمح
            بعض شركات التداول بفتح حساب
            بإيداع منخفض، بينما تشترط حسابات
            أخرى مبالغ أكبر. لكن القدرة على
            إيداع مبلغ معين لا تعني بالضرورة
            أنه يكفي لإدارة الصفقات والمخاطر.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نستعرض العلاقة بين رأس مال التداول
            وحجم اللوت والرافعة المالية والهامش،
            ونقارن الحد الأدنى للإيداع لدى مجموعة
            من{" "}
            <InternalLink href={LINKS.brokers}>
              شركات تداول الفوركس
            </InternalLink>
            {" "}استناداً إلى بيانات حساباتها
            المسجلة في قاعدة بيانات الموقع.
          </Paragraph>

        </>
      }
    >

      {/* SECTION 1 */}

      <ArticleSection
        id="forex-starting-capital"
        eyebrow="رأس مال تداول الفوركس"
        title="كم تحتاج من المال لبدء تداول الفوركس؟"
      >

        <Paragraph>
          يمكن أن يبدأ الحد الأدنى للإيداع
          لدى بعض شركات الفوركس من مبالغ
          صغيرة جداً، لكن رأس المال اللازم
          للتداول لا يتحدد بشرط الإيداع وحده.
          يجب النظر إلى حجم الصفقة والهامش
          المطلوب ومقدار الخسارة المحتملة
          عند تحرك السوق في الاتجاه المعاكس.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">

          <div className="flex items-center gap-2 text-[15px] font-black text-[#102747]">

            <Wallet
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            الإجابة المختصرة

          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-8 text-slate-700 sm:text-[14px]">

            قد يكون مبلغ 10 أو 50 أو 100 دولار
            كافياً لتمويل بعض الحسابات، لكن
            تحديد رأس مال التداول يتطلب حساب
            الخسارة المحتملة ومتطلبات الهامش
            ومواصفات العقد، وليس الاعتماد
            على الحد الأدنى للإيداع فقط.

          </p>

        </div>

        <Paragraph>
          كلما انخفض رصيد الحساب مع بقاء حجم
          الصفقة ثابتاً، ارتفعت نسبة تأثير
          الأرباح والخسائر على الرصيد. لذلك
          قد تكون صفقة صغيرة من حيث اللوت
          كبيرة من حيث المخاطرة بالنسبة إلى
          حساب محدود رأس المال.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 2 */}

      <ArticleSection
        id="broker-minimum-deposit"
        eyebrow="مقارنة شركات الفوركس"
        title="الحد الأدنى للإيداع لدى شركات تداول الفوركس"
      >

        <Paragraph>
          يختلف الحد الأدنى للإيداع باختلاف
          شركة التداول ونوع الحساب والدولة
          ووسيلة الدفع. ويعرض الجدول التالي
          أقل إيداع رقمي مسجل ضمن حسابات
          الشركات المختارة، مع إمكانية
          الانتقال إلى تقييم الشركة أو
          صفحة فتح الحساب.
        </Paragraph>

        <BrokerDepositShowcase
          brokers={brokers}
        />

        <Paragraph>
          لا تعتمد على الحد الأدنى للإيداع
          وحده عند اختيار شركة الفوركس.
          فقد يكون لدى الشركة أكثر من حساب
          بشروط مختلفة، كما قد يختلف مبلغ
          الإيداع المطلوب عند استخدام بطاقة
          مصرفية أو تحويل بنكي أو وسيلة
          دفع إلكترونية.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام قسم{" "}
          <InternalLink href={LINKS.compare}>
            مقارنة شركات التداول
          </InternalLink>
          {" "}للاطلاع على الخصائص الأخرى
          قبل اختيار الوسيط.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 3 */}

      <ArticleSection
        id="small-capital"
        eyebrow="التداول برأس مال صغير"
        title="هل يمكن تداول الفوركس بمبلغ 10 أو 50 أو 100 دولار؟"
      >

        <Paragraph>
          يمكن أن تسمح بعض حسابات الفوركس
          بالبدء بمبالغ صغيرة، ولكن إمكانات
          التداول تختلف بشكل واضح بحسب
          رصيد الحساب ومواصفات العقود.
          يوضح الجدول التالي بعض السيناريوهات
          التعليمية لرأس المال.
        </Paragraph>

        <StartingCapitalTable />

        <SubHeading>
          تداول الفوركس بمبلغ 10 دولارات
        </SubHeading>

        <Paragraph>
          قد تسمح بعض الحسابات منخفضة الإيداع
          بتمويل الحساب بعشرة دولارات، إلا أن
          هذا الرصيد قد يكون غير كافٍ لتغطية
          الهامش المطلوب أو تحمل حركة سعرية
          محدودة. ويعتمد ذلك على الحد الأدنى
          لحجم الصفقة وحجم العقد لدى الوسيط.
        </Paragraph>

        <SubHeading>
          تداول الفوركس بمبلغ 50 دولاراً
        </SubHeading>

        <Paragraph>
          يوفر مبلغ 50 دولاراً مساحة أكبر
          من مبلغ 10 دولارات عند ثبات
          حجم الصفقة، لكنه يظل رصيداً
          محدوداً. فإذا بلغت خسارة إحدى
          الصفقات 5 دولارات، فإنها تمثل
          10% من الرصيد قبل احتساب
          أي تكاليف إضافية.
        </Paragraph>

        <SubHeading>
          تداول الفوركس بمبلغ 100 دولار
        </SubHeading>

        <Paragraph>
          قد يتيح مبلغ 100 دولار فتح أنواع
          مختلفة من الحسابات حسب الوسيط.
          ومع ذلك، لا يعني فتح حساب بهذا
          المبلغ أن جميع أحجام التداول مناسبة
          له، ويجب احتساب قيمة النقطة والخسارة
          المحتملة قبل فتح كل صفقة.
        </Paragraph>

        <Note title="الحساب التجريبي للمبتدئين">
          إذا كان الهدف تعلم منصة التداول
          وفهم آلية تنفيذ الصفقات، يوفر
          الحساب التجريبي وسيلة للتدرب
          دون المخاطرة بأموال حقيقية.
        </Note>

      </ArticleSection>

      {/* SECTION 4 */}

      <ArticleSection
        id="deposit-vs-capital"
        eyebrow="مفاهيم أساسية"
        title="ما الفرق بين الحد الأدنى للإيداع ورأس مال التداول؟"
      >

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">

            <Wallet
              size={25}
              className="text-[#176ac8]"
            />

            <div className="mt-3 text-[15px] font-black text-[#102747]">
              الحد الأدنى للإيداع
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-600">
              أقل مبلغ تسمح شركة التداول
              باستخدامه لتمويل حساب معين
              وفق شروطها ووسائل الدفع
              المتاحة لديها.
            </p>

          </div>

          <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">

            <ShieldCheck
              size={25}
              className="text-[#14876b]"
            />

            <div className="mt-3 text-[15px] font-black text-[#102747]">
              رأس مال التداول
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-600">
              الرصيد المتاح لتغطية الهامش
              وتكاليف الصفقات والخسائر
              المحتملة، مع مراعاة قدرة
              المتداول المالية على تحملها.
            </p>

          </div>

        </div>

        <Paragraph>
          على سبيل المثال، إذا كان الحد
          الأدنى للإيداع لدى وسيط معين
          10 دولارات، وكان الهامش المطلوب
          لفتح الصفقة التي ترغب بها 20
          دولاراً، فلن يكون الإيداع الأدنى
          كافياً لتنفيذ تلك الصفقة.
        </Paragraph>

        <Paragraph>
          وحتى عندما يكفي الرصيد لتغطية
          الهامش، قد يتبقى جزء صغير جداً
          من الهامش الحر، مما يزيد احتمال
          تعرض الحساب للإغلاق الإجباري
          عند تحرك الأسعار بصورة معاكسة.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 5 */}

      <ArticleSection
        id="forex-account-types"
        eyebrow="أنواع حسابات التداول"
        title="ما نوع حساب الفوركس المناسب لرأس المال الصغير؟"
      >

        <Paragraph>
          لا تتحدد خصائص حساب التداول
          من اسمه فقط. فقد يختلف الحساب
          القياسي لدى وسيط عن حساب يحمل
          الاسم نفسه لدى وسيط آخر.
          ومن المهم فهم أنواع الحسابات
          ومواصفات العقود قبل المقارنة.
        </Paragraph>

        <AccountTypeCards />

        <Paragraph>
          قد تساعد بعض حسابات Cent
          المتداول على استخدام أحجام
          تداول فعلية صغيرة، لكن يجب
          التحقق مما يمثله اللوت في
          الحساب بدلاً من النظر إلى
          رصيد الحساب المعروض بالسنت
          وحده.
        </Paragraph>

        <Paragraph>
          وفي الحسابات القياسية وحسابات
          السبريد الخام، يجب مقارنة الحد
          الأدنى للصفقة وتكاليف التداول،
          لأن انخفاض السبريد لا يعني
          بالضرورة انخفاض التكلفة الإجمالية
          عند وجود عمولات منفصلة.
        </Paragraph>

        <RelatedArticle
          href={LINKS.standardRaw}
          title="الفرق بين حساب Standard وحساب Raw Spread"
          description="تعرف على الاختلافات بين الحسابات القياسية وحسابات السبريد الخام والعمولات وتكاليف التداول."
          icon={Layers3}
        />

      </ArticleSection>

      {/* SECTION 6 */}

      <ArticleSection
        id="account-deposit-comparison"
        eyebrow="مقارنة حسابات الفوركس"
        title="مقارنة الحد الأدنى للإيداع حسب نوع حساب التداول"
      >

        <Paragraph>
          تقدم بعض شركات التداول أكثر من
          نوع حساب، وقد تختلف شروط التمويل
          بين الحسابات القياسية وحسابات
          السبريد الخام والحسابات الاحترافية.
          لذلك قد يكون الحد الأدنى العام
          للإيداع أقل من المبلغ المطلوب
          للحساب الذي تريد استخدامه فعلياً.
        </Paragraph>

        <BrokerAccountComparison
          brokers={brokers}
        />

        <Paragraph>
          تعرض المقارنة بيانات الحسابات
          المسجلة لدينا لكل شركة. وإذا
          لم يكن الحد الأدنى للإيداع
          محدداً بقيمة رقمية ثابتة،
          ينبغي الرجوع إلى شروط الشركة
          وحساب التداول المحدد.
        </Paragraph>

        <Paragraph>
          يمكنك إجراء مقارنة أكثر تفصيلاً
          باستخدام قسم{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>
          {" "}للتعرف على الاختلافات
          في تكاليف التداول وخصائص
          الحسابات المتاحة.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 7 */}

      <ArticleSection
        id="trading-with-100-dollars"
        eyebrow="مثال عملي"
        title="كيف يؤثر حجم الصفقة على حساب فوركس برصيد 100 دولار؟"
      >

        <Paragraph>
          لنفترض أن لديك حساب تداول
          برصيد 100 دولار أمريكي،
          وتريد فتح صفقة على زوج
          اليورو مقابل الدولار EUR/USD
          بحجم 0.01 لوت.
        </Paragraph>

        <Paragraph>
          إذا كان حجم العقد القياسي
          100,000 وحدة، فإن حجم
          0.01 لوت يمثل 1,000 وحدة
          من اليورو. وفي هذه الحالة
          تكون قيمة النقطة الواحدة
          (Pip) نحو 0.10 دولار.
        </Paragraph>

        <RiskExampleTable />

        <Paragraph>
          يوضح المثال أن خسارة 30
          نقطة تعادل 3 دولارات قبل
          التكاليف، أي 3% من حساب
          برصيد 100 دولار. أما إذا
          كان الرصيد 500 دولار مع
          بقاء الصفقة نفسها، فتمثل
          الخسارة 0.6% من الرصيد.
        </Paragraph>

        <SubHeading>
          كيفية حساب رأس المال وفق نسبة المخاطرة
        </SubHeading>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">

          <div className="text-[12px] font-bold text-[#102747]">
            معادلة رأس المال النظري
          </div>

          <div className="mt-3 text-[15px] font-black leading-8 text-[#176ac8] sm:text-[21px]">
            الخسارة المقدرة ÷ نسبة المخاطرة
            بالشكل العشري
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-white p-3 text-[21px] font-black text-[#102747] sm:text-[27px]"
          >
            $3 ÷ 0.01 = $300
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            مثال تعليمي لمخاطرة مفترضة
            قدرها 1% وخسارة مقدرة
            قدرها 3 دولارات قبل التكاليف.
          </div>

        </div>

        <Paragraph>
          لا تمثل نتيجة هذه المعادلة
          توصية بإيداع مبلغ 300 دولار.
          فهي توضح فقط الرصيد النظري
          الذي يجعل خسارة 3 دولارات
          تعادل 1% منه، ولا تشمل
          الهامش الحر المطلوب أو
          ظروف التنفيذ أو تكاليف التداول.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 8 */}

      <ArticleSection
        id="leverage-and-margin"
        eyebrow="الهامش والرافعة المالية"
        title="كيف تؤثر الرافعة المالية على رأس المال المطلوب؟"
      >

        <Paragraph>
          تسمح الرافعة المالية بالتحكم
          في حجم اسمي للصفقة يتجاوز
          مقدار الهامش المخصص لها.
          فعند استخدام رافعة مالية
          أعلى، ينخفض الهامش النظري
          المطلوب لفتح حجم الصفقة نفسه.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا بلغ
          حجم صفقة EUR/USD ما يعادل
          1,100 دولار أمريكي، فإن
          الهامش النظري المطلوب
          يختلف وفق نسبة الرافعة
          المالية كما يلي.
        </Paragraph>

        <MarginComparisonTable />

        <Paragraph>
          رغم اختلاف الهامش المطلوب
          بين الأمثلة السابقة، فإن
          قيمة النقطة تظل 0.10 دولار
          عند ثبات حجم الصفقة ومواصفات
          العقد. وهذا يعني أن زيادة
          الرافعة المالية لا تخفض
          الخسارة الناتجة عن تحرك السعر
          للصفقة نفسها.
        </Paragraph>

        <Note title="تنبيه حول مخاطر الرافعة المالية">
          الرافعة المالية المرتفعة لا تجعل
          التداول برأس مال صغير أكثر أماناً.
          وقد تؤدي إلى خسائر كبيرة إذا
          استخدمت لزيادة حجم الصفقات.
          كما تختلف حدود الرافعة المسموح
          بها حسب الدولة والجهة التنظيمية.
        </Note>

      </ArticleSection>

      {/* SECTION 9 */}

      <ArticleSection
        id="forex-vs-gold-capital"
        eyebrow="الفوركس والذهب"
        title="كم تحتاج من المال لتداول الذهب مقارنة بالفوركس؟"
      >

        <Paragraph>
          يختلف حساب الربح والخسارة
          في الذهب عن أزواج العملات
          من حيث مواصفات العقد ووحدة
          حركة السعر. ولذلك لا يعني
          استخدام حجم 0.01 لوت في
          أداتين مختلفتين أن مقدار
          المخاطرة سيكون متساوياً.
        </Paragraph>

        <ForexGoldComparison />

        <Paragraph>
          إذا كان حجم عقد الذهب
          100 أونصة لكل لوت، فإن
          0.01 لوت يمثل أونصة
          واحدة. وفي هذا المثال،
          تحرك سعر الذهب 10 دولارات
          يعادل ربحاً أو خسارة قدرها
          10 دولارات قبل التكاليف.
        </Paragraph>

        <Paragraph>
          تمثل خسارة 10 دولارات
          نسبة 10% من حساب برصيد
          100 دولار، مما يوضح أهمية
          حساب حجم العقد وقيمة حركة
          السعر قبل تحديد رأس المال
          المطلوب لتداول الذهب.
        </Paragraph>

        <RelatedArticle
          href={LINKS.goldProfit}
          title="كيفية حساب أرباح وخسائر تداول الذهب"
          description="استخدم حاسبة الذهب التفاعلية لمعرفة قيمة اللوت وحركة السعر والخسارة المقدرة عند وقف الخسارة."
          icon={Coins}
        />

        <Paragraph>
          ويمكنك أيضاً الاطلاع على{" "}
          <InternalLink href={LINKS.goldBeginners}>
            دليل تداول الذهب للمبتدئين
          </InternalLink>
          {" "}لفهم خصائص سوق الذهب
          والاختلافات بينه وبين
          أزواج العملات الأجنبية.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 10 */}

      <ArticleSection
        id="trading-costs"
        eyebrow="تكاليف تداول الفوركس"
        title="كيف تؤثر تكاليف التداول على رأس المال الصغير؟"
      >

        <Paragraph>
          لا تقتصر تكلفة التداول على
          الأرباح والخسائر الناتجة
          عن حركة الأسعار. فهناك
          تكاليف أخرى قد تؤثر على
          الرصيد، ويزداد تأثيرها
          النسبي عند التداول برأس
          مال محدود.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "السبريد Spread",
              description:
                "الفرق بين سعر الشراء وسعر البيع، ويختلف حسب الأداة والسيولة ونوع الحساب.",
            },
            {
              title: "العمولات Commission",
              description:
                "رسوم قد يفرضها الوسيط على فتح الصفقة أو إغلاقها أو كليهما.",
            },
            {
              title: "رسوم التبييت Swap",
              description:
                "تكاليف أو مبالغ مرتبطة بالاحتفاظ ببعض الصفقات مفتوحة لليوم التالي وفق شروط الحساب.",
            },
            {
              title: "رسوم التمويل والتحويل",
              description:
                "قد تشمل رسوم الإيداع والسحب وتحويل العملات بحسب الوسيط وطريقة الدفع.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="text-[14px] font-black text-[#102747]">
                {item.title}
              </div>

              <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          ))}

        </div>

        <Paragraph>
          إذا بلغت تكاليف مجموعة من
          الصفقات 5 دولارات، فإنها
          تمثل 10% من رصيد قدره
          50 دولاراً، بينما تمثل
          1% من رصيد قدره 500
          دولار. ولذلك فإن مقارنة
          التكلفة الإجمالية أمر
          مهم، خصوصاً للحسابات
          محدودة رأس المال.
        </Paragraph>

        <RelatedArticle
          href={LINKS.lowestSpread}
          title="مقارنة أقل شركات التداول سبريد"
          description="اطلع على بيانات السبريد والحسابات وقارن تكاليف التداول بين شركات الوساطة."
          icon={BarChart3}
        />

      </ArticleSection>

      {/* SECTION 11 */}

      <ArticleSection
        id="choose-forex-broker"
        eyebrow="اختيار الوسيط"
        title="كيف تختار شركة تداول الفوركس حسب رأس المال؟"
      >

        <Paragraph>
          لا يعني انخفاض الحد الأدنى
          للإيداع أن شركة التداول
          أفضل أو أكثر أماناً. يجب
          تقييم مجموعة من العوامل
          قبل اختيار الوسيط، سواء
          كان رأس المال صغيراً
          أو كبيراً.
        </Paragraph>

        <SubHeading>
          التراخيص والجهة التنظيمية
        </SubHeading>

        <Paragraph>
          تحقق من الاسم القانوني
          للشركة التي ستفتح الحساب
          لديها ومن الترخيص الذي
          تعمل بموجبه. فقد تعمل
          العلامة التجارية نفسها
          من خلال أكثر من كيان
          تنظيمي، وتختلف الحماية
          القانونية بين تلك الكيانات.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام قسم{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>
          {" "}للتعرف على الجهات
          الرقابية وطرق التحقق
          من التراخيص.
        </Paragraph>

        <SubHeading>
          مواصفات الحساب والحد الأدنى للصفقة
        </SubHeading>

        <Paragraph>
          تحقق من حجم العقد والحد
          الأدنى للوت وقيمة النقطة
          ومتطلبات الهامش وسياسة
          الإغلاق الإجباري، بالإضافة
          إلى الحد الأدنى للإيداع.
          فهذه الخصائص تحدد قدرة
          الرصيد على تغطية الصفقات.
        </Paragraph>

        <SubHeading>
          منصات التداول والحساب التجريبي
        </SubHeading>

        <Paragraph>
          من المهم معرفة المنصات
          التي توفرها الشركة
          وإمكانية تجربة أوامر
          التداول وأدوات إدارة
          المخاطر قبل استخدام
          حساب حقيقي.
        </Paragraph>

        <Paragraph>
          إذا كنت لا تعرف الفرق
          بين ميتاتريدر 4 وميتاتريدر 5،
          يمكنك قراءة{" "}
          <InternalLink href={LINKS.mt4Mt5}>
            مقارنة منصتي MT4 وMT5
          </InternalLink>
          {" "}للتعرف على خصائص
          كل منصة.
        </Paragraph>

        <PlatformNavigation />

      </ArticleSection>

      {/* SECTION 12 */}

      <ArticleSection
        id="open-forex-account"
        eyebrow="فتح حساب تداول"
        title="خطوات فتح حساب فوركس للمبتدئين"
      >

        <Paragraph>
          قبل إيداع الأموال في
          حساب تداول حقيقي،
          من المهم فهم شروط
          الوسيط وطبيعة الأدوات
          المالية التي ستتداولها،
          وتحديد ما إذا كانت
          المخاطر تتناسب مع
          وضعك المالي وخبرتك.
        </Paragraph>

        <AccountOpeningSteps />

        <Paragraph>
          تختلف إمكانية فتح حساب
          تداول حقيقي حسب بلد
          الإقامة والجهة التنظيمية
          وشروط قبول العملاء
          لدى الشركة. لذلك يجب
          التحقق من القواعد المحلية
          والكيان المسؤول عن الحساب
          قبل التسجيل.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على قسم{" "}
          <InternalLink href={LINKS.bestBrokers}>
            أفضل شركات التداول
          </InternalLink>
          {" "}وقسم{" "}
          <InternalLink href={LINKS.learnTrading}>
            تعلم التداول
          </InternalLink>
          {" "}للتعرف على المزيد
          من المعلومات قبل اتخاذ
          قرار فتح حساب حقيقي.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 13 */}

      <ArticleSection
        id="beginner-mistakes"
        eyebrow="إدارة رأس المال"
        title="أخطاء يجب تجنبها عند بدء تداول الفوركس برأس مال صغير"
      >

        <div className="!my-6 space-y-3">

          {[
            {
              title: "استخدام أموال تحتاج إليها",
              description:
                "تخصيص أموال الإيجار أو الفواتير أو مصاريف المعيشة للتداول قد يعرض وضعك المالي لمخاطر كبيرة.",
            },
            {
              title: "استخدام الرافعة لتعويض نقص رأس المال",
              description:
                "انخفاض الهامش لا يعني انخفاض الخسارة المحتملة، وفتح صفقات كبيرة قد يؤدي إلى استنزاف الرصيد بسرعة.",
            },
            {
              title: "تجاهل الحد الأدنى لحجم الصفقة",
              description:
                "قد يكون الحساب منخفض الإيداع، لكن الحد الأدنى لحجم الصفقة غير مناسب للرصيد المتاح.",
            },
            {
              title: "عدم احتساب تكاليف التداول",
              description:
                "يمكن للسبريد والعمولات ورسوم التبييت أن تستنزف جزءاً مهماً من الحسابات الصغيرة.",
            },
            {
              title: "محاولة تحقيق أرباح ثابتة وسريعة",
              description:
                "لا توجد نسبة ربح يومية أو شهرية مضمونة في الفوركس، ومحاولة فرض هدف ربح مرتفع قد تشجع على المخاطرة الزائدة.",
            },
            {
              title: "فتح حساب قبل فهم مواصفات العقود",
              description:
                "يجب معرفة قيمة النقطة وحجم العقد والهامش قبل تنفيذ الصفقة، لأن أسماء الحسابات ووحدات اللوت قد تختلف بين الشركات.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4"
            >

              <AlertTriangle
                size={21}
                className="mt-0.5 shrink-0 text-[#c18a32]"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.description}
                </div>

              </div>

            </div>

          ))}

        </div>

        <Paragraph>
          قبل التداول الفعلي، تعرف
          أيضاً على{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات عمل أسواق الفوركس
          </InternalLink>
          {" "}وفترات السيولة وتداخل
          جلسات التداول، لأن ظروف
          السوق والسبريد والتنفيذ
          قد تختلف خلال اليوم.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 14 */}

      <ArticleSection
        id="forex-capital-faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول رأس المال المطلوب لتداول الفوركس"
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

      {/* SECTION 15 */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="ما المبلغ الذي تحتاجه فعلياً لبدء تداول الفوركس؟"
      >

        <Paragraph>
          لا يوجد مبلغ واحد يمكن
          اعتباره رأس المال المناسب
          لجميع متداولي الفوركس.
          قد تسمح بعض شركات التداول
          بفتح حساب بمبالغ منخفضة،
          لكن ذلك لا يحدد قدرة
          الحساب على تحمل الخسائر
          أو تغطية الهامش المطلوب.
        </Paragraph>

        <Paragraph>
          يعتمد تحديد رأس مال
          التداول على حجم العقد
          والحد الأدنى للصفقة
          وقيمة النقطة والرافعة
          المالية وتكاليف التداول،
          بالإضافة إلى المبلغ
          الذي يستطيع الشخص تحمل
          خسارته دون التأثير
          على التزاماته المالية.
        </Paragraph>

        <Paragraph>
          قبل فتح حساب فوركس،
          استفد من تقييمات شركات
          التداول ومقارنة الحسابات
          والتراخيص المتوفرة في
          بروكر العرب، وتأكد من
          مراجعة شروط الشركة
          والكيان التنظيمي المسؤول
          عن حسابك.
        </Paragraph>

        <FinalCTA />

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              تحذير المخاطر:
            </strong>{" "}

            ينطوي تداول الفوركس وعقود
            الفروقات باستخدام الرافعة
            المالية على مخاطر مرتفعة،
            وقد يؤدي إلى خسارة كامل
            رأس المال المخصص للتداول.
            المعلومات والأمثلة الواردة
            في هذه المقالة تعليمية،
            ولا تمثل توصية استثمارية
            أو ضماناً لتحقيق الأرباح.
            تختلف شروط التداول والحماية
            التنظيمية حسب الدولة والوسيط.

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}
