import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  Landmark,
  ChartCandlestick,
  Scale,
  Calculator,
  Wallet,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  FileText,
  TrendingUp,
  TrendingDown,
  Coins,
  Users,
  Search,
  Clock,
  Star,
  Info,
  BarChart3,
  BriefcaseBusiness,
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
   ARABIC ARTICLE — REAL STOCKS VS CFDs
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "stocks-vs-cfds";

const HERO_IMAGE = "/articles/stocks-vs-cfds.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "الفرق بين شراء الأسهم وعقود الفروقات",

  seoTitle:
    "الفرق بين الأسهم الحقيقية وعقود الفروقات CFD",

  titleMain:
    "الفرق بين شراء الأسهم",

  titleHighlight:
    "وعقود الفروقات",

  description:
    "تعرف على الفرق بين شراء الأسهم الحقيقية وتداول عقود الفروقات CFD من حيث الملكية وتوزيعات الأرباح والرافعة المالية والرسوم والمخاطر، مع مثال حسابي عملي.",

  subcategory:
    "تداول الأسهم وعقود الفروقات",

  articleType:
    "دليل تداول الأسهم",

  breadcrumb:
    "شراء الأسهم وعقود الفروقات",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-22",

  modified:
    "2026-12-22",

  heroAlt:
    "مقارنة شراء الأسهم الحقيقية والاستثمار في الشركات مع تداول عقود الفروقات على أسعار الأسهم",

  heroCaption:
    "يختلف امتلاك الأسهم الحقيقية عن تداول عقود الفروقات في الملكية والرسوم والرافعة المالية والمخاطر.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  stocks:
    "/best-brokers/stocks",

  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  spread:
    "/learn-trading/spread",

  fixedVariableSpread:
    "/articles/fixed-vs-variable-spread",

  leverage:
    "/articles/high-leverage-trading-risks",

  margin:
    "/articles/forex-balance-vs-free-margin",

  swap:
    "/articles/forex-swap-fees-calculation",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  nasdaq:
    "/articles/nasdaq-100-trading-guide",

  sp500:
    "/articles/sp500-trading-guide",
};

/* =========================================================
   EDUCATIONAL REFERENCES
========================================================= */

const sources = [
  {
    title:
      "Investor.gov — مفهوم الأسهم وحقوق المساهمين",

    url:
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks",
  },

  {
    title:
      "ASIC Moneysmart — عقود الفروقات ومخاطرها",

    url:
      "https://moneysmart.gov.au/complex-investment-products/contracts-for-difference-cfds",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = {
  id?: number;
  slug?: string | null;
  broker_slug?: string | null;
  name?: string | null;
  name_en?: string | null;
  name_ar?: string | null;
  broker_name?: string | null;
  title?: string | null;
  logo?: string | null;
  logo_url?: string | null;
  image?: string | null;
  rating?: number | string | null;
  score?: number | string | null;
  overall_rating?: number | string | null;
  real_account_url?: string | null;
  account_url?: string | null;
  trading_assets?: unknown;
  assets?: unknown;
  instruments?: unknown;
};

type StockBroker = {
  slug: string;
  name: string;
  logo: string | null;
  rating: number;
  accountUrl: string | null;
  productType: string;
  description: string;
};

/* =========================================================
   VERIFIED STOCK CFD PRODUCTS

   Labels describe verified products, not every
   service available under every legal entity.
========================================================= */

const VERIFIED_PRODUCTS: Record<
  string,
  {
    productType: string;
    description: string;
  }
> = {
  icmarkets: {
    productType:
      "عقود فروقات على الأسهم",

    description:
      "قارن مواصفات عقود الأسهم العالمية والعمولات والمنصات المتاحة لدى الشركة.",
  },

  icmarketsglobal: {
    productType:
      "عقود فروقات على الأسهم",

    description:
      "اطلع على مواصفات عقود الأسهم العالمية وتكاليف التداول ومتطلبات الهامش.",
  },

  pepperstone: {
    productType:
      "عقود فروقات على الأسهم",

    description:
      "تعرف على الأسواق المتاحة لتداول عقود الأسهم وشروط التنفيذ والرسوم.",
  },

  exness: {
    productType:
      "عقود فروقات على الأسهم",

    description:
      "راجع حسابات تداول الأسهم ومواصفات العقود والرافعة المالية وشروط التنفيذ.",
  },
};

/* =========================================================
   BROKER HELPERS
========================================================= */

function normalizeName(value: unknown) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  if (
    Array.isArray(value) ||
    typeof value === "object"
  ) {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker.trading_assets ??
    broker.assets ??
    broker.instruments ??
    ""
  );
}

function supportsStocks(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  )
    .replace(
      /\b(?:stock|share|equity)\s+(?:market\s+)?(?:indices|indexes|index)\b/g,
      ""
    )
    .replace(
      /مؤشرات\s+الأسهم|مؤشرات\s+اسهم|مؤشرات\s+أسهم/g,
      ""
    );

  return (
    /\b(stocks?|shares?|equities)\b/.test(
      assets
    ) ||
    assets.includes("الأسهم") ||
    assets.includes("الاسهم") ||
    assets.includes("أسهم") ||
    assets.includes("اسهم")
  );
}

function getBrokerRating(broker: BrokerRow) {
  const rating = Number(
    broker.rating ??
      broker.overall_rating ??
      broker.score ??
      0
  );

  return Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
    ? rating
    : 0;
}

function getBrokerSlug(broker: BrokerRow) {
  return (
    broker.slug ||
    broker.broker_slug ||
    ""
  );
}

function getBrokerName(broker: BrokerRow) {
  return (
    broker.name_en ||
    broker.name ||
    broker.broker_name ||
    broker.title ||
    broker.name_ar ||
    getBrokerSlug(broker)
  );
}

function getBrokerLogo(broker: BrokerRow) {
  return (
    broker.logo ||
    broker.logo_url ||
    broker.image ||
    null
  );
}

function getAccountUrl(broker: BrokerRow) {
  return (
    broker.real_account_url ||
    broker.account_url ||
    null
  );
}

