import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowLeftRight,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CreditCard,
  Landmark,
  Wallet,
  Bitcoin,
  Clock3,
  FileText,
  Scale,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  LockKeyhole,
  Phone,
  Info,
  CircleDollarSign,
  Calculator,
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
   HOW TO RECOVER MONEY FROM FOREX SCAMS
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "how-to-recover-money-from-forex-scams";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title: "كيفية استرداد الأموال من شركات التداول النصابة",

  seoTitle: "كيفية استرداد الأموال من شركات التداول النصابة",

  shortTitle: "استرداد الأموال من شركات التداول النصابة",

  titleMain: "كيفية استرداد الأموال",

  titleHighlight: "من شركات التداول النصابة",

  description:
    "دليل عملي لاسترداد الأموال من شركات التداول النصابة عبر البنوك والبطاقات المصرفية والتحويلات والمحافظ الإلكترونية والعملات الرقمية، مع شرح Chargeback ونماذج طلب الاسترداد.",

  subcategory: CATEGORY,

  articleType: "دليل استرداد الأموال وحماية المتداولين",

  breadcrumb: "استرداد الأموال من شركات التداول",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-17",

  modified: "2026-12-17",

  heroAlt:
    "استرداد الأموال من شركات التداول النصابة عبر البنوك والبطاقات المصرفية والإجراءات القانونية",

  heroCaption:
    "تعتمد إمكانية استرداد الأموال بعد التعرض للاحتيال المالي على وسيلة الدفع وسرعة الإبلاغ والأدلة والإجراءات القانونية المتاحة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  complaints:
    "/articles/how-to-file-forex-broker-complaint",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  detectScams:
    "/articles/how-to-detect-scam-brokers",

  clientFunds:
    "/articles/how-forex-brokers-protect-client-funds",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  licenses: "/licenses",

  brokers: "/brokers",

  bestBrokers: "/best-brokers",
};

