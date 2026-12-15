
import type { ReactNode } from "react";
import Link from "next/link";

import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Landmark,
  Wallet,
  Clock3,
  Scale,
  ArrowLeft,
  ArrowDown,
  ExternalLink,
  Mail,
  Search,
  LockKeyhole,
  CircleDollarSign,
  ChartCandlestick,
  Ban,
  CreditCard,
  Globe2,
  FolderOpen,
  ListChecks,
  Info,
  BookOpen,
  Gavel,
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

import ComplaintTemplate from "@/app/components/editorial/ComplaintTemplate";

/* =========================================================
   ARTICLE CONFIGURATION
========================================================= */

export const revalidate = 3600;

const SLUG = "how-to-file-forex-broker-complaint";

const HERO_IMAGE =
  "/articles/how-to-file-forex-broker-complaint.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "كيفية تقديم شكوى ضد شركة تداول واسترداد حقوقك",

  seoTitle:
    "كيفية تقديم شكوى ضد شركة تداول",

  shortTitle:
    "تقديم شكوى ضد شركة تداول",

  titleMain:
    "كيفية تقديم شكوى ضد شركة تداول",

  titleHighlight:
    "واسترداد حقوقك",

  description:
    "دليل عملي لتقديم شكوى ضد شركات التداول والفوركس، وحل مشكلات رفض السحب وإغلاق الحسابات، والتصعيد إلى الجهات الرقابية، مع نماذج شكاوى رسمية وروابط تقديمها.",

  subcategory: CATEGORY,

  articleType:
    "دليل حماية المتداولين وتقديم الشكاوى",

  breadcrumb:
    "تقديم شكوى ضد شركة تداول",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "تقديم شكوى ضد شركة تداول فوركس من خلال الجهات الرقابية والمستندات القانونية وحماية حقوق المستثمرين",

  heroCaption:
    "دليل عملي لتوثيق النزاعات المالية وتقديم الشكاوى ضد شركات التداول عبر القنوات الرسمية المختصة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  licenses: "/licenses",

  licenseSearch: "/licenses#license-search",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  withdrawals:
    "/articles/how-to-withdraw-money-from-trading-account",

  saudiForex:
    "/articles/is-forex-trading-legal-in-saudi-arabia",

  uaeForex:
    "/articles/is-forex-trading-legal-in-uae",

  fca: "/licenses/fca",

  asic: "/licenses/asic",

  cysec: "/licenses/cysec",

  dfsa: "/licenses/dfsa",

  fsa: "/licenses/fsa",

  fsca: "/licenses/fsca",

  scb: "/licenses/scb",
};

/* =========================================================
   OFFICIAL REGULATORY SOURCES
========================================================= */

const OFFICIAL = {
  fca:
    "https://www.fca.org.uk/consumers/how-complain",

  fos:
    "https://www.financial-ombudsman.org.uk/",

  asic:
    "https://www.asic.gov.au/about-asic/contact-us/reporting-misconduct-to-asic/disputes-with-financial-firms",

  afca:
    "https://www.afca.org.au/",

  cysec:
    "https://www.cysec.gov.cy/en-GB/investor-protection/how-to-complain/",

  cyprusOmbudsman:
    "https://www.financialombudsman.gov.cy/",

  uae:
    "https://www.uaecma.gov.ae/en/services/submit-a-complaint-related-to-capital-market-transactions",

  dfsa:
    "https://www.dfsa.ae/your-resources/consumer/complaints",

  fsra:
    "https://www.adgm.com/operating-in-adgm/additional-obligations-of-financial-services-entities/enforcement/complaints",

  saudi:
    "https://investorprotection.cma.gov.sa/ar/Services/ServiceDetails/10",

  saudiReport:
    "https://investorprotection.cma.gov.sa/ar/Services/ServiceDetails/13",

  kuwait:
    "https://www.cma.gov.kw/web/cma/reports-and-complaints",

  qfma:
    "https://www.qfma.org.qa/Arabic/InvestorProtection/ComplaintOrReport",

  qfcra:
    "https://www.qfcra.com/how-to-make-your-complaint/",

  qfcraForm:
    "https://www.qfcra.com/customer-dispute-resolution-scheme-e-form/",

  seychelles:
    "https://fsaseychelles.sc/complaint-handling",

  mauritius:
    "https://www.fscmauritius.org/media-corner/consumer-protection/complaints-handling",

  southAfrica:
    "https://www.fsca.co.za/Consumers/",

  bahamas:
    "https://scb.gov.bs/complaints/",

  bvi:
    "https://www.bvifsc.vg/contact-us",

  scamReport:
    "https://www.fca.org.uk/consumers/report-scam",

  recoveryScams:
    "https://www.fca.org.uk/consumers/recovery-room-scams",
};

/* =========================================================
   REGULATOR DATA
========================================================= */

type Regulator = {
  id: string;
  flag: string;
  code: string;
  name: string;
  country: string;
  group: "major" | "gcc" | "international";
  responseTime: string;
  disputeBody: string;
  description: string;
  limitation: string;
  officialUrl: string;
  officialLabel?: string;
  licenseHref?: string;
  escalationUrl?: string;
  escalationLabel?: string;
};

const REGULATORS: Regulator[] = [
  {
    id: "fca",
    flag: "🇬🇧",
    code: "FCA",
    name: "هيئة السلوك المالي البريطانية",
    country: "المملكة المتحدة",
    group: "major",
    responseTime: "8 أسابيع عادةً",
    disputeBody: "Financial Ombudsman Service",
    description:
      "ابدأ بتقديم شكوى رسمية إلى الشركة الخاضعة للرقابة البريطانية. إذا لم تُحل المشكلة أو انقضت المهلة المطبقة، يمكنك طلب مراجعة الشكوى لدى أمين المظالم المالي عند استيفاء شروط الأهلية.",
    limitation:
      "توجد استثناءات لمهلة الرد العامة. وعادةً يجب مراعاة مهلة الستة أشهر من تاريخ الرد النهائي لإحالة الشكوى إلى أمين المظالم.",
    officialUrl: OFFICIAL.fca,
    licenseHref: LINKS.fca,
    escalationUrl: OFFICIAL.fos,
    escalationLabel: "أمين المظالم المالي",
  },
  {
    id: "asic",
    flag: "🇦🇺",
    code: "ASIC",
    name: "هيئة الأوراق المالية والاستثمارات الأسترالية",
    country: "أستراليا",
    group: "major",
    responseTime: "بحسب نوع الشكوى",
    disputeBody: "AFCA",
    description:
      "قدّم الشكوى أولاً إلى قسم الشكاوى الداخلي لدى الشركة. إذا لم تُحل، يمكن إحالتها إلى الهيئة الأسترالية للشكاوى المالية AFCA عند انطباق اختصاصها وشروط العضوية والأهلية.",
    limitation:
      "تختلف الشكوى الفردية عن البلاغ الرقابي إلى ASIC، ولا تتولى الهيئة عادةً الفصل في مطالبات التعويض الفردية.",
    officialUrl: OFFICIAL.asic,
    licenseHref: LINKS.asic,
    escalationUrl: OFFICIAL.afca,
    escalationLabel: "تسوية النزاع عبر AFCA",
  },
  {
    id: "cysec",
    flag: "🇨🇾",
    code: "CySEC",
    name: "هيئة الأوراق المالية والبورصات القبرصية",
    country: "قبرص",
    group: "major",
    responseTime: "شهران عادةً",
    disputeBody: "Financial Ombudsman",
    description:
      "قدّم شكوى إلى شركة الاستثمار القبرصية واحصل على الرقم المرجعي الخاص بها. تشير إجراءات CySEC إلى تأكيد الاستلام خلال خمسة أيام، والرد خلال شهرين، مع إمكانية امتداد المعالجة إلى ثلاثة أشهر وفق الشروط.",
    limitation:
      "لا تفصل CySEC في مطالبات التعويض الفردية. راجع أهلية التصعيد إلى أمين المظالم المالي، وانتبه إلى مهلة الإحالة المحددة في الإجراءات الرسمية.",
    officialUrl: OFFICIAL.cysec,
    licenseHref: LINKS.cysec,
    escalationUrl: OFFICIAL.cyprusOmbudsman,
    escalationLabel: "أمين المظالم القبرصي",
  },
  {
    id: "uae-cma",
    flag: "🇦🇪",
    code: "CMA",
    name: "هيئة سوق المال الإماراتية",
    country: "الإمارات العربية المتحدة",
    group: "gcc",
    responseTime: "وفق إجراءات الهيئة",
    disputeBody: "قنوات شكاوى معاملات أسواق المال",
    description:
      "يمكن استخدام خدمة تقديم الشكاوى المتعلقة بمعاملات أسواق المال إذا كانت الواقعة والجهة المعنية تدخلان ضمن اختصاص الهيئة الاتحادية.",
    limitation:
      "تحقق من طبيعة النشاط المرخص، فقد يقتصر ترخيص الكيان المحلي على الترويج أو التعريف دون تنفيذ التداولات.",
    officialUrl: OFFICIAL.uae,
  },
  {
    id: "dfsa",
    flag: "🇦🇪",
    code: "DFSA",
    name: "سلطة دبي للخدمات المالية",
    country: "مركز دبي المالي العالمي",
    group: "gcc",
    responseTime: "بحسب طبيعة الشكوى",
    disputeBody: "إجراءات الشكاوى لدى DFSA",
    description:
      "تستقبل السلطة الشكاوى المكتوبة ذات الصلة بالأنشطة الواقعة ضمن اختصاصها التنظيمي في مركز دبي المالي العالمي.",
    limitation:
      "وجود مكتب للشركة في دبي لا يعني تلقائياً أنها خاضعة لرقابة DFSA، ولا يضمن البلاغ الرقابي الحصول على تعويض.",
    officialUrl: OFFICIAL.dfsa,
    licenseHref: LINKS.dfsa,
  },
  {
    id: "fsra",
    flag: "🇦🇪",
    code: "FSRA",
    name: "سلطة تنظيم الخدمات المالية",
    country: "سوق أبوظبي العالمي",
    group: "gcc",
    responseTime: "بحسب إجراءات المعالجة",
    disputeBody: "FSRA Complaints",
    description:
      "يمكن تقديم شكوى باستخدام النموذج الرسمي لدى سلطة تنظيم الخدمات المالية إذا كانت مرتبطة بكيان أو نشاط يقع ضمن اختصاصها.",
    limitation:
      "يجب التحقق من الكيان القانوني والأنشطة المصرح له بها داخل سوق أبوظبي العالمي.",
    officialUrl: OFFICIAL.fsra,
  },
  {
    id: "saudi-cma",
    flag: "🇸🇦",
    code: "CMA",
    name: "هيئة السوق المالية السعودية",
    country: "المملكة العربية السعودية",
    group: "gcc",
    responseTime: "وفق الإجراءات الرسمية",
    disputeBody: "هيئة السوق المالية واللجان المختصة",
    description:
      "توفر الهيئة خدمة لتقديم الشكاوى التي تندرج ضمن نظام السوق المالية ولوائحه التنفيذية، إضافة إلى قنوات الإبلاغ عن المخالفات.",
    limitation:
      "لا يعني وجود المتداول في السعودية أن كل نزاع مع وسيط أجنبي يخضع لاختصاص الهيئة أو لجان منازعات الأوراق المالية.",
    officialUrl: OFFICIAL.saudi,
    escalationUrl: OFFICIAL.saudiReport,
    escalationLabel: "الإبلاغ عن مخالفة",
  },
  {
    id: "kuwait-cma",
    flag: "🇰🇼",
    code: "CMA",
    name: "هيئة أسواق المال الكويتية",
    country: "الكويت",
    group: "gcc",
    responseTime: "وفق نوع الطلب",
    disputeBody: "أمانة سر لجنة الشكاوى والتظلمات",
    description:
      "تتيح الهيئة قنوات لتقديم الشكاوى والبلاغات المتعلقة بالمخالفات والأنشطة الداخلة ضمن نطاق رقابتها، مع إمكانية إرفاق المستندات المؤيدة.",
    limitation:
      "تختلف الشكوى من ذي مصلحة عن البلاغ المتعلق بمخالفة، كما يجب تحديد الجهة صاحبة الاختصاص.",
    officialUrl: OFFICIAL.kuwait,
  },
  {
    id: "qfma",
    flag: "🇶🇦",
    code: "QFMA",
    name: "هيئة قطر للأسواق المالية",
    country: "قطر",
    group: "gcc",
    responseTime: "بحسب إجراءات الهيئة",
    disputeBody: "خدمات حماية المستثمر",
    description:
      "يمكن تقديم شكوى أو بلاغ بشأن ممارسات الأشخاص والجهات الخاضعة للهيئة إذا كانت الواقعة تدخل ضمن اختصاصها.",
    limitation:
      "تختلف اختصاصات QFMA عن اختصاصات هيئة تنظيم مركز قطر للمال.",
    officialUrl: OFFICIAL.qfma,
  },
  {
    id: "qfcra",
    flag: "🇶🇦",
    code: "QFCRA",
    name: "هيئة تنظيم مركز قطر للمال",
    country: "مركز قطر للمال",
    group: "gcc",
    responseTime: "وفق قواعد CDRS",
    disputeBody: "Customer Dispute Resolution Scheme",
    description:
      "إذا لم تُحل الشكوى مع الشركة المرخصة لدى مركز قطر للمال، فقد يكون من الممكن إحالتها إلى نظام تسوية منازعات العملاء CDRS وفق شروطه.",
    limitation:
      "يجب التأكد من أهلية العميل والشركة ونوع النزاع قبل إحالة المطالبة.",
    officialUrl: OFFICIAL.qfcra,
    escalationUrl: OFFICIAL.qfcraForm,
    escalationLabel: "نموذج تسوية النزاع",
  },
  {
    id: "seychelles",
    flag: "🇸🇨",
    code: "FSA",
    name: "هيئة الخدمات المالية في سيشل",
    country: "سيشل",
    group: "international",
    responseTime: "21 يوم عمل قبل التصعيد",
    disputeBody: "FSA Complaint Handling",
    description:
      "توضح صفحة الشكاوى الرسمية ضرورة منح مقدم الخدمة المالية 21 يوم عمل للبت في الشكوى قبل تصعيدها إلى الهيئة، مع تقديم إثبات الشكوى السابقة والمستندات ذات الصلة.",
    limitation:
      "تقبل الهيئة الشكاوى وفق اختصاصها ومتطلبات اللغة والمستندات. تقديم الشكوى لا يعني ضمان التعويض.",
    officialUrl: OFFICIAL.seychelles,
    licenseHref: LINKS.fsa,
  },
  {
    id: "mauritius",
    flag: "🇲🇺",
    code: "FSC",
    name: "لجنة الخدمات المالية في موريشيوس",
    country: "موريشيوس",
    group: "international",
    responseTime: "وفق الجهة المختصة",
    disputeBody: "Financial Services Ombudsperson / FSC",
    description:
      "تحقق من إمكانية تقديم الشكوى إلى أمين المظالم للخدمات المالية، أو إلى FSC إذا كانت الشكوى خارج اختصاص أمين المظالم وضمن اختصاص اللجنة.",
    limitation:
      "لا تشمل جميع التراخيص وفئات العملاء بالضرورة آلية التسوية نفسها.",
    officialUrl: OFFICIAL.mauritius,
  },
  {
    id: "south-africa",
    flag: "🇿🇦",
    code: "FSCA",
    name: "هيئة سلوك القطاع المالي",
    country: "جنوب أفريقيا",
    group: "international",
    responseTime: "بحسب نوع النزاع",
    disputeBody: "جهة تسوية النزاعات المختصة",
    description:
      "يمكن إبلاغ FSCA بالمخالفات ذات الصلة باختصاصها الرقابي. أما النزاعات التعاقدية والمطالبات الفردية فقد تتطلب الرجوع إلى جهة أمين المظالم المختصة.",
    limitation:
      "يجب التحقق من نوع الترخيص والخدمة، لأن الترخيص لا يشمل بالضرورة جميع أنشطة المشتقات المالية.",
    officialUrl: OFFICIAL.southAfrica,
    licenseHref: LINKS.fsca,
  },
  {
    id: "bahamas",
    flag: "🇧🇸",
    code: "SCB",
    name: "هيئة الأوراق المالية في جزر البهاما",
    country: "جزر البهاما",
    group: "international",
    responseTime: "بحسب التحقيق",
    disputeBody: "Securities Commission Complaints",
    description:
      "تستقبل الهيئة الشكاوى المتعلقة بالمخالفات المحتملة للقوانين التي تشرف على تنفيذها، بما في ذلك بعض حالات الاحتيال والممارسات غير السليمة.",
    limitation:
      "التحقيق الرقابي لا يساوي حكماً بالتعويض أو ضماناً لاستعادة الرصيد.",
    officialUrl: OFFICIAL.bahamas,
    licenseHref: LINKS.scb,
  },
  {
    id: "bvi",
    flag: "🇻🇬",
    code: "FSC BVI",
    name: "لجنة الخدمات المالية",
    country: "جزر العذراء البريطانية",
    group: "international",
    responseTime: "يُراجع مع الجهة",
    disputeBody: "Financial Services Commission",
    description:
      "ابدأ بإجراءات الشكاوى لدى الشركة، ثم تواصل مع اللجنة عبر بيانات الاتصال الرسمية للاستفسار عن القناة المختصة بنزاعك أو بالمخالفة التنظيمية المحتملة.",
    limitation:
      "لا تفترض أن اللجنة تعمل كجهة تحكيم أو تضمن تسوية مطالبتك المالية.",
    officialUrl: OFFICIAL.bvi,
    officialLabel: "التواصل مع الجهة الرقابية",
  },
];

