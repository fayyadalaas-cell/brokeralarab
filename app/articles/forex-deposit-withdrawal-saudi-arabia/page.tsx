import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Landmark,
  Wallet,
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Clock3,
  CircleDollarSign,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Globe2,
  FileText,
  LockKeyhole,
  BookOpen,
  Info,
  Building2,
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
   FOREX DEPOSIT AND WITHDRAWAL IN SAUDI ARABIA
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-deposit-withdrawal-saudi-arabia";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title: "طرق الإيداع والسحب لدى شركات التداول في السعودية",

  seoTitle: "طرق الإيداع والسحب لدى شركات التداول في السعودية",

  shortTitle: "الإيداع والسحب لدى شركات التداول في السعودية",

  titleMain: "طرق الإيداع والسحب",

  titleHighlight: "لدى شركات التداول في السعودية",

  description:
    "تعرف على طرق الإيداع والسحب لدى شركات الفوركس في السعودية، والتحويل البنكي ومدى والبطاقات وApple Pay، وقارن الرسوم وسرعة السحب وتكاليف تحويل الريال السعودي.",

  subcategory: CATEGORY,

  articleType: "دليل المدفوعات والتداول في السعودية",

  breadcrumb: "الإيداع والسحب في السعودية",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-17",

  modified: "2026-12-17",

  heroAlt:
    "طرق الإيداع والسحب لدى شركات تداول الفوركس في السعودية باستخدام البطاقات المصرفية والتحويلات البنكية والريال السعودي",

  heroCaption:
    "تختلف وسائل تمويل حسابات التداول وسحب الأموال في السعودية بحسب الوسيط والبنك والكيان القانوني والعملة المستخدمة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  saudiBrokers:
    "/best-brokers/saudi-arabia",

  openAccount:
    "/articles/open-forex-account-saudi-arabia",

  goldTrading:
    "/articles/gold-trading-in-saudi-arabia",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  detectScams:
    "/articles/how-to-detect-scam-brokers",

  complaints:
    "/articles/how-to-file-forex-broker-complaint",

  recoverMoney:
    "/articles/how-to-recover-money-from-forex-scams",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  brokers: "/brokers",

  licenses: "/licenses",

  compareAccounts: "/compare-accounts",
};

const SOURCES = {
  sama:
    "https://www.sama.gov.sa/ar-sa/MediaCenter/News/Pages/news-557.aspx",

  cma: "https://cma.org.sa/",

  exness:
    "https://get.exness.help/hc/en-us/articles/10888943315228-Payment-method-information",

  xs:
    "https://www.xs.com/en/accounts/funding-methods/",

  xsWithdrawals:
    "https://www.xs.com/en/accounts/funding-methods/withdrawals/",

  equiti:
    "https://www.equiti.com/uae-en/deposits-withdrawals/",

  ultima:
    "https://www.ultimamarkets.com/pdf/UM_AML_POLICY.pdf",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",
    nameEn: "Exness",
    aliases: ["exness"],

    description:
      "تعرض الشركة وسائل الدفع المتاحة والرسوم والحدود ومدة المعالجة داخل المنطقة الشخصية بحسب دولة تسجيل الحساب.",

    methods: "حسب المنطقة الشخصية",

    minimum: "حسب الحساب ووسيلة الدفع",

    fees: "حسب وسيلة الدفع",

    withdrawal: "حسب الطريقة المتاحة",

    source: SOURCES.exness,
  },
  {
    name: "إكس إس",
    nameEn: "XS",
    aliases: ["xs", "xs-com", "xs.com"],

    description:
      "تنشر الشركة جداول لوسائل التمويل تشمل التحويلات المصرفية والبطاقات وبعض المحافظ الإلكترونية.",

    methods: "بطاقات، بنوك، محافظ*",

    minimum: "يختلف حسب الطريقة",

    fees: "لا رسوم داخلية عادةً*",

    withdrawal: "حسب جدول الوسيلة",

    source: SOURCES.xs,
  },
  {
    name: "إيكويتي",
    nameEn: "Equiti",
    aliases: ["equiti", "equiti-group"],

    description:
      "تعرض المجموعة خيارات دفع مصرفية ورقمية، وتختلف التفاصيل والعملة المتاحة باختلاف الكيان القانوني.",

    methods: "بطاقات، بنوك، دفع رقمي*",

    minimum: "حسب الحساب والطريقة",

    fees: "حسب الكيان والطريقة",

    withdrawal: "حسب مزود الدفع",

    source: SOURCES.equiti,
  },
  {
    name: "ألتيما ماركتس",
    nameEn: "Ultima Markets",
    aliases: ["ultima-markets", "ultimamarkets", "ultima"],

    description:
      "توضح سياسات الشركة أهمية تطابق اسم صاحب حساب التداول مع اسم صاحب وسيلة الدفع المستخدمة.",

    methods: "خيارات مصرفية وإلكترونية*",

    minimum: "حسب الحساب والطريقة",

    fees: "تحقق من منطقة العميل",

    withdrawal: "حسب طريقة الدفع",

    source: SOURCES.ultima,
  },
];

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
  description: string;
  methods: string;
  minimum: string;
  fees: string;
  withdrawal: string;
  source: string;
};

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function hasValidReferral(broker: PreparedBroker) {
  if (!broker.slug || !broker.real_account_url?.trim()) {
    return false;
  }

  try {
    const url = new URL(broker.real_account_url);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

async function getSelectedBrokers(): Promise<PreparedBroker[]> {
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
        "Saudi funding article: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers = (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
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
            nameEn === normalizeName(item.nameEn) ||
            name === normalizeName(item.nameEn)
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
        description: item.description,
        methods: item.methods,
        minimum: item.minimum,
        fees: item.fees,
        withdrawal: item.withdrawal,
        source: item.source,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Saudi funding article: broker data error",
      error
    );

    return [];
  }
}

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
    "التداول في السعودية",
    "الإيداع والسحب",
    "شركات الفوركس",
    "الريال السعودي",
    "التحويل البنكي",
    "طرق الدفع",
  ],

  keywords: [
    "طرق الإيداع والسحب لدى شركات التداول في السعودية",
    "طرق الإيداع والسحب في الفوركس السعودية",
    "شركات تداول تدعم مدى",
    "شركات تداول تدعم Apple Pay",
    "الإيداع في شركات التداول بالريال السعودي",
    "سحب أرباح الفوركس في السعودية",
    "سحب الأموال إلى حساب بنكي سعودي",
    "التحويل البنكي لشركات التداول",
    "رسوم الإيداع والسحب في الفوركس",
    "أفضل طرق الإيداع في السعودية",
    "الحد الأدنى للسحب من شركات التداول",
    "سرعة السحب من شركات الفوركس",
    "مدة سحب الأموال من شركات التداول",
    "رفض الإيداع في شركات التداول",
    "أسباب تأخر سحب الأرباح",
    "إيداع وسحب إكسنس السعودية",
    "إيداع وسحب XS السعودية",
    "إيداع وسحب إيكويتي",
    "إيداع وسحب Ultima Markets",
    "تحويل الريال السعودي إلى الدولار للتداول",
    "Forex Deposit Saudi Arabia",
    "Forex Withdrawal Saudi Arabia",
  ],

  about: [
    {
      "@type": "Thing",
      name: "الإيداع والسحب لدى شركات الفوركس",
    },
    {
      "@type": "Thing",
      name: "التداول في المملكة العربية السعودية",
    },
    {
      "@type": "Thing",
      name: "الريال السعودي",
    },
    {
      "@type": "Thing",
      name: "التحويلات البنكية",
    },
    {
      "@type": "Thing",
      name: "المدفوعات الإلكترونية",
    },
  ],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "saudi-forex-payment-methods",
    label: "طرق الإيداع والسحب في السعودية",
  },
  {
    id: "saudi-bank-transfers",
    label: "الإيداع والسحب عبر البنوك السعودية",
  },
  {
    id: "mada-visa-mastercard-apple-pay",
    label: "مدى والبطاقات وApple Pay",
  },
  {
    id: "electronic-wallets",
    label: "المحافظ الإلكترونية وطرق الدفع البديلة",
  },
  {
    id: "payment-method-comparison",
    label: "مقارنة سرعة ورسوم وسائل الدفع",
  },
  {
    id: "saudi-riyal-currency-conversion",
    label: "الإيداع بالريال وتحويل العملات",
  },
  {
    id: "broker-funding-comparison",
    label: "مقارنة شركات التداول في الإيداع والسحب",
  },
  {
    id: "deposit-withdrawal-problems",
    label: "أسباب رفض الإيداع وتأخر السحب",
  },
  {
    id: "protect-trading-funds",
    label: "كيف تحمي أموالك عند الإيداع والسحب؟",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   SHARED DESIGN COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  subtitle,
  icon,
  footer,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[10px] leading-5 !text-slate-300 sm:text-[12px]">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

function SaudiFlag() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://flagcdn.com/w80/sa.png"
      alt="علم المملكة العربية السعودية"
      width={42}
      height={28}
      loading="lazy"
      decoding="async"
      className="!m-0 h-7 w-[42px] shrink-0 rounded-sm object-contain"
    />
  );
}

/* =========================================================
   SAUDI PAYMENT METHODS OVERVIEW
========================================================= */

function SaudiPaymentMethods() {
  const methods = [
    {
      icon: Landmark,
      title: "التحويل البنكي",
      description: "من حساب مصرفي باسم العميل.",
      text: "text-[#176ac8]",
      background: "bg-blue-50 border-blue-100",
    },
    {
      icon: CreditCard,
      title: "Visa وMastercard",
      description: "بطاقات الخصم والائتمان المؤهلة.",
      text: "text-[#14876b]",
      background: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: CreditCard,
      title: "مدى",
      description: "حسب البطاقة وقبول بوابة الدفع.",
      text: "text-[#14876b]",
      background: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: Smartphone,
      title: "Apple Pay",
      description: "عند دعم الشركة والبطاقة للخدمة.",
      text: "text-[#102747]",
      background: "bg-slate-50 border-slate-200",
    },
    {
      icon: Wallet,
      title: "المحافظ الإلكترونية",
      description: "حسب توفرها للدولة والحساب.",
      text: "text-violet-700",
      background: "bg-violet-50 border-violet-100",
    },
    {
      icon: Globe2,
      title: "التحويل الدولي",
      description: "بحسب البنك والعملة والوسيط.",
      text: "text-amber-700",
      background: "bg-amber-50 border-amber-100",
    },
  ];

  return (
    <Panel
      title="أبرز وسائل الدفع التي يمكن التحقق من توفرها"
      icon={<SaudiFlag />}
      footer={
        <>
          لا يعني إدراج وسيلة الدفع هنا أنها متاحة
          لدى جميع شركات التداول في السعودية.
          يجب التحقق من نظامية تقديم الخدمة وتوفر
          الطريقة لدى حسابك والبنك المصدر.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 lg:grid-cols-6 sm:p-4">
        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.title}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-3 ${method.background}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={22}
                  className={`shrink-0 ${method.text}`}
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {method.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {method.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   DEPOSIT AND WITHDRAWAL FLOW
========================================================= */

function MoneyTransferFlow() {
  const operations = [
    {
      title: "إيداع الأموال",
      icon: ArrowDownLeft,
      color: "text-[#14876b]",
      background: "border-emerald-200 bg-emerald-50",
      steps: [
        "حسابك البنكي أو بطاقتك",
        "مزود خدمة الدفع",
        "محفظة أو حساب التداول",
      ],
    },
    {
      title: "سحب الأموال",
      icon: ArrowUpRight,
      color: "text-[#176ac8]",
      background: "border-blue-200 bg-blue-50",
      steps: [
        "طلب السحب لدى الوسيط",
        "المراجعة ومعالجة المدفوعات",
        "وسيلة الدفع المؤهلة باسمك",
      ],
    },
  ];

  return (
    <Panel
      title="كيف تنتقل الأموال بين البنك وشركة التداول؟"
      icon={<ArrowLeftRight size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {operations.map((operation) => {
          const Icon = operation.icon;

          return (
            <div
              key={operation.title}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-4 ${operation.background}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Icon
                  size={23}
                  className={`shrink-0 ${operation.color}`}
                />

                <div className={`text-[13px] font-black sm:text-[17px] ${operation.color}`}>
                  {operation.title}
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {operation.steps.map((step, index) => (
                  <div key={step}>
                    <div className="rounded-lg border border-white bg-white p-2 text-center text-[10px] font-bold leading-5 text-[#102747] sm:p-3 sm:text-[12px]">
                      {step}
                    </div>

                    {index < operation.steps.length - 1 && (
                      <div className={`pt-1.5 text-center text-[17px] font-bold ${operation.color}`}>
                        ↓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BANK TRANSFER CHECKLIST
========================================================= */

function BankTransferChecklist() {
  const items = [
    {
      title: "اسم المستفيد",
      description:
        "تأكد من مطابقته للكيان أو مزود الدفع الرسمي المعتمد.",
    },
    {
      title: "رقم الحساب أو IBAN",
      description:
        "راجع البيانات الظاهرة في منطقة العميل الرسمية.",
    },
    {
      title: "رمز SWIFT / BIC",
      description:
        "قد يطلب عند إجراء التحويلات الدولية.",
    },
    {
      title: "عملة التحويل",
      description:
        "تحقق من العملة المقبولة لدى البنك المستفيد.",
    },
    {
      title: "الرقم المرجعي",
      description:
        "استخدم مرجع الحساب المطلوب لتحديد الإيداع.",
    },
    {
      title: "إيصال التحويل",
      description:
        "احتفظ بالإيصال لمتابعة المعاملة عند الحاجة.",
    },
  ];

  return (
    <Panel
      title="ما الذي يجب مراجعته قبل التحويل البنكي؟"
      icon={<Landmark size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="shrink-0 text-[#14876b]"
              />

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
    </Panel>
  );
}

/* =========================================================
   CARDS AND DIGITAL PAYMENTS
========================================================= */

function CardPaymentMethods() {
  const methods = [
    {
      name: "Visa",
      color: "text-[#1434cb]",
      type: "بطاقات مصرفية",
      description:
        "يتوقف القبول على البنك المصدر والبطاقة وبوابة الدفع.",
    },
    {
      name: "Mastercard",
      color: "text-[#e66b20]",
      type: "بطاقات مصرفية",
      description:
        "تحقق من السماح بالمعاملات الدولية والاستثمارية.",
    },
    {
      name: "mada",
      color: "text-[#14876b]",
      type: "شبكة المدفوعات السعودية",
      description:
        "لا يعني قبول Visa وMastercard دعم شبكة مدى تلقائياً.",
    },
    {
      name: "Apple Pay",
      color: "text-[#102747]",
      type: "دفع عبر البطاقة المرتبطة",
      description:
        "يجب أن تدعم بوابة الدفع الخدمة والبطاقة المستخدمة.",
    },
  ];

  return (
    <Panel
      title="البطاقات وطرق الدفع الرقمية"
      icon={<CreditCard size={25} />}
      footer={
        <>
          توفر البطاقة لدى العميل لا يضمن قبولها
          لدى الوسيط، كما أن دعم Apple Pay للإيداع
          لا يعني توفر السحب باستخدام الخدمة نفسها.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {methods.map((method) => (
          <div
            key={method.name}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div
              dir="ltr"
              className={`flex min-h-[45px] items-center justify-center text-center text-[19px] font-black sm:min-h-[60px] sm:text-[25px] ${method.color}`}
            >
              {method.name}
            </div>

            <div className="mt-2 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
              {method.type}
            </div>

            <div className="mt-2 text-center text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {method.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAYMENT COMPARISON DATA
========================================================= */

const PAYMENT_COMPARISON = [
  {
    icon: Landmark,
    name: "التحويل البنكي",
    deposit: "حسب البنك والتحويل",
    withdrawal: "قد يستغرق أيام عمل",
    costs: "رسوم مصرفية وتحويل عملة محتملة",
    note: "توثيق التحويلات المصرفية",
  },
  {
    icon: CreditCard,
    name: "Visa / Mastercard",
    deposit: "قد يعالج سريعاً",
    withdrawal: "حسب البنك وسياسة الإرجاع",
    costs: "رسوم بطاقة أو صرف محتملة",
    note: "القبول حسب البنك والبوابة",
  },
  {
    icon: CreditCard,
    name: "مدى",
    deposit: "بحسب دعم شبكة الدفع",
    withdrawal: "غير متاح بالضرورة",
    costs: "بحسب البنك والمزود",
    note: "يتطلب دعماً فعلياً للخدمة",
  },
  {
    icon: Smartphone,
    name: "Apple Pay",
    deposit: "قد يعالج سريعاً",
    withdrawal: "يعتمد على طريقة السحب",
    costs: "حسب البطاقة المرتبطة",
    note: "لا يمثل حساباً مصرفياً مستقلاً",
  },
  {
    icon: Wallet,
    name: "المحافظ الإلكترونية",
    deposit: "حسب المحفظة",
    withdrawal: "حسب المحفظة والوسيط",
    costs: "رسوم المحفظة وتحويل العملة",
    note: "التحقق من التوفر محلياً",
  },
];

function PaymentComparisonTable() {
  return (
    <Panel
      title="مقارنة طرق الإيداع والسحب في السعودية"
      subtitle="مقارنة عامة وليست أوقاتاً مضمونة للمعاملات"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          تختلف مدة المعالجة والرسوم الفعلية بحسب
          المؤسسة المالية والوسيط ووقت الطلب
          والعملة المستخدمة ومتطلبات التحقق.
        </>
      }
    >
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse"
        >
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "وسيلة الدفع",
                "الإيداع",
                "السحب",
                "التكاليف المحتملة",
              ].map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {PAYMENT_COMPARISON.map((item, index) => {
              const Icon = item.icon;

              return (
                <tr
                  key={item.name}
                  className={`border-b border-slate-100 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >
                  <th
                    scope="row"
                    className="px-3 py-3.5 text-right"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={20}
                        className="shrink-0 text-[#176ac8]"
                      />

                      <span className="text-[12px] font-black leading-6 text-[#102747]">
                        {item.name}
                      </span>
                    </div>
                  </th>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#14876b]">
                    {item.deposit}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#176ac8]">
                    {item.withdrawal}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] leading-6 text-slate-600">
                    {item.costs}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 md:hidden">
        {PAYMENT_COMPARISON.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-2 p-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Icon
                    size={18}
                    className="shrink-0 text-[#176ac8]"
                  />

                  <div className="text-[11px] font-black leading-5 text-[#102747]">
                    {item.name}
                  </div>
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {item.costs}
                </div>
              </div>

              <div className="min-w-0 space-y-1">
                <div className="text-[10px] font-bold leading-5 text-[#14876b]">
                  الإيداع: {item.deposit}
                </div>

                <div className="text-[10px] font-bold leading-5 text-[#176ac8]">
                  السحب: {item.withdrawal}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   WITHDRAWAL PROCESSING VS ARRIVAL TIME
========================================================= */

function WithdrawalTimeline() {
  const items = [
    {
      icon: FileText,
      title: "تقديم طلب السحب",
      description:
        "إنشاء الطلب من منطقة العميل.",
    },
    {
      icon: ShieldCheck,
      title: "مراجعة الطلب",
      description:
        "التحقق من البيانات والرصيد والأهلية.",
    },
    {
      icon: ArrowLeftRight,
      title: "إرسال الأموال",
      description:
        "تحويل الدفعة إلى مزود الدفع.",
    },
    {
      icon: Landmark,
      title: "وصول الأموال",
      description:
        "قيد المبلغ لدى البنك أو المحفظة.",
    },
  ];

  return (
    <Panel
      title="الفرق بين معالجة السحب ووصول الأموال"
      icon={<Clock3 size={25} />}
      footer={
        <>
          ظهور حالة مكتمل لدى شركة التداول
          لا يعني دائماً أن المبلغ أصبح متاحاً
          في حسابك المصرفي في اللحظة نفسها.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#102747] text-[#e8bd64]">
                <Icon size={22} />
              </div>

              <div className="mt-2 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {index + 1}. {item.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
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
   SAUDI RIYAL CONVERSION
========================================================= */

function RiyalConversionExamples() {
  const amounts = [
    {
      sar: "375",
      usd: "100.00",
    },
    {
      sar: "1,000",
      usd: "266.67",
    },
    {
      sar: "1,875",
      usd: "500.00",
    },
    {
      sar: "3,750",
      usd: "1,000.00",
    },
    {
      sar: "7,500",
      usd: "2,000.00",
    },
    {
      sar: "18,750",
      usd: "5,000.00",
    },
  ];

  return (
    <Panel
      title="تحويل مبالغ الإيداع من الريال السعودي إلى الدولار"
      subtitle="على أساس السعر المرجعي 3.75 ريال لكل دولار"
      icon={<Calculator size={25} />}
      footer={
        <>
          هذه القيم حسابية قبل رسوم التحويل
          وأي هامش يضيفه البنك أو مزود الدفع.
          قد يختلف المبلغ المقيد في حساب التداول.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 lg:grid-cols-6 sm:p-4">
        {amounts.map((amount) => (
          <div
            key={amount.sar}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
          >
            <div
              dir="ltr"
              className="text-[19px] font-black text-[#102747] sm:text-[23px]"
            >
              {amount.sar}
            </div>

            <div className="text-[10px] text-slate-500">
              ريال سعودي
            </div>

            <div className="my-2 border-t border-slate-200" />

            <div
              dir="ltr"
              className="text-[18px] font-black text-[#14876b] sm:text-[21px]"
            >
              ${amount.usd}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function CurrencyConversionCostExample() {
  const examples = [
    {
      title: "السعر المرجعي",
      rate: "3.75",
      result: "$266.67",
      color: "text-[#14876b]",
      background: "border-emerald-200 bg-emerald-50",
    },
    {
      title: "سعر تحويل افتراضي",
      rate: "3.80",
      result: "$263.16",
      color: "text-amber-700",
      background: "border-amber-200 bg-amber-50",
    },
  ];

  return (
    <Panel
      title="كيف تؤثر تكلفة تحويل العملة على مبلغ الإيداع؟"
      subtitle="مثال افتراضي لإيداع 1,000 ريال سعودي"
      icon={<CircleDollarSign size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {examples.map((example) => (
          <div
            key={example.title}
            className={`min-w-0 rounded-xl border p-3 text-center sm:p-5 ${example.background}`}
          >
            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
              {example.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[15px] font-bold text-slate-600 sm:text-[18px]"
            >
              USD 1 = SAR {example.rate}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[24px] font-black sm:text-[34px] ${example.color}`}
            >
              {example.result}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 sm:mx-4 sm:mb-4 sm:p-4">
        <div>
          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            الفرق الناتج عن سعر الصرف
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
            دون احتساب أي رسوم ثابتة إضافية
          </div>
        </div>

        <div
          dir="ltr"
          className="shrink-0 text-[23px] font-black text-amber-700 sm:text-[30px]"
        >
          $3.51
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL BROKER CARDS
========================================================= */

function BrokerFundingCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="قارن شروط الإيداع والسحب لدى شركات التداول"
      subtitle="معلومات عامة من الشركات، وليست تأكيداً لتوفر جميع الوسائل للسعوديين"
      icon={<Building2 size={25} />}
      footer={
        <>
          * وسائل الدفع المذكورة تظهر ضمن سياسات أو
          صفحات التمويل العامة لبعض كيانات الشركات.
          لا نؤكد توفرها لكل حساب سعودي.
          تحقق من الرسوم والحدود والكيان القانوني
          قبل استخدام أي خدمة. قد تتضمن الأزرار
          روابط إحالة تجارية.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f3f7fb] p-2.5 md:gap-3 md:p-4 xl:grid-cols-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >
            <div className="flex h-[75px] w-full items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[100px]">
              {broker.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={broker.logo}
                  alt={`${broker.displayNameEn} logo`}
                  loading="lazy"
                  decoding="async"
                  className="!m-0 block h-full w-full max-w-[220px] object-contain"
                />
              ) : (
                <span
                  dir="ltr"
                  className="text-center text-[18px] font-black text-[#102747]"
                >
                  {broker.displayNameEn}
                </span>
              )}
            </div>

            <div className="hidden min-h-[72px] text-[12px] leading-6 text-slate-600 sm:block">
              {broker.description}
            </div>

            <div className="mt-2 flex-1 divide-y divide-slate-100 rounded-lg bg-[#f8fafc] px-2 sm:px-3">
              {[
                {
                  label: "طرق الدفع",
                  value: broker.methods,
                },
                {
                  label: "الحد الأدنى",
                  value: broker.minimum,
                },
                {
                  label: "الرسوم",
                  value: broker.fees,
                },
                {
                  label: "مدة السحب",
                  value: broker.withdrawal,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="py-2"
                >
                  <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">
                    {item.label}
                  </div>

                  <div className="mt-0.5 text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={broker.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold text-[#176ac8] hover:underline sm:text-[11px]"
            >
              شروط الدفع الرسمية

              <ExternalLink
                size={12}
                className="shrink-0"
              />
            </a>

            <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[#dce6ef] bg-white px-1.5 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:min-h-[44px] sm:text-[12px]"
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
                  aria-label={`فتح حساب مع ${broker.displayNameEn} بعد التحقق من الأهلية`}
                  className="!flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#14876b] px-1.5 text-center text-[10px] font-black !text-white !no-underline hover:bg-[#10735b] sm:min-h-[44px] sm:text-[12px]"
                >
                  فتح حساب

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />
                </a>
              ) : (
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[38px] items-center justify-center rounded-lg bg-[#176ac8] px-1.5 text-center text-[10px] font-black !text-white !no-underline sm:min-h-[44px] sm:text-[12px]"
                >
                  تفاصيل الحسابات
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   XS PUBLISHED FUNDING EXAMPLE
========================================================= */

const XS_FUNDING_EXAMPLES = [
  {
    method: "التحويل البنكي",
    deposit: "$300",
    withdrawal: "$250",
    duration: "1–7 أيام عمل",
  },
  {
    method: "Visa / Mastercard",
    deposit: "$20",
    withdrawal: "$5",
    duration: "7–10 أيام عمل",
  },
  {
    method: "Skrill",
    deposit: "$15",
    withdrawal: "$50",
    duration: "يوم عمل",
  },
  {
    method: "Neteller",
    deposit: "$15",
    withdrawal: "$15",
    duration: "فوري*",
  },
];

function PublishedFundingExample() {
  return (
    <Panel
      title="مثال على اختلاف حدود الإيداع والسحب لدى الوسيط نفسه"
      subtitle="بيانات منشورة في جدول التمويل العام لدى XS"
      icon={<CreditCard size={25} />}
      footer={
        <>
          هذه البيانات تخص الجدول العام المنشور
          لدى XS وليست تأكيداً لتوفر الوسائل في
          السعودية. وقد تختلف حسب الكيان والحساب.
          * تعني المعالجة الفورية بحسب الجدول،
          ولا تضمن وصول الأموال دون تأخير.
        </>
      }
    >
      <div className="overflow-hidden">
        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse"
        >
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[31%] px-1.5 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                الطريقة
              </th>

              <th
                scope="col"
                className="w-[19%] px-1 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                أقل إيداع
              </th>

              <th
                scope="col"
                className="w-[19%] px-1 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                أقل سحب
              </th>

              <th
                scope="col"
                className="w-[31%] px-1.5 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                معالجة السحب
              </th>
            </tr>
          </thead>

          <tbody>
            {XS_FUNDING_EXAMPLES.map((item, index) => (
              <tr
                key={item.method}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-1.5 py-3 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]"
                >
                  {item.method}
                </th>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#14876b] sm:text-[15px]"
                >
                  {item.deposit}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                >
                  {item.withdrawal}
                </td>

                <td className="px-1.5 py-3 text-center text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
                  {item.duration}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={SOURCES.xs}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2 text-[11px] font-bold !text-[#176ac8] !no-underline"
        >
          جدول الإيداع

          <ExternalLink size={13} />
        </a>

        <a
          href={SOURCES.xsWithdrawals}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2 text-[11px] font-bold !text-[#176ac8] !no-underline"
        >
          جدول السحب

          <ExternalLink size={13} />
        </a>
      </div>
    </Panel>
  );
}

/* =========================================================
   DEPOSIT AND WITHDRAWAL PROBLEMS
========================================================= */

function PaymentProblems() {
  const problems = [
    {
      icon: CreditCard,
      title: "رفض البطاقة",
      reason:
        "قد تكون هناك قيود مصرفية أو حدود للمعاملة.",
      action:
        "تواصل مع البنك لمعرفة السبب.",
    },
    {
      icon: FileText,
      title: "عدم اكتمال التوثيق",
      reason:
        "قد يطلب الوسيط مستندات إضافية.",
      action:
        "استكمل التحقق عبر القنوات الرسمية.",
    },
    {
      icon: Wallet,
      title: "اختلاف اسم صاحب الحساب",
      reason:
        "وسيلة الدفع مسجلة باسم شخص آخر.",
      action:
        "تحقق من شروط تطابق الهوية والملكية.",
    },
    {
      icon: Clock3,
      title: "المعاملة قيد المعالجة",
      reason:
        "مراجعة مصرفية أو عطلة أو تأخير لدى مزود الدفع.",
      action:
        "راجع الموعد المعلن واحفظ رقم الطلب.",
    },
    {
      icon: LockKeyhole,
      title: "مراجعة مصدر الأموال",
      reason:
        "قد تتطلب المعاملة مراجعة امتثال إضافية.",
      action:
        "قدم المستندات المطلوبة بأمان.",
    },
    {
      icon: CircleDollarSign,
      title: "عدم توفر رصيد قابل للسحب",
      reason:
        "قد يكون جزء من الرصيد مرتبطاً بالهامش أو الصفقات.",
      action:
        "راجع الرصيد المتاح للسحب وشروط الحساب.",
    },
  ];

  return (
    <Panel
      title="أسباب رفض الإيداع أو تأخر سحب الأموال"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {problems.map((problem) => {
          const Icon = problem.icon;

          return (
            <div
              key={problem.title}
              className="min-w-0 rounded-xl border border-amber-200 bg-[#fffbeb] p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={20}
                  className="shrink-0 text-amber-700"
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {problem.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {problem.reason}
              </div>

              <div className="mt-2 border-t border-amber-200 pt-2 text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                {problem.action}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAYMENT SAFETY CHECKLIST
========================================================= */

function PaymentSafetyChecklist() {
  const items = [
    {
      title: "تحقق من الترخيص المحلي والكيان القانوني",
      description:
        "الترخيص الأجنبي لا يعني تلقائياً الترخيص داخل السعودية.",
    },
    {
      title: "استخدم حساباً باسمك",
      description:
        "لا تستخدم حسابات أو بطاقات أشخاص آخرين.",
    },
    {
      title: "راجع بيانات المستفيد",
      description:
        "لا تحول إلى حسابات شخصية لموظفي شركات التداول.",
    },
    {
      title: "تحقق من رسوم السحب مسبقاً",
      description:
        "راجع الرسوم وحدود المعاملة والعملات المدعومة.",
    },
    {
      title: "احتفظ بإيصالات المدفوعات",
      description:
        "وثق جميع العمليات وأرقام الإيداع والسحب.",
    },
    {
      title: "لا تدفع لتحرير رصيد مشبوه",
      description:
        "احذر الضرائب والرسوم الوهمية المطلوبة للسماح بالسحب.",
    },
  ];

  return (
    <Panel
      title="ست قواعد لحماية أموالك عند التعامل مع شركات التداول"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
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
   FRAUD WARNING
========================================================= */

function PaymentFraudWarning() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-red-200 bg-red-50">
      <div className="flex items-center gap-2.5 border-b border-red-200 p-3.5">
        <ShieldAlert
          size={23}
          className="shrink-0 text-red-700"
        />

        <div className="text-[13px] font-black text-red-800 sm:text-[16px]">
          احذر هذه الطلبات المالية
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3.5 sm:grid-cols-4">
        {[
          "تحويل الأموال إلى حساب موظف",
          "دفع ضريبة لتحرير الرصيد",
          "إرسال رمز التحقق البنكي",
          "دفع تأمين قبل استلام الأرباح",
        ].map((item) => (
          <div
            key={item}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-red-100 bg-white p-2.5"
          >
            <AlertTriangle
              size={17}
              className="shrink-0 text-red-700"
            />

            <span className="text-[10px] font-bold leading-5 text-red-800 sm:text-[12px]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SAUDI BROKERS CTA
========================================================= */

function SaudiBrokersCTA() {
  return (
    <div className="!my-6 rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          <SaudiFlag />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[21px]">
            قارن شركات التداول في السعودية
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            تعرف على الكيانات القانونية والحسابات
            وشروط التمويل والسحب قبل اتخاذ قرارك.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.saudiBrokers}
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg bg-[#e8bd64] px-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-[#f1ce83] sm:text-[13px]"
        >
          أفضل الوسطاء في السعودية

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/20 sm:text-[13px]"
        >
          مقارنة حسابات التداول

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
   RELATED SAUDI GUIDES
========================================================= */

function RelatedSaudiGuides() {
  const guides = [
    {
      icon: FileText,
      title: "فتح حساب فوركس في السعودية",
      href: LINKS.openAccount,
    },
    {
      icon: CircleDollarSign,
      title: "تداول الذهب في السعودية",
      href: LINKS.goldTrading,
    },
    {
      icon: ShieldCheck,
      title: "التحقق من ترخيص شركة تداول",
      href: LINKS.verifyLicense,
    },
    {
      icon: Wallet,
      title: "استرداد الأموال من شركات التداول النصابة",
      href: LINKS.recoverMoney,
    },
  ];

  return (
    <Panel
      title="أدلة إضافية للمتداولين في السعودية"
      icon={<BookOpen size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {guides.map((guide) => {
          const Icon = guide.icon;

          return (
            <Link
              key={guide.href}
              href={guide.href}
              className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={20} />
              </div>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-5 !text-[#102747] sm:text-[13px]">
                {guide.title}
              </span>

              <ArrowLeft
                size={17}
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
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const references = [
    {
      name: "البنك المركزي السعودي",
      title: "سياسة سعر صرف الريال السعودي",
      href: SOURCES.sama,
    },
    {
      name: "هيئة السوق المالية",
      title: "التراخيص والأنظمة وحماية المستثمرين",
      href: SOURCES.cma,
    },
  ];

  return (
    <Panel
      title="المراجع الرسمية"
      icon={<BookOpen size={25} />}
      footer={
        <>
          تستند معلومات الشركات إلى صفحات
          التمويل والسياسات الرسمية المرتبطة
          مباشرة بكل شركة داخل المقالة.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {references.map((reference) => (
          <a
            key={reference.name}
            href={reference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:bg-blue-50"
          >
            <SaudiFlag />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {reference.name}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
                {reference.title}
              </div>
            </div>

            <ExternalLink
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQs = [
  {
    question:
      "ما طرق الإيداع والسحب لدى شركات التداول في السعودية؟",

    answer:
      "قد تشمل الخيارات التحويل البنكي والبطاقات المصرفية والمحافظ الإلكترونية وخدمات الدفع الرقمية، بحسب الوسيط والكيان القانوني والبنك ودولة تسجيل الحساب ونظامية تقديم الخدمة.",
  },
  {
    question:
      "هل يمكن الإيداع في شركات التداول باستخدام بطاقة مدى؟",

    answer:
      "يعتمد ذلك على دعم بوابة الدفع لشبكة مدى أو الشبكة الدولية المرتبطة بالبطاقة، وعلى موافقة البنك المصدر. ولا يعني قبول Visa أو Mastercard أن شبكة مدى مدعومة مباشرة.",
  },
  {
    question:
      "هل توجد شركات تداول تدعم Apple Pay في السعودية؟",

    answer:
      "تعرض بعض مجموعات الوساطة خيارات للدفع عبر Apple Pay، لكن توفرها للعملاء في السعودية يعتمد على الكيان القانوني والبطاقة ومزود الدفع. يجب التحقق من الطريقة داخل منطقة العميل الرسمية.",
  },
  {
    question:
      "هل يمكن الإيداع في حساب التداول بالريال السعودي؟",

    answer:
      "قد يدعم الوسيط أو مزود الدفع استقبال مبالغ بالريال السعودي، لكن ذلك لا يعني بالضرورة أن عملة حساب التداول هي الريال. وقد يتم تحويل الإيداع إلى الدولار أو عملة أخرى.",
  },
  {
    question:
      "هل يمكن سحب أرباح الفوركس إلى حساب بنكي سعودي؟",

    answer:
      "قد يكون التحويل إلى حساب مصرفي سعودي متاحاً إذا كانت الشركة والبنك يدعمان المعاملة، وكانت تتوافق مع الشروط المصرفية والقانونية ومتطلبات التحقق. يجب عادة أن يكون الحساب المصرفي باسم صاحب حساب التداول.",
  },
  {
    question:
      "كم يستغرق سحب الأموال من شركات التداول؟",

    answer:
      "تختلف المدة حسب طريقة الدفع والوسيط والبنك ومتطلبات التحقق. يجب التمييز بين وقت معالجة طلب السحب لدى الشركة ووقت وصول الأموال فعلياً إلى الحساب المصرفي.",
  },
  {
    question:
      "هل تفرض شركات التداول رسوماً على الإيداع والسحب؟",

    answer:
      "تعلن بعض الشركات أنها لا تفرض رسوماً داخلية على معاملات معينة، لكن قد توجد رسوم مصرفية أو رسوم من مزود الدفع أو تكاليف تحويل العملة أو رسوم خاصة بحالات محددة.",
  },
  {
    question:
      "لماذا يرفض البنك السعودي الإيداع لدى شركة فوركس؟",

    answer:
      "قد ينتج الرفض عن قيود على نوع المعاملة أو حدود البطاقة أو متطلبات الامتثال أو عدم توفر الأموال. يجب التواصل مع البنك لمعرفة السبب وعدم محاولة تجاوز القيود المصرفية أو التنظيمية.",
  },
  {
    question:
      "هل يجب السحب بنفس طريقة الإيداع؟",

    answer:
      "تطلب شركات كثيرة إعادة المبالغ إلى مصدر الدفع الأصلي وفق سياسات مكافحة غسل الأموال. وقد تحتاج الأرباح أو المبالغ الزائدة إلى طريقة أخرى مؤهلة باسم العميل، حسب شروط الشركة.",
  },
  {
    question:
      "هل يمكن الإيداع باستخدام حساب بنكي باسم شخص آخر؟",

    answer:
      "غالباً ما ترفض شركات الوساطة المدفوعات من أطراف ثالثة. ينبغي استخدام وسيلة دفع مسجلة باسم صاحب حساب التداول ومطابقة لشروط التحقق لدى المؤسسة المالية.",
  },
  {
    question:
      "ماذا أفعل إذا رفضت شركة التداول السماح لي بسحب الأموال؟",

    answer:
      "اطلب توضيحاً مكتوباً لسبب الرفض، وراجع شروط الحساب والرصيد المتاح للسحب. إذا تعذر حل المشكلة أو ظهرت مؤشرات احتيال، احتفظ بالأدلة وتواصل مع البنك والجهات المختصة.",
  },
];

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
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexDepositWithdrawalSaudiPage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            عند مقارنة شركات الفوركس في السعودية،
            لا تقتصر أهمية اختيار الوسيط على السبريد
            والعمولات والمنصات، بل تشمل أيضاً
            كيفية إيداع الأموال وسحب الرصيد
            والتكاليف المرتبطة بالمعاملات المالية.
          </Paragraph>

          <Paragraph>
            فقد تتوفر لدى إحدى الشركات وسائل دفع
            متعددة، بينما تختلف شروط السحب أو
            الحد الأدنى للمعاملة أو تكلفة تحويل
            الريال السعودي إلى عملة حساب التداول.
          </Paragraph>

          <Paragraph>
            نستعرض في بروكر العرب{" "}
            <Strong>
              طرق الإيداع والسحب لدى شركات التداول
              في السعودية
            </Strong>
            ، مع مقارنة وسائل الدفع والرسوم
            وأسباب تأخر المدفوعات وشروط
            عدد من شركات الوساطة الدولية.
          </Paragraph>

          <Note title="تحقق من نظامية تقديم الخدمة قبل الإيداع">
            قبول شركة أجنبية لعملاء من السعودية
            أو عرض وسيلة دفع محلية لا يعني
            تلقائياً أنها مرخصة لتقديم خدمات
            التداول داخل المملكة. تحقق من الكيان
            القانوني والترخيص المطلوب ونطاق
            النشاط عبر الجهات الرسمية.
          </Note>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="saudi-forex-payment-methods"
        eyebrow="وسائل الدفع في السعودية"
        title="ما طرق الإيداع والسحب لدى شركات التداول في السعودية؟"
      >
        <Paragraph>
          تعتمد وسائل تمويل حساب التداول على
          الدولة التي تم تسجيل الحساب منها،
          والكيان القانوني للوسيط، ومزودي
          الدفع الذين تتعامل معهم الشركة.
        </Paragraph>

        <SaudiPaymentMethods />

        <Paragraph>
          ومن المهم التمييز بين وسائل الإيداع
          المتاحة ووسائل السحب، لأن قبول
          شركة التداول لطريقة دفع معينة
          لا يعني بالضرورة إمكانية سحب
          جميع الأموال من خلالها.
        </Paragraph>

        <MoneyTransferFlow />

        <Paragraph>
          قبل اختيار وسيلة التمويل، تأكد من
          معرفة شروط الحساب ومتطلبات التوثيق.
          ويمكنك الرجوع إلى دليلنا حول{" "}
          <InternalLink href={LINKS.openAccount}>
            فتح حساب فوركس في السعودية
          </InternalLink>
          {" "}لمراجعة خطوات التسجيل والتحقق.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="saudi-bank-transfers"
        eyebrow="التحويلات المصرفية"
        title="الإيداع والسحب من شركات التداول عبر البنوك السعودية"
      >
        <Paragraph>
          قد توفر بعض المؤسسات المالية إمكانية
          تمويل حساب التداول عبر التحويل البنكي،
          سواء من خلال حساب مصرفي محلي
          أو عبر حوالة دولية، بحسب الكيان
          ومزود الخدمة والقواعد المصرفية.
        </Paragraph>

        <Paragraph>
          ويتعين على المتداول التأكد من أن
          حساب المستفيد والبيانات المصرفية
          مأخوذة مباشرة من منطقة العميل
          الرسمية، وليس من رسالة شخصية
          أرسلها موظف يدعي تمثيل الشركة.
        </Paragraph>

        <BankTransferChecklist />

        <SubHeading>
          هل يمكن السحب إلى حساب في بنك سعودي؟
        </SubHeading>

        <Paragraph>
          قد يتوفر السحب إلى حساب مصرفي سعودي
          إذا كانت المعاملة مدعومة لدى الوسيط
          والبنك ومتوافقة مع الشروط التنظيمية،
          مع مراعاة قواعد إعادة الأموال إلى
          مصدر الدفع الأصلي ومتطلبات التحقق
          من ملكية الحساب.
        </Paragraph>

        <Paragraph>
          وقد يطلب البنك مستندات تتعلق بمصدر
          الأموال أو الغرض من المعاملة، خاصة
          عند إجراء تحويلات دولية أو معاملات
          تحتاج إلى مراجعة امتثال إضافية.
        </Paragraph>

        <SubHeading>
          هل التحويل البنكي مجاني؟
        </SubHeading>

        <Paragraph>
          حتى إذا أعلن الوسيط عدم فرض رسوم
          على السحب أو الإيداع، فقد توجد رسوم
          من البنك المرسل أو المستقبل أو
          البنوك الوسيطة، بالإضافة إلى تكلفة
          تحويل العملات.
        </Paragraph>

        <Note title="لا تحول الأموال إلى حسابات شخصية">
          استخدم بيانات المستفيد الظاهرة في
          القنوات الرسمية المعتمدة، ولا تحول
          الأموال إلى حساب فرد يدعي أنه
          مدير حسابك أو وكيل الشركة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="mada-visa-mastercard-apple-pay"
        eyebrow="البطاقات والمدفوعات الرقمية"
        title="الإيداع لدى شركات التداول باستخدام مدى وVisa وMastercard وApple Pay"
      >
        <Paragraph>
          تعتبر البطاقات المصرفية من الخيارات
          التي تعرضها شركات وساطة متعددة
          لتمويل حسابات التداول. لكن قبول
          البطاقة يتوقف على البنك المصدر،
          وشبكة الدفع، وسياسة شركة التداول.
        </Paragraph>

        <CardPaymentMethods />

        <SubHeading>
          هل يمكن استخدام بطاقة مدى للإيداع؟
        </SubHeading>

        <Paragraph>
          ترتبط الإجابة بما إذا كانت بوابة
          الدفع تدعم شبكة مدى مباشرة، أو
          تستطيع معالجة البطاقة عبر شبكة
          دفع دولية مرتبطة بها، بالإضافة
          إلى موافقة البنك على نوع المعاملة.
        </Paragraph>

        <Paragraph>
          لا ينبغي الاعتماد على وجود شعار
          Visa أو Mastercard وحده لإثبات
          أن شركة التداول تدعم الدفع عبر مدى.
        </Paragraph>

        <SubHeading>
          هل يمكن السحب عن طريق Apple Pay؟
        </SubHeading>

        <Paragraph>
          يعمل Apple Pay باعتباره وسيلة
          دفع رقمية مرتبطة ببطاقة مؤهلة.
          وقد يدعم الوسيط استقبال المدفوعات
          من خلالها دون أن يوفر خياراً
          مستقلاً لسحب الأموال عبر الخدمة.
        </Paragraph>

        <Paragraph>
          لذلك قد تخضع عملية استرداد
          أصل الإيداع إلى قواعد البطاقة
          المرتبطة، بينما تتم معالجة مبالغ
          أخرى عبر وسيلة سحب مؤهلة.
        </Paragraph>

        <Note title="لا تتجاوز رفض البنك">
          إذا رفض البنك عملية الدفع، تواصل
          معه لمعرفة سبب الرفض. لا تستخدم
          وسائل أو حسابات بديلة للتحايل على
          القيود المصرفية أو التنظيمية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="electronic-wallets"
        eyebrow="المحافظ الإلكترونية"
        title="الإيداع والسحب عبر المحافظ الإلكترونية ووسائل الدفع البديلة"
      >
        <Paragraph>
          قد تعرض بعض شركات التداول وسائل
          تمويل إلكترونية مثل Skrill
          وNeteller أو خدمات محلية ورقمية
          أخرى، بحسب الدولة والكيان
          ومزود المدفوعات.
        </Paragraph>

        <Paragraph>
          وقبل استخدام أي محفظة، يجب
          التحقق من توفر الخدمة في السعودية،
          وقبول المعاملات الاستثمارية،
          وإمكانية سحب الأموال منها إلى
          حسابك المصرفي بصورة نظامية.
        </Paragraph>

        <SubHeading>
          هل المحافظ الإلكترونية أقل تكلفة؟
        </SubHeading>

        <Paragraph>
          ليس دائماً. فقد تفرض المحفظة
          رسوماً على شحن الرصيد أو تحويل
          العملات أو إرسال الأموال إلى
          البنك، حتى إذا لم يفرض الوسيط
          رسوماً على العملية نفسها.
        </Paragraph>

        <SubHeading>
          ماذا عن الإيداع بالعملات الرقمية؟
        </SubHeading>

        <Paragraph>
          تعرض بعض المؤسسات الدولية خيارات
          مرتبطة بالعملات الرقمية، لكن
          توفرها ونظامية استخدامها يعتمدان
          على البلد والكيان ومزود الخدمة.
        </Paragraph>

        <Paragraph>
          لا ينبغي استخدام العملات الرقمية
          لتجاوز رفض البنك أو القيود
          التنظيمية. كما أن استرداد التحويلات
          الرقمية المكتملة قد يكون أكثر
          تعقيداً في حالات الاحتيال.
        </Paragraph>

        <Paragraph>
          شرحنا هذه المخاطر بالتفصيل في
          مقالنا حول{" "}
          <InternalLink href={LINKS.recoverMoney}>
            كيفية استرداد الأموال من شركات التداول النصابة
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="payment-method-comparison"
        eyebrow="الرسوم وسرعة المعاملات"
        title="مقارنة طرق الإيداع والسحب من حيث السرعة والرسوم"
      >
        <Paragraph>
          لا توجد طريقة دفع واحدة يمكن
          اعتبارها الأسرع والأقل تكلفة
          في جميع الحالات. فقد تكون
          عملية الإيداع سريعة، بينما
          تستغرق عملية السحب إلى الوسيلة
          نفسها مدة أطول.
        </Paragraph>

        <PaymentComparisonTable />

        <SubHeading>
          ما الفرق بين سرعة معالجة السحب وسرعة وصول الأموال؟
        </SubHeading>

        <Paragraph>
          عندما تعلن شركة التداول أن طلب
          السحب تتم معالجته خلال فترة
          زمنية محددة، فقد تشير إلى وقت
          مراجعة الطلب وإرساله إلى مزود
          الدفع، وليس إلى موعد ظهور الرصيد
          في الحساب المصرفي.
        </Paragraph>

        <WithdrawalTimeline />

        <Paragraph>
          ولهذا ينبغي مراجعة مدة المعالجة
          المعلنة لدى الوسيط، ثم مدة
          وصول الأموال المتوقعة لدى البنك
          أو مزود الدفع، مع مراعاة عطلات
          المؤسسات المالية وأيام العمل.
        </Paragraph>

        <SubHeading>
          ما التكاليف التي ينبغي مقارنتها؟
        </SubHeading>

        <Paragraph>
          تشمل تكلفة التمويل الإجمالية
          رسوم الإيداع والسحب، ورسوم
          البنك أو المحفظة، وفروق أسعار
          الصرف، وأي رسوم مصرفية وسيطة.
          ولا ينبغي تقييم تكلفة وسيلة الدفع
          اعتماداً على رسوم الوسيط وحدها.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="saudi-riyal-currency-conversion"
        eyebrow="الريال السعودي"
        title="الإيداع بالريال السعودي وتكاليف تحويل العملات في الفوركس"
      >
        <Paragraph>
          يستطيع بعض المتداولين تمويل
          حسابات التداول من وسيلة دفع
          مقومة بالريال السعودي، بينما
          يحتفظ الوسيط برصيد الحساب
          بالدولار الأمريكي أو بعملة أخرى.
        </Paragraph>

        <Paragraph>
          يرتبط الريال السعودي بالدولار
          عند سعر رسمي قدره 3.75 ريال
          لكل دولار. لكن السعر الفعلي
          للمعاملة المصرفية قد يتضمن
          تكاليف أو فروق تحويل إضافية.
        </Paragraph>

        <RiyalConversionExamples />

        <SubHeading>
          هل قبول الريال يعني أن حساب التداول بالريال السعودي؟
        </SubHeading>

        <Paragraph>
          لا. يجب التمييز بين عملة الدفع
          وعملة الحساب الأساسية. فقد يتم
          خصم الإيداع بالريال وتحويله
          تلقائياً إلى الدولار، دون أن
          يدعم الوسيط حساب تداول مقوماً
          بالريال نفسه.
        </Paragraph>

        <CurrencyConversionCostExample />

        <Paragraph>
          في المثال الافتراضي السابق،
          يؤدي اختلاف سعر التحويل من
          3.75 إلى 3.80 ريال للدولار
          إلى انخفاض المبلغ المستلم
          بنحو 3.51 دولارات قبل الرسوم
          الإضافية، رغم أن مبلغ الإيداع
          الأصلي بقي 1,000 ريال.
        </Paragraph>

        <Paragraph>
          وقد تتكرر تكاليف تحويل العملة
          عند السحب إذا تم تحويل رصيد
          الحساب بالدولار إلى الريال
          السعودي مرة أخرى.
        </Paragraph>

        <Paragraph>
          ولمعرفة كيفية تحديد رأس المال
          والتكاليف المرتبطة بحساب التداول،
          راجع دليل{" "}
          <InternalLink href={LINKS.startingCapital}>
            كم تحتاج من المال لبدء تداول الفوركس؟
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-funding-comparison"
        eyebrow="شركات التداول"
        title="مقارنة شركات التداول في الإيداع والسحب بالسعودية"
      >
        <Paragraph>
          فيما يلي عدد من شركات التداول
          الدولية المدرجة في بروكر العرب،
          والتي يمكن مراجعة سياساتها المالية
          ومقارنتها من حيث طرق التمويل
          والحدود والرسوم وسرعة معالجة
          المدفوعات.
        </Paragraph>

        <Paragraph>
          لا تعتبر هذه المقارنة تأكيداً
          لوجود ترخيص سعودي أو توفر جميع
          طرق الدفع للمتداولين في المملكة.
          ويجب التحقق من أهلية الحصول على
          الخدمات والكيان القانوني قبل التسجيل.
        </Paragraph>

        <BrokerFundingCards brokers={brokers} />

        <SubHeading>
          لماذا لا نعرض حداً أدنى واحداً للإيداع والسحب؟
        </SubHeading>

        <Paragraph>
          قد يختلف الحد الأدنى لتمويل
          حساب التداول عن الحد الأدنى
          لاستخدام وسيلة دفع محددة، كما
          قد تختلف حدود السحب بين الطرق
          التي تعرضها الشركة نفسها.
        </Paragraph>

        <PublishedFundingExample />

        <Paragraph>
          توضح جداول XS العامة هذا الاختلاف.
          وعلى الرغم من إعلان الشركة عدم
          فرض رسوم داخلية على المعاملات
          عادةً، فإنها توضح وجود استثناءات
          محتملة لبعض حالات السحب، بالإضافة
          إلى الرسوم التي قد يفرضها البنك
          أو مزود خدمة الدفع.
        </Paragraph>

        <Paragraph>
          أما لدى Exness، فتظهر تفاصيل
          طرق الدفع والحدود والرسوم
          ومدة المعالجة في المنطقة الشخصية
          بحسب المنطقة المسجلة للحساب.
        </Paragraph>

        <Paragraph>
          وتعرض Equiti على صفحة كيانها
          الإماراتي عملات دفع تشمل الريال
          السعودي، لكن ذلك لا يثبت تلقائياً
          توفر الشروط نفسها لجميع الحسابات
          المسجلة من السعودية.
        </Paragraph>

        <Paragraph>
          وتؤكد سياسات Ultima Markets
          المنشورة أهمية تطابق اسم صاحب
          الحساب مع وسيلة الدفع، وإعادة
          الأموال وفق السياسة المعتمدة
          لدى الكيان الذي يقدم الخدمة.
        </Paragraph>

        <SaudiBrokersCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="deposit-withdrawal-problems"
        eyebrow="مشكلات المدفوعات"
        title="لماذا يتم رفض الإيداع أو تأخير السحب من شركات التداول؟"
      >
        <Paragraph>
          قد تواجه بعض معاملات الإيداع
          والسحب تأخيراً أو رفضاً نتيجة
          متطلبات مصرفية أو مراجعات
          امتثال أو عدم اكتمال المعلومات.
          ولا يعني كل تأخير أن الشركة
          تمارس الاحتيال بالضرورة.
        </Paragraph>

        <PaymentProblems />

        <SubHeading>
          هل يمكن سحب كامل رصيد الحساب أثناء وجود صفقات مفتوحة؟
        </SubHeading>

        <Paragraph>
          قد يختلف الرصيد الظاهر في حساب
          التداول عن المبلغ المتاح للسحب،
          خاصة عند وجود صفقات مفتوحة
          تستخدم جزءاً من الهامش المتاح.
        </Paragraph>

        <Paragraph>
          تحقق من الرصيد القابل للسحب
          وشروط الشركة، لأن سحب الأموال
          قد يؤثر أيضاً على مستوى الهامش
          وقدرة الحساب على تحمل تقلبات السوق.
        </Paragraph>

        <SubHeading>
          ماذا تفعل إذا تجاوز طلب السحب المدة المعلنة؟
        </SubHeading>

        <Paragraph>
          اطلب توضيحاً مكتوباً من الشركة
          يوضح حالة الطلب وسبب التأخير،
          وما إذا كانت الأموال قد أرسلت
          بالفعل إلى مزود الدفع.
        </Paragraph>

        <Paragraph>
          احتفظ برقم الطلب وتاريخ تقديمه
          والمراسلات المتعلقة به. وإذا
          تعذر حل المشكلة، يمكنك الاطلاع
          على دليل{" "}
          <InternalLink href={LINKS.complaints}>
            كيفية تقديم شكوى ضد شركة تداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="protect-trading-funds"
        eyebrow="حماية الأموال"
        title="كيف تحمي أموالك عند الإيداع والسحب من شركات التداول؟"
      >
        <Paragraph>
          سهولة الإيداع لا تعد دليلاً
          كافياً على موثوقية شركة التداول،
          كما أن نجاح عملية سحب واحدة
          لا يثبت بالضرورة أن جميع الأموال
          محفوظة أو أن الشركة مرخصة
          لتقديم الخدمة داخل السعودية.
        </Paragraph>

        <PaymentSafetyChecklist />

        <PaymentFraudWarning />

        <Paragraph>
          إذا طلبت منك جهة مشتبه بها دفع
          مبلغ جديد تحت مسمى ضريبة أو
          تأمين أو رسوم لتحرير رصيدك،
          فلا ترسل الأموال قبل التحقق
          المستقل من حقيقة الطلب عبر
          الجهات الرسمية المختصة.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على دليلنا حول{" "}
          <InternalLink href={LINKS.detectScams}>
            كيفية كشف شركات التداول النصابة
          </InternalLink>
          {" "}ودليل{" "}
          <InternalLink href={LINKS.clientFunds}>
            كيفية حماية شركات التداول أموال العملاء
          </InternalLink>
          {" "}لفهم المخاطر المرتبطة بالوسيط
          وحفظ الأموال بصورة أفضل.
        </Paragraph>

        <RelatedSaudiGuides />

        <Note title="ابدأ بالتحقق وليس بالإيداع">
          تحقق من نظامية الخدمة وهوية الكيان
          القانوني وشروط السحب قبل اتخاذ
          أي قرار مالي. ولا تعتبر سرعة
          الإيداع أو توفر إحدى طرق الدفع
          بديلاً عن التحقق من الترخيص.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول الإيداع والسحب لدى شركات التداول في السعودية"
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

        <div className="!mt-6 flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <Info
            size={22}
            className="mt-0.5 shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">
            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              تنبيه حول وسائل الدفع
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              يقدم بروكر العرب معلومات تعليمية
              ومقارنات عن شركات التداول، ولا
              يقدم خدمات الإيداع أو السحب
              أو تحويل الأموال. قد تتغير
              وسائل الدفع والرسوم والحدود
              وفق سياسات المؤسسات المالية
              والأنظمة المعمول بها. ويجب
              التحقق من المعلومات الحالية
              ونظامية تقديم الخدمة قبل
              إجراء أي معاملة مالية.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}