const SOURCES = {
  ftc:
    "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed",

  fca:
    "https://www.fca.org.uk/consumers/recovery-room-scams",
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
    "استرداد الأموال",
    "شركات التداول النصابة",
    "الاحتيال المالي",
    "Chargeback",
    "حماية المتداولين",
    "الاعتراض على المدفوعات",
  ],

  keywords: [
    "كيفية استرداد الأموال من شركات التداول النصابة",
    "استرجاع الأموال من شركات التداول النصابة",
    "استرجاع الأموال من شركات الفوركس",
    "استرداد الأموال من شركات التداول",
    "استرداد الأموال بعد الاحتيال المالي",
    "استرجاع الأموال عن طريق البنك",
    "استرداد الأموال عن طريق الفيزا",
    "استرجاع الأموال من ماستركارد",
    "استرداد الأموال عن طريق التحويل البنكي",
    "كيفية تقديم طلب Chargeback",
    "ما هو Chargeback",
    "الاعتراض على عملية دفع",
    "استرداد الأموال المحولة بالعملات الرقمية",
    "استرجاع عملات USDT بعد الاحتيال",
    "كيفية استرجاع الأموال بعد النصب الإلكتروني",
    "هل يمكن استرداد الأموال من شركة نصابة",
    "مدة استرداد الأموال بعد الاحتيال",
    "نموذج طلب استرجاع الأموال من البنك",
    "احتيال شركات استرداد الأموال",
    "Forex Scam Money Recovery",
    "Forex Broker Chargeback",
  ],

  about: [
    {
      "@type": "Thing",
      name: "الاحتيال المالي",
    },
    {
      "@type": "Thing",
      name: "استرداد الأموال من شركات التداول",
    },
    {
      "@type": "Thing",
      name: "الاعتراض على المدفوعات المصرفية",
    },
    {
      "@type": "Thing",
      name: "حماية المستهلك المالي",
    },
    {
      "@type": "Thing",
      name: "الاحتيال باسترداد الأموال",
    },
  ],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "can-you-recover-your-money",
    label: "هل يمكن استرداد الأموال من شركات التداول؟",
  },
  {
    id: "first-24-hours",
    label: "ماذا تفعل خلال أول 24 ساعة؟",
  },
  {
    id: "credit-card-chargeback",
    label: "استرداد الأموال عبر Visa وMastercard",
  },
  {
    id: "bank-transfer-recovery",
    label: "استرداد الأموال المحولة بنكياً",
  },
  {
    id: "electronic-wallet-recovery",
    label: "استرداد الأموال عبر المحافظ الإلكترونية",
  },
  {
    id: "cryptocurrency-recovery",
    label: "استرداد العملات الرقمية وUSDT",
  },
  {
    id: "payment-recovery-comparison",
    label: "مقارنة طرق استرداد الأموال",
  },
  {
    id: "bank-recovery-request-template",
    label: "نماذج طلب استرداد الأموال من البنك",
  },
  {
    id: "legal-money-recovery",
    label: "استرداد الأموال عبر الإجراءات القانونية",
  },
  {
    id: "recovery-time-and-secondary-scams",
    label: "مدة الاسترداد والاحتيال المتكرر",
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

/* =========================================================
   IMMEDIATE SAFETY WARNING
========================================================= */

function ImmediateWarning() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-red-200 bg-red-50">
      <div className="flex items-center gap-2.5 border-b border-red-200 px-3.5 py-3 sm:px-4">
        <ShieldAlert
          size={23}
          className="shrink-0 text-red-700"
        />

        <div className="text-[13px] font-black text-red-800 sm:text-[16px]">
          إذا كنت تتعرض للاحتيال الآن
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 p-3.5 sm:grid-cols-2 sm:p-4">
        {[
          "أوقف إرسال الأموال فوراً.",
          "اتصل بالبنك أو مزود خدمة الدفع.",
          "لا تدفع رسوماً لتحرير رصيدك.",
          "احفظ جميع الأدلة والمحادثات.",
          "أمّن حساباتك وأوقف الوصول عن بُعد.",
          "أبلغ السلطات المختصة بالاحتيال.",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2"
          >
            <CheckCircle2
              size={17}
              className="shrink-0 text-red-700"
            />

            <span className="text-[11px] font-bold leading-6 text-red-800 sm:text-[13px]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   RECOVERY CASE TYPES
========================================================= */

function RecoveryCaseTypes() {
  const cases = [
    {
      icon: ShieldAlert,

      title: "دفع نتيجة الاحتيال",

      description:
        "حولت الأموال نتيجة معلومات مضللة أو وعود استثمارية وهمية.",

      action:
        "أبلغ البنك بالاحتيال واطلب مراجعة المعاملة واستردادها إن أمكن.",

      color: "border-amber-200 bg-amber-50",

      text: "text-amber-700",
    },
    {
      icon: CreditCard,

      title: "عملية غير مصرح بها",

      description:
        "تم استخدام بطاقتك أو حسابك لإجراء دفعة لم توافق عليها.",

      action:
        "أبلغ البنك فوراً واتبع إجراءات تأمين الحساب والاعتراض.",

      color: "border-red-200 bg-red-50",

      text: "text-red-700",
    },
    {
      icon: ArrowLeftRight,

      title: "خسارة تداول طبيعية",

      description:
        "نتجت الخسارة عن تحركات السوق أو صفقات تداول حقيقية.",

      action:
        "لا تعد الخسارة وحدها سبباً كافياً لاسترداد الإيداعات.",

      color: "border-blue-200 bg-blue-50",

      text: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="حدد طبيعة الأموال التي تريد استردادها"
      icon={<CircleDollarSign size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 md:grid-cols-3 sm:p-4">
        {cases.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 ${item.color}`}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                  <Icon size={22} className={item.text} />
                </div>

                <div className={`min-w-0 text-[13px] font-black leading-6 sm:text-[15px] ${item.text}`}>
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-700 sm:text-[13px]">
                {item.description}
              </div>

              <div className="mt-3 border-t border-slate-200 pt-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                {item.action}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ACTUAL FINANCIAL LOSS EXAMPLE
========================================================= */

function ActualLossExample() {
  const values = [
    {
      title: "إجمالي الإيداعات",
      value: "$5,000",
      color: "text-[#176ac8]",
    },
    {
      title: "المبالغ المستلمة",
      value: "$500",
      color: "text-[#14876b]",
    },
    {
      title: "صافي المبلغ المدفوع",
      value: "$4,500",
      color: "text-red-700",
    },
    {
      title: "الرصيد الظاهر بالمنصة",
      value: "$18,000",
      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="كيف تحدد المبلغ محل المطالبة؟"
      subtitle="مثال افتراضي للتوضيح"
      icon={<Calculator size={25} />}
      footer={
        <>
          صافي المدفوعات لا يمثل بالضرورة قيمة التعويض
          القانوني النهائي. كما أن الرصيد الظاهر في
          منصة غير موثوقة لا يثبت وجود أموال حقيقية
          بقيمته.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {values.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[22px] font-black sm:text-[28px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FIRST 24 HOURS
========================================================= */

function First24HoursChecklist() {
  const steps = [
    {
      icon: Phone,

      title: "إبلاغ البنك فوراً",

      description:
        "اتصل بقسم الاحتيال واطلب تسجيل بلاغ رسمي ومراجعة المدفوعات.",
    },
    {
      icon: LockKeyhole,

      title: "تأمين الحسابات",

      description:
        "غيّر كلمات المرور من جهاز آمن، وأوقف الوصول عن بُعد، وراجع البنك بشأن تجميد البطاقة.",
    },
    {
      icon: ShieldAlert,

      title: "إيقاف التحويلات الجديدة",

      description:
        "لا ترسل أي دفعة إضافية بناءً على وعود باسترداد الأموال أو السماح بالسحب.",
    },
    {
      icon: FileText,

      title: "حفظ الأدلة",

      description:
        "احتفظ بإيصالات الدفع والمحادثات وأسماء المستفيدين وروابط المواقع.",
    },
    {
      icon: Landmark,

      title: "إبلاغ السلطات",

      description:
        "قدم بلاغ احتيال لدى الجهة المختصة في بلدك واحفظ رقمه المرجعي.",
    },
    {
      icon: Clock3,

      title: "متابعة الطلب",

      description:
        "اسأل عن المهل والمستندات المطلوبة، وسجل كل تحديث يصلك بشأن الحالة.",
    },
  ];

  return (
    <Panel
      title="خطوات عاجلة خلال الساعات الأولى"
      icon={<Clock3 size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {step.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                {step.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHARGEBACK EXPLANATION
========================================================= */

function ChargebackProcess() {
  const steps = [
    {
      title: "حامل البطاقة",

      description:
        "إبلاغ البنك وتقديم تفاصيل العملية.",
    },
    {
      title: "البنك المصدر",

      description:
        "مراجعة أهلية الاعتراض والمستندات.",
    },
    {
      title: "مسار الاعتراض",

      description:
        "معالجة النزاع مع الجهات المعنية وفق القواعد المطبقة.",
    },
    {
      title: "النتيجة",

      description:
        "قبول الطلب أو رفضه أو طلب معلومات إضافية.",
    },
  ];

  return (
    <Panel
      title="كيف تعمل عملية Chargeback؟"
      subtitle="المسار المحتمل للاعتراض على معاملة البطاقة"
      icon={<CreditCard size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 lg:grid-cols-4 sm:p-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
          >
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#102747] text-[14px] font-black text-[#e8bd64] sm:h-11 sm:w-11">
              {index + 1}
            </div>

            <div className="mt-2.5 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {step.title}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ChargebackEvidence() {
  const documents = [
    "كشف حساب البطاقة وتاريخ العملية.",
    "اسم التاجر والمبلغ والعملة.",
    "إيصالات الإيداع أو الدفع.",
    "وصف دقيق لما حدث.",
    "المراسلات والوعود المقدمة لك.",
    "رقم البلاغ الرسمي إن توفر.",
  ];

  return (
    <Panel
      title="المعلومات التي قد يطلبها البنك"
      icon={<FileText size={25} />}
      footer={
        <>
          قدم المستندات التي يطلبها البنك عبر قنواته
          الرسمية فقط، ولا ترسل الرقم السري أو رمز
          التحقق أو بيانات البطاقة الكاملة لأي وسيط
          يدعي مساعدتك في الاسترداد.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {documents.map((document) => (
          <div
            key={document}
            className="flex items-center gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2.5 sm:p-3"
          >
            <CheckCircle2
              size={18}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {document}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   BANK TRANSFER RECOVERY
========================================================= */

function BankTransferRecovery() {
  const cases = [
    {
      icon: Clock3,

      title: "التحويل لم يكتمل",

      action: "طلب إيقاف التحويل",

      description:
        "قد يكون الإلغاء ممكناً إذا لم تتم معالجة الحوالة بعد، بحسب نظام البنك.",

      color: "border-emerald-200 bg-emerald-50",

      text: "text-emerald-700",
    },
    {
      icon: Landmark,

      title: "التحويل مكتمل",

      action: "طلب استدعاء الحوالة",

      description:
        "اطلب من بنكك التواصل مع البنك المستفيد ومحاولة استرداد المبلغ إن أمكن.",

      color: "border-amber-200 bg-amber-50",

      text: "text-amber-700",
    },
    {
      icon: Scale,

      title: "الأموال نُقلت لاحقاً",

      action: "التحقيق والإجراءات القانونية",

      description:
        "قد يتطلب الأمر تتبع الأموال والتعاون المصرفي أو تدخل السلطات المختصة.",

      color: "border-blue-200 bg-blue-50",

      text: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="خيارات استرداد التحويلات البنكية"
      icon={<Landmark size={25} />}
      footer={
        <>
          طلب استدعاء الحوالة لا يضمن إرجاعها.
          تعتمد النتيجة على حالة المعاملة والرصيد
          المتاح والقواعد المصرفية والقانونية ذات الصلة.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 md:grid-cols-3 sm:p-4">
        {cases.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`min-w-0 rounded-xl border p-3 sm:p-4 ${item.color}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={23}
                  className={`shrink-0 ${item.text}`}
                />

                <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>
              </div>

              <div className={`mt-2.5 text-[12px] font-black sm:text-[14px] ${item.text}`}>
                {item.action}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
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
   CRYPTOCURRENCY RECOVERY
========================================================= */

function CryptoRecoveryInformation() {
  const items = [
    {
      title: "نوع العملة",

      value: "USDT / BTC / ETH",
    },
    {
      title: "شبكة التحويل",

      value: "TRC20 / ERC20",

    },
    {
      title: "معرف المعاملة",

      value: "TXID / Transaction Hash",
    },
    {
      title: "عنوان المستلم",

      value: "Wallet Address",
    },
  ];

  return (
    <Panel
      title="البيانات المطلوبة لتوثيق تحويل العملات الرقمية"
      icon={<Bitcoin size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
          >
            <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 break-words text-[11px] font-bold leading-5 text-[#176ac8] sm:text-[13px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAYMENT RECOVERY COMPARISON
========================================================= */

const PAYMENT_METHODS = [
  {
    icon: CreditCard,

    method: "البطاقات المصرفية",

    action: "طلب اعتراض",

    destination: "البنك المصدر",

    condition: "وفق أهلية المعاملة",
  },
  {
    icon: Landmark,

    method: "التحويل البنكي",

    action: "إيقاف أو استدعاء",

    destination: "البنك المرسل",

    condition: "بحسب حالة التحويل",
  },
  {
    icon: Wallet,

    method: "المحافظ الإلكترونية",

    action: "بلاغ أو اعتراض",

    destination: "مزود خدمة الدفع",

    condition: "وفق شروط المزود",
  },
  {
    icon: Bitcoin,

    method: "العملات الرقمية",

    action: "إبلاغ وتتبع",

    destination: "المنصة والسلطات",

    condition: "لا يوجد عكس مصرفي مباشر",
  },
  {
    icon: ArrowLeftRight,

    method: "شركات الحوالات",

    action: "طلب إيقاف أو استرداد",

    destination: "شركة التحويل",

    condition: "بحسب حالة الحوالة",
  },
];

function RecoveryComparisonTable() {
  return (
    <Panel
      title="مقارنة طرق استرداد الأموال حسب وسيلة الدفع"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          يوضح الجدول المسار المناسب لبدء المطالبة،
          ولا يمثل ترتيباً مضموناً لفرص النجاح أو
          تقديراً لنسب استرداد الأموال.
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
                "الإجراء المطلوب",
                "جهة التواصل",
                "أهم الشروط",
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
            {PAYMENT_METHODS.map((item, index) => {
              const Icon = item.icon;

              return (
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
                    className="px-3 py-3.5 text-right"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={20}
                        className="shrink-0 text-[#176ac8]"
                      />

                      <span className="text-[12px] font-black text-[#102747]">
                        {item.method}
                      </span>
                    </div>
                  </th>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold text-[#176ac8]">
                    {item.action}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold text-slate-700">
                    {item.destination}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] leading-6 text-slate-600">
                    {item.condition}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 md:hidden">
        {PAYMENT_METHODS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.method}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 px-3 py-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <div className="text-[11px] font-black leading-5 text-[#102747]">
                    {item.method}
                  </div>

                  <div className="text-[10px] leading-5 text-slate-500">
                    {item.condition}
                  </div>
                </div>
              </div>

              <div className="min-w-0 text-left">
                <div className="text-[11px] font-black leading-5 text-[#176ac8]">
                  {item.action}
                </div>

                <div className="text-[10px] leading-5 text-slate-600">
                  {item.destination}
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
   BANK REQUEST TEMPLATES
========================================================= */

const BANK_REQUEST_AR = `الموضوع: طلب مراجعة واسترداد معاملة مالية مرتبطة باحتيال مشتبه به

السادة / قسم مكافحة الاحتيال والاعتراضات،

أرغب في الإبلاغ عن معاملات مالية مرتبطة بجهة ادعت تقديم خدمات التداول والاستثمار، وأشتبه في تعرضي للاحتيال المالي.

تفاصيل المعاملة:
اسم المستفيد أو التاجر: [الاسم]
تاريخ المعاملة: [التاريخ]
المبلغ والعملة: [المبلغ]
الرقم المرجعي: [رقم المعاملة]
وسيلة الدفع: [بطاقة مصرفية / تحويل بنكي]

وصف الواقعة:
[اشرح بدقة ما حدث، وكيف تمت المعاملة، وما إذا كنت قد وافقت عليها أو تمت دون إذنك].

أرجو تسجيل بلاغ رسمي ومراجعة المعاملة وتحديد ما إذا كانت مؤهلة للاعتراض أو الإيقاف أو استدعاء التحويل أو أي إجراء استرداد متاح.

كما أرجو تزويدي بالرقم المرجعي للبلاغ، والمستندات المطلوبة، والمهلة المحددة لتقديم الطلب.

أرفق المستندات والأدلة المتاحة عبر قنوات البنك الرسمية.

مع الشكر،
[الاسم]
[وسيلة التواصل المسجلة لدى البنك]`;

const BANK_REQUEST_EN = `Subject: Request for Payment Review and Recovery – Suspected Investment Fraud

Dear Fraud and Disputes Department,

I am contacting you to report financial transactions involving an entity that claimed to provide online trading and investment services. I believe I may have been a victim of investment fraud.

Transaction details:
Merchant or beneficiary: [Name]
Transaction date: [Date]
Amount and currency: [Amount]
Transaction reference: [Reference]
Payment method: [Card / Bank transfer]

Description of the incident:
[Accurately explain what happened, how the payment was made, and whether you authorized the transaction].

Please register a formal report, investigate the transaction, and assess whether a payment dispute, chargeback, transfer recall, or another recovery procedure is available.

Please provide a case reference, the applicable submission deadline, and a list of any documents required.

I will provide supporting evidence through your official secure channels.

Kind regards,
[Name]
[Registered contact information]`;

function BankRequestTemplates() {
  const templates = [
    {
      title: "نموذج طلب الاسترداد بالعربية",
      direction: "rtl" as const,
      content: BANK_REQUEST_AR,
    },
    {
      title: "English Bank Recovery Request",
      direction: "ltr" as const,
      content: BANK_REQUEST_EN,
    },
  ];

  return (
    <Panel
      title="نماذج مخاطبة البنك لطلب استرداد الأموال"
      subtitle="عدّل البيانات بين الأقواس وفق تفاصيل حالتك"
      icon={<FileText size={25} />}
      footer={
        <>
          هذه نماذج إرشادية وليست نماذج رسمية صادرة
          عن بنك محدد. لا تستخدم وصف عملية غير مصرح
          بها إذا كنت قد وافقت فعلياً على الدفع،
          وإنما اشرح كيف تم خداعك بصورة دقيقة.
        </>
      }
    >
      <div className="space-y-3 bg-[#f3f7fb] p-3 sm:p-4">
        {templates.map((template) => (
          <details
            key={template.title}
            className="group overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3.5 py-3 sm:px-4 sm:py-4 [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-2">
                <FileText
                  size={20}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {template.title}
                </div>
              </div>

              <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold text-[#176ac8] group-open:hidden sm:text-[11px]">
                عرض النموذج
              </span>

              <span className="hidden shrink-0 text-[10px] font-bold text-slate-500 group-open:block sm:text-[11px]">
                إخفاء النموذج
              </span>
            </summary>

            <div className="border-t border-slate-100 p-3 sm:p-4">
              <pre
                dir={template.direction}
                className="!m-0 select-all whitespace-pre-wrap break-words rounded-lg bg-[#f8fafc] p-3 font-sans text-[11px] leading-7 text-slate-700 sm:p-4 sm:text-[13px]"
              >
                {template.content}
              </pre>
            </div>
          </details>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MONEY RECOVERY FACTORS
========================================================= */

function RecoveryFactors() {
  const factors = [
    {
      icon: Clock3,

      title: "سرعة الإبلاغ",

      description:
        "الإبلاغ المبكر قد يتيح محاولة إيقاف الأموال قبل نقلها.",
    },
    {
      icon: CreditCard,

      title: "وسيلة الدفع",

      description:
        "تختلف آليات الاعتراض والاسترداد بين المدفوعات المصرفية والعملات الرقمية.",
    },
    {
      icon: FileText,

      title: "قوة الأدلة",

      description:
        "تساعد المستندات على إثبات المعاملة والوقائع محل التحقيق.",
    },
    {
      icon: Scale,

      title: "الاختصاص القانوني",

      description:
        "تختلف الصلاحيات والإجراءات بحسب الدول والأطراف المعنية.",
    },
    {
      icon: CircleDollarSign,

      title: "وجود الأموال",

      description:
        "قد تتعقد عملية الاسترداد إذا نُقلت الأموال إلى أطراف أخرى.",
    },
    {
      icon: ShieldCheck,

      title: "هوية المستفيد",

      description:
        "معرفة الجهة المستلمة للأموال قد تساعد في التحقيق القانوني والمالي.",
    },
  ];

  return (
    <Panel
      title="ما الذي يؤثر على إمكانية استرداد الأموال؟"
      icon={<Scale size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {factors.map((factor) => {
          const Icon = factor.icon;

          return (
            <div
              key={factor.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {factor.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                {factor.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RECOVERY SCAM WARNING
========================================================= */

function RecoveryScamWarning() {
  const risks = [
    "وعود باسترداد 100% من الأموال.",
    "رسوم جديدة لتحرير أموال مزعومة.",
    "طلب عبارة استرداد المحفظة أو رمز التحقق.",
    "ادعاء امتلاك صلاحيات خاصة لدى البنوك.",
    "طلب التحكم عن بُعد في جهازك.",
    "الضغط لإرسال مبالغ خلال وقت قصير.",
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-red-200 bg-red-50">
      <div className="flex items-center gap-3 bg-red-700 px-3.5 py-3.5 sm:px-5 sm:py-4">
        <AlertTriangle
          size={25}
          className="shrink-0 !text-white"
        />

        <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
          احذر الوقوع ضحية للاحتيال مرة ثانية
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {risks.map((risk) => (
          <div
            key={risk}
            className="flex min-w-0 items-start gap-2 rounded-xl border border-red-200 bg-white p-2.5 sm:p-3"
          >
            <AlertTriangle
              size={17}
              className="mt-0.5 shrink-0 text-red-700"
            />

            <div className="text-[10px] font-bold leading-5 text-red-800 sm:text-[12px] sm:leading-6">
              {risk}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-red-200 px-3.5 py-3 text-[11px] leading-6 text-red-800 sm:text-[12px]">
        لا تتحول أموال الضحية إلى أموال قابلة للاسترداد
        لمجرد دفع رسوم إضافية لجهة غير موثوقة.
        تحقق بصورة مستقلة من هوية أي جهة تدعي
        تقديم خدمات الاسترداد.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED GUIDES
========================================================= */

function RelatedProtectionGuides() {
  const guides = [
    {
      icon: ShieldAlert,

      title: "كشف شركات التداول النصابة",

      href: LINKS.detectScams,
    },
    {
      icon: FileText,

      title: "تقديم شكوى ضد شركة تداول",

      href: LINKS.complaints,
    },
    {
      icon: ShieldCheck,

      title: "التحقق من ترخيص شركة تداول",

      href: LINKS.verifyLicense,
    },
    {
      icon: LockKeyhole,

      title: "كيف تحمي الشركات أموال العملاء؟",

      href: LINKS.clientFunds,
    },
  ];

  return (
    <Panel
      title="أدلة بروكر العرب لحماية المتداولين"
      icon={<BookOpen size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {guides.map((guide) => {
          const Icon = guide.icon;

          return (
            <Link
              key={guide.href}
              href={guide.href}
              className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={20} />
              </div>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 !text-[#102747] sm:text-[13px]">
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
   VERIFIED BROKER RESOURCES
========================================================= */

function BrokerProtectionCTA() {
  return (
    <div className="!my-6 rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          <ShieldCheck
            size={28}
            className="text-[#e8bd64]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-black leading-7 !text-white sm:text-[19px]">
            تحقق من شركات التداول وتراخيصها
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[12px]">
            استعرض بيانات التراخيص والكيانات القانونية
            وتقييمات الوسطاء كجزء من عملية التحقق
            المستقل قبل اتخاذ أي قرار مالي مستقبلي.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.licenses}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#e8bd64] px-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <ShieldCheck
            size={17}
            className="shrink-0"
          />

          البحث عن التراخيص
        </Link>

        <Link
          href={LINKS.brokers}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/20 sm:text-[13px]"
        >
          تقييمات الشركات

          <ArrowLeft
            size={15}
            className="shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const references = [
    {
      name: "FTC",

      title:
        "إرشادات التصرف بعد التعرض للاحتيال وطلب استرداد المدفوعات",

      href: SOURCES.ftc,
    },
    {
      name: "FCA",

      title:
        "التحذير من الاحتيال المتعلق باسترداد أموال المستثمرين",

      href: SOURCES.fca,
    },
  ];

  return (
    <Panel
      title="المصادر الرسمية"
      icon={<BookOpen size={25} />}
      footer={
        <>
          المصادر صادرة عن جهات أمريكية وبريطانية.
          استُخدمت لتوضيح الإجراءات العامة والتحذيرات
          المتعلقة بالاحتيال، ولا تعني أن حقوق الاسترداد
          القانونية متطابقة في جميع الدول.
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
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:bg-blue-50 sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-black text-[#102747]">
                {reference.name}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {reference.title}
              </div>
            </div>

            <ExternalLink
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "هل يمكن استرداد الأموال من شركات التداول النصابة؟",

    answer:
      "قد يكون استرداد الأموال ممكناً في بعض الحالات، لكنه غير مضمون. يعتمد ذلك على طريقة الدفع وسرعة الإبلاغ وإمكانية الوصول إلى الأموال والأدلة والقوانين المطبقة.",
  },
  {
    question:
      "كيف أسترجع أموالي من شركة تداول عن طريق البنك؟",

    answer:
      "تواصل فوراً مع قسم الاحتيال في البنك، وقدم تفاصيل المعاملة وإيصالات الدفع والأدلة. اطلب تحديد الإجراء المتاح، سواء كان اعتراضاً على معاملة البطاقة أو إيقاف التحويل أو استدعاء الحوالة.",
  },
  {
    question:
      "هل يمكن استرداد الأموال المدفوعة عن طريق Visa أو Mastercard؟",

    answer:
      "يمكن طلب مراجعة المعاملة والاعتراض عليها من البنك الذي أصدر البطاقة. ويحدد البنك أهلية الطلب وإمكانية استخدام إجراءات Chargeback وفق طبيعة الدفع والأدلة والمهل والقواعد المطبقة.",
  },
  {
    question:
      "ما هو Chargeback في شركات التداول؟",

    answer:
      "هو إجراء للاعتراض على معاملة تمت باستخدام بطاقة مصرفية، ويجري عادة من خلال البنك المصدر للبطاقة. لا يشكل تقديم الطلب ضماناً للاسترداد، ولا يعد وسيلة لإلغاء خسائر التداول الطبيعية.",
  },
  {
    question:
      "هل يمكن تقديم Chargeback إذا وافقت على الدفع؟",

    answer:
      "قد توجد إمكانية للاعتراض على عملية وافقت عليها إذا كانت مرتبطة بخداع أو مخالفة تستوفي شروط الاعتراض المطبقة. يجب وصف الواقعة بدقة وعدم الادعاء بأن المعاملة غير مصرح بها إذا كنت قد وافقت عليها بالفعل.",
  },
  {
    question:
      "هل يمكن استرداد الأموال المحولة إلى حساب بنكي لشركة نصابة؟",

    answer:
      "قد يحاول البنك إيقاف التحويل إذا كان قيد المعالجة، أو طلب استدعائه إذا اكتمل. تعتمد النتيجة على حالة الحوالة وإمكانية الوصول إلى الأموال والإجراءات المصرفية والقانونية.",
  },
  {
    question:
      "هل يمكن استرجاع USDT بعد تحويلها إلى شركة تداول نصابة؟",

    answer:
      "لا يمكن عادة إلغاء تحويل مكتمل على شبكة البلوك تشين بالطريقة المصرفية التقليدية. ومع ذلك، يمكن إبلاغ منصة العملات الرقمية والسلطات المختصة وتقديم عنوان المحفظة ومعرف المعاملة لتقييم إمكانية التتبع أو اتخاذ إجراءات قانونية.",
  },
  {
    question:
      "كم تستغرق عملية استرداد الأموال من شركة تداول نصابة؟",

    answer:
      "لا توجد مدة موحدة. تختلف المدة بحسب وسيلة الدفع وإجراءات البنك وطبيعة التحقيق والاختصاص القانوني. وقد تستغرق المطالبات أسابيع أو أشهراً أو أكثر دون ضمان نجاحها.",
  },
  {
    question:
      "هل أستطيع استرجاع خسائري من التداول عن طريق البنك؟",

    answer:
      "لا تعد خسارة الأموال نتيجة التداول الطبيعي سبباً كافياً لاسترداد الإيداعات. تختلف هذه الحالة عن الاحتيال أو المعاملات غير المصرح بها أو المخالفات التي يمكن إثباتها.",
  },
  {
    question:
      "هل شركات استرداد الأموال من التداول موثوقة؟",

    answer:
      "يجب التحقق من هوية أي جهة تدعي تقديم خدمات الاسترداد وترخيصها ونطاق عملها. احذر الجهات التي تضمن استعادة كامل الأموال أو تطلب رسوماً لتحرير رصيد مزعوم أو الحصول على بياناتك المصرفية السرية.",
  },
  {
    question:
      "هل يجب دفع ضريبة قبل سحب الأموال من شركة تداول نصابة؟",

    answer:
      "لا تدفع مبالغ إضافية بناءً على ادعاء جهة مشبوهة بأن ضريبة أو رسوماً جديدة ستؤدي إلى تحرير الأموال. تحقق بصورة مستقلة من أي التزام ضريبي حقيقي لدى الجهة الرسمية أو مستشار مؤهل.",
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
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function ForexScamMoneyRecoveryPage() {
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
            قد يكتشف المتداول بعد إيداع أمواله لدى
            إحدى منصات الاستثمار أن الشركة التي
            يتعامل معها ليست وسيطاً مالياً حقيقياً،
            أو أن الرصيد الظاهر في حسابه لا يمكن
            سحبه رغم الوعود التي تلقاها.
          </Paragraph>

          <Paragraph>
            وفي هذه المرحلة، يصبح السؤال الأكثر
            أهمية هو: هل توجد طريقة لاستعادة
            الأموال التي تم تحويلها، وما الجهة التي
            يجب التواصل معها أولاً؟
          </Paragraph>

          <Paragraph>
            يقدم بروكر العرب في هذا الدليل شرحاً
            عملياً حول{" "}
            <Strong>
              كيفية استرداد الأموال من شركات التداول النصابة
            </Strong>
            ، مع توضيح الخيارات المتاحة عبر البنوك
            والبطاقات المصرفية والمحافظ الإلكترونية
            والعملات الرقمية، وكيفية إعداد طلب
            استرداد بصورة دقيقة.
          </Paragraph>

          <ImmediateWarning />
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="can-you-recover-your-money"
        eyebrow="إمكانية استرداد الأموال"
        title="هل يمكن استرداد الأموال من شركات التداول النصابة؟"
      >
        <Paragraph>
          نعم، قد يكون استرداد الأموال ممكناً في
          بعض حالات الاحتيال المالي، إلا أنه لا
          توجد طريقة تضمن استرجاع المبلغ بالكامل
          في جميع الحالات.
        </Paragraph>

        <Paragraph>
          تتأثر إمكانية الاسترداد بعوامل متعددة،
          أهمها وسيلة الدفع المستخدمة، والمدة التي
          مرت منذ تنفيذ التحويل، وهوية المستفيد،
          وإمكانية الوصول إلى الأموال.
        </Paragraph>

        <RecoveryCaseTypes />

        <SubHeading>
          ما المبلغ الذي يجب المطالبة باسترداده؟
        </SubHeading>

        <Paragraph>
          من المهم التمييز بين الأموال التي دفعتها
          فعلياً وبين الأرباح التي تعرضها منصة
          التداول. فقد تكون المنصة الوهمية مصممة
          لإظهار أرصدة وأرباح غير موجودة على أرض
          الواقع.
        </Paragraph>

        <ActualLossExample />

        <Paragraph>
          ابدأ بجمع جميع إيصالات الإيداعات،
          وخصم المبالغ التي استلمتها فعلياً،
          وتوثيق أي معاملات أو رسوم أخرى محل
          المطالبة. أما قيمة التعويض النهائية فتتوقف
          على طبيعة الحالة والجهة المختصة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="first-24-hours"
        eyebrow="الإجراءات العاجلة"
        title="ماذا تفعل خلال أول 24 ساعة بعد اكتشاف الاحتيال؟"
      >
        <Paragraph>
          عند اكتشاف مؤشرات قوية على تعرضك
          للاحتيال، لا تنتظر وعداً جديداً بالسحب
          من مدير الحساب، ولا ترسل أموالاً إضافية
          بناءً على ادعاء وجود ضريبة أو رسوم
          يتعين دفعها قبل تحرير الرصيد.
        </Paragraph>

        <Paragraph>
          تواصل فوراً مع البنك أو مزود خدمة الدفع
          الذي استخدمته، حتى إذا لم تجمع جميع
          المستندات بعد. يمكنك استكمال الملف لاحقاً
          وفق الطلبات التي تتلقاها.
        </Paragraph>

        <First24HoursChecklist />

        <SubHeading>
          ماذا لو منحت الشركة صلاحية التحكم في جهازك؟
        </SubHeading>

        <Paragraph>
          إذا سبق أن سمحت لشخص بالوصول إلى
          جهازك عن بُعد، أوقف الاتصال، ولا تستخدم
          الجهاز المشتبه في اختراقه لإجراء عمليات
          مصرفية قبل تأمينه.
        </Paragraph>

        <Paragraph>
          استخدم جهازاً آمناً للتواصل مع البنك
          وتغيير كلمات مرور الحسابات، واطلب
          إرشادات إضافية إذا كنت تعتقد أن بياناتك
          المالية أو هويتك تعرضت للاختراق.
        </Paragraph>

        <Note title="لا تؤخر إبلاغ البنك انتظاراً لرد الشركة">
          في حالات الاشتباه بالاحتيال، قد يكون
          الإبلاغ المبكر مهماً لمحاولة إيقاف
          المدفوعات أو تتبعها. لا يشترط أن تكون
          قد استكملت شكوى رسمية ضد الشركة قبل
          إبلاغ البنك بالمشكلة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="credit-card-chargeback"
        eyebrow="الاعتراض على مدفوعات البطاقات"
        title="استرداد الأموال من شركات التداول عبر Visa وMastercard"
      >
        <Paragraph>
          إذا استخدمت بطاقة ائتمانية أو بطاقة
          خصم لإيداع الأموال لدى شركة تداول
          مشتبه بها، يمكنك التواصل مع البنك
          الذي أصدر البطاقة وطلب مراجعة
          المعاملات المالية.
        </Paragraph>

        <Paragraph>
          يعرف أحد مسارات الاعتراض على عمليات
          الدفع بالبطاقات باسم
          {" "}
          <Strong>Chargeback</Strong>
          ، وهو إجراء يتيح للبنك معالجة نزاع
          بشأن معاملة مالية ضمن الشروط والقواعد
          المطبقة.
        </Paragraph>

        <ChargebackProcess />

        <SubHeading>
          هل يجب التواصل مع Visa أو Mastercard مباشرة؟
        </SubHeading>

        <Paragraph>
          تبدأ إجراءات الاعتراض عادة من البنك
          أو المؤسسة المالية التي أصدرت بطاقتك،
          وليس من شبكة Visa أو Mastercard مباشرة.
          يستطيع البنك مراجعة معلومات المعاملة
          وتحديد المسار المناسب وفق حالتك.
        </Paragraph>

        <SubHeading>
          هل يمكن استرداد الأموال إذا وافقت على الإيداع؟
        </SubHeading>

        <Paragraph>
          لا يعني إدخال بيانات البطاقة والموافقة
          على عملية الدفع أن جميع خيارات الاعتراض
          أصبحت مستحيلة. فقد تختلف حالة الدفع
          الناتج عن خداع أو تضليل عن حالة
          الاستخدام غير المصرح به للبطاقة.
        </Paragraph>

        <Paragraph>
          لكن يجب توضيح الوقائع بدقة، وعدم
          تقديم المعاملة على أنها عملية غير
          مصرح بها إذا كنت قد وافقت عليها
          بالفعل نتيجة ادعاءات مضللة.
        </Paragraph>

        <ChargebackEvidence />

        <SubHeading>
          ما المهلة المتاحة لتقديم طلب Chargeback؟
        </SubHeading>

        <Paragraph>
          تختلف مهل الاعتراض بحسب قواعد شبكة
          الدفع والبنك ونوع المعاملة وسبب
          الاعتراض والأنظمة المحلية. لذلك لا
          ينبغي اعتبار مدة متداولة على الإنترنت،
          مثل 120 يوماً، مهلة ثابتة لجميع الحالات.
        </Paragraph>

        <Paragraph>
          اطلب من البنك تحديد آخر موعد لتقديم
          الاعتراض، والمستندات المطلوبة،
          وكيفية متابعة نتيجة الطلب.
        </Paragraph>

        <Note title="Chargeback لا يضمن استرداد الأموال">
          قد يقبل البنك دراسة الطلب أو يرفضه
          بحسب الأدلة والأهلية. كما لا يمكن
          استخدام الاعتراض على البطاقة باعتباره
          وسيلة لإلغاء خسائر التداول الطبيعية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="bank-transfer-recovery"
        eyebrow="الحوالات البنكية"
        title="كيفية استرداد الأموال المحولة بنكياً إلى شركة تداول نصابة"
      >
        <Paragraph>
          يختلف استرداد الأموال المحولة مباشرة
          إلى حساب بنكي عن الاعتراض على عملية
          دفع باستخدام بطاقة مصرفية.
        </Paragraph>

        <Paragraph>
          إذا كان التحويل لا يزال قيد المعالجة،
          فقد تكون هناك إمكانية لطلب إيقافه.
          أما إذا اكتمل التحويل، فيمكن التواصل
          مع البنك المرسل لطلب استدعاء
          الحوالة، أو ما يعرف باسم Bank
          Transfer Recall، إن كان ذلك متاحاً.
        </Paragraph>

        <BankTransferRecovery />

        <SubHeading>
          ماذا تطلب من البنك تحديداً؟
        </SubHeading>

        <Paragraph>
          اطلب تسجيل بلاغ احتيال مالي،
          والتحقق من إمكانية إيقاف التحويل
          أو استدعائه، والتواصل مع البنك
          المستفيد وفق الإجراءات المصرفية
          المعتمدة.
        </Paragraph>

        <Paragraph>
          وإذا كان التحويل دولياً عبر شبكة
          SWIFT، فاحتفظ بالرقم المرجعي للحوالة
          وإيصال التحويل وأي بيانات مصرفية
          يوفرها بنكك بشأن مسارها.
        </Paragraph>

        <SubHeading>
          هل يستطيع البنك سحب الأموال من حساب المستفيد؟
        </SubHeading>

        <Paragraph>
          لا يعني اكتمال الحوالة أن البنك المرسل
          يستطيع خصم الأموال من حساب المستفيد
          وإعادتها تلقائياً. قد يتطلب الإجراء
          تعاون البنك المستقبل أو استيفاء شروط
          مصرفية وقانونية أو تدخل السلطات.
        </Paragraph>

        <Note title="إلغاء التحويل يختلف عن استدعائه">
          إلغاء حوالة لم تكتمل قد يكون مختلفاً
          عن استدعاء حوالة وصلت إلى المستفيد.
          اطلب من بنكك تحديد الحالة الفعلية
          للمعاملة والإجراء المتاح بشأنها.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="electronic-wallet-recovery"
        eyebrow="وسائل الدفع الإلكترونية"
        title="استرداد الأموال عبر المحافظ الإلكترونية وشركات الحوالات"
      >
        <Paragraph>
          تستخدم بعض منصات التداول مزودي دفع
          ومحافظ إلكترونية لاستقبال الإيداعات.
          وفي هذه الحالة، يجب تحديد الجهة
          التي قامت بمعالجة المعاملة فعلياً.
        </Paragraph>

        <Paragraph>
          ابدأ بإبلاغ مزود المحفظة أو شركة
          التحويل بالعملية المشبوهة، واطلب
          مراجعة حالة المدفوعات والتأكد من
          وجود آلية للاعتراض أو استرداد الأموال.
        </Paragraph>

        <SubHeading>
          ماذا لو استخدمت بطاقة بنكية لشحن المحفظة؟
        </SubHeading>

        <Paragraph>
          قد تمر الأموال بعدة معاملات مختلفة:
          دفع من البطاقة إلى المحفظة، ثم تحويل
          منفصل من المحفظة إلى المستفيد.
        </Paragraph>

        <Paragraph>
          في هذه الحالة، لا تفترض أن الاعتراض
          على عملية شحن المحفظة سيؤدي تلقائياً
          إلى إلغاء التحويل اللاحق. تواصل
          مع المحفظة والبنك، وحدد المعاملة
          التي يرتبط بها الاحتيال بصورة دقيقة.
        </Paragraph>

        <SubHeading>
          هل توفر جميع المحافظ حماية للمدفوعات؟
        </SubHeading>

        <Paragraph>
          لا. قد تستثني بعض برامج حماية
          المستخدمين التحويلات الشخصية أو
          المعاملات المالية والاستثمارية أو
          فئات معينة من المدفوعات.
        </Paragraph>

        <Paragraph>
          يجب مراجعة شروط مزود الدفع نفسه
          قبل افتراض أن أي دفعة مؤهلة للاسترداد،
          وعدم تقديم مطالبات مكررة بهدف
          استرداد المبلغ نفسه أكثر من مرة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="cryptocurrency-recovery"
        eyebrow="العملات الرقمية"
        title="هل يمكن استرداد الأموال المحولة بالعملات الرقمية وUSDT؟"
      >
        <Paragraph>
          يعد استرداد العملات الرقمية المحولة
          إلى جهات احتيالية من الحالات
          المعقدة، خصوصاً إذا تم تنفيذ التحويل
          على شبكة البلوك تشين وأصبحت المعاملة
          مكتملة.
        </Paragraph>

        <Paragraph>
          وعلى خلاف بعض المدفوعات بالبطاقات،
          لا توجد عادة آلية مصرفية تقليدية
          تسمح بإلغاء تحويل مكتمل بين
          محافظ العملات الرقمية.
        </Paragraph>

        <CryptoRecoveryInformation />

        <SubHeading>
          ما الإجراء المناسب بعد تحويل USDT؟
        </SubHeading>

        <Paragraph>
          إذا تم التحويل عبر منصة مركزية
          لتداول العملات الرقمية، أبلغ المنصة
          فوراً عن الاشتباه بالاحتيال،
          وقدم تفاصيل المعاملة وعنوان المحفظة
          المستلمة.
        </Paragraph>

        <Paragraph>
          قدم أيضاً بلاغاً لدى السلطات المختصة.
          قد تساعد بيانات المعاملة في تتبع
          حركة الأموال أو تحديد جهات مرتبطة
          بها، وقد تكون بعض إجراءات التجميد
          أو الاسترداد ممكنة وفق الصلاحيات
          القانونية المتاحة.
        </Paragraph>

        <SubHeading>
          هل يعني تتبع المحفظة إمكانية استرجاع الأموال؟
        </SubHeading>

        <Paragraph>
          لا. يمكن أن تساعد بيانات البلوك
          تشين في إثبات انتقال الأموال بين
          عناوين مختلفة، لكن معرفة مسار
          المعاملة لا تعني امتلاك صلاحية
          إعادة الأموال إلى محفظة الضحية.
        </Paragraph>

        <Note title="احذر خدمات استعادة العملات الرقمية الوهمية">
          لا تشارك المفاتيح الخاصة أو عبارة
          استرداد المحفظة مع أي شخص. ولا
          تدفع رسوماً لجهة تزعم أنها تستطيع
          عكس أي معاملة مكتملة أو اختراق
          محفظة لاسترجاع أموالك.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="payment-recovery-comparison"
        eyebrow="مقارنة وسائل الدفع"
        title="ما أفضل طريقة لاسترداد الأموال من شركات التداول النصابة؟"
      >
        <Paragraph>
          لا توجد وسيلة استرداد واحدة تناسب
          جميع حالات الاحتيال. يعتمد اختيار
          المسار على الطريقة التي استخدمتها
          لإرسال الأموال في الأصل.
        </Paragraph>

        <RecoveryComparisonTable />

        <SubHeading>
          هل يمكن استخدام أكثر من مسار لاسترداد الأموال؟
        </SubHeading>

        <Paragraph>
          نعم، يمكن أن يتزامن البلاغ لدى
          البنك مع تقديم بلاغ للجهات
          المختصة أو استشارة قانونية،
          لأن كل جهة قد تتعامل مع جانب
          مختلف من المشكلة.
        </Paragraph>

        <Paragraph>
          لكن يجب إبلاغ الأطراف المعنية
          بأي مبالغ تم استردادها أو إجراءات
          أخرى قائمة، وعدم المطالبة بتعويض
          مكرر عن الضرر نفسه.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="bank-recovery-request-template"
        eyebrow="نماذج طلب الاسترداد"
        title="نموذج طلب استرداد الأموال من البنك بالعربية والإنجليزية"
      >
        <Paragraph>
          عند التواصل مع البنك، من الأفضل
          تقديم طلب واضح يتضمن بيانات
          المعاملة ووصفاً للواقعة والإجراء
          الذي ترغب في معرفة إمكانية اتخاذه.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام أحد النموذجين التاليين
          وتعديل المعلومات وفق تفاصيل الحالة.
          اضغط على النموذج لعرضه، ثم انسخ النص
          وأكمل البيانات المطلوبة.
        </Paragraph>

        <BankRequestTemplates />

        <SubHeading>
          ماذا تفعل بعد تقديم الطلب؟
        </SubHeading>

        <Paragraph>
          احفظ الرقم المرجعي للبلاغ، واطلب
          معرفة المواعيد المحددة لاستكمال
          المستندات أو تقديم أي رد إضافي.
          احتفظ أيضاً بنسخ من المراسلات
          والردود الكتابية التي تتلقاها.
        </Paragraph>

        <Paragraph>
          وإذا رفض البنك الطلب، يمكنك
          الاستفسار عن أسباب الرفض ووجود
          مسار متاح للمراجعة أو الشكوى،
          بحسب النظام المتبع في بلدك.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="legal-money-recovery"
        eyebrow="المسار القانوني"
        title="متى تحتاج إلى محامٍ لاسترداد الأموال من شركة تداول؟"
      >
        <Paragraph>
          قد تكون الاستشارة القانونية مفيدة
          عندما يتعلق الاحتيال بمبالغ كبيرة،
          أو جهات مستفيدة في عدة دول،
          أو عندما لا تكفي الإجراءات المصرفية
          وحدها للتعامل مع المشكلة.
        </Paragraph>

        <Paragraph>
          ويمكن أن يساعد محامٍ مرخص في
          تقييم الأدلة، وتحديد الاختصاص
          القضائي، ودراسة إمكانية اتخاذ
          إجراءات مدنية أو جنائية أو طلب
          تدابير تحفظية وفق القانون المطبق.
        </Paragraph>

        <SubHeading>
          هل الشكوى لدى الهيئة الرقابية كافية لاسترداد الأموال؟
        </SubHeading>

        <Paragraph>
          لا تعني الشكوى الرقابية بالضرورة
          إصدار قرار بإعادة الأموال إلى
          الضحية. فقد تكون صلاحيات الجهة
          الرقابية مختلفة عن صلاحيات المحاكم
          أو جهات تسوية النزاعات المالية.
        </Paragraph>

        <Paragraph>
          سبق أن شرحنا إجراءات التصعيد
          والجهات المختصة ونماذج الشكاوى
          بالتفصيل في دليل{" "}
          <InternalLink href={LINKS.complaints}>
            كيفية تقديم شكوى ضد شركة تداول
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          هل تعوض صناديق حماية المستثمرين ضحايا الشركات النصابة؟
        </SubHeading>

        <Paragraph>
          تخضع صناديق التعويض لشروط قانونية
          وأهلية محددة. ولا يؤدي ادعاء
          شركة وهمية امتلاك ترخيص مالي
          إلى منح ضحاياها حقاً تلقائياً
          في التعويض من صندوق حماية المستثمرين.
        </Paragraph>

        <Paragraph>
          لمعرفة الفرق بين فصل أموال
          العملاء وصناديق التعويض وحماية
          الحسابات، راجع مقالنا حول{" "}
          <InternalLink href={LINKS.clientFunds}>
            كيفية حماية شركات التداول أموال العملاء
          </InternalLink>
          .
        </Paragraph>

        <Note title="تحقق من المحامي قبل دفع الأتعاب">
          وجود أتعاب مهنية لا يعني أن
          الخدمة القانونية احتيالية، لكن
          يجب التحقق من ترخيص المحامي،
          وعقد الخدمة ونطاقها والتكاليف
          المتوقعة، وعدم الاعتماد على ضمانات
          مسبقة لنتيجة القضية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="recovery-time-and-secondary-scams"
        eyebrow="مدة الاسترداد واحتمالات النجاح"
        title="كم يستغرق استرداد الأموال من شركات التداول النصابة؟"
      >
        <Paragraph>
          لا توجد مدة موحدة لاسترجاع
          الأموال بعد الاحتيال. فقد يتمكن
          البنك من إيقاف معاملة لم تكتمل،
          بينما قد يتطلب الاعتراض على
          معاملة مكتملة أو تتبع الأموال
          إجراءات تستمر أسابيع أو أشهراً
          أو أكثر.
        </Paragraph>

        <RecoveryFactors />

        <Paragraph>
          كما لا توجد نسبة نجاح يمكن
          تطبيقها على جميع الحالات.
          فالوعود التي تزعم استرداد الأموال
          بنسبة محددة دون دراسة الملف
          لا تعكس بالضرورة الواقع القانوني
          أو المالي لكل معاملة.
        </Paragraph>

        <SubHeading>
          احذر شركات استرداد أموال التداول الوهمية
        </SubHeading>

        <Paragraph>
          قد يتواصل مع ضحايا الاحتيال
          أشخاص يدعون أنهم محامون أو
          خبراء استرداد أو ممثلون لجهات
          رقابية، ويعرضون استعادة الأموال
          مقابل دفع مبالغ إضافية.
        </Paragraph>

        <RecoveryScamWarning />

        <Paragraph>
          وتعرف هذه الممارسات باسم
          Recovery Room Scams، وقد حذرت
          منها هيئة السلوك المالي البريطانية
          FCA، بسبب استهدافها أشخاصاً
          تعرضوا للاحتيال أو الخسارة سابقاً.
        </Paragraph>

        <Paragraph>
          لا يعني امتلاك المتصل معلومات دقيقة
          عن خسائرك أنه يعمل لدى جهة حكومية
          أو مصرفية. تحقق من هويته بصورة
          مستقلة، ولا تشارك معه بيانات
          الوصول المالي أو ترسل له أموالاً
          لتحرير رصيد مزعوم.
        </Paragraph>

        <RelatedProtectionGuides />

        <Paragraph>
          قبل التفكير في التعامل مع أي
          وسيط مستقبلاً، تعرّف على طريقة{" "}
          <InternalLink href={LINKS.verifyLicense}>
            التحقق من ترخيص شركة تداول
          </InternalLink>
          {" "}وأسس{" "}
          <InternalLink href={LINKS.chooseBroker}>
            اختيار وسيط فوركس مناسب
          </InternalLink>
          . ولا تجعل محاولة تعويض الخسارة
          السابقة سبباً لاتخاذ قرار مالي متسرع.
        </Paragraph>

        <BrokerProtectionCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 11
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول استرداد الأموال من شركات التداول النصابة"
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
              تنبيه قانوني
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              يقدم بروكر العرب هذه المعلومات لأغراض
              التوعية العامة، ولا يقدم خدمات استرداد
              الأموال أو التمثيل القانوني، ولا يضمن
              نتيجة أي مطالبة. تختلف حقوق المستخدم
              والإجراءات المتاحة بحسب الدولة والبنك
              ووسيلة الدفع وطبيعة المعاملة. يرجى
              التواصل مع الجهات الرسمية أو مستشار
              قانوني مرخص عند الحاجة.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}