function isValidAccountUrl(
  value: string | null
) {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   DYNAMIC STOCK BROKERS

   Read current published broker data.
   Select stock-supporting brokers by rating.
========================================================= */

async function getStockBrokers(): Promise<
  StockBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Stocks vs CFDs AR]",
        error.message
      );

      return [];
    }

    return ((data ?? []) as BrokerRow[])

      .filter(
        (broker) =>
          Boolean(getBrokerSlug(broker)) &&
          supportsStocks(broker)
      )

      .map((broker) => {
        const slug = getBrokerSlug(broker);

        const name = getBrokerName(broker);

        const product =
          VERIFIED_PRODUCTS[
            normalizeName(slug)
          ] ||
          VERIFIED_PRODUCTS[
            normalizeName(name)
          ];

        return {
          slug,
          name,

          logo:
            getBrokerLogo(broker),

          rating:
            getBrokerRating(broker),

          accountUrl:
            getAccountUrl(broker),

          productType:
            product?.productType ||
            "تحقق من نوع الأسهم المتاحة",

          description:
            product?.description ||
            "راجع نوع المنتج المالي ومواصفات الأسهم والرسوم المتاحة لدى الكيان الذي يقدم الحساب.",
        };
      })

      .sort(
        (a, b) =>
          b.rating - a.rating ||
          a.name.localeCompare(b.name)
      )

      .slice(0, 3);
  } catch (error) {
    console.error(
      "[Stocks vs CFDs AR]",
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
      "ما الفرق بين شراء الأسهم الحقيقية وعقود الفروقات؟",

    answer:
      "شراء الأسهم الحقيقية يمنح المستثمر حصة ملكية في الشركة وفق نوع السهم وترتيبات الحفظ، بينما يتيح عقد الفروقات تداول تغير سعر السهم دون امتلاكه. وتختلف الطريقتان أيضاً من حيث الرافعة المالية والرسوم وحقوق المساهمين والمخاطر.",
  },

  {
    question:
      "هل أحصل على توزيعات الأرباح عند تداول عقود الفروقات؟",

    answer:
      "لا يحصل متداول عقود الفروقات على توزيعات الأرباح بصفته مساهماً، لأنه لا يمتلك السهم. ولكن قد يضيف الوسيط تعديلاً نقدياً على صفقات الشراء أو يخصم تعديلاً من صفقات البيع عند توزيع الأرباح، وفق مواصفات العقد وشروط الشركة.",
  },

  {
    question:
      "هل التداول بدون رافعة مالية يعني شراء أسهم حقيقية؟",

    answer:
      "لا. يمكن لبعض الوسطاء تقديم عقود فروقات دون استخدام رافعة مالية. لذلك يجب التحقق من نوع الأداة المالية واتفاقية العميل، وليس الاعتماد على نسبة الرافعة وحدها.",
  },

  {
    question:
      "هل يمكن الاحتفاظ بعقود الفروقات على الأسهم لمدة طويلة؟",

    answer:
      "يمكن الاحتفاظ ببعض عقود الفروقات لفترات طويلة وفق شروط الوسيط، ولكن رسوم التمويل الليلية ومتطلبات الهامش والتغيرات في مواصفات الأداة قد تؤثر في تكلفة الاحتفاظ بالصفقة واستمرارها.",
  },

  {
    question:
      "هل يمكن شراء أسهم حقيقية عبر MetaTrader 5؟",

    answer:
      "يدعم MetaTrader 5 أنواعاً مختلفة من الأدوات المالية وفق الوسيط وربطه بالأسواق. لكن كثيراً من شركات الفوركس توفر الأسهم على المنصة من خلال عقود الفروقات. وجود رمز سهم على المنصة لا يثبت امتلاك السهم الحقيقي.",
  },

  {
    question:
      "هل شراء الأسهم الحقيقية أقل خطورة من عقود الفروقات؟",

    answer:
      "شراء الأسهم النقدية دون اقتراض لا يتضمن عادةً مخاطر تصفية الصفقة بسبب الهامش، لكنه يظل معرضاً لانخفاض قيمة السهم وخسارة رأس المال. وتضيف عقود الفروقات مخاطر الرافعة المالية والإغلاق الإجباري والطرف المقابل.",
  },

  {
    question:
      "هل يمكن أن تتجاوز خسائر عقود الفروقات الهامش المستخدم؟",

    answer:
      "نعم، قد تتجاوز الخسارة الهامش الأولي المستخدم لفتح الصفقة. أما إمكانية تجاوز الخسارة إجمالي أموال الحساب فتعتمد على الحماية من الرصيد السالب والقواعد التنظيمية والكيان القانوني وشروط العميل.",
  },

  {
    question:
      "كيف أعرف إذا كانت شركة التداول توفر أسهماً حقيقية؟",

    answer:
      "راجع وصف المنتج واتفاقية العميل وسياسة حفظ الأوراق المالية وحقوق المساهمين. وتحقق مما إذا كان شراء السهم يؤدي إلى امتلاك حصة فعلية أو مجرد فتح عقد فروقات يتتبع سعره.",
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
    "الأسهم الحقيقية",
    "عقود الفروقات",
    "تداول الأسهم",
    "الاستثمار في الأسهم",
    "الرافعة المالية",
    "رسوم تداول الأسهم",
  ],

  keywords: [
    "الفرق بين الأسهم وعقود الفروقات",
    "الفرق بين شراء الأسهم وعقود الفروقات",
    "الأسهم الحقيقية مقابل CFD",
    "شراء الأسهم الحقيقية",
    "تداول عقود الفروقات على الأسهم",
    "الاستثمار في الأسهم",
    "رسوم تداول الأسهم",
    "توزيعات أرباح الأسهم",
    "مخاطر عقود الفروقات",
    "تداول الأسهم بدون رافعة مالية",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Stock Trading",
    },

    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },

    {
      "@type": "Thing",
      name: "Share Ownership",
    },

    {
      "@type": "Thing",
      name: "Financial Leverage",
    },

    {
      "@type": "Thing",
      name: "Stock Dividends",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "main-difference",
    label:
      "الفرق بين الأسهم وعقود الفروقات",
  },

  {
    id: "real-stocks",
    label:
      "كيف يعمل شراء الأسهم الحقيقية؟",
  },

  {
    id: "stock-cfds",
    label:
      "كيف تعمل عقود الفروقات على الأسهم؟",
  },

  {
    id: "comparison",
    label:
      "جدول مقارنة الأسهم وعقود الفروقات",
  },

  {
    id: "practical-example",
    label:
      "مثال عملي لحساب الأرباح والخسائر",
  },

  {
    id: "trading-costs",
    label:
      "الفرق في الرسوم وتكاليف التداول",
  },

  {
    id: "risks",
    label:
      "أيهما أكثر خطورة؟",
  },

  {
    id: "identify-product",
    label:
      "كيف تعرف نوع الأسهم التي تتداولها؟",
  },

  {
    id: "stock-brokers",
    label:
      "شركات تداول الأسهم وعقود الفروقات",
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
   STOCKS VS CFDs — QUICK OVERVIEW
========================================================= */

function MainDifferenceCards() {
  const items = [
    {
      title: "الأسهم الحقيقية",

      english: "Real Stocks",

      icon: <Landmark size={23} />,

      theme:
        "border-emerald-100 bg-[#eaf8f3]",

      color:
        "text-[#087c62]",

      features: [
        "امتلاك حصة في الشركة",
        "حقوق المساهمين حسب نوع السهم",
        "دفع قيمة الشراء في الحساب النقدي",
        "توزيعات الأرباح عند استحقاقها",
      ],
    },

    {
      title: "عقود الفروقات",

      english: "Stock CFDs",

      icon: <ChartCandlestick size={23} />,

      theme:
        "border-blue-100 bg-[#eaf2fc]",

      color:
        "text-[#176ac8]",

      features: [
        "تداول السعر دون امتلاك السهم",
        "إمكانية فتح صفقات شراء وبيع",
        "التداول بالهامش حسب شروط العقد",
        "رسوم تمويل وتعديلات محتملة",
      ],
    },
  ];

  return (
    <VisualPanel
      title="طريقتان مختلفتان للتعامل مع الأسهم"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-2.5 sm:p-5 ${item.theme}`}
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12 ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div
                  className={`text-[11px] font-black leading-5 sm:text-lg ${item.color}`}
                >
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[9px] font-bold text-slate-500 sm:text-[11px]"
                >
                  {item.english}
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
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
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   SHAREHOLDER RIGHTS
========================================================= */

function ShareholderRights() {
  const items = [
    {
      title: "ملكية الأسهم",

      description:
        "حصة في الشركة وفق نوع الورقة المالية.",

      icon: <Landmark size={22} />,
    },

    {
      title: "توزيعات الأرباح",

      description:
        "الاستفادة من التوزيعات عند استحقاقها.",

      icon: <Coins size={22} />,
    },

    {
      title: "حقوق التصويت",

      description:
        "حسب فئة الأسهم وترتيبات الملكية.",

      icon: <Users size={22} />,
    },

    {
      title: "الاحتفاظ بالأسهم",

      description:
        "إمكانية الاحتفاظ بها دون هامش في الحساب النقدي.",

      icon: <Clock size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="ماذا تحصل عليه عند شراء الأسهم الحقيقية؟"
      icon={<BriefcaseBusiness size={22} />}
      footer="قد تختلف حقوق التصويت ونقل الأسهم وحفظها بحسب نوع السهم والوسيط واتفاقية الحفظ."
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   LONG AND SHORT POSITIONS
========================================================= */

function TradingDirections() {
  return (
    <VisualPanel
      title="صفقات الشراء والبيع في عقود الفروقات"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-emerald-100 bg-[#eaf8f3] p-3 sm:p-5">
          <div className="flex items-center gap-2 text-[#087c62]">
            <TrendingUp
              size={23}
              className="shrink-0"
            />

            <div className="text-[13px] font-black sm:text-[17px]">
              صفقة شراء
            </div>

            <span
              dir="ltr"
              className="mr-auto text-[10px] font-bold sm:text-xs"
            >
              BUY
            </span>
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
            تحقق الصفقة ربحاً إجمالياً إذا ارتفع
            سعر السهم، وتتعرض للخسارة إذا
            انخفض السعر.
          </div>

          <div className="mt-3 rounded-lg bg-white/80 p-2.5 text-center text-[12px] font-black text-[#087c62] sm:text-[15px]">
            ارتفاع السعر
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-[#fdf0f0] p-3 sm:p-5">
          <div className="flex items-center gap-2 text-[#b42336]">
            <TrendingDown
              size={23}
              className="shrink-0"
            />

            <div className="text-[13px] font-black sm:text-[17px]">
              صفقة بيع
            </div>

            <span
              dir="ltr"
              className="mr-auto text-[10px] font-bold sm:text-xs"
            >
              SELL
            </span>
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
            تحقق الصفقة ربحاً إجمالياً إذا انخفض
            سعر السهم، وتتعرض للخسارة إذا
            ارتفع السعر.
          </div>

          <div className="mt-3 rounded-lg bg-white/80 p-2.5 text-center text-[12px] font-black text-[#b42336] sm:text-[15px]">
            انخفاض السعر
          </div>
        </div>

      </div>
    </VisualPanel>
  );
}

/* =========================================================
   COMPARISON DATA
========================================================= */

const comparisonRows = [
  {
    feature: "ملكية السهم",
    stocks: "ملكية فعلية",
    cfds: "لا توجد ملكية",
  },
  {
    feature: "طبيعة المنتج",
    stocks: "ورقة مالية",
    cfds: "عقد مشتق",
  },
  {
    feature: "رأس المال",
    stocks: "قيمة الشراء كاملة",
    cfds: "هامش حسب العقد",
  },
  {
    feature: "الرافعة المالية",
    stocks: "بدون رافعة نقدياً",
    cfds: "متاحة حسب الشروط",
  },
  {
    feature: "توزيعات الأرباح",
    stocks: "عند الاستحقاق",
    cfds: "تعديلات نقدية",
  },
  {
    feature: "حقوق التصويت",
    stocks: "حسب نوع السهم",
    cfds: "غير متاحة",
  },
  {
    feature: "البيع على المكشوف",
    stocks: "بترتيبات خاصة",
    cfds: "حسب توفر العقد",
  },
  {
    feature: "رسوم التبييت",
    stocks: "لا توجد عادةً نقدياً",
    cfds: "قد تُطبق",
  },
  {
    feature: "الإغلاق الإجباري بالهامش",
    stocks: "لا ينطبق نقدياً",
    cfds: "ممكن",
  },
  {
    feature: "نقل الأسهم",
    stocks: "حسب شروط الحفظ",
    cfds: "غير ممكن كسهم",
  },
  {
    feature: "الاحتفاظ طويل الأجل",
    stocks: "ممكن",
    cfds: "حسب العقد والتكاليف",
  },
  {
    feature: "المخاطر",
    stocks: "السوق والشركة",
    cfds: "السوق والرافعة والتنفيذ",
  },
];

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

function ComparisonTable() {
  return (
    <VisualPanel
      title="مقارنة الأسهم الحقيقية وعقود الفروقات"
      icon={<Scale size={22} />}
      footer="تقارن هذه البيانات شراء الأسهم نقداً دون اقتراض بعقود الفروقات. وقد تختلف شروط حسابات الأسهم بالهامش."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse text-right">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-[10px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                وجه المقارنة
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#087c62] sm:px-4 sm:text-[13px]">
                الأسهم الحقيقية
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                عقود الفروقات
              </th>
            </tr>
          </thead>

          <tbody>
            {comparisonRows.map(
              (row, index) => (
                <tr
                  key={row.feature}
                  className={`border-t border-[#e2e8f0] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f6f8fa]"
                  }`}
                >
                  <td className="break-words px-2 py-2.5 text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px] sm:leading-6">
                    {row.feature}
                  </td>

                  <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                    {row.stocks}
                  </td>

                  <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                    {row.cfds}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PRACTICAL EXAMPLE
========================================================= */

function ExampleRow({
  label,
  value,
  color = "text-[#102747]",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-1.5 rounded-lg bg-white px-2 py-2.5 sm:px-3 sm:py-3">
      <span className="min-w-0 text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
        {label}
      </span>

      <span
        dir="ltr"
        className={`shrink-0 whitespace-nowrap text-[12px] font-black tabular-nums sm:text-[17px] ${color}`}
      >
        {value}
      </span>
    </div>
  );
}

function PracticalExample() {
  return (
    <VisualPanel
      title="مثال على شراء وتداول عشرة أسهم"
      icon={<Calculator size={22} />}
      footer="أسعار افتراضية لأغراض الشرح فقط. الحسابات قبل السبريد والعمولات والتمويل والضرائب. وقد تُغلق صفقة CFD إجبارياً قبل بلوغ بعض مستويات الخسارة."
    >
      <div className="mb-3 grid grid-cols-3 gap-1.5 sm:gap-3">
        {[
          {
            label: "سعر السهم",
            value: "$100",
          },
          {
            label: "عدد الأسهم",
            value: "10",
          },
          {
            label: "التعرض المالي",
            value: "$1,000",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce5ed] bg-white px-1 py-3 text-center sm:p-4"
          >
            <div className="text-[9px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-1.5 text-[17px] font-black text-[#176ac8] sm:text-[25px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="min-w-0 rounded-xl border border-emerald-100 bg-[#eaf8f3] p-2.5 sm:p-5">
          <div className="flex items-center gap-2 text-[#087c62]">
            <Landmark
              size={21}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[18px]">
              الأسهم الحقيقية
            </div>
          </div>

          <div className="my-3 text-center">
            <div className="text-[10px] font-bold text-slate-500 sm:text-xs">
              رأس المال المطلوب
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[26px] font-black text-[#087c62] sm:text-[36px]"
            >
              $1,000
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <ExampleRow
              label="عند سعر 105 دولار"
              value="+$50"
              color="text-emerald-700"
            />

            <ExampleRow
              label="عند سعر 95 دولار"
              value="-$50"
              color="text-red-700"
            />

            <ExampleRow
              label="نسبة التغير"
              value="±5%"
            />
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-blue-100 bg-[#eaf2fc] p-2.5 sm:p-5">
          <div className="flex items-center gap-2 text-[#176ac8]">
            <ChartCandlestick
              size={21}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[18px]">
              عقود الفروقات
            </div>
          </div>

          <div className="my-3 text-center">
            <div className="text-[10px] font-bold text-slate-500 sm:text-xs">
              الهامش عند رافعة 1:5
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[36px]"
            >
              $200
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <ExampleRow
              label="عند سعر 105 دولار"
              value="+$50"
              color="text-emerald-700"
            />

            <ExampleRow
              label="عند سعر 95 دولار"
              value="-$50"
              color="text-red-700"
            />

            <ExampleRow
              label="التغير مقابل الهامش"
              value="±25%"
            />
          </div>
        </div>

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-[#fff9e9] p-3">
        <Info
          size={18}
          className="mt-0.5 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[13px]">
          قيمة الربح أو الخسارة الإجمالية متساوية
          في المثال بسبب تساوي حجم التعرض
          المالي، لكن أثرها النسبي إلى المبلغ
          المستخدم لفتح الصفقة يختلف.
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

const costRows = [
  {
    name: "عمولة التداول",
    stocks: "حسب الوسيط",
    cfds: "حسب الحساب والعقد",
  },
  {
    name: "فرق سعر الشراء والبيع",
    stocks: "فرق أسعار السوق",
    cfds: "سبريد السوق والوسيط",
  },
  {
    name: "التمويل الليلي",
    stocks: "لا ينطبق عادةً نقدياً",
    cfds: "قد يُحتسب يومياً",
  },
  {
    name: "حفظ الأسهم",
    stocks: "رسوم محتملة",
    cfds: "لا توجد أسهم للحفظ",
  },
  {
    name: "تحويل العملات",
    stocks: "رسوم محتملة",
    cfds: "رسوم محتملة",
  },
  {
    name: "الإجراءات والضرائب",
    stocks: "حسب السوق والدولة",
    cfds: "حسب العقد والدولة",
  },
];

function TradingCostsTable() {
  return (
    <VisualPanel
      title="مقارنة تكاليف شراء الأسهم وتداول CFD"
      icon={<Wallet size={22} />}
      footer="لا يوجد هيكل رسوم موحد لجميع الوسطاء. راجع جدول الرسوم ومواصفات الأداة المالية قبل التداول."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-right text-[10px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                نوع التكلفة
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#087c62] sm:px-4 sm:text-[13px]">
                الأسهم الحقيقية
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                عقود الفروقات
              </th>
            </tr>
          </thead>

          <tbody>
            {costRows.map((row, index) => (
              <tr
                key={row.name}
                className={`border-t border-[#e2e8f0] ${
                  index % 2
                    ? "bg-[#f6f8fa]"
                    : "bg-white"
                }`}
              >
                <td className="px-2 py-2.5 text-right text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px]">
                  {row.name}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-medium leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px]">
                  {row.stocks}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-medium leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px]">
                  {row.cfds}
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
   RISK CARDS
========================================================= */

function RiskCards() {
  const risks = [
    {
      title: "مخاطر السوق",

      description:
        "انخفاض قيمة السهم نتيجة أداء الشركة أو ظروف الأسواق المالية.",

      icon: <TrendingDown size={22} />,

      type: "الأسهم وعقود الفروقات",
    },

    {
      title: "مخاطر الرافعة",

      description:
        "تضخم أثر تغير الأسعار مقارنة بالهامش المستخدم لفتح الصفقة.",

      icon: <BarChart3 size={22} />,

      type: "عقود الفروقات المرفوعة",
    },

    {
      title: "الإغلاق الإجباري",

      description:
        "إمكانية إغلاق الصفقات عند عدم كفاية الهامش وفق قواعد الحساب.",

      icon: <ShieldAlert size={22} />,

      type: "التداول بالهامش",
    },

    {
      title: "مخاطر الطرف المقابل",

      description:
        "التعرض لمخاطر عدم الوفاء بالتزامات العقد من جانب مقدم الخدمة.",

      icon: <Landmark size={22} />,

      type: "عقود الفروقات",
    },

    {
      title: "مخاطر السيولة",

      description:
        "صعوبة التنفيذ بالسعر المتوقع في ظروف ضعف السيولة والتقلبات.",

      icon: <ArrowLeftRight size={22} />,

      type: "الأسهم وعقود الفروقات",
    },

    {
      title: "مخاطر الحفظ والوسيط",

      description:
        "اختلاف حماية الأصول والأموال تبعاً للكيان القانوني والترخيص.",

      icon: <ShieldCheck size={22} />,

      type: "الأسهم وعقود الفروقات",
    },
  ];

  return (
    <VisualPanel
      title="أهم مخاطر تداول الأسهم وعقود الفروقات"
      icon={<ShieldAlert size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">
        {risks.map((risk) => (
          <div
            key={risk.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1ed] text-[#ba503a] sm:h-11 sm:w-11">
                {risk.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                {risk.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {risk.description}
            </div>

            <div className="mt-2 rounded-md bg-[#f1f5f9] px-2 py-1.5 text-center text-[9px] font-bold leading-4 text-slate-600 sm:text-[10px]">
              {risk.type}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PRODUCT IDENTIFICATION CHECKLIST
========================================================= */

function ProductChecklist() {
  const checks = [
    {
      title: "نوع الأداة المالية",

      description:
        "ابحث عن وصف Real Stock أو CFD في مواصفات المنتج.",

      icon: <Search size={21} />,
    },

    {
      title: "اتفاقية العميل",

      description:
        "تحقق من طبيعة حقوقك والتزامات الوسيط القانونية.",

      icon: <FileText size={21} />,
    },

    {
      title: "حفظ الأسهم",

      description:
        "تعرف على أمين الحفظ وترتيبات الملكية الفعلية.",

      icon: <Landmark size={21} />,
    },

    {
      title: "رسوم التمويل",

      description:
        "تحقق من رسوم التبييت والاقتراض ومتطلبات الهامش.",

      icon: <Wallet size={21} />,
    },

    {
      title: "حقوق المساهمين",

      description:
        "راجع استحقاق التوزيعات والتصويت ونقل الأسهم.",

      icon: <Users size={21} />,
    },

    {
      title: "ترخيص الشركة",

      description:
        "تأكد من صلاحية الترخيص لنوع الخدمة التي يقدمها الوسيط.",

      icon: <ShieldCheck size={21} />,
    },
  ];

  return (
    <VisualPanel
      title="ست نقاط للتحقق من نوع الأسهم قبل التداول"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">
        {checks.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf8f3] text-[#087c62] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BROKER LOGO
   NORMALIZED EXNESS & ULTIMA SIZES
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: StockBroker;
}) {
  const name = normalizeName(broker.name);
  const slug = normalizeName(broker.slug);

  const isExness =
    name === "exness" ||
    slug === "exness";

  const isUltima =
    name.includes("ultima") ||
    slug.includes("ultima");

  const isICMarkets =
    name.includes("icmarkets") ||
    slug.includes("icmarkets");

  const isPepperstone =
    name.includes("pepperstone") ||
    slug.includes("pepperstone");

  const logoSize = isExness
    ? "!h-[46px] !w-[135px] sm:!h-[58px] sm:!w-[146px]"

    : isUltima
      ? "!h-[65px] !w-[90px] sm:!h-[78px] sm:!w-[100px]"

      : "!h-[65px] !w-[155px] sm:!h-[85px] sm:!w-[195px]";

  const mobileScale = isExness
    ? "scale-[1.75]"

    : isICMarkets || isPepperstone
      ? "scale-[1.8]"

      : isUltima
        ? "scale-100"

        : "scale-[1.2]";

  return (
    <Link
      href={`/brokers/${broker.slug}`}
      aria-label={`تقييم شركة ${broker.name}`}
      className="!flex h-[82px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:h-[96px] sm:overflow-visible"
    >
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`شعار ${broker.name}`}
          loading="lazy"
          className={`!m-0 !block !max-w-full !max-h-full !rounded-none object-contain ${logoSize} ${mobileScale} sm:scale-100`}
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[16px] font-black text-[#102747]"
        >
          {broker.name}
        </span>
      )}
    </Link>
  );
}

/* =========================================================
   DYNAMIC BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: StockBroker[];
}) {
  return (
    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="bg-gradient-to-l from-[#102747] to-[#264662] px-4 py-5 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <ChartCandlestick
            size={25}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[23px]">
            شركات تداول الأسهم
          </div>
        </div>

        <div className="mt-1.5 text-[11px] leading-6 text-slate-200 sm:text-[13px]">
          قارن نوع الأسهم المتاحة والرسوم
          والمنصات ومواصفات العقود.
        </div>
      </div>

      {brokers.length > 0 ? (
        <div
          className={`grid grid-cols-1 items-stretch gap-2.5 p-2.5 sm:p-4 ${
            brokers.length === 3

              ? "md:grid-cols-3"

              : brokers.length === 2

                ? "md:grid-cols-2"

                : ""
          }`}
        >
          {brokers.map((broker) => (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 shadow-sm sm:p-4"
            >
              {/* LOGO AND RATING */}

              <div className="grid grid-cols-[minmax(0,1fr)_84px] items-center gap-2 md:grid-cols-1 md:gap-3">
                <BrokerLogo broker={broker} />

                <div className="flex min-h-[57px] flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#eaf2fc] px-2 py-2 sm:min-h-[60px]">
                  <div
                    dir="ltr"
                    className="flex items-center gap-1 text-[22px] font-black leading-none text-[#176ac8]"
                  >
                    {broker.rating > 0
                      ? broker.rating.toFixed(2)
                      : "—"}

                    {broker.rating > 0 && (
                      <Star
                        size={14}
                        className="fill-amber-500 text-amber-500"
                      />
                    )}
                  </div>

                  <div className="mt-1 text-[9px] font-bold text-slate-500">
                    {broker.rating > 0
                      ? "من 5"
                      : "التقييم"}
                  </div>
                </div>
              </div>

              {/* BROKER NAME */}

              <div
                dir="ltr"
                className="mt-2 text-center text-[14px] font-black text-[#102747] sm:mt-3 sm:text-[16px]"
              >
                {broker.name}
              </div>

              {/* PRODUCT LABEL */}

              <div className="mt-2 rounded-lg bg-[#f0f5fa] px-2 py-2 text-center text-[11px] font-black leading-5 text-[#176ac8] sm:text-[12px]">
                {broker.productType}
              </div>

              <div className="hidden flex-1 py-3 text-center text-[12px] leading-6 text-slate-600 md:block">
                {broker.description}
              </div>

              {/* ACTION BUTTONS */}

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 md:grid-cols-1">

                {isValidAccountUrl(
                  broker.accountUrl
                ) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[40px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] text-slate-500">
                    الرابط غير متاح
                  </span>
                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[40px] min-w-0 items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
                >
                  تقييم الشركة
                </Link>

              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div className="px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
        <Link
          href={LINKS.stocks}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[14px]"
        >
          عرض جميع شركات تداول الأسهم

          <ArrowLeft
            size={17}
            className="shrink-0"
          />
        </Link>
      </div>

      <div className="border-t border-[#dce5ed] bg-[#f7f9fb] px-3 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        الشركات المعروضة مأخوذة من قاعدة بيانات
        بروكر العرب حسب توفر تداول الأسهم
        والتقييم. لا يعني عرض الشركة أنها توفر
        شراء الأسهم الحقيقية. تختلف المنتجات
        وشروط التداول حسب الدولة والكيان القانوني.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        ينطوي تداول عقود الفروقات على مخاطر مرتفعة.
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
        "كيفية تداول مؤشر S&P 500",

      href: LINKS.sp500,
    },

    {
      title:
        "تداول مؤشر ناسداك – الطرق والتكاليف",

      href: LINKS.nasdaq,
    },

    {
      title:
        "مخاطر التداول بالرافعة المالية العالية",

      href: LINKS.leverage,
    },

    {
      title:
        "كيف تحمي شركات التداول أموال العملاء؟",

      href: LINKS.clientFunds,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {articles.map((article) => (
        <Link
          key={article.href}
          href={article.href}
          className="!flex items-center gap-2.5 rounded-lg border border-[#dce5ed] bg-[#f5f8fc] px-3 py-3 !no-underline transition hover:border-blue-200 hover:bg-blue-50"
        >
          <FileText
            size={18}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
            {article.title}
          </span>

          <ArrowLeft
            size={15}
            className="shrink-0 text-[#176ac8]"
          />
        </Link>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-4 space-y-2">
      {sources.map((source) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center gap-2 rounded-lg border border-[#dce5ed] bg-[#f5f8fc] px-3 py-2.5 !no-underline transition hover:bg-blue-50"
        >
          <FileText
            size={17}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] sm:text-[12px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-500"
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

export default async function StocksVsCFDsPage() {
  const brokers = await getStockBrokers();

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
            يكمن{" "}
            <Strong>
              الفرق بين شراء الأسهم الحقيقية
              وعقود الفروقات
            </Strong>{" "}
            في أن شراء السهم يمنح المستثمر حصة
            ملكية في الشركة، بينما يتيح عقد
            الفروقات التداول على تغير سعر السهم
            دون امتلاكه فعلياً.
          </Paragraph>

          <Paragraph>
            فقد تظهر أسهم شركات مثل Apple
            وMicrosoft وTesla في منصات
            الاستثمار ومنصات الفوركس، ولكن
            ظهور السهم نفسه لا يعني أن طبيعة
            المنتج المالي أو حقوق المتداول
            متطابقة في جميع المنصات.
          </Paragraph>

          <Paragraph>
            يوضح هذا الدليل الفروق بين الأسهم
            الحقيقية وعقود الفروقات من حيث
            الملكية وتوزيعات الأرباح والرافعة
            المالية والرسوم والمخاطر، مع مثال
            عملي لحساب نتائج الصفقة في الحالتين،
            وكيفية التحقق من نوع الأسهم التي
            توفرها شركة التداول.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1
          MAIN DIFFERENCE
      ===================================================== */}

      <ArticleSection
        id="main-difference"
        title="ما الفرق بين شراء الأسهم وتداول عقود الفروقات؟"
      >
        <Paragraph>
          عند شراء سهم حقيقي، يشتري المستثمر
          ورقة مالية تمثل جزءاً من ملكية شركة
          مدرجة في البورصة. وتتغير قيمة هذا
          الاستثمار مع تغير سعر السهم وأداء
          الشركة وظروف السوق.
        </Paragraph>

        <Paragraph>
          أما عقد الفروقات، أو Contract for
          Difference واختصاره CFD، فهو عقد
          مالي يستمد قيمته من سعر أصل آخر.
          وفي حالة عقود الفروقات على الأسهم،
          يكون سعر سهم الشركة هو الأصل
          المرجعي للعقد.
        </Paragraph>

        <MainDifferenceCards />

        <Paragraph>
          على سبيل المثال، إذا اشترى شخص
          أسهماً حقيقية في شركة Apple، فإنه
          يحصل على حقوق مرتبطة بملكية الأسهم
          وفق شروط الحفظ ونوع السهم. أما إذا
          اشترى عقد فروقات على سهم Apple،
          فإن حسابه يتأثر بحركة سعر السهم،
          لكنه لا يصبح مساهماً في الشركة
          نتيجة فتح العقد.
        </Paragraph>

        <Note title="السهم نفسه ولكن المنتج المالي مختلف">
          قد يتابع المستثمر ومتداول عقود
          الفروقات الرسم البياني نفسه والسعر
          المرجعي نفسه، إلا أن الحقوق القانونية
          والرسوم والمخاطر تختلف باختلاف
          المنتج المالي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          REAL STOCK OWNERSHIP
      ===================================================== */}

      <ArticleSection
        id="real-stocks"
        title="كيف يعمل شراء الأسهم الحقيقية؟"
      >
        <Paragraph>
          السهم الحقيقي هو ورقة مالية تمثل
          حصة في رأس مال شركة. وعندما يشتري
          المستثمر أسهماً من خلال حساب نقدي،
          فإنه يدفع قيمة الأسهم المشتراة
          بالكامل، بالإضافة إلى الرسوم
          المطبقة إن وجدت.
        </Paragraph>

        <Paragraph>
          إذا ارتفع سعر السهم بعد الشراء،
          ترتفع القيمة السوقية للاستثمار.
          وإذا انخفض السعر، تنخفض قيمة
          الأسهم التي يحتفظ بها المستثمر.
          ولا يتحقق ربح أو خسارة البيع
          فعلياً إلا عند تنفيذ عملية البيع.
        </Paragraph>

        <ShareholderRights />

        <SubHeading>
          هل تُسجل الأسهم باسم المستثمر؟
        </SubHeading>

        <Paragraph>
          تعتمد طريقة تسجيل الأسهم على السوق
          والوسيط ونظام حفظ الأوراق المالية.
          فقد تُسجل الأسهم مباشرة باسم
          المستثمر، أو يحتفظ بها أمين حفظ
          باسم وسيط أو جهة مرشحة لمصلحة
          مالكها المستفيد.
        </Paragraph>

        <Paragraph>
          لا يعني وجود جهة حفظ وسيطة أن
          المنتج أصبح عقد فروقات، لكن من
          المهم التحقق من حقوق المستثمر في
          الأصول وإجراءات نقلها وكيفية
          التعامل معها عند تعثر الوسيط.
        </Paragraph>

        <SubHeading>
          هل جميع الأسهم توزع أرباحاً؟
        </SubHeading>

        <Paragraph>
          لا تلتزم جميع الشركات بتوزيع
          الأرباح النقدية. فقد تختار بعض
          الشركات إعادة استثمار أرباحها
          لتمويل النمو، بينما توزع شركات
          أخرى جزءاً من الأرباح على
          المساهمين المستحقين.
        </Paragraph>

        <Paragraph>
          تختلف الحقوق أيضاً بين الأسهم
          العادية والممتازة والأسهم الجزئية،
          لذلك لا ينبغي افتراض أن جميع
          المنتجات تمنح حقوق التصويت
          أو النقل نفسها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          STOCK CFDs
      ===================================================== */}

      <ArticleSection
        id="stock-cfds"
        title="كيف تعمل عقود الفروقات على الأسهم؟"
      >
        <Paragraph>
          يعتمد تداول عقود الفروقات على
          الفرق بين سعر فتح الصفقة وسعر
          إغلاقها. ويتحدد الربح أو الخسارة
          بناءً على اتجاه الصفقة وحجم العقد
          وتغير السعر، بعد احتساب الرسوم
          والتكاليف ذات الصلة.
        </Paragraph>

        <Paragraph>
          يتيح هذا النوع من التداول إمكانية
          فتح مراكز شراء للاستفادة المحتملة
          من ارتفاع الأسعار، أو مراكز بيع
          للاستفادة المحتملة من انخفاضها،
          دون الحاجة إلى امتلاك الأسهم نفسها.
        </Paragraph>

        <TradingDirections />

        <SubHeading>
          ما دور الرافعة المالية في تداول الأسهم؟
        </SubHeading>

        <Paragraph>
          تسمح الرافعة المالية في بعض حسابات
          عقود الفروقات بفتح صفقة أكبر من
          المبلغ المستخدم كهامش. فعند استخدام
          رافعة مالية بنسبة 1:5، يكون الهامش
          الأولي النظري 20% من قيمة التعرض
          المالي للصفقة.
        </Paragraph>

        <Paragraph>
          لا تعني الرافعة المالية أن المخاطر
          تنخفض بسبب انخفاض المبلغ المطلوب
          للفتح. بل تتأثر قيمة الحساب
          بحركة الصفقة الكاملة، وهو ما قد
          يؤدي إلى خسارة الهامش أو جزء
          أكبر من أموال الحساب.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف بصورة أوسع على هذه
          العلاقة من خلال دليل{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية
            العالية
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          ماذا يحدث عند توزيع أرباح السهم؟
        </SubHeading>

        <Paragraph>
          لا يحصل أصحاب عقود الفروقات على
          توزيعات الأرباح بصفتهم مساهمين،
          ولكن قد تُطبق تعديلات نقدية على
          العقود المفتوحة عند تاريخ الاستبعاد
          من التوزيع، مثل إضافة مبلغ إلى
          صفقة الشراء أو خصمه من صفقة البيع.
          وتختلف قيمة التعديل وشروطه
          حسب الوسيط والعقد.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          COMPARISON
      ===================================================== */}

      <ArticleSection
        id="comparison"
        title="جدول مقارنة الأسهم الحقيقية وعقود الفروقات"
      >
        <Paragraph>
          لا تقتصر المقارنة بين شراء الأسهم
          وتداول عقود الفروقات على حجم رأس
          المال المطلوب، بل تشمل ملكية الأصل
          وحقوق المستثمر والتمويل وآلية
          تنفيذ الصفقات وإغلاقها.
        </Paragraph>

        <ComparisonTable />

        <SubHeading>
          هل يمكن أن يوفر الوسيط النوعين معاً؟
        </SubHeading>

        <Paragraph>
          نعم، توجد منصات مالية توفر شراء
          الأسهم الحقيقية إلى جانب عقود
          الفروقات، بينما تقتصر خدمات كثير
          من شركات الفوركس على تداول المشتقات
          المالية.
        </Paragraph>

        <Paragraph>
          وقد تختلف المنتجات بين الكيانات
          القانونية التابعة للعلامة التجارية
          نفسها. لذلك لا يكفي معرفة اسم
          الشركة، بل يجب التأكد من نوع
          الحساب والخدمة المقدمة في بلد
          إقامة العميل.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          PRACTICAL EXAMPLE
      ===================================================== */}

      <ArticleSection
        id="practical-example"
        title="مثال عملي على الفرق في الأرباح والخسائر"
      >
        <Paragraph>
          لفهم تأثير الرافعة المالية بطريقة
          مبسطة، نفترض أن سعر سهم إحدى
          الشركات يبلغ 100 دولار، وأن
          المستثمر والمتداول يريدان التعرض
          لحركة عشرة أسهم، أي بقيمة إجمالية
          قدرها 1,000 دولار.
        </Paragraph>

        <Paragraph>
          يحتاج مشتري الأسهم الحقيقية في
          الحساب النقدي إلى 1,000 دولار
          قبل الرسوم. وفي المقابل، يحتاج
          متداول عقد فروقات برافعة 1:5
          إلى هامش أولي افتراضي يبلغ
          200 دولار للصفقة نفسها.
        </Paragraph>

        <PracticalExample />

        <SubHeading>
          كيف يتم حساب الربح أو الخسارة؟
        </SubHeading>

        <div className="!my-4 rounded-xl border border-blue-100 bg-[#edf4fb] p-3 text-center sm:p-5">
          <div className="text-[12px] font-bold text-[#102747] sm:text-sm">
            معادلة الربح أو الخسارة الإجمالية
            لصفقة الشراء
          </div>

          <div className="mt-2 text-[12px] font-black leading-7 text-[#176ac8] sm:text-[17px]">
            فرق السعر × عدد الأسهم أو الوحدات المكافئة
          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-white px-2 py-3 font-mono text-[16px] font-bold text-[#102747] sm:text-[22px]"
          >
            ($105 - $100) × 10 = $50
          </div>
        </div>

        <Paragraph>
          في هذا المثال، يتساوى الربح أو
          الخسارة الإجمالية لأن حجم التعرض
          المالي متساوٍ. لكن النتيجة تمثل
          5% من قيمة شراء الأسهم الحقيقية،
          مقابل 25% من الهامش الأولي
          المستخدم في عقد الفروقات، قبل
          احتساب التكاليف.
        </Paragraph>

        <Note title="الهامش ليس الحد الأقصى للخسارة">
          مبلغ 200 دولار في المثال هو
          الهامش الأولي لفتح الصفقة، وليس
          بالضرورة الحد الأقصى للخسارة.
          تتأثر إمكانية استمرار الصفقة
          وقيمة الخسارة بأموال الحساب
          ومتطلبات الهامش وسياسات الإغلاق
          الإجباري.
        </Note>

        <Paragraph>
          اقرأ أيضاً{" "}
          <InternalLink href={LINKS.margin}>
            الفرق بين الرصيد والهامش المتاح
            في الفوركس
          </InternalLink>{" "}
          لفهم كيفية انعكاس الأرباح والخسائر
          العائمة على الحساب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="الفرق في الرسوم وتكاليف تداول الأسهم"
      >
        <Paragraph>
          تختلف تكلفة شراء الأسهم الحقيقية
          عن تكلفة تداول عقود الفروقات، وقد
          يكون اختلاف الرسوم عاملاً مؤثراً
          في النتيجة النهائية للصفقة، خصوصاً
          عند الاحتفاظ بها لفترات طويلة.
        </Paragraph>

        <TradingCostsTable />

        <SubHeading>
          عمولات التداول والسبريد
        </SubHeading>

        <Paragraph>
          قد تفرض شركات الوساطة عمولة على
          شراء الأسهم الحقيقية وبيعها، سواء
          على شكل مبلغ ثابت أو نسبة من
          قيمة العملية. كما توجد منصات
          توفر بعض عمليات الشراء دون عمولة
          مباشرة مع احتمال تطبيق رسوم أخرى.
        </Paragraph>

        <Paragraph>
          أما عقود الفروقات فقد تعتمد تكلفتها
          على فرق سعر الشراء والبيع (السبريد)
          أو العمولة أو كليهما، وفق نوع
          الحساب ومواصفات العقد.
        </Paragraph>

        <Paragraph>
          لمعرفة كيفية اختلاف هذه التكلفة،
          يمكن مراجعة شرح{" "}
          <InternalLink href={LINKS.fixedVariableSpread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          رسوم الاحتفاظ بالصفقات لليوم التالي
        </SubHeading>

        <Paragraph>
          لا يتحمل مشتري الأسهم الحقيقية
          نقداً عادةً رسوم تمويل يومية
          بسبب الاحتفاظ بالسهم، لكن قد
          توجد رسوم حفظ أو خدمات أخرى.
          أما شراء الأسهم بالاقتراض فيمكن
          أن يترتب عليه تمويل.
        </Paragraph>

        <Paragraph>
          وفي عقود الفروقات، قد يحتسب
          الوسيط رسوم تمويل على المراكز
          المفتوحة بعد وقت محدد من اليوم،
          وفق قيمة الصفقة ومعدل التمويل
          واتجاهها.
        </Paragraph>

        <Paragraph>
          وتختلف آلية التمويل بين الأدوات
          المالية. ويمكن الرجوع إلى دليل{" "}
          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>{" "}
          لفهم المفهوم العام لرسوم الاحتفاظ
          بالمراكز المالية.
        </Paragraph>

        <Note title="التداول دون عمولة لا يعني انعدام التكاليف">
          قد تشمل التكلفة الإجمالية السبريد
          وتحويل العملات ورسوم الحفظ والتمويل
          والضرائب أو رسوم الخدمات الأخرى،
          حتى عندما لا توجد عمولة تداول مباشرة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          RISK COMPARISON
      ===================================================== */}

      <ArticleSection
        id="risks"
        title="أيهما أكثر خطورة: الأسهم أم عقود الفروقات؟"
      >
        <Paragraph>
          ينطوي شراء الأسهم الحقيقية وتداول
          عقود الفروقات على مخاطر مالية،
          لكن عقود الفروقات المرفوعة تضيف
          مخاطر تتعلق بالهامش والرافعة
          المالية والإغلاق الإجباري والعلاقة
          التعاقدية مع مقدم الخدمة.
        </Paragraph>

        <RiskCards />

        <SubHeading>
          هل يمكن خسارة كامل مبلغ الاستثمار في الأسهم؟
        </SubHeading>

        <Paragraph>
          نعم، فقد تتعرض الشركة لخسائر
          كبيرة أو الإفلاس، مما قد يؤدي
          إلى انخفاض قيمة أسهمها بشدة
          أو فقدان قيمتها. وفي شراء
          الأسهم النقدية دون اقتراض،
          تكون خسارة قيمة السهم محدودة
          عادةً بالمبلغ المستثمر فيه،
          قبل التكاليف والالتزامات الأخرى.
        </Paragraph>

        <SubHeading>
          هل يمكن خسارة أكثر من الهامش في CFD؟
        </SubHeading>

        <Paragraph>
          قد تتجاوز خسائر عقود الفروقات
          الهامش الأولي للصفقة، لأنها
          تُحسب على أساس حجم العقد والتعرض
          المالي الكامل، وليس على أساس
          الهامش وحده.
        </Paragraph>

        <Paragraph>
          وقد تحد الحماية من الرصيد السالب
          من خسائر عملاء التجزئة إلى الأموال
          الموجودة في حساب عقود الفروقات
          في بعض الأنظمة التنظيمية. لكنها
          ليست حماية موحدة تشمل جميع
          الوسطاء والدول وفئات العملاء.
        </Paragraph>

        <Paragraph>
          لمعرفة المزيد عن حماية الأصول
          والأموال، راجع مقال{" "}
          <InternalLink href={LINKS.clientFunds}>
            كيف تحمي شركات التداول أموال العملاء؟
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          REAL STOCK OR CFD?
      ===================================================== */}

      <ArticleSection
        id="identify-product"
        title="كيف تعرف إذا كنت تشتري سهماً حقيقياً أم CFD؟"
      >
        <Paragraph>
          تعرض منصات التداول عادةً أسماء
          الشركات ورموز الأسهم مثل AAPL
          وMSFT وTSLA. ولكن استخدام الرمز
          نفسه في أكثر من منصة لا يعني
          أن المنتج المالي الذي تشتريه
          متطابق في جميع الحالات.
        </Paragraph>

        <ProductChecklist />

        <SubHeading>
          هل التداول برافعة 1:1 يعني امتلاك السهم؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. فقد توفر منصة
          التداول عقد فروقات دون رافعة
          مالية، بحيث يساوي المبلغ المطلوب
          لفتح الصفقة قيمة التعرض المالي
          بالكامل، ومع ذلك لا تحصل على
          ملكية السهم.
        </Paragraph>

        <SubHeading>
          هل الأسهم الموجودة في MT4 وMT5 حقيقية؟
        </SubHeading>

        <Paragraph>
          توفر كثير من شركات الفوركس
          إمكانية تداول الأسهم عبر منصتي
          MetaTrader 4 وMetaTrader 5
          باستخدام عقود الفروقات.
        </Paragraph>

        <Paragraph>
          ومع ذلك، يدعم MetaTrader 5
          التكامل مع أنواع مختلفة من الأسواق
          وأنظمة التداول. لذلك لا يمكن
          تحديد طبيعة ملكية السهم من
          اسم المنصة وحده.
        </Paragraph>

        <Paragraph>
          يجب أن يوضح الوسيط نوع الأداة
          المالية ضمن مواصفات العقد
          واتفاقيات العميل. كما ينبغي
          التحقق من الترخيص والكيان القانوني
          باستخدام{" "}
          <InternalLink href={LINKS.verifyLicense}>
            دليل التحقق من ترخيص شركة التداول
          </InternalLink>
          .
        </Paragraph>

        <Note title="سؤال مهم قبل فتح الحساب">
          اسأل شركة التداول بوضوح: هل
          يؤدي أمر الشراء إلى امتلاك سهم
          حقيقي محفوظ لحسابي، أم إلى فتح
          عقد فروقات على سعر السهم؟
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          STOCK BROKERS
      ===================================================== */}

      <ArticleSection
        id="stock-brokers"
        title="شركات تداول الأسهم الحقيقية وعقود الفروقات"
      >
        <Paragraph>
          توفر شركات التداول طرقاً مختلفة
          للوصول إلى الأسهم الأمريكية
          والأوروبية والعالمية. وقد تشمل
          هذه الطرق شراء الأسهم الحقيقية،
          أو تداول عقود الفروقات على الأسهم،
          أو توفير النوعين بحسب الكيان
          القانوني والحساب.
        </Paragraph>

        <Paragraph>
          يعرض قسم{" "}
          <InternalLink href={LINKS.stocks}>
            أفضل شركات تداول الأسهم
          </InternalLink>{" "}
          في بروكر العرب شركات الوساطة
          التي تدعم تداول الأسهم، مع
          معلومات عن التراخيص والمنصات
          والتقييمات والحسابات المتاحة.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <SubHeading>
          ما المعايير المهمة عند مقارنة شركات تداول الأسهم؟
        </SubHeading>

        <Paragraph>
          من أهم المعايير نوع الأسهم المتاحة،
          وترخيص الوسيط، وهيكل الرسوم،
          والأسواق التي يمكن الوصول إليها،
          وآلية حفظ الأصول أو تنفيذ العقود،
          بالإضافة إلى متطلبات الهامش
          وإجراءات السحب والإيداع.
        </Paragraph>

        <Paragraph>
          وإذا كنت تتابع الأسهم الأمريكية،
          فمن المهم أيضاً التمييز بين
          تداول أسهم الشركات الفردية
          وتداول مؤشرات الأسهم التي تتبع
          أداء مجموعة من الشركات.
        </Paragraph>

        <SubHeading>
          مقالات ذات صلة بتداول الأسهم والمؤشرات
        </SubHeading>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول الأسهم وعقود الفروقات"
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

        <SubHeading>
          الخلاصة
        </SubHeading>

        <Paragraph>
          يعتمد الفرق الأساسي بين الأسهم
          الحقيقية وعقود الفروقات على
          طبيعة الملكية. فشراء الأسهم
          يمنح المستثمر حصة فعلية في
          الشركة وفق ترتيبات الحفظ، بينما
          يرتبط عقد الفروقات بالتغير
          في سعر السهم دون نقل ملكيته.
        </Paragraph>

        <Paragraph>
          كما تختلف الطريقتان في تكاليف
          الاحتفاظ بالصفقات وحقوق المساهمين
          والرافعة المالية والمخاطر. ولهذا
          فإن فهم طبيعة المنتج المالي
          يمثل خطوة أساسية قبل استخدام أي
          منصة لتداول الأسهم.
        </Paragraph>

        <SubHeading>
          المراجع التعليمية
        </SubHeading>

        <ArticleSources />

        <Note title="تنبيه بشأن مخاطر التداول">
          يقدم بروكر العرب معلومات تعليمية
          ومقارنات بين شركات التداول، ولا
          يقدم توصيات استثمارية شخصية.
          ينطوي الاستثمار في الأسهم على
          مخاطر خسارة رأس المال، بينما
          تضيف عقود الفروقات مخاطر مرتبطة
          بالرافعة المالية والهامش والتنفيذ.
          تختلف المنتجات والحماية التنظيمية
          وفق بلد الإقامة والكيان القانوني.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}