const sources = [
  ...REGULATORS.map((regulator) => ({
    title: `${regulator.code} — ${regulator.name}`,
    url: regulator.officialUrl,
  })),
  {
    title: "Financial Ombudsman Service — المملكة المتحدة",
    url: OFFICIAL.fos,
  },
  {
    title: "AFCA — الهيئة الأسترالية للشكاوى المالية",
    url: OFFICIAL.afca,
  },
  {
    title: "Financial Ombudsman — قبرص",
    url: OFFICIAL.cyprusOmbudsman,
  },
  {
    title: "FCA — الإبلاغ عن الاحتيال المالي",
    url: OFFICIAL.scamReport,
  },
  {
    title: "FCA — التحذير من احتيال استرداد الأموال",
    url: OFFICIAL.recoveryScams,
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
    "شكاوى شركات التداول",
    "حماية المستثمرين",
    "تراخيص شركات الفوركس",
    "رفض سحب الأموال",
    "الاحتيال المالي",
    "الجهات الرقابية",
    "استرداد الأموال",
  ],

  keywords: [
    "كيفية تقديم شكوى ضد شركة تداول",
    "تقديم شكوى ضد شركة فوركس",
    "كيف اشتكي على شركة تداول",
    "شكوى ضد وسيط فوركس",
    "شركة التداول ترفض سحب الأموال",
    "استرداد الأموال من شركات التداول",
    "شركة التداول أغلقت حسابي",
    "شكاوى شركات التداول المرخصة",
    "شكوى ضد شركة تداول نصابة",
    "تقديم شكوى ضد شركة تداول في السعودية",
    "تقديم شكوى ضد شركة تداول في الإمارات",
    "تقديم شكوى ضد شركة تداول في الكويت",
    "شكوى شركات التداول في قطر",
    "كيفية تقديم شكوى FCA",
    "تقديم شكوى CySEC",
    "شكوى ASIC",
    "شكوى FSA سيشل",
    "نموذج شكوى ضد شركة تداول",
    "الاحتيال المالي في الفوركس",
    "رفض السحب من شركات الفوركس",
    "التلاعب في منصات التداول",
  ],

  about: [
    {
      "@type": "Thing",
      name: "شكاوى شركات التداول",
    },
    {
      "@type": "Thing",
      name: "حماية المستثمرين",
    },
    {
      "@type": "Thing",
      name: "تسوية النزاعات المالية",
    },
    {
      "@type": "Thing",
      name: "الرقابة المالية",
    },
    {
      "@type": "Thing",
      name: "الاحتيال المالي",
    },
    {
      "@type": "Thing",
      name: "استرداد الأموال",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Complaints",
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
    id: "how-to-complain",
    label: "كيفية تقديم شكوى ضد شركة تداول",
  },
  {
    id: "valid-complaints",
    label: "متى يحق لك تقديم شكوى؟",
  },
  {
    id: "dispute-vs-fraud",
    label: "الفرق بين النزاع المالي والاحتيال",
  },
  {
    id: "complaint-steps",
    label: "خطوات تقديم الشكوى",
  },
  {
    id: "required-documents",
    label: "المستندات والأدلة المطلوبة",
  },
  {
    id: "complaint-templates",
    label: "نماذج شكاوى جاهزة للنسخ",
  },
  {
    id: "withdrawal-complaints",
    label: "الشكوى بسبب رفض السحب",
  },
  {
    id: "regulated-broker-complaints",
    label: "الشكاوى ضد الشركات المرخصة",
  },
  {
    id: "regulator-complaints",
    label: "تقديم الشكوى حسب الترخيص",
  },
  {
    id: "saudi-complaints",
    label: "تقديم شكوى في السعودية",
  },
  {
    id: "uae-complaints",
    label: "تقديم شكوى في الإمارات",
  },
  {
    id: "kuwait-qatar-complaints",
    label: "تقديم شكوى في الكويت وقطر",
  },
  {
    id: "unregulated-brokers",
    label: "الشكاوى ضد الشركات غير المرخصة",
  },
  {
    id: "recover-money",
    label: "هل يمكن استرداد الأموال؟",
  },
  {
    id: "recovery-scams",
    label: "احتيال شركات استرداد الأموال",
  },
  {
    id: "complaint-duration",
    label: "مدة معالجة الشكاوى",
  },
  {
    id: "practical-cases",
    label: "أمثلة عملية على الشكاوى",
  },
  {
    id: "avoid-future-problems",
    label: "كيفية تجنب المشكلات مستقبلاً",
  },
  {
    id: "conclusion",
    label: "خلاصة بروكر العرب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة والمصادر",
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white">
      {children}

      <span className="text-[14px] font-black sm:text-[16px]">
        {title}
      </span>
    </div>
  );
}

function FlagBadge({
  flag,
  size = "md",
}: {
  flag: string;
  size?: "sm" | "md";
}) {
  const countryCode = Array.from(flag)
    .map((character) =>
      String.fromCharCode(
        (character.codePointAt(0) ?? 0) - 127462 + 97
      )
    )
    .join("");

  if (!/^[a-z]{2}$/.test(countryCode)) {
    return null;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/${countryCode}.svg`}
      alt={`${countryCode.toUpperCase()} flag`}
      loading="lazy"
      decoding="async"
      className={`inline-block shrink-0 rounded-[3px] object-contain ${
        size === "sm"
          ? "h-[17px] w-[25px] sm:h-[21px] sm:w-[31px]"
          : "h-[25px] w-[37px] sm:h-[30px] sm:w-[45px]"
      }`}
    />
  );
}



function OfficialButton({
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
      className="flex min-h-[36px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-1.5 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:py-2 sm:text-[12px]"
    >
      {children}

      <ExternalLink
        size={15}
        className="shrink-0"
      />
    </a>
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
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="flex items-center gap-2 text-[14px] font-black text-amber-900">
        <AlertTriangle size={21} className="shrink-0" />
        {title}
      </div>

      <div className="mt-2 text-[13px] leading-7 text-amber-900">
        {children}
      </div>
    </div>
  );
}

function StaticChecklist({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="!my-5 space-y-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
        >
          <CheckCircle2
            size={18}
            className="mt-1 shrink-0 text-[#14876b]"
          />

          <span className="text-[13px] leading-7 text-slate-700">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   COMPLAINT DECISION FLOW
========================================================= */

function ComplaintDecisionFlow() {
  const paths = [
    {
      title: "نزاع مع شركة مالية",

      subtitle: "شركة مرخصة أو يُعتقد أنها مرخصة",

      icon: ShieldCheck,

      color: "#176ac8",

      panel: "border-blue-200 bg-[#f1f7fd]",

      steps: [
        "تحقق من الكيان القانوني",
        "وثّق المشكلة والمبلغ محل النزاع",
        "قدّم شكوى رسمية للشركة",
        "صعّد للجهة المختصة عند الأهلية",
      ],
    },
    {
      title: "اشتباه بوقوع احتيال",

      subtitle: "شركة وهمية أو جهة مشبوهة",

      icon: ShieldAlert,

      color: "#c34b45",

      panel: "border-red-200 bg-red-50",

      steps: [
        "أوقف التحويلات فوراً",
        "احفظ المستندات والأدلة",
        "تواصل مع البنك أو مزود الدفع",
        "أبلغ السلطات والجهة الرقابية",
      ],
    },
  ];

  return (
    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
    >
      <PanelHeader title="هل تواجه مشكلة مع شركة تداول؟">
        <Scale size={22} className="shrink-0 text-[#b8d8ff]" />
      </PanelHeader>

      <div className="p-3 sm:p-5">
        <div className="mx-auto max-w-sm rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3.5 text-center">
          <div className="text-[15px] font-black text-[#102747]">
            حدد طبيعة المشكلة أولاً
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-600">
            اختر المسار المناسب لحالتك
          </div>
        </div>

        <div className="flex justify-center py-2.5">
          <ArrowDown size={23} className="text-slate-400" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {paths.map((path) => {
            const Icon = path.icon;

            return (
              <div
                key={path.title}
                className={`min-w-0 overflow-hidden rounded-xl border ${path.panel}`}
              >
                <div
                  className="flex items-center gap-2 px-3.5 py-3 text-white"
                  style={{ backgroundColor: path.color }}
                >
                  <Icon size={22} className="shrink-0" />

                  <span className="text-[14px] font-black">
                    {path.title}
                  </span>
                </div>

                <div className="p-3">
                  <div className="mb-3 text-[12px] font-bold leading-6 text-slate-600">
                    {path.subtitle}
                  </div>

                  <div className="space-y-2">
                    {path.steps.map((step, index) => (
                      <div
                        key={step}
                        className="flex items-center gap-2 rounded-lg border border-white bg-white/90 p-2.5"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[12px] font-black text-white"
                          style={{ backgroundColor: path.color }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[12px] font-bold leading-6 text-slate-700">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center py-2.5">
          <ArrowDown size={23} className="text-slate-400" />
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-[14px] font-black text-[#14876b]">
            <Gavel size={20} />
            المطالبة بالحقوق أو التعويض
          </div>

          <div className="mt-1 text-[12px] leading-7 text-slate-700">
            وفق الاختصاص القانوني والأدلة وشروط الأهلية،
            دون ضمان استرداد الأموال.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TYPES OF COMPLAINTS
========================================================= */

const COMPLAINT_TYPES = [
  {
    title: "رفض سحب الأموال",
    icon: Wallet,
    description:
      "تأخير غير مبرر أو رفض طلب سحب مستوفٍ للشروط المعلنة.",
    evidence:
      "رقم طلب السحب، تاريخ الطلب، حالة المعالجة والمراسلات.",
  },
  {
    title: "مشكلات تنفيذ الصفقات",
    icon: ChartCandlestick,
    description:
      "تنفيذ أوامر بصورة يُشتبه في مخالفتها لشروط الحساب وسياسة التنفيذ.",
    evidence:
      "رقم الصفقة، توقيت التنفيذ، سجل المنصة والأسعار.",
  },
  {
    title: "إغلاق حساب التداول",
    icon: LockKeyhole,
    description:
      "تجميد الحساب أو تقييد الوصول إلى الرصيد دون تفسير كافٍ.",
    evidence:
      "إشعار الإغلاق، اتفاقية العميل وكشف الحساب.",
  },
  {
    title: "رسوم غير معلنة",
    icon: CircleDollarSign,
    description:
      "خصم عمولات أو رسوم يُحتمل أن تتعارض مع الشروط المتفق عليها.",
    evidence:
      "جدول الرسوم، كشف الحساب وتفاصيل المبالغ المخصومة.",
  },
  {
    title: "الاحتيال المالي",
    icon: ShieldAlert,
    description:
      "انتحال هوية شركة مرخصة أو طلب تحويل الأموال عبر وسائل مشبوهة.",
    evidence:
      "إيصالات التحويل، رابط الموقع والمحادثات.",
  },
  {
    title: "التداول دون إذن",
    icon: Ban,
    description:
      "فتح صفقات دون تفويض صحيح أو تجاوز حدود التفويض الممنوح.",
    evidence:
      "سجلات الصفقات، اتفاقية التفويض ومراسلات العميل.",
  },
];

function ComplaintTypeCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {COMPLAINT_TYPES.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
                <Icon size={23} />
              </span>

              <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <span className="mr-auto text-[11px] font-bold text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700">
              {item.description}
            </p>

            <div className="mt-3 rounded-lg bg-[#f3f7fb] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-[#176ac8]">
                <FileText size={15} />
                الأدلة المطلوبة
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600">
                {item.evidence}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FINANCIAL DISPUTE VS FRAUD
========================================================= */

function DisputeComparison() {
  const rows = [
    {
      title: "طبيعة الحالة",
      dispute: "خلاف على تنفيذ اتفاقية أو خدمة مالية.",
      fraud: "اشتباه بالخداع أو الاستيلاء على الأموال.",
    },
    {
      title: "الإجراء الأول",
      dispute: "توثيق النزاع وتقديم شكوى للشركة.",
      fraud: "إيقاف الدفع والتواصل مع البنك فوراً.",
    },
    {
      title: "جهة التصعيد",
      dispute: "الجهة الرقابية أو جهة تسوية النزاعات.",
      fraud: "الشرطة والجهات المالية المختصة.",
    },
    {
      title: "الأدلة الأساسية",
      dispute: "العقود وكشوف الحساب والصفقات.",
      fraud: "التحويلات والمحادثات وهوية المستفيد.",
    },
    {
      title: "استرداد الأموال",
      dispute: "بحسب المسؤولية والأهلية ونتيجة التسوية.",
      fraud: "بحسب إمكانية تتبع الأموال والإجراءات القانونية.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="النزاع المالي مقابل الاحتيال">
        <Scale size={21} className="text-[#b8d8ff]" />
      </PanelHeader>

      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-right">
          <thead>
            <tr>
              <th className="w-[25%] bg-[#edf3f9] p-3 text-[13px] font-black text-[#102747]">
                المقارنة
              </th>

              <th className="w-[37.5%] bg-blue-50 p-3 text-[13px] font-black text-[#176ac8]">
                نزاع مالي
              </th>

              <th className="w-[37.5%] bg-red-50 p-3 text-[13px] font-black text-[#c34b45]">
                اشتباه بالاحتيال
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.title}
                className={`border-t border-slate-200 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th className="p-3 align-top text-[13px] font-black leading-7 text-[#102747]">
                  {row.title}
                </th>

                <td className="border-r border-slate-100 p-3 align-top text-[13px] leading-7 text-slate-700">
                  {row.dispute}
                </td>

                <td className="border-r border-slate-100 p-3 align-top text-[13px] leading-7 text-slate-700">
                  {row.fraud}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div key={row.title}>
            <div className="bg-[#edf3f9] px-3 py-2 text-[12px] font-black text-[#102747]">
              {row.title}
            </div>

            <div className="grid grid-cols-2">
              <div className="min-w-0 border-l border-slate-200 bg-[#f7fbff] p-3">
                <div className="mb-1 text-[11px] font-black text-[#176ac8]">
                  نزاع مالي
                </div>

                <div className="text-[12px] leading-6 text-slate-700">
                  {row.dispute}
                </div>
              </div>

              <div className="min-w-0 bg-red-50/50 p-3">
                <div className="mb-1 text-[11px] font-black text-[#c34b45]">
                  اشتباه بالاحتيال
                </div>

                <div className="text-[12px] leading-6 text-slate-700">
                  {row.fraud}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   COMPLAINT STEPS
========================================================= */

const COMPLAINT_STEPS = [
  {
    title: "حدد الكيان القانوني للشركة",

    icon: Building2,

    description:
      "استخرج الاسم القانوني ورقم الترخيص من اتفاقية العميل ورسالة فتح الحساب. تحقق من السجل الرسمي لتحديد الجهة التي تشرف على حسابك.",
  },
  {
    title: "وثّق المشكلة والمبلغ",

    icon: FolderOpen,

    description:
      "رتب الأحداث حسب التاريخ، وحدد المبلغ محل النزاع، واجمع إيصالات التحويل وكشوف الحساب وأرقام الطلبات أو الصفقات.",
  },
  {
    title: "قدّم شكوى رسمية مكتوبة",

    icon: Mail,

    description:
      "استخدم البريد الرسمي لقسم الشكاوى أو الامتثال أو النموذج المعتمد لدى الشركة. اذكر الوقائع والحل المطلوب بوضوح.",
  },
  {
    title: "احصل على رقم متابعة الشكوى",

    icon: FileText,

    description:
      "اطلب تأكيداً باستلام الشكوى ورقماً مرجعياً، واحتفظ بنسخة من الرسالة والمرفقات وإثبات تاريخ الإرسال.",
  },
  {
    title: "راجع الرد والمهلة المطبقة",

    icon: Clock3,

    description:
      "راجع المدة القانونية أو التنظيمية لمعالجة الشكاوى. لا تفترض أن جميع الشركات تخضع للمهلة نفسها.",
  },
  {
    title: "صعّد الشكوى إلى الجهة المختصة",

    icon: Landmark,

    description:
      "إذا تعذر الحل، تحقق من إجراءات تقديم الشكوى إلى الجهة الرقابية أو جهة تسوية النزاعات، وأرفق الرد النهائي وإثبات التواصل السابق.",
  },
  {
    title: "قيّم الخيارات القانونية المتاحة",

    icon: Gavel,

    description:
      "قد تحتاج بعض المطالبات إلى وساطة أو تحكيم أو إجراء قضائي. استعن بمحامٍ مؤهل عند الحاجة، خصوصاً في النزاعات العابرة للحدود.",
  },
];

function ComplaintSteps() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="7 خطوات لتقديم شكوى رسمية">
        <ListChecks size={22} className="text-[#b8d8ff]" />
      </PanelHeader>

      <div className="p-3 sm:p-4">
        {COMPLAINT_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title}>
              <div className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-white">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[14px] font-black leading-7 text-[#102747]">
                    <span className="text-[#176ac8]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>

                    {step.title}
                  </div>

                  <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {step.description}
                  </div>
                </div>
              </div>

              {index !== COMPLAINT_STEPS.length - 1 && (
                <div className="flex w-[54px] justify-center py-1.5">
                  <ArrowDown size={19} className="text-slate-400" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   LEGAL ENTITY VISUALIZATION
========================================================= */

function LegalEntityDiagram() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="أي ترخيص يحمي حساب التداول الخاص بك؟">
        <Building2 size={22} className="text-[#b8d8ff]" />
      </PanelHeader>

      <div className="p-4 sm:p-5">
        <div className="mx-auto max-w-sm rounded-xl bg-[#102747] p-4 text-center text-white">
          <Building2 size={27} className="mx-auto mb-2" />

          <div className="text-[16px] font-black">
            العلامة التجارية لشركة التداول
          </div>

          <div className="mt-1 text-[12px] text-slate-300">
            مجموعة مالية افتراضية
          </div>
        </div>

        <div className="flex justify-center py-2">
          <ArrowDown size={22} className="text-slate-400" />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              flag: "🇬🇧",
              code: "FCA",
              country: "بريطانيا",
              active: false,
            },
            {
              flag: "🇨🇾",
              code: "CySEC",
              country: "قبرص",
              active: false,
            },
            {
              flag: "🇸🇨",
              code: "FSA",
              country: "سيشل",
              active: true,
            },
          ].map((item) => (
            <div
              key={item.code}
              className={`min-w-0 rounded-xl border p-2.5 text-center sm:p-4 ${
                item.active
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-slate-200 bg-[#f8fafc]"
              }`}
            >
              <div className="flex items-center justify-center">
  <FlagBadge flag={item.flag} />
</div>

              <div
                dir="ltr"
                className="mt-1 text-[16px] font-black text-[#102747] sm:text-[22px]"
              >
                {item.code}
              </div>

              <div className="mt-1 text-[11px] text-slate-600 sm:text-[12px]">
                {item.country}
              </div>

              <div
                className={`mt-2 rounded-md px-1 py-1.5 text-[10px] font-bold leading-5 ${
                  item.active
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {item.active
                  ? "الكيان المتعاقد معه"
                  : "كيان آخر للمجموعة"}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-2">
          <ArrowDown size={22} className="text-[#14876b]" />
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-[14px] font-black text-[#14876b]">
            <ShieldCheck size={21} />

            الحساب في هذا المثال يخضع لترخيص FSA
          </div>

          <div className="mt-1 text-[12px] leading-7 text-slate-700">
            لا تنتقل حماية FCA أو CySEC تلقائياً إلى
            الحساب لمجرد أن المجموعة تحمل هذه التراخيص.
          </div>
        </div>

        <div className="mt-3 text-[11px] leading-6 text-slate-500">
          مثال توضيحي افتراضي، وليس وصفاً لشركة تداول بعينها.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   REQUIRED DOCUMENTS
========================================================= */

const DOCUMENTS = [
  {
    title: "اتفاقية فتح حساب التداول",
    text: "لتحديد الشركة المتعاقد معها والشروط القانونية.",
  },
  {
    title: "الكيان القانوني ورقم الترخيص",
    text: "لتحديد الجهة الرقابية صاحبة الاختصاص.",
  },
  {
    title: "رقم حساب التداول",
    text: "لربط الشكوى بالحساب المعني.",
  },
  {
    title: "إيصالات الإيداع والتحويل",
    text: "لإثبات قيمة المدفوعات وهوية المستفيد.",
  },
  {
    title: "طلبات السحب وتواريخها",
    text: "لتوثيق التأخير أو الرفض وحالة الطلب.",
  },
  {
    title: "مراسلات الشركة والدعم الفني",
    text: "لإثبات الردود والتوضيحات والوعود المقدمة.",
  },
  {
    title: "كشف حساب التداول",
    text: "لمراجعة الرصيد والعمليات والمبالغ المتنازع عليها.",
  },
  {
    title: "سجلات MT4 أو MT5 عند الحاجة",
    text: "لتوثيق أرقام الصفقات وأوقات الأوامر والتنفيذ.",
  },
  {
    title: "نسخة الشكوى الأصلية",
    text: "لإثبات استخدام إجراءات الشكاوى الداخلية.",
  },
  {
    title: "الرد الرسمي والرقم المرجعي",
    text: "لاستخدامهما عند التصعيد ومتابعة المطالبة.",
  },
];

function DocumentsChecklist() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="قائمة تجهيز ملف الشكوى">
        <FolderOpen size={22} className="text-[#b8d8ff]" />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3">
        {DOCUMENTS.map((item, index) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2 rounded-lg border border-slate-200 bg-[#f8fafc] p-3"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[11px] font-black text-[#176ac8]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 border-t border-slate-200 bg-[#f3f7fb] p-3.5">
        <LockKeyhole
          size={18}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[12px] leading-7 text-slate-600">
          لا تشارك كلمات المرور أو رموز التحقق أو الرقم
          السري لبطاقتك المصرفية. أرسل المستندات الحساسة
          فقط عبر القنوات الرسمية الآمنة عند طلبها.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMPLAINT TEMPLATES
========================================================= */

const TEMPLATE_AR = `الموضوع: شكوى رسمية بشأن حساب التداول رقم [رقم الحساب]

السادة قسم الشكاوى والامتثال المحترمين،

أتقدم إليكم بشكوى رسمية بشأن المشكلة المتعلقة بحساب التداول الخاص بي.

الاسم القانوني للشركة: [اسم الشركة]
رقم حساب التداول: [رقم الحساب]
تاريخ حدوث المشكلة: [التاريخ]
المبلغ محل النزاع: [المبلغ والعملة]

تفاصيل المشكلة:
[اشرح الوقائع بالتسلسل الزمني وبصورة واضحة]

المستندات والأدلة المرفقة:
[اذكر المستندات وإيصالات التحويل والمراسلات]

الحل المطلوب:
[حدد الإجراء أو المبلغ الذي تطالب به وأساس المطالبة]

يرجى تأكيد استلام هذه الشكوى، وتزويدي برقم مرجعي لمتابعتها، وإرسال رد رسمي مكتوب ضمن المهلة التنظيمية المطبقة.

مع التحية،
[الاسم الكامل]`;

const TEMPLATE_EN = `Subject: Formal Complaint – Trading Account [Account Number]

Dear Compliance and Complaints Department,

I am submitting a formal complaint regarding an issue with my trading account.

Legal entity: [Company Legal Name]
Trading account number: [Account Number]
Date of incident: [Date]
Disputed amount: [Amount and Currency]

Complaint details:
[Describe the facts in chronological order]

Supporting evidence:
[List the relevant documents, payment records and correspondence]

Requested resolution:
[Describe the requested outcome and the basis of your claim]

Please acknowledge receipt of this complaint, provide a complaint reference number and issue a written response within the applicable regulatory timeframe.

Kind regards,
[Full Name]`;

const TEMPLATE_ESCALATION = `Subject: Complaint Escalation Against [Broker Legal Entity]

Dear Sir or Madam,

I would like to seek assistance regarding an unresolved complaint against the following financial services provider.

Legal entity: [Company Legal Name]
Licence number: [Licence Number]
Trading account number: [Account Number]
Country of residence: [Country]
Disputed amount: [Amount and Currency]

Original complaint submitted on: [Date]
Complaint reference number: [Reference Number]

Summary of the dispute:
[Describe the issue and relevant events]

Broker's response:
[Summarize the final response or explain that no response has been received]

Requested resolution:
[Describe the resolution or compensation sought, and why]

Supporting documents:
- Client agreement
- Original complaint
- Broker's response, if available
- Account statements
- Relevant payment and transaction records

Please confirm whether this matter falls within your jurisdiction and advise me of the applicable complaint or dispute resolution procedure.

Kind regards,
[Full Name]`;

/* =========================================================
   REGULATOR CARD
========================================================= */

function RegulatorCard({
  regulator,
}: {
  regulator: Regulator;
}) {
  return (
    <div
      id={`regulator-${regulator.id}`}
      className="flex h-full min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:rounded-2xl"
    >
      {/* Header */}

      <div className="flex items-center gap-2 bg-[#102747] px-3 py-2 text-white md:items-start md:justify-between md:gap-3 md:p-4">

        <div className="md:hidden">
          <FlagBadge flag={regulator.flag} />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 md:block">
          <div
            dir="ltr"
            className="text-right text-[16px] font-black leading-none md:text-[24px]"
          >
            {regulator.code}
          </div>

          <div className="text-[10px] leading-5 text-slate-300 md:mt-1 md:text-[12px]">
            {regulator.country}
          </div>
        </div>

        <div className="hidden md:block">
          <FlagBadge flag={regulator.flag} />
        </div>
      </div>

      {/* Card Content */}

      <div className="flex flex-1 flex-col p-2.5 md:p-4">

        <h3 className="!m-0 text-[12px] font-black leading-6 text-[#102747] md:text-[14px] md:leading-7">
          {regulator.name}
        </h3>

        {/* Response Time and Dispute Body */}

        <div className="mt-2 grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 rounded-lg border border-[#dce6ef] bg-[#f3f7fb] p-2 md:mt-3 md:block md:divide-x-0 md:rounded-xl md:p-3">

          <div className="min-w-0 pl-2 md:pl-0">
            <div className="flex items-center gap-1 text-[9px] font-bold leading-5 text-slate-500 md:gap-1.5 md:text-[11px]">
              <Clock3
                size={13}
                className="shrink-0"
              />

              مدة الرد أو شرط التصعيد
            </div>

            <div className="mt-1 text-[13px] font-black leading-6 text-[#176ac8] md:text-[18px] md:leading-8">
              {regulator.responseTime}
            </div>
          </div>

          <div className="min-w-0 pr-2 md:mt-2 md:border-t md:border-slate-200 md:pr-0 md:pt-2">

            <div className="flex items-center gap-1 text-[9px] font-bold leading-5 text-slate-500 md:gap-1.5 md:text-[11px]">
              <Scale
                size={13}
                className="shrink-0"
              />

              مسار الشكوى أو التسوية
            </div>

            <div className="mt-1 break-words text-[10px] font-black leading-5 text-[#102747] md:text-[12px] md:leading-6">
              {regulator.disputeBody}
            </div>
          </div>
        </div>

        {/* Description */}

        <p className="!mb-0 !mt-2 text-[11px] leading-[1.85] text-slate-700 md:!mt-3 md:text-[13px] md:leading-7">
          {regulator.description}
        </p>

        {/* Regulatory Limitation */}

        <div className="mt-2 shrink-0 rounded-lg border border-amber-100 bg-amber-50 p-2 md:mt-3 md:p-3">

          <div className="flex items-start gap-1.5 md:gap-2">

            <Info
              size={14}
              className="mt-0.5 shrink-0 text-amber-700 md:h-[17px] md:w-[17px]"
            />

            <div className="text-[10px] leading-[1.8] text-amber-900 md:text-[11px] md:leading-6">
              {regulator.limitation}
            </div>
          </div>
        </div>

        {/* Unified Action Buttons */}

        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2 md:gap-2 md:pt-4">

          {/* Primary Button */}

          <div className="col-span-2">
            <OfficialButton href={regulator.officialUrl}>
              {regulator.officialLabel ||
                "إجراءات الشكوى الرسمية"}
            </OfficialButton>
          </div>

          {/* Escalation Button */}

          {regulator.escalationUrl && (
            <a
              href={regulator.escalationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#cbdcec] px-1.5 py-1.5 text-center text-[10px] font-black leading-4 !text-[#176ac8] !no-underline transition hover:bg-blue-50 md:min-h-[44px] md:gap-2 md:px-2 md:text-[12px] md:leading-5"
            >
              {regulator.escalationLabel}

              <ExternalLink
                size={12}
                className="shrink-0 md:h-[14px] md:w-[14px]"
              />
            </a>
          )}

          {/* License Details Button */}

          <Link
            href={
              regulator.licenseHref ||
              LINKS.licenseSearch
            }
            className={`flex min-h-[40px] min-w-0 items-center justify-center gap-1 rounded-lg border border-transparent bg-[#f3f7fb] px-1.5 py-1.5 text-center text-[10px] font-bold leading-4 !text-[#102747] !no-underline transition hover:bg-blue-50 md:min-h-[44px] md:gap-2 md:px-2 md:text-[12px] md:leading-5 ${
              !regulator.escalationUrl
                ? "col-span-2"
                : ""
            }`}
          >
            {regulator.licenseHref
              ? "تفاصيل الترخيص"
              : "البحث في التراخيص"}

            <ArrowLeft
              size={13}
              className="shrink-0 md:h-[15px] md:w-[15px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

function RegulatorGrid({
  group,
  ids,
}: {
  group?: Regulator["group"];
  ids?: string[];
}) {
  const regulators = REGULATORS.filter((regulator) =>
    ids
      ? ids.includes(regulator.id)
      : regulator.group === group
  );

  const count = regulators.length;

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
      {regulators.map((regulator, index) => {
        const isLast = index === count - 1;

        const tabletClass =
          count % 2 !== 0 && isLast
            ? "md:col-span-2"
            : "md:col-span-1";

        const desktopClass =
          count === 3
            ? "xl:col-span-2"
            : count === 5
              ? index < 3
                ? "xl:col-span-2"
                : "xl:col-span-3"
              : count === 1
                ? "xl:col-span-6"
                : "xl:col-span-3";

        return (
          <div
            key={regulator.id}
            className={`min-w-0 ${tabletClass} ${desktopClass}`}
          >
            <RegulatorCard regulator={regulator} />
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   REGULATOR QUICK DIRECTORY
========================================================= */

function RegulatorDirectory() {
  return (
    <div className="!my-4 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white sm:!my-6">
      <PanelHeader title="دليل سريع للجهات المختصة بالشكاوى">
        <Globe2
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-3 gap-1.5 p-2.5 md:grid-cols-5 md:gap-2 md:p-4">
        {REGULATORS.map((regulator) => (
          <a
            key={regulator.id}
            href={`#regulator-${regulator.id}`}
            title={regulator.name}
            aria-label={`${regulator.code} - ${regulator.country}`}
            className="flex min-h-[40px] min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-[#f8fafc] px-2 py-2 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:min-h-[48px] sm:gap-2 sm:px-3"
          >
            <span className="flex w-[25px] shrink-0 items-center justify-center sm:w-[31px]">
              <FlagBadge
                flag={regulator.flag}
                size="sm"
              />
            </span>

            <span
              dir="ltr"
              className="min-w-0 flex-1 whitespace-nowrap text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]"
            >
              {regulator.code}
            </span>
          </a>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600">
        اختر الجهة التي تشرف على الكيان القانوني
        المتعاقد معك، وليس بالضرورة الجهة الموجودة
        في بلد إقامتك.
      </div>
    </div>
  );
}

/* =========================================================
   LICENCE SEARCH CTA
========================================================= */

function LicenseSearchCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#b8d8ff]">
          <Search size={27} />
        </span>

        <div className="min-w-0">
          <div className="text-[17px] font-black leading-8 !text-white sm:text-[20px]">
            تعرف على الجهة الرقابية المسؤولة عن حسابك
          </div>

          <div className="mt-1 text-[12px] leading-7 text-slate-300">
            ابحث عن اسم الشركة أو رقم الترخيص باستخدام
            قاعدة بيانات تراخيص شركات التداول في بروكر العرب،
            ثم طابق البيانات مع السجل الرسمي.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[13px] font-black !text-white !no-underline hover:bg-[#1058a9]"
        >
          <Search size={18} />
          البحث عن ترخيص شركة تداول
        </Link>

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[13px] font-black !text-[#102747] !no-underline hover:bg-blue-50"
        >
          <ShieldCheck size={18} />
          كيفية التحقق من الترخيص
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   WITHDRAWAL COMPLAINT CHECKS
========================================================= */

function WithdrawalChecks() {
  const items = [
    {
      title: "طلب سحب قيد المعالجة",
      action:
        "تحقق من المدة المعلنة واطلب موعد المعالجة وسبب التأخير مكتوباً.",
      style: "border-blue-200 bg-blue-50",
      iconColor: "text-[#176ac8]",
      icon: Clock3,
    },
    {
      title: "مستندات تحقق ناقصة",
      action:
        "راجع متطلبات الهوية ومصدر الأموال، وقدّم المستندات عبر القناة الرسمية الآمنة.",
      style: "border-slate-200 bg-[#f8fafc]",
      iconColor: "text-slate-600",
      icon: FileText,
    },
    {
      title: "طلب مرفوض دون تفسير",
      action:
        "اطلب السبب التعاقدي أو النظامي ورقم المرجع، ثم قدم شكوى رسمية.",
      style: "border-amber-200 bg-amber-50",
      iconColor: "text-amber-700",
      icon: AlertTriangle,
    },
    {
      title: "طلب تحويل جديد لفك الرصيد",
      action:
        "لا ترسل مبالغ إضافية لجهة مشبوهة بحجة تحرير الأموال. تواصل مع البنك والسلطات.",
      style: "border-red-200 bg-red-50",
      iconColor: "text-[#c34b45]",
      icon: ShieldAlert,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`rounded-xl border p-4 ${item.style}`}
          >
            <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
              <Icon
                size={22}
                className={`shrink-0 ${item.iconColor}`}
              />

              {item.title}
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              {item.action}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FRAUD EMERGENCY ACTIONS
========================================================= */

function FraudEmergencyCard() {
  const actions = [
    {
      icon: Ban,
      title: "أوقف أي تحويلات إضافية",
      text: "لا تدفع ضرائب أو رسوم تحرير رصيد إلى الجهة المشبوهة.",
    },
    {
      icon: CreditCard,
      title: "اتصل بالبنك أو مزود الدفع",
      text: "اطلب مراجعة العملية وإمكانية الاعتراض أو تتبع التحويل دون تأخير.",
    },
    {
      icon: FolderOpen,
      title: "احفظ الأدلة الأصلية",
      text: "احتفظ بالمراسلات والإيصالات وعناوين المواقع وبيانات المستفيد.",
    },
    {
      icon: LockKeyhole,
      title: "أمّن حساباتك وأجهزتك",
      text: "أوقف الوصول عن بعد وغيّر كلمات المرور من جهاز موثوق إذا لزم الأمر.",
    },
    {
      icon: ShieldAlert,
      title: "أبلغ السلطات المختصة",
      text: "قدّم بلاغاً للشرطة أو مكافحة الجرائم المالية والجهات الرقابية المناسبة.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-red-200 bg-white">
      <div className="flex items-center gap-2 bg-[#b73535] px-4 py-4 text-white">
        <ShieldAlert size={25} className="shrink-0" />

        <span className="text-[15px] font-black sm:text-[17px]">
          ماذا تفعل عند الاشتباه بالاحتيال؟
        </span>
      </div>

      <div className="divide-y divide-red-100 p-3 sm:p-4">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <div
              key={action.title}
              className="flex items-start gap-3 px-1 py-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#c34b45]">
                <Icon size={22} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-black text-[#102747]">
                  {index + 1}. {action.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {action.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-red-50 px-4 py-3 text-[12px] font-bold leading-7 text-red-800">
        لا تنتظر انتهاء إجراءات شكوى الشركة إذا كانت هناك
        مؤشرات قوية على الاحتيال أو تحويلات غير مصرح بها.
      </div>
    </div>
  );
}

/* =========================================================
   MONEY RECOVERY OPTIONS
========================================================= */

function RecoveryOptions() {
  const options = [
    {
      title: "التسوية مع الشركة",
      icon: Scale,
      description:
        "قد تصحح الشركة خطأً في الحساب أو تعالج طلب السحب أو تتفق مع العميل على تسوية.",
      limitation:
        "تعتمد على نتيجة مراجعة الشكوى والأدلة.",
    },
    {
      title: "تسوية النزاعات المالية",
      icon: Landmark,
      description:
        "قد تنظر جهة مستقلة في المطالبة وتصدر قراراً أو تساعد في الوصول إلى تسوية.",
      limitation:
        "تخضع لشروط الاختصاص والأهلية والحدود القانونية.",
    },
    {
      title: "الاعتراض على عملية الدفع",
      icon: CreditCard,
      description:
        "قد تتاح مراجعة عملية الدفع أو الاعتراض عليها أو طلب تتبع التحويل.",
      limitation:
        "تختلف الإجراءات بحسب البنك ووسيلة الدفع والمهل.",
    },
    {
      title: "الإجراءات القضائية",
      icon: Gavel,
      description:
        "يمكن بحث المطالبة المدنية أو التحكيم أو الإجراءات الجنائية بحسب الحالة.",
      limitation:
        "قد تتطلب تكاليف قانونية وتنفيذاً للحكم في دولة أخرى.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const Icon = option.icon;

        return (
          <div
            key={option.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
                <Icon size={21} />
              </span>

              {option.title}
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700">
              {option.description}
            </div>

            <div className="mt-3 border-t border-slate-200 pt-2 text-[11px] leading-6 text-slate-500">
              {option.limitation}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   COMPLAINT TIMEFRAMES
========================================================= */

function ComplaintTimeframes() {
  const rows = [
    {
      flag: "🇬🇧",
      title: "FCA",
      amount: "8",
      unit: "أسابيع",
      description:
        "المهلة العامة لرد الشركة، مع وجود استثناءات.",
    },
    {
      flag: "🇨🇾",
      title: "CySEC",
      amount: "2",
      unit: "شهر",
      description:
        "مدة الرد المعتادة، وقد تمتد إلى ثلاثة أشهر.",
    },
    {
      flag: "🇸🇨",
      title: "FSA",
      amount: "21",
      unit: "يوم عمل",
      description:
        "مهلة مقدم الخدمة قبل التصعيد إلى الهيئة.",
    },
  ];

  return (
    <div className="!my-4 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white sm:!my-6">
      <PanelHeader title="أمثلة على المدد التنظيمية للشكاوى">
        <Clock3
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-2 p-2.5 md:grid-cols-3 md:gap-3 md:p-4">
        {rows.map((row) => (
          <div
            key={row.title}
            className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 md:p-4"
          >
            <div className="flex items-center justify-between gap-2 md:flex-wrap">
              <div className="flex items-center gap-2">
                <FlagBadge flag={row.flag} size="sm" />

                <span
                  dir="ltr"
                  className="text-[14px] font-black text-[#102747] sm:text-[16px]"
                >
                  {row.title}
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-[23px] font-black leading-none text-[#176ac8] md:text-[30px]">
                  {row.amount}
                </span>

                <span className="text-[11px] font-bold text-[#176ac8] md:text-[13px]">
                  {row.unit}
                </span>
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-600 md:text-[12px] md:leading-7">
              {row.description}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
        هذه المدد تتعلق بإجراءات الرد أو التصعيد،
        ولا تمثل موعداً مضموناً لإنهاء النزاع أو
        استرداد الأموال.
      </div>
    </div>
  );
}

/* =========================================================
   PRACTICAL CASES
========================================================= */

const CASES = [
  {
    flag: "🇸🇦",
    country: "السعودية",
    title: "رفض سحب مبلغ 5,000 دولار",
    amount: "$5,000",
    color: "#176ac8",
    issue:
      "طلب متداول سعودي سحب رصيده المتاح، لكن الشركة أخرت معالجة الطلب ولم تقدم تفسيراً واضحاً.",
    steps: [
      "مراجعة شروط السحب والتحقق من الرصيد المتاح.",
      "حفظ رقم طلب السحب وتواريخ التواصل.",
      "تحديد الكيان القانوني الذي يحتفظ بالحساب.",
      "تقديم شكوى رسمية والتصعيد عند استيفاء الشروط.",
    ],
    result:
      "قد تتم معالجة السحب أو تقديم سبب نظامي للرفض، وقد يستمر النزاع إذا لم يتوصل الطرفان إلى حل.",
  },
  {
    flag: "🇦🇪",
    country: "الإمارات",
    title: "إغلاق حساب يحتوي على 12,000 دولار",
    amount: "$12,000",
    color: "#102747",
    issue:
      "تلقى متداول إماراتي إشعاراً بإغلاق حسابه، بينما لا يزال لديه رصيد ظاهر في كشف الحساب.",
    steps: [
      "طلب سبب الإغلاق ومراجعة اتفاقية العميل.",
      "الحصول على كشف الحساب النهائي.",
      "التمييز بين الرصيد والأرباح المتنازع عليها.",
      "الرجوع إلى الجهة المختصة بحسب الكيان الفعلي.",
    ],
    result:
      "قد تكون للشركة أسباب تعاقدية أو تنظيمية للإغلاق، لكن معالجة الرصيد المتبقي تخضع للقواعد والوقائع ذات الصلة.",
  },
  {
    flag: "🇰🇼",
    country: "الكويت",
    title: "طلب رسوم لتحرير رصيد وهمي",
    amount: null,
    color: "#c34b45",
    issue:
      "تواصلت منصة مشبوهة مع متداول كويتي وطلبت منه تحويل مبلغ إضافي بحجة دفع ضريبة قبل السماح بالسحب.",
    steps: [
      "إيقاف جميع التحويلات الإضافية.",
      "حفظ الإيصالات والمحادثات وعنوان الموقع.",
      "التواصل الفوري مع البنك أو مزود الدفع.",
      "الإبلاغ عن الواقعة للسلطات المختصة.",
    ],
    result:
      "لا ينبغي اعتبار الرصيد الظاهر على المنصة دليلاً على وجود أموال حقيقية قابلة للسحب.",
  },
];

function PracticalCases() {
  return (
    <div className="!my-6 space-y-4">
      {CASES.map((item, index) => (
        <div
          key={item.title}
          className="overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
        >
          <div
            className="flex items-center gap-3 px-4 py-3.5 text-white"
            style={{ backgroundColor: item.color }}
          >
            <span className="text-[29px]">{item.flag}</span>

            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-white/80">
                الحالة {index + 1} — {item.country}
              </div>

              <div className="mt-0.5 text-[14px] font-black leading-7 sm:text-[16px]">
                {item.title}
              </div>
            </div>
          </div>

          <div className="p-4">
            {item.amount && (
              <div className="mb-3 rounded-xl bg-[#f3f7fb] p-3 text-center">
                <div className="text-[11px] font-bold text-slate-500">
                  المبلغ محل النزاع في المثال
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[29px] font-black text-[#102747]"
                >
                  {item.amount}
                </div>
              </div>
            )}

            <div className="text-[13px] leading-7 text-slate-700">
              {item.issue}
            </div>

            <div className="mt-4 space-y-2">
              {item.steps.map((step, stepIndex) => (
                <div
                  key={step}
                  className="flex items-start gap-2 rounded-lg bg-[#f8fafc] p-2.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[11px] font-black text-[#176ac8]">
                    {stepIndex + 1}
                  </span>

                  <div className="text-[12px] leading-6 text-slate-700">
                    {step}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-[#dce6ef] bg-[#f3f7fb] p-3">
              <div className="text-[12px] font-black text-[#102747]">
                النتيجة المحتملة
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600">
                {item.result}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="text-[11px] leading-6 text-slate-500">
        جميع الحالات افتراضية لأغراض التوضيح، ولا تشير
        إلى شركات حقيقية أو نتائج مضمونة.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED PROTECTION GUIDES
========================================================= */

function RelatedProtectionGuides() {
  const guides = [
    {
      title: "كيفية كشف شركات التداول النصابة",
      href: LINKS.scamBrokers,
      icon: ShieldAlert,
      text: "تعرف على أبرز علامات الاحتيال والتراخيص المستنسخة.",
    },
    {
      title: "كيفية التحقق من ترخيص شركة تداول",
      href: LINKS.verifyLicense,
      icon: ShieldCheck,
      text: "تحقق من الكيان القانوني ورقم الترخيص والأنشطة المصرح بها.",
    },
    {
      title: "كيفية سحب الأموال من حساب التداول",
      href: LINKS.withdrawals,
      icon: Wallet,
      text: "تعرف على خطوات السحب وأسباب تأخير معالجة الطلبات.",
    },
    {
      title: "هل تداول الفوركس قانوني في السعودية؟",
      href: LINKS.saudiForex,
      icon: Landmark,
      text: "تعرف على الإطار التنظيمي وأهمية التحقق من التراخيص.",
    },
    {
      title: "هل تداول الفوركس قانوني في الإمارات؟",
      href: LINKS.uaeForex,
      icon: Scale,
      text: "تعرف على الجهات الرقابية واختلاف نطاق التراخيص.",
    },
    {
      title: "دليل تراخيص شركات التداول",
      href: LINKS.licenses,
      icon: Search,
      text: "استعرض الجهات الرقابية والكيانات القانونية للوسطاء.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {guides.map((guide) => {
        const Icon = guide.icon;

        return (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
              <Icon size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {guide.title}
              </span>

              <span className="mt-1 block text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {guide.text}
              </span>
            </span>

            <ArrowLeft
              size={16}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQs = [
  {
    question: "كيف أقدم شكوى ضد شركة تداول؟",

    answer:
      "ابدأ بتحديد الكيان القانوني للشركة وتوثيق المشكلة والمبلغ محل النزاع. أرسل شكوى مكتوبة إلى قسم الشكاوى أو الامتثال، واطلب رقماً مرجعياً ورداً رسمياً. إذا لم تُحل المشكلة، راجع شروط التصعيد إلى الجهة الرقابية أو جهة تسوية النزاعات المختصة.",
  },
  {
    question: "أين أشتكي على شركة تداول ترفض سحب أموالي؟",

    answer:
      "قدّم شكوى رسمية للشركة بعد مراجعة شروط السحب وأسباب الرفض. ثم حدد الجهة التي تشرف على حسابك للتصعيد عند الأهلية. إذا وجدت مؤشرات احتيال أو تحويلات غير مصرح بها، تواصل مع البنك والسلطات المختصة فوراً.",
  },
  {
    question: "هل يمكن تقديم شكوى ضد شركة فوركس مرخصة؟",

    answer:
      "نعم، فالترخيص لا يمنع وقوع النزاعات أو الأخطاء. يمكن تقديم شكوى بشأن تنفيذ الصفقات أو الرسوم أو السحب أو إغلاق الحساب وفق الإجراءات والاختصاص المطبق على الكيان القانوني.",
  },
  {
    question: "هل تعيد FCA أموال المتداولين؟",

    answer:
      "لا تتولى FCA عادةً الفصل في مطالبات التعويض الفردية. يمكن للعميل المؤهل إحالة نزاعه إلى Financial Ombudsman Service. وتوجد آليات تعويض منفصلة لبعض الحالات المؤهلة، لكن الترخيص لا يضمن استرداد جميع الأموال أو خسائر التداول.",
  },
  {
    question: "كيف أقدم شكوى إلى CySEC؟",

    answer:
      "ابدأ بتقديم شكوى إلى شركة الاستثمار القبرصية والحصول على رقم مرجعي. يمكن إبلاغ CySEC بالشكوى، أو مراجعة أهلية تقديم مطالبة لدى أمين المظالم المالي القبرصي إذا لم تُحل المشكلة. لا تملك CySEC صلاحية منح التعويضات الفردية مباشرة.",
  },
  {
    question: "هل يمكن الشكوى ضد شركة مرخصة في سيشل؟",

    answer:
      "نعم، إذا كانت الشركة والواقعة ضمن اختصاص FSA سيشل. توضح إجراءات الهيئة ضرورة منح مقدم الخدمة 21 يوم عمل للبت في الشكوى قبل تصعيدها، مع إرفاق إثبات تقديم الشكوى والمستندات المطلوبة.",
  },
  {
    question: "كيف أشتكي على شركة تداول في السعودية؟",

    answer:
      "يمكن استخدام خدمات حماية المستثمر لدى هيئة السوق المالية بشأن المسائل الداخلة في اختصاصها. أما النزاعات مع الشركات الأجنبية فتتطلب تحديد الكيان القانوني والجهة الرقابية المختصة. وعند الاشتباه بالاحتيال ينبغي أيضاً التواصل مع البنك والسلطات المحلية.",
  },
  {
    question: "كيف أقدم شكوى ضد شركة تداول في الإمارات؟",

    answer:
      "حدد أولاً ما إذا كان الكيان يخضع لهيئة سوق المال الاتحادية أو DFSA في مركز دبي المالي العالمي أو FSRA في سوق أبوظبي العالمي، أو لجهة أخرى. استخدم قناة الشكاوى المختصة بعد مراجعة نوع الترخيص والنشاط.",
  },
  {
    question: "كم تستغرق معالجة شكوى شركة التداول؟",

    answer:
      "تختلف المدة حسب الجهة ونوع المشكلة. على سبيل المثال، تبلغ المهلة العامة لرد الشركة وفق قواعد FCA ثمانية أسابيع مع استثناءات، بينما توجد مدد مختلفة لدى الجهات الأخرى. وقد تستغرق التسوية أو المطالبة القضائية فترة إضافية.",
  },
  {
    question: "هل أستطيع استرداد خسائري من التداول؟",

    answer:
      "لا تمثل خسائر التداول الطبيعية سبباً كافياً للتعويض. قد تكون هناك مطالبة إذا ثبتت مخالفة أو مسؤولية قانونية تسببت في خسارة، وفق الأدلة والعقد والقواعد المطبقة والجهة المختصة.",
  },
  {
    question: "هل يمكن استرداد الأموال المحولة لشركة نصابة؟",

    answer:
      "قد يكون ذلك ممكناً في بعض الحالات، لكنه غير مضمون. تتأثر فرص الاسترداد بوسيلة الدفع وسرعة الإبلاغ وإمكانية تتبع الأموال والاختصاص القانوني. تواصل فوراً مع البنك أو مزود الدفع والسلطات.",
  },
  {
    question: "هل يجب توكيل محامٍ لتقديم شكوى؟",

    answer:
      "يمكن تقديم كثير من الشكاوى التنظيمية وطلبات تسوية النزاعات دون محامٍ. ومع ذلك، قد تكون الاستشارة القانونية ضرورية في المطالبات الكبيرة أو النزاعات المعقدة والعابرة للحدود.",
  },
  {
    question: "هل أستطيع الاعتراض على صفقة بسبب الانزلاق السعري؟",

    answer:
      "يمكن طلب مراجعة تنفيذ الصفقة وتقديم شكوى عند وجود مؤشرات على مخالفة سياسة التنفيذ. لكن الانزلاق السعري قد يكون نتيجة طبيعية لتغير الأسعار والسيولة، ولا يثبت التلاعب بمفرده.",
  },
  {
    question: "هل شركة استرداد الأموال تضمن إعادة رصيدي؟",

    answer:
      "لا يمكن اعتبار وعود الاسترداد المضمون موثوقة. احذر الجهات التي تطلب رسوماً لتحرير الأموال أو تزعم امتلاك صلاحيات لدى البنوك والجهات الرقابية. تحقق من هوية مقدم الخدمة وترخيصه وتكاليفه قبل التعامل معه.",
  },
  {
    question: "هل يقدم بروكر العرب خدمة استرداد الأموال؟",

    answer:
      "لا. يقدم بروكر العرب محتوى تعليمياً وبيانات عن شركات التداول والتراخيص لمساعدة المتداول على فهم الخيارات المتاحة. لا يمثل العملاء قانونياً ولا يفصل في النزاعات أو يحتفظ بأموالهم أو يضمن استردادها.",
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
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="المصادر والقنوات الرسمية">
        <BookOpen size={21} className="text-[#b8d8ff]" />
      </PanelHeader>

      <div className="divide-y divide-slate-100">
        {sources.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3.5 py-3 !no-underline transition hover:bg-blue-50"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[11px] font-black text-[#176ac8]">
              {index + 1}
            </span>

            <span className="min-w-0 flex-1 text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function ForexBrokerComplaintPage() {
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
            هل تواجه مشكلة مع شركة تداول ترفض سحب أموالك؟
            أو أغلق وسيط الفوركس حسابك دون توضيح كافٍ؟
            أو تعتقد أن إحدى الصفقات نُفذت بطريقة تخالف
            الشروط المتفق عليها؟ قد يكون تقديم شكوى رسمية
            هو الخطوة المناسبة للمطالبة بحقوقك وفهم الخيارات
            المتاحة أمامك.
          </Paragraph>

          <Paragraph>
            لا تقتصر الشكاوى ضد شركات التداول على حالات
            الاحتيال المالي، بل تشمل أيضاً النزاعات مع
            الشركات المرخصة، والأخطاء المتعلقة بتنفيذ
            الصفقات، والرسوم، وإجراءات السحب والتحقق
            من هوية العملاء.
          </Paragraph>

          <Paragraph>
            يقدم بروكر العرب في هذا الدليل شرحاً عملياً
            لكيفية تقديم شكوى ضد شركة تداول، وتحديد
            الجهة الرقابية المختصة، وتجهيز المستندات،
            واستخدام نماذج الشكاوى الرسمية بالعربية
            والإنجليزية، مع توضيح الفرق بين تقديم بلاغ
            رقابي والمطالبة بالتعويض أو استرداد الأموال.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="how-to-complain"
        eyebrow="دليل تقديم شكاوى التداول"
        title="كيفية تقديم شكوى ضد شركة تداول"
      >
        <Paragraph>
          تبدأ عملية تقديم الشكوى بتحديد طبيعة المشكلة
          والجهة المالية المسؤولة عنها. فإذا كان النزاع
          يتعلق بشركة مرخصة، فعادةً يكون المسار المناسب
          هو تقديم شكوى مكتوبة إلى الشركة ثم التصعيد
          إلى الجهة المختصة عند تعذر الوصول إلى حل.
        </Paragraph>

        <Paragraph>
          أما إذا كانت هناك مؤشرات على الاحتيال أو
          انتحال الهوية أو طلب تحويلات مالية مشبوهة،
          فإن الأولوية تكون لإيقاف المدفوعات والتواصل
          مع البنك وحفظ الأدلة وإبلاغ السلطات، دون
          انتظار انتهاء إجراءات الشكاوى الداخلية.
        </Paragraph>

        <ComplaintDecisionFlow />

        <Paragraph>
          من المهم عدم الخلط بين الشركة التي توفر
          منصة التداول وبين الكيان القانوني الذي
          يستقبل الإيداعات وينفذ الصفقات. وقد يتعامل
          العميل أيضاً مع مزود دفع أو جهة تعريف
          مستقلة، مما يجعل تحديد الأطراف المعنية
          جزءاً أساسياً من إعداد الشكوى.
        </Paragraph>

        <Note title="الشكوى لا تعني استرداد الأموال تلقائياً">
          تقديم شكوى رسمية يساعد في توثيق المطالبة
          ومراجعة المسؤولية، لكن النتيجة تعتمد على
          الأدلة والاختصاص القانوني وشروط الأهلية
          وإمكانية تنفيذ أي قرار أو تسوية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="valid-complaints"
        eyebrow="أسباب تقديم الشكاوى"
        title="متى يحق لك تقديم شكوى ضد شركة تداول؟"
      >
        <Paragraph>
          يمكن للمتداول التعبير رسمياً عن عدم رضاه
          عن خدمة مالية أو إجراء اتخذته الشركة،
          وطلب مراجعته وفق آلية الشكاوى المعتمدة.
          ولا يشترط أن يثبت العميل المخالفة بصورة
          نهائية قبل طلب التحقيق فيها.
        </Paragraph>

        <ComplaintTypeCards />

        <SubHeading>
          متى لا تكون الخسارة دليلاً على مخالفة؟
        </SubHeading>

        <Paragraph>
          قد تنخفض قيمة الحساب نتيجة تحركات السوق
          أو استخدام رافعة مالية مرتفعة أو الوصول
          إلى مستوى الإغلاق الإجباري. ولا تثبت
          هذه الوقائع وحدها أن الوسيط ارتكب مخالفة.
        </Paragraph>

        <Paragraph>
          كذلك قد يحدث انزلاق سعري أو اتساع في
          السبريد خلال فترات التقلبات. يجب مراجعة
          سياسة التنفيذ وظروف السوق وسجلات الأوامر
          قبل اعتبار الاختلاف في السعر تلاعباً
          متعمداً من الشركة.
        </Paragraph>

        <WarningBox title="فرّق بين خسارة التداول والضرر الناتج عن مخالفة">
          يمكن تقديم شكوى لطلب مراجعة الواقعة،
          لكن المطالبة بالتعويض تحتاج عادةً إلى
          أساس قانوني أو تعاقدي وأدلة تربط الضرر
          بالمخالفة المدعى بها.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="dispute-vs-fraud"
        eyebrow="تحديد طبيعة المشكلة"
        title="ما الفرق بين النزاع المالي والاحتيال؟"
      >
        <Paragraph>
          النزاع المالي هو خلاف قد يتعلق بتفسير
          شروط الحساب أو تنفيذ خدمة أو معالجة
          معاملة مالية. ويمكن أن يقع بين عميل
          وشركة مرخصة دون أن يعني ذلك بالضرورة
          وجود جريمة احتيال.
        </Paragraph>

        <Paragraph>
          أما الاحتيال فيتضمن عادةً صوراً من الخداع
          أو التضليل لتحقيق منفعة غير مشروعة، مثل
          استخدام تراخيص مستنسخة، أو إظهار أرصدة
          وهمية، أو تقديم وعود كاذبة بشأن الأرباح
          واسترداد الأموال.
        </Paragraph>

        <DisputeComparison />

        <Paragraph>
          قد تبدأ المشكلة على شكل تأخير في السحب
          ثم تظهر مؤشرات أخرى تدعو للاشتباه
          بالاحتيال. لذلك يجب تقييم مجمل الوقائع،
          وعدم الاكتفاء بتفسير واحد لكل المشكلات.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على دليل{" "}
          <InternalLink href={LINKS.scamBrokers}>
            كيفية كشف شركات التداول النصابة
          </InternalLink>{" "}
          للتعرف على العلامات التحذيرية المرتبطة
          بانتحال التراخيص والوعود الاستثمارية
          المضللة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="complaint-steps"
        eyebrow="الإجراءات العملية"
        title="خطوات تقديم الشكوى ضد شركة تداول"
      >
        <Paragraph>
          تساعد الشكوى المنظمة في توضيح المشكلة
          للشركة والجهة الرقابية بصورة أفضل من
          الرسائل المتفرقة أو الاتصالات الهاتفية
          التي يصعب إثبات محتواها لاحقاً.
        </Paragraph>

        <ComplaintSteps />

        <SubHeading>
          كيف تحدد الحل المطلوب في الشكوى؟
        </SubHeading>

        <Paragraph>
          ينبغي توضيح ما تطلبه تحديداً، مثل معالجة
          طلب سحب، أو مراجعة تنفيذ صفقة، أو إعادة
          رسوم تعتقد أنها خُصمت خلافاً للشروط،
          أو تقديم كشف حساب وتفسير مكتوب لإغلاقه.
        </Paragraph>

        <Paragraph>
          تجنب المطالبات العامة التي لا تحدد
          المبلغ أو سبب النزاع. وإذا كان المبلغ
          يمثل جزءاً من الرصيد، فوضح طريقة احتسابه
          والمستندات التي تدعم المطالبة.
        </Paragraph>

        <Note title="احتفظ بإثبات تقديم الشكوى">
          لا تعتمد على محادثة دعم فني عادية باعتبارها
          شكوى رسمية دائماً. تحقق من القناة المعتمدة
          لدى الشركة واحتفظ بإثبات الإرسال وتاريخ
          الاستلام والرقم المرجعي إن توفر.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="required-documents"
        eyebrow="إعداد ملف المطالبة"
        title="المستندات المطلوبة لتقديم شكوى ضد شركة تداول"
      >
        <Paragraph>
          تختلف المستندات المطلوبة بحسب طبيعة
          المشكلة والجهة التي ستراجع الشكوى.
          لكن وجود ملف مرتب يضم المعلومات الأساسية
          يقلل الحاجة إلى إعادة بناء الأحداث لاحقاً.
        </Paragraph>

        <DocumentsChecklist />

        <SubHeading>
          كيف تحفظ الأدلة المتعلقة بالصفقات؟
        </SubHeading>

        <Paragraph>
          إذا كانت المشكلة تتعلق بتنفيذ أمر تداول،
          احتفظ برقم الصفقة ووقت فتحها وإغلاقها
          ونوع الأمر وحجمه والسعر المطلوب والسعر
          المنفذ، إضافة إلى سجلات المنصة المتاحة.
        </Paragraph>

        <Paragraph>
          راع اختلاف التوقيت بين منصة التداول
          والتوقيت المحلي، واستخدم التاريخ والساعة
          والمنطقة الزمنية عند مقارنة سجل الصفقة
          ببيانات السوق أو مراسلات الشركة.
        </Paragraph>

        <Paragraph>
          لا تعدل صور المستندات الأصلية أو تحذف
          البيانات التي قد تؤثر في فهم الواقعة.
          ويمكن إعداد نسخ منقحة تخفي المعلومات
          غير الضرورية عند مشاركتها بصورة عامة،
          مع الاحتفاظ بالأصول بشكل آمن.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="complaint-templates"
        eyebrow="نماذج جاهزة للنسخ"
        title="نموذج شكوى رسمية ضد شركة تداول"
      >
        <Paragraph>
          يمكنك استخدام أحد النماذج التالية
          لتقديم شكوى إلى قسم الامتثال أو الشكاوى
          لدى وسيط التداول. استبدل البيانات
          الموجودة بين الأقواس بمعلوماتك الفعلية
          وأرفق المستندات الضرورية.
        </Paragraph>

        <SubHeading>
          نموذج شكوى باللغة العربية
        </SubHeading>

        <ComplaintTemplate
          title="شكوى رسمية باللغة العربية"
          text={TEMPLATE_AR}
          language="ar"
          direction="rtl"
        />

        <SubHeading>
          نموذج شكوى لشركة تداول باللغة الإنجليزية
        </SubHeading>

        <Paragraph>
          قد تطلب بعض شركات التداول الدولية
          تقديم الشكاوى باللغة الإنجليزية، خصوصاً
          عندما تكون إدارة الامتثال أو الجهة
          القانونية المسؤولة عن الحساب خارج المنطقة
          العربية.
        </Paragraph>

        <ComplaintTemplate
          title="Formal Broker Complaint"
          text={TEMPLATE_EN}
          language="ar"
          direction="ltr"
        />

        <SubHeading>
          نموذج تصعيد الشكوى إلى جهة رقابية
        </SubHeading>

        <Paragraph>
          استخدم النموذج التالي بعد تقديم الشكوى
          الأصلية إذا كان التصعيد متاحاً وفق
          الإجراءات الرسمية. وقد تتطلب الجهة
          تعبئة نموذج إلكتروني خاص بها بدلاً
          من إرسال البريد الإلكتروني.
        </Paragraph>

        <ComplaintTemplate
          title="Regulatory Complaint Escalation"
          text={TEMPLATE_ESCALATION}
          language="ar"
          direction="ltr"
        />

        <Note title="هذه نماذج مساعدة وليست استمارات حكومية معتمدة">
          عدّل النص بما يعكس الوقائع الفعلية،
          واستخدم النموذج الرسمي للجهة المختصة
          إذا كان إلزامياً. لا ترسل المستندات أو
          بيانات الحساب إلى عناوين غير موثوقة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="withdrawal-complaints"
        eyebrow="مشكلات السحب"
        title="كيف أشتكي على شركة تداول ترفض سحب أموالي؟"
      >
        <Paragraph>
          قبل تقديم الشكوى، تحقق من الرصيد
          المتاح للسحب وليس إجمالي الرصيد
          أو قيمة الصفقات المفتوحة فقط.
          فقد تؤثر متطلبات الهامش أو عمليات
          التسوية أو شروط وسيلة الدفع في المبلغ
          الذي يمكن سحبه.
        </Paragraph>

        <WithdrawalChecks />

        <Paragraph>
          اطلب من الشركة توضيح السبب المحدد
          لرفض الطلب أو تأخيره، والوثائق المطلوبة
          إن وجدت، والمدة المتوقعة لاستكمال
          المراجعة. وتأكد من أن المتطلبات صادرة
          عن القناة الرسمية للكيان الذي تتعامل معه.
        </Paragraph>

        <Paragraph>
          قد تحتاج الشركة إلى إجراء فحوصات
          متعلقة بالهوية أو مكافحة غسل الأموال،
          وقد تخضع التفاصيل التي تستطيع الإفصاح
          عنها لقيود قانونية. لكن يمكنك استخدام
          إجراءات الشكاوى المعتمدة لطلب مراجعة
          كيفية التعامل مع حسابك.
        </Paragraph>

        <Paragraph>
          لمزيد من التفاصيل حول معالجة طلبات
          السحب، اطلع على دليل{" "}
          <InternalLink href={LINKS.withdrawals}>
            كيفية سحب الأموال من حساب التداول
          </InternalLink>{" "}
          في بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="regulated-broker-complaints"
        eyebrow="اختصاص الجهات الرقابية"
        title="كيفية تقديم شكوى ضد شركة تداول مرخصة"
      >
        <Paragraph>
          قد تعمل العلامة التجارية الواحدة من
          خلال شركات قانونية مسجلة في عدة دول.
          ويختلف الترخيص الذي يخضع له كل حساب
          وفق الكيان المتعاقد مع العميل وشروط
          تقديم الخدمة في بلد إقامته.
        </Paragraph>

        <LegalEntityDiagram />

        <Paragraph>
          إذا تعاقدت مع كيان خاضع لرقابة سيشل،
          فلا يمكنك افتراض أنك تتمتع تلقائياً
          بإجراءات تسوية النزاعات البريطانية
          لمجرد أن المجموعة تملك شركة أخرى
          مرخصة لدى FCA.
        </Paragraph>

        <Paragraph>
          كما أن ترخيصاً محلياً للترويج أو ترتيب
          الخدمات المالية قد لا يغطي الجهة التي
          تحتفظ بأموالك أو تنفذ صفقاتك. وقد تكون
          هناك أكثر من جهة معنية إذا شاركت
          كيانات متعددة في تقديم الخدمة.
        </Paragraph>

        <LicenseSearchCTA />

        <Paragraph>
          استخدم قاعدة بيانات بروكر العرب كنقطة
          بداية لتحديد الكيان، ثم تحقق من الاسم
          ورقم الترخيص وصلاحيات النشاط في
          السجل الرسمي للجهة الرقابية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="regulator-complaints"
        eyebrow="دليل الجهات الرقابية"
        title="تقديم شكوى ضد شركة تداول حسب الترخيص"
      >
        <Paragraph>
          يختلف دور الهيئات الرقابية من دولة
          إلى أخرى. فبعضها يحقق في المخالفات
          ويتخذ إجراءات رقابية، بينما توجد في
          بعض الأنظمة جهات مستقلة تتولى تسوية
          النزاعات الفردية أو النظر في مطالبات
          التعويض.
        </Paragraph>

        <RegulatorDirectory />

        <SubHeading>
          الجهات الرقابية البريطانية والأسترالية والقبرصية
        </SubHeading>

        <RegulatorGrid group="major" />

        <SubHeading>
          التراخيص الدولية والخارجية
        </SubHeading>

        <Paragraph>
          يتعامل كثير من المتداولين العرب مع
          كيانات دولية تابعة لمجموعات مالية
          عالمية. لذلك من المهم فهم حدود
          صلاحيات الجهة التي تشرف على الكيان،
          بدلاً من افتراض تطبيق آليات التعويض
          نفسها الموجودة في أنظمة رقابية أخرى.
        </Paragraph>

        <RegulatorGrid group="international" />

        <Note title="لا تخلط بين التحقيق الرقابي وتسوية مطالبتك">
          قد تستخدم الجهة الرقابية المعلومات الواردة
          في شكواك للتحقيق في سلوك الشركة دون أن
          تصدر قراراً بشأن مبلغ التعويض الذي تطالب
          به. تحقق من وجود مسار منفصل لتسوية النزاع
          أو المطالبة القضائية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="saudi-complaints"
        eyebrow="شكاوى شركات التداول في السعودية"
        title="كيفية تقديم شكوى ضد شركة تداول في السعودية"
      >
        <Paragraph>
          توفر هيئة السوق المالية السعودية خدمات
          لحماية المستثمرين وتلقي الشكاوى والبلاغات
          المتعلقة بالأنشطة والمخالفات الداخلة ضمن
          اختصاصها وفق نظام السوق المالية ولوائحه.
        </Paragraph>

        <RegulatorGrid ids={["saudi-cma"]} />

        <SubHeading>
          ما الخطوات التي ينبغي اتباعها؟
        </SubHeading>

        <StaticChecklist
          items={[
            "تحقق من وجود ترخيص للكيان ومن طبيعة النشاط الذي يمارسه.",
            "حدد ما إذا كانت الواقعة تدخل ضمن اختصاص هيئة السوق المالية.",
            "استخدم خدمة تقديم الشكاوى أو البلاغات المناسبة للحالة.",
            "أرفق المستندات والأدلة وبيانات الشركة والمطالبة.",
            "احتفظ بالرقم المرجعي وتابع التعليمات الرسمية.",
          ]}
        />

        <Paragraph>
          إذا كانت الشركة أجنبية ولا يخضع حسابك
          لجهة سعودية، فقد تحتاج إلى تقديم الشكوى
          للجهة الرقابية الأجنبية. ولا يمنع ذلك
          إبلاغ السلطات السعودية إذا كانت الواقعة
          تتضمن اشتباهاً بالاحتيال أو نشاطاً غير
          مصرح به داخل المملكة.
        </Paragraph>

        <Paragraph>
          يمكنك مراجعة مقال{" "}
          <InternalLink href={LINKS.saudiForex}>
            هل تداول الفوركس قانوني في السعودية؟
          </InternalLink>{" "}
          لفهم الإطار التنظيمي والفرق بين الترخيص
          المحلي وترخيص شركة مالية خارج المملكة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11
      ================================================= */}

      <ArticleSection
        id="uae-complaints"
        eyebrow="شكاوى شركات التداول في الإمارات"
        title="كيفية تقديم شكوى ضد شركة تداول في الإمارات"
      >
        <Paragraph>
          توجد في الإمارات أكثر من جهة تشرف
          على الأنشطة المالية، ويعتمد مسار
          الشكوى على مكان تسجيل الكيان القانوني
          وصلاحيات الترخيص الذي يحمله والخدمة
          التي قدمها للعميل.
        </Paragraph>

        <RegulatorGrid
          ids={["uae-cma", "dfsa", "fsra"]}
        />

        <Paragraph>
          لا يكفي أن يكون لشركة التداول مكتب
          في دبي أو أبوظبي لتحديد اختصاص
          الجهة الرقابية. فقد يحمل المكتب
          تصريحاً لنشاط معين بينما يتم فتح
          الحساب وتنفيذ الصفقات عبر كيان
          قانوني آخر خارج الإمارات.
        </Paragraph>

        <Paragraph>
          إذا كان النزاع يتعلق بالترويج داخل
          الإمارات والتنفيذ عبر كيان أجنبي،
          فقد يلزم تحديد مسؤولية كل طرف
          بصورة منفصلة. راجع المستندات القانونية
          واطلب من الجهات المختصة توضيح نطاق
          اختصاصها.
        </Paragraph>

        <Paragraph>
          تعرف على مزيد من التفاصيل في دليل{" "}
          <InternalLink href={LINKS.uaeForex}>
            هل تداول الفوركس قانوني في الإمارات؟
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12
      ================================================= */}

      <ArticleSection
        id="kuwait-qatar-complaints"
        eyebrow="الشكاوى في الكويت وقطر"
        title="تقديم شكوى ضد شركة تداول في الكويت وقطر"
      >
        <SubHeading>
          تقديم شكوى في الكويت
        </SubHeading>

        <Paragraph>
          توفر هيئة أسواق المال الكويتية قنوات
          لتلقي الشكاوى والبلاغات المتعلقة
          بالأشخاص والجهات والأنشطة التي تدخل
          ضمن نطاق اختصاصها. ويجب التمييز
          بين الإبلاغ عن مخالفة وتقديم مطالبة
          مالية شخصية.
        </Paragraph>

        <RegulatorGrid ids={["kuwait-cma"]} />

        <SubHeading>
          تقديم شكوى في قطر
        </SubHeading>

        <Paragraph>
          ينبغي للمتداول تحديد ما إذا كانت
          الشركة تخضع لهيئة قطر للأسواق المالية
          أو هيئة تنظيم مركز قطر للمال.
          ولكل جهة اختصاصات وإجراءات مختلفة
          في معالجة الشكاوى والنزاعات.
        </Paragraph>

        <RegulatorGrid ids={["qfma", "qfcra"]} />

        <Paragraph>
          إذا كنت مقيماً في الكويت أو قطر
          ولكن حسابك لدى وسيط خارجي، فابدأ
          بتحديد الكيان الذي استقبل إيداعك.
          وقد تحتاج إلى مسار شكوى خارجي
          بالتوازي مع الإبلاغ المحلي عند وجود
          نشاط مشبوه أو مخالفة محتملة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 13
      ================================================= */}

      <ArticleSection
        id="unregulated-brokers"
        eyebrow="الحماية من الاحتيال"
        title="كيفية تقديم شكوى ضد شركة تداول غير مرخصة"
      >
        <Paragraph>
          قد يكون تقديم الشكاوى ضد الجهات غير
          المرخصة أكثر تعقيداً بسبب عدم توفر
          آلية رقابية واضحة لتسوية النزاع،
          أو صعوبة تحديد هوية المسؤولين عن
          المنصة والحسابات المستفيدة من الأموال.
        </Paragraph>

        <Paragraph>
          وقد يستخدم المحتالون بيانات شركات
          حقيقية، أو ينشئون منصات تعرض أرباحاً
          وهمية بهدف تشجيع الضحية على تحويل
          مزيد من الأموال.
        </Paragraph>

        <FraudEmergencyCard />

        <Paragraph>
          إذا تم التحويل باستخدام بطاقة مصرفية،
          فاسأل البنك عن إمكانية الاعتراض على
          العملية وفق القواعد المطبقة. أما التحويلات
          المصرفية فقد تتطلب محاولة استدعاء الحوالة
          أو تتبع المستفيد. ولا يمكن ضمان نجاح
          أي من هذه الإجراءات.
        </Paragraph>

        <Paragraph>
          إذا كانت المدفوعات عبر العملات الرقمية،
          احتفظ بعنوان المحفظة ومعرف المعاملة
          وبيانات المنصة المستخدمة. قد تساعد
          هذه المعلومات الجهات المختصة في التحقيق،
          لكنها لا تعني أن التحويل يمكن إلغاؤه.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 14
      ================================================= */}

      <ArticleSection
        id="recover-money"
        eyebrow="المطالبات المالية والتعويض"
        title="هل يمكن استرداد الأموال من شركات التداول؟"
      >
        <Paragraph>
          تعتمد إمكانية استرداد الأموال على
          طبيعة المطالبة. فاسترداد رصيد متاح
          للسحب يختلف عن طلب تعويض عن تنفيذ
          صفقة أو المطالبة بأموال تم تحويلها
          إلى جهة احتيالية.
        </Paragraph>

        <RecoveryOptions />

        <SubHeading>
          هل تضمن صناديق التعويض استرداد الأموال؟
        </SubHeading>

        <Paragraph>
          قد توجد في بعض الأنظمة الرقابية
          ترتيبات لتعويض عملاء الشركات المالية
          المؤهلة في ظروف محددة، مثل تعثر
          الشركة وعدم قدرتها على الوفاء
          ببعض الالتزامات.
        </Paragraph>

        <Paragraph>
          لكن الأهلية والحدود والاستثناءات تختلف
          بحسب الكيان والمنتج وفئة العميل
          وطبيعة المطالبة. ولا ينبغي الخلط
          بين حماية أموال العملاء وبين ضمان
          رأس المال أو التعويض عن خسائر السوق.
        </Paragraph>

        <SubHeading>
          هل يمكن استرداد الأرباح الظاهرة على منصة وهمية؟
        </SubHeading>

        <Paragraph>
          الرصيد المعروض في منصة مشبوهة لا
          يثبت بالضرورة أن الأموال موجودة فعلاً.
          وفي مثل هذه الحالات، ينبغي توثيق
          المبالغ المحولة فعلياً والأموال
          المستلمة وأي أدلة أخرى بدلاً من
          بناء المطالبة على رقم ظاهر في لوحة
          تحكم غير موثوقة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 15
      ================================================= */}

      <ArticleSection
        id="recovery-scams"
        eyebrow="الاحتيال المتكرر"
        title="احذر شركات استرداد الأموال الوهمية"
      >
        <Paragraph>
          قد يتعرض ضحايا الاحتيال المالي لمحاولة
          احتيال ثانية من جهات تدعي قدرتها على
          استعادة الأموال المفقودة. ويُعرف هذا
          النوع من الاحتيال باسم Recovery Room Scams.
        </Paragraph>

        <Paragraph>
          قد تزعم الجهة أنها حصلت على بيانات
          العميل من هيئة رقابية أو بنك، أو أنها
          عثرت على أموال مجمدة تحتاج إلى دفع
          رسوم أو ضرائب قبل تحريرها.
        </Paragraph>

        <div className="!my-5 overflow-hidden rounded-xl border border-red-200 bg-white">
          <div className="flex items-center gap-2 bg-red-50 px-4 py-3 text-[14px] font-black text-[#c34b45]">
            <ShieldAlert size={22} />
            علامات احتيال استرداد الأموال
          </div>

          <div className="divide-y divide-red-100">
            {[
              "ضمان استرداد كامل الأموال قبل دراسة الملف.",
              "طلب رسوم جديدة لتحرير رصيد مزعوم.",
              "ادعاء امتلاك صلاحيات لدى البنوك أو الهيئات الرقابية.",
              "طلب الدخول إلى جهاز العميل أو حسابه المصرفي.",
              "استخدام عناوين بريد أو مواقع تقلد جهات رسمية.",
              "الضغط على العميل للدفع خلال مدة قصيرة.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 px-4 py-3"
              >
                <AlertTriangle
                  size={17}
                  className="mt-1 shrink-0 text-[#c34b45]"
                />

                <span className="text-[13px] leading-7 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          وجود أتعاب لمحامٍ أو مقدم خدمة قانونية
          حقيقي ليس في حد ذاته دليلاً على
          الاحتيال. المهم التحقق المستقل من
          الهوية والترخيص ونطاق الخدمة والعقد
          والأتعاب، وعدم الاعتماد على وعود
          النتائج المضمونة.
        </Paragraph>

        <OfficialButton href={OFFICIAL.recoveryScams}>
          التحذير الرسمي من احتيال استرداد الأموال
        </OfficialButton>
      </ArticleSection>

      {/* =================================================
          SECTION 16
      ================================================= */}

      <ArticleSection
        id="complaint-duration"
        eyebrow="المدد التنظيمية"
        title="كم تستغرق معالجة شكوى ضد شركة تداول؟"
      >
        <Paragraph>
          تختلف المدد التنظيمية لمعالجة الشكاوى
          وفق الجهة الرقابية ونوع الخدمة
          والمشكلة. وقد توجد مدة محددة للرد
          الأولي، وأخرى للرد النهائي، وثالثة
          لإحالة الشكوى إلى جهة تسوية النزاعات.
        </Paragraph>

        <ComplaintTimeframes />

        <Paragraph>
          على سبيل المثال، يجب مراعاة مهلة
          الإحالة إلى أمين المظالم المالي في
          بريطانيا، والتي تبلغ عادةً ستة أشهر
          من تاريخ الرد النهائي. وفي قبرص
          تشير إرشادات CySEC إلى أهمية التواصل
          مع أمين المظالم خلال أربعة أشهر
          من الرد النهائي للشركة.
        </Paragraph>

        <Paragraph>
          لا تؤجل التواصل مع الجهة المختصة
          إذا كنت غير متأكد من مهلة تقديم
          المطالبة. وقد يؤدي تجاوز المهل إلى
          تعذر مراجعة النزاع، حتى إذا كانت
          لديك مستندات تؤيد الشكوى.
        </Paragraph>

        <Note title="مدة الرد ليست مدة استرداد الأموال">
          قد تنتهي الشركة من مراجعة الشكوى دون
          الموافقة على المطالبة. وإذا تم التصعيد
          فقد تستغرق التسوية أو الإجراءات القانونية
          مدة إضافية تختلف من حالة إلى أخرى.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 17
      ================================================= */}

      <ArticleSection
        id="practical-cases"
        eyebrow="حالات عملية"
        title="أمثلة عملية على الشكاوى ضد شركات التداول"
      >
        <Paragraph>
          تساعد الحالات التالية في توضيح كيفية
          اختلاف مسار الشكوى وفق طبيعة المشكلة
          والكيان القانوني والجهات المختصة،
          حتى إذا كان العملاء يقيمون في دول
          متقاربة جغرافياً.
        </Paragraph>

        <PracticalCases />

        <Paragraph>
          القاسم المشترك بين الحالات هو ضرورة
          حفظ الأدلة والتحقق من هوية الطرف
          المسؤول وعدم الانجرار وراء حلول
          سريعة غير موثوقة. لكن الإجراء المناسب
          قد يختلف تبعاً لما إذا كانت المشكلة
          نزاعاً تعاقدياً أو اشتباهاً بالاحتيال.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 18
      ================================================= */}

      <ArticleSection
        id="avoid-future-problems"
        eyebrow="الوقاية وحماية المتداول"
        title="كيف تتجنب المشكلات مع شركات التداول مستقبلاً؟"
      >
        <Paragraph>
          لا يمكن منع جميع النزاعات المالية،
          لكن مراجعة الكيان القانوني وشروط
          الحساب قبل الإيداع تساعد على تقليل
          المشكلات وتسهيل تحديد المسؤولية
          إذا وقع خلاف لاحقاً.
        </Paragraph>

        <StaticChecklist
          items={[
            "تحقق من ترخيص الكيان الفعلي في السجل الرقابي الرسمي.",
            "تأكد من تطابق نطاق الموقع وبيانات الاتصال مع الشركة المرخصة.",
            "اقرأ اتفاقية العميل وسياسة تنفيذ الصفقات وشروط الإغلاق.",
            "راجع شروط الإيداع والسحب والرسوم والتحقق من الهوية.",
            "احتفظ بنسخة من المستندات القانونية عند فتح الحساب.",
            "تحقق من إجراءات الشكاوى والجهة المختصة قبل الإيداع.",
            "لا تحول أموالاً إلى حسابات شخصية أو جهات غير موثوقة.",
            "لا تمنح أي شخص صلاحية الوصول إلى جهازك أو حسابك المصرفي دون ضرورة مشروعة ومتحقق منها.",
          ]}
        />

        <Paragraph>
          ينبغي أيضاً الانتباه إلى أن نجاح
          عملية سحب صغيرة لا يثبت موثوقية
          الشركة بصورة نهائية. فقد تستخدم
          بعض الجهات الاحتيالية مدفوعات أولية
          لبناء الثقة وتشجيع العميل على زيادة
          حجم الإيداعات.
        </Paragraph>

        <RelatedProtectionGuides />
      </ArticleSection>

      {/* =================================================
          SECTION 19
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="ما أفضل طريقة للمطالبة بحقوقك من شركة تداول؟"
      >
        <Paragraph>
          تبدأ المطالبة بالحقوق بتحديد الكيان
          القانوني المسؤول عن الحساب، وتوثيق
          الواقعة، وفهم نوع المشكلة. وفي
          النزاعات مع الشركات المالية المرخصة،
          يمثل تقديم شكوى رسمية مكتوبة خطوة
          أساسية قبل التصعيد في كثير من الأنظمة.
        </Paragraph>

        <Paragraph>
          أما عند الاشتباه بوقوع احتيال، فإن
          سرعة التواصل مع البنك والسلطات وحفظ
          الأدلة قد تكون أكثر أهمية من انتظار
          الردود الصادرة عن الجهة المشبوهة.
        </Paragraph>

        <Paragraph>
          لا توجد جهة رقابية تضمن بصورة عامة
          استرداد جميع الأموال. كما لا تعني
          خسارة التداول الطبيعية وجود حق
          تلقائي في التعويض. يعتمد كل نزاع
          على الوقائع والأدلة والاختصاص
          والقواعد القانونية المطبقة.
        </Paragraph>

        <LicenseSearchCTA />

        <Note title="دور بروكر العرب في حماية المتداولين">
          يساعد بروكر العرب المتداولين في الوصول
          إلى معلومات التراخيص والكيانات القانونية
          وفهم مسارات تقديم الشكاوى. لا يقدم
          الموقع خدمات الوساطة القانونية أو استرداد
          الأموال، ولا يستقبل مطالبات التعويض
          نيابة عن العملاء.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 20
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة شائعة حول شكاوى التداول"
        title="الأسئلة الشائعة حول تقديم شكوى ضد شركة تداول"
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
          المصادر الرسمية ومراجع إجراءات الشكاوى
        </SubHeading>

        <Paragraph>
          تم الرجوع إلى صفحات الجهات الرقابية
          وهيئات تسوية النزاعات الرسمية لتوضيح
          المسارات المتاحة. وقد تتغير القواعد
          والنماذج والمهل التنظيمية، لذلك يجب
          مراجعة أحدث التعليمات المنشورة لدى
          الجهة المختصة قبل تقديم الشكوى.
        </Paragraph>

        <ArticleSources />

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={19}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-600 sm:text-[12px]">
              تمت مراجعة المراجع التنظيمية الواردة
              في هذا الدليل بتاريخ 15 ديسمبر 2026.
              قد تختلف شروط قبول الشكاوى ومدد
              المعالجة وإجراءات التصعيد بحسب نوع
              الترخيص والمنتج المالي وفئة العميل
              وبلد الإقامة.
            </p>
          </div>
        </div>

        <div className="!mt-3 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[12px] leading-7 text-amber-900">
            <strong>تنبيه قانوني: </strong>

            هذا المحتوى تعليمي ومعلوماتي، ولا يشكل
            استشارة قانونية أو مالية، ولا يضمن
            قبول الشكوى أو الحصول على تعويض أو
            استرداد الأموال. ينبغي الرجوع إلى الجهات
            الرسمية أو استشارة مختص قانوني مؤهل
            عند الحاجة.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */
