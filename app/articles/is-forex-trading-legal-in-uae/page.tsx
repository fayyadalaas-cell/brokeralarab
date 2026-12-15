import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Landmark,
  Building2,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ArrowLeft,
  Search,
  FileText,
  Wallet,
  Globe2,
  Info,
  BadgeCheck,
  BookOpen,
  CircleDollarSign,
  MapPin,
  ChevronLeft,
  Gavel,
  Users,
  ClipboardCheck,
  Banknote,
  LockKeyhole,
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
   UAE FOREX TRADING LEGALITY
   ARABIC ARTICLE
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "is-forex-trading-legal-in-uae";

const HERO_IMAGE =
  "/articles/is-forex-trading-legal-in-uae.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "تداول الفوركس في الإمارات: هل هو قانوني وما شروطه؟",

  seoTitle:
    "هل تداول الفوركس قانوني في الإمارات؟",

  titleMain:
    "تداول الفوركس في الإمارات:",

  titleHighlight:
    "هل هو قانوني وما شروطه؟",

  description:
    "تعرف على قانونية تداول الفوركس في الإمارات، والجهات الرقابية CMA وDFSA وFSRA، وفئات التراخيص وشركات التداول المرخصة وكيفية التحقق منها.",

  subcategory: CATEGORY,

  articleType:
    "دليل التداول والتراخيص",

  breadcrumb:
    "قانونية الفوركس في الإمارات",

  author:
    "فريق بروكر العرب",

  published:
    "2026-12-14",

  modified:
    "2026-12-14",

  heroAlt:
    "قانونية تداول الفوركس في الإمارات والتراخيص المالية والجهات الرقابية المنظمة لشركات التداول",

  heroCaption:
    "دليل بروكر العرب لفهم الإطار القانوني لتداول الفوركس في الإمارات وفئات التراخيص المالية وحماية المتداولين.",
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

  bestBrokers:
    "/best-brokers",

  uaeBrokers:
    "/best-brokers/uae",

  licenses:
    "/licenses",

  licenseSearch:
    "/licenses#license-search",

  cma:
    "/licenses/sca",

  dfsa:
    "/licenses/dfsa",

  fsra:
    "/licenses/adgm-fsra",

  openAccountUAE:
    "/articles/open-forex-account-uae",

  saudiLegality:
    "/articles/is-forex-trading-legal-in-saudi-arabia",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  learnTrading:
    "/learn-trading",

  marketHours:
    "/tools/market-hours",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const OFFICIAL = {
  cma:
    "https://legislation.uaecma.gov.ae/en/capital-market-authority-law",

  tax:
    "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.topics/basis.of.taxation.natural.person.aspx",
};

const sources = [
  {
    title: "هيئة سوق المال الإماراتية CMA",
    url: OFFICIAL.cma,
  },
  {
    title: "الهيئة الاتحادية للضرائب في الإمارات",
    url: OFFICIAL.tax,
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
    "الفوركس",
    "تداول العملات",
    "التداول في الإمارات",
    "تراخيص شركات التداول",
    "هيئة سوق المال الإماراتية",
    "CMA",
    "DFSA",
    "ADGM FSRA",
  ],

  keywords: [
    "هل تداول الفوركس قانوني في الإمارات",
    "قانونية تداول الفوركس في الإمارات",
    "هل الفوركس مسموح في الإمارات",
    "قانون تداول الفوركس في الإمارات",
    "تداول الفوركس في دبي",
    "هل التداول قانوني في دبي",
    "شركات الفوركس المرخصة في الإمارات",
    "شركات التداول المرخصة في الإمارات",
    "تراخيص شركات الفوركس في الإمارات",
    "ترخيص CMA الإماراتي",
    "ترخيص SCA الإمارات",
    "هيئة سوق المال الإماراتية",
    "ترخيص DFSA",
    "ترخيص ADGM FSRA",
    "تداول العملات في الإمارات",
    "ضرائب الفوركس في الإمارات",
    "قانونية عقود الفروقات في الإمارات",
    "التحقق من شركات التداول في الإمارات",
    "ترخيص الفوركس في دبي",
    "ترخيص الفوركس في أبوظبي",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation in the UAE",
    },
    {
      "@type": "Thing",
      name: "UAE Capital Market Authority",
    },
    {
      "@type": "Thing",
      name: "Dubai Financial Services Authority",
    },
    {
      "@type": "Thing",
      name: "Financial Services Regulatory Authority",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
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
    id: "forex-legality",
    label: "هل تداول الفوركس قانوني في الإمارات؟",
  },
  {
    id: "uae-forex-laws",
    label: "القوانين المنظمة للفوركس في الإمارات",
  },
  {
    id: "uae-regulators",
    label: "الجهات الرقابية المنظمة لشركات التداول",
  },
  {
    id: "license-categories",
    label: "فئات التراخيص المالية الإماراتية",
  },
  {
    id: "cma-brokers",
    label: "شركات تداول تحمل تراخيص CMA",
  },
  {
    id: "international-brokers",
    label: "التداول مع شركات الفوركس العالمية",
  },
  {
    id: "client-protection",
    label: "حماية أموال المتداولين في الإمارات",
  },
  {
    id: "verify-broker",
    label: "كيفية التحقق من ترخيص شركة التداول",
  },
  {
    id: "forex-tax",
    label: "هل توجد ضرائب على أرباح الفوركس؟",
  },
  {
    id: "complaints",
    label: "كيفية تقديم شكوى ضد شركة تداول",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "official-sources",
    label: "المصادر الرسمية",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = {
  id: number;
  slug: string;
  name: string;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerLicenseRow = {
  id: number;
  broker_id: number;
  regulator_code: string;
  license_number: string | null;
  entity_name_en: string | null;
  entity_name_ar: string | null;
  country_code: string | null;
  status_code: string | null;
  last_verified: string | null;
};

type BrokerCardData = {
  broker: BrokerRow;
  licenses: BrokerLicenseRow[];
};

/* =========================================================
   BROKER EDITORIAL DATA
========================================================= */

const BROKER_SLUGS = [
  "capital-com",
  "xs",
  "activtrade",
  "multibank",
];

const BROKER_INFORMATION: Record<
  string,
  {
    name: string;
    description: string;
    scope: string;
  }
> = {
  "capital-com": {
    name: "Capital.com",

    description:
      "شركة تداول دولية تقدم خدمات التداول على عدد من الأسواق المالية، وتمتلك كياناً قانونياً مرخصاً في دولة الإمارات العربية المتحدة.",

    scope:
      "يجب مراجعة الأنشطة المالية المعتمدة للكيان الإماراتي والتأكد من أن اتفاقية الحساب تشير إلى الكيان المرخص.",
  },

  xs: {
    name: "XS",

    description:
      "مجموعة وساطة مالية دولية تمتلك حضوراً تنظيمياً في دولة الإمارات من خلال كيانها المحلي للخدمات والاستشارات المالية.",

    scope:
      "وجود كيان إماراتي للاستشارات المالية لا يعني تلقائياً أن تنفيذ الصفقات أو الاحتفاظ بأموال العملاء يتم تحت الترخيص المحلي.",
  },

  activtrade: {
    name: "ActivTrades",

    description:
      "شركة وساطة مالية دولية حصلت على ترخيص هيئة سوق المال الإماراتية CMA من الفئة الخامسة، في إطار توسع حضورها التنظيمي داخل الإمارات.",

    scope:
      "الفئة الخامسة: الاستشارات المالية والترتيب والتعريف والترويج ضمن الأنشطة المصرح بها. ولا يمثل هذا الترخيص بحد ذاته تصريحاً لتنفيذ صفقات الفوركس وعقود الفروقات.",
  },

  multibank: {
    name: "MultiBank Group",

    description:
      "مجموعة وساطة مالية عالمية تمتلك حضوراً في دولة الإمارات، ويظهر كيانها الإماراتي ضمن بيانات التراخيص المالية لدى بروكر العرب.",

    scope:
      "ينبغي التحقق من رقم الترخيص الحالي والأنشطة المصرح بها للكيان الإماراتي قبل تحديد الجهة التي سيخضع لها حساب التداول.",
  },
};

/* =========================================================
   FETCH BROKERS AND UAE LICENSES
========================================================= */

async function getUAEBrokers(): Promise<
  BrokerCardData[]
> {
  try {
    const supabase = await createClient();

    const {
      data: brokerData,
      error: brokerError,
    } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (brokerError || !brokerData?.length) {
      if (brokerError) {
        console.error(
          "[UAE Forex Legality AR] Broker query:",
          brokerError.message
        );
      }

      return [];
    }

    const brokers =
      brokerData as BrokerRow[];

    const brokerIds = brokers.map(
      (broker) => broker.id
    );

    const {
      data: licenseData,
      error: licenseError,
    } = await supabase
      .from("broker_licenses")
      .select(`
        id,
        broker_id,
        regulator_code,
        license_number,
        entity_name_en,
        entity_name_ar,
        country_code,
        status_code,
        last_verified
      `)
      .in("broker_id", brokerIds)
      .in("regulator_code", ["CMA", "SCA"])
      .eq("country_code", "AE")
      .eq("is_active", true)
      .eq("status_code", "active");

    if (licenseError) {
      console.error(
        "[UAE Forex Legality AR] License query:",
        licenseError.message
      );

      return [];
    }

    const licenses =
      (licenseData || []) as BrokerLicenseRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) return [];

      const brokerLicenses = licenses.filter(
        (license) =>
          license.broker_id === broker.id
      );

      if (!brokerLicenses.length) return [];

      return [
        {
          broker,
          licenses: brokerLicenses,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[UAE Forex Legality AR]",
      error
    );

    return [];
  }
}

/* =========================================================
   REGULATORS DATA
========================================================= */

const REGULATORS = [
  {
    code: "CMA",

    name:
      "هيئة سوق المال الإماراتية",

    english:
      "Capital Market Authority",

    jurisdiction:
      "الاختصاص الاتحادي",

    location:
      "الإمارات العربية المتحدة",

    description:
      "الجهة الرقابية الاتحادية المختصة بتنظيم الأنشطة المالية الواقعة ضمن نطاق اختصاصها، والمعروفة سابقاً باسم هيئة الأوراق المالية والسلع SCA.",

    href:
      LINKS.cma,

    icon:
      Landmark,
  },

  {
    code: "DFSA",

    name:
      "سلطة دبي للخدمات المالية",

    english:
      "Dubai Financial Services Authority",

    jurisdiction:
      "مركز دبي المالي العالمي DIFC",

    location:
      "دبي",

    description:
      "تتولى تنظيم الخدمات المالية التي تمارس داخل مركز دبي المالي العالمي أو انطلاقاً منه، وفق نطاق التصاريح المالية الممنوحة لكل مؤسسة.",

    href:
      LINKS.dfsa,

    icon:
      Building2,
  },

  {
    code: "FSRA",

    name:
      "سلطة تنظيم الخدمات المالية",

    english:
      "Financial Services Regulatory Authority",

    jurisdiction:
      "سوق أبوظبي العالمي ADGM",

    location:
      "أبوظبي",

    description:
      "تتولى تنظيم الأنشطة والخدمات المالية الخاضعة لاختصاصها في سوق أبوظبي العالمي، وتصدر تصاريح الخدمات المالية للكيانات المؤهلة.",

    href:
      LINKS.fsra,

    icon:
      ShieldCheck,
  },
];

/* =========================================================
   LEGAL ACTIVITY COMPARISON
========================================================= */

const ACTIVITY_TYPES = [
  {
    activity:
      "تحويل وشراء العملات",

    description:
      "تحويل الدرهم إلى الدولار أو اليورو لدى بنك أو مؤسسة صرافة مرخصة.",

    requirement:
      "ترخيص مصرفي أو ترخيص صرافة مناسب",

    note:
      "يختلف عن المضاربة على أسعار العملات.",
  },

  {
    activity:
      "تداول الفوركس وعقود الفروقات",

    description:
      "المضاربة على تغير أسعار العملات عبر حساب تداول، وقد تتضمن استخدام الرافعة المالية.",

    requirement:
      "تصريح مالي يغطي المنتج ونشاط الوساطة أو التنفيذ",

    note:
      "يجب التحقق من الوسيط والكيان ونطاق الترخيص.",
  },

  {
    activity:
      "التعريف والترويج المالي",

    description:
      "تعريف العملاء بمقدم خدمات مالية أو الترويج لخدمات محددة ضمن الصلاحيات الممنوحة.",

    requirement:
      "ترخيص يسمح بالتعريف والترويج",

    note:
      "لا يمنح تلقائياً حق تنفيذ الصفقات.",
  },

  {
    activity:
      "إدارة أموال المستثمرين",

    description:
      "إدارة محافظ أو أموال الغير واتخاذ قرارات استثمارية نيابة عنهم.",

    requirement:
      "تصريح مناسب لإدارة الاستثمارات",

    note:
      "يختلف عن تداول الشخص لأمواله الخاصة.",
  },
];

/* =========================================================
   LICENSE SCOPE DATA
========================================================= */

const LICENSE_TYPES = [
  {
    title:
      "الوساطة والتنفيذ",

    description:
      "تنفيذ المعاملات أو تقديم خدمات الوساطة المالية في المنتجات التي يغطيها الترخيص.",

    permission:
      "وفق نطاق التصريح",

    icon:
      CircleDollarSign,
  },

  {
    title:
      "الترتيب والتعريف",

    description:
      "ترتيب التعاملات المالية أو تعريف العملاء بمقدمي الخدمات المالية المعتمدين.",

    permission:
      "صلاحيات محددة",

    icon:
      Users,
  },

  {
    title:
      "الاستشارات المالية",

    description:
      "تقديم خدمات الاستشارات المالية في حدود الأنشطة والموافقات التنظيمية الممنوحة.",

    permission:
      "لا تعادل تنفيذ الصفقات",

    icon:
      FileText,
  },

  {
    title:
      "الترويج المالي",

    description:
      "الترويج لخدمات أو منتجات مالية ضمن الشروط والقيود التي تحددها الجهة الرقابية.",

    permission:
      "لا يخول الوساطة تلقائياً",

    icon:
      Globe2,
  },
];

/* =========================================================
   PROTECTION DATA
========================================================= */

const PROTECTION_ITEMS = [
  {
    title:
      "فصل أموال العملاء",

    description:
      "التحقق من كيفية الاحتفاظ بأموال العملاء وفصلها عن الأموال التشغيلية للشركة عندما تفرض القواعد المطبقة ذلك.",

    icon:
      Wallet,
  },

  {
    title:
      "الحماية من الرصيد السلبي",

    description:
      "مراجعة ما إذا كانت هذه الحماية تنطبق على نوع الحساب والكيان القانوني والمنتج المالي الذي يستخدمه العميل.",

    icon:
      ShieldCheck,
  },

  {
    title:
      "الرافعة المالية",

    description:
      "معرفة حدود الرافعة المالية ومتطلبات الهامش بحسب الجهة الرقابية وتصنيف العميل ونوع الأداة المالية.",

    icon:
      Scale,
  },

  {
    title:
      "معالجة الشكاوى",

    description:
      "التأكد من وجود آلية واضحة لتقديم الشكاوى وتسوية النزاعات مع المؤسسة المالية والجهات المختصة.",

    icon:
      ClipboardCheck,
  },

  {
    title:
      "الإفصاح عن المخاطر",

    description:
      "الاطلاع على مخاطر المنتجات المالية والتكاليف وشروط التنفيذ قبل الموافقة على اتفاقية الحساب.",

    icon:
      Info,
  },

  {
    title:
      "التحقق من الهوية",

    description:
      "فهم إجراءات التعرف على العميل ومصدر الأموال والوثائق المطلوبة وفق متطلبات المؤسسة والأنظمة المطبقة.",

    icon:
      LockKeyhole,
  },
];

/* =========================================================
   VERIFICATION STEPS
========================================================= */

const VERIFICATION_STEPS = [
  {
    title:
      "حدد الجهة الرقابية",

    description:
      "اعرف ما إذا كان الكيان يحمل ترخيصاً من CMA أو DFSA أو FSRA، ولا تكتف بعبارة مرخص في الإمارات.",
  },

  {
    title:
      "راجع السجل الرسمي",

    description:
      "ابحث عن اسم الشركة القانوني أو رقم الترخيص في السجل العام للجهة الرقابية المختصة.",
  },

  {
    title:
      "تحقق من فئة الترخيص",

    description:
      "راجع النشاط المسموح به، وهل يغطي الوساطة والتنفيذ أم يقتصر على التعريف والترويج والاستشارات.",
  },

  {
    title:
      "طابق اتفاقية الحساب",

    description:
      "تأكد من أن الكيان القانوني المذكور في اتفاقية العميل يطابق الكيان الذي تحققت من ترخيصه.",
  },

  {
    title:
      "راجع شروط حماية الأموال",

    description:
      "اقرأ سياسة أموال العملاء والرافعة المالية والسحب ومعالجة الشكاوى قبل تحويل الأموال.",
  },

  {
    title:
      "انتبه للشركات المنتحلة",

    description:
      "طابق عنوان الموقع الإلكتروني ومعلومات التواصل وتأكد من عدم استخدام شركة أخرى لرقم ترخيص مؤسسة حقيقية.",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQs = [
  {
    question:
      "هل تداول الفوركس قانوني في الإمارات؟",

    answer:
      "نعم، يمكن ممارسة تداول الفوركس ضمن الأطر القانونية والتنظيمية المطبقة في الإمارات. ويجب التحقق من أن الشركة التي تقدم الخدمة تحمل التراخيص والموافقات المناسبة لنشاطها، وأن الكيان المتعاقد مخول بتقديم الخدمة للعميل.",
  },

  {
    question:
      "هل تداول الفوركس مسموح في دبي؟",

    answer:
      "يمكن تقديم خدمات الفوركس في دبي ضمن الأطر التنظيمية المناسبة. وتختلف الجهة الرقابية بحسب مكان تأسيس الكيان ونشاطه، فقد يخضع لهيئة سوق المال الإماراتية CMA أو لسلطة دبي للخدمات المالية DFSA داخل مركز دبي المالي العالمي.",
  },

  {
    question:
      "هل يحتاج الفرد إلى ترخيص لتداول الفوركس بأمواله الخاصة؟",

    answer:
      "تداول الفرد لحسابه الشخصي يختلف عن ممارسة الوساطة أو إدارة أموال الآخرين أو تقديم خدمات مالية للجمهور. وتعتمد المتطلبات القانونية على طبيعة النشاط والمنتج والظروف الخاصة بالشخص. ولا ينبغي اعتبار التداول الشخصي تصريحاً بممارسة أنشطة مالية منظمة للغير.",
  },

  {
    question:
      "ما الفرق بين CMA وSCA في الإمارات؟",

    answer:
      "هيئة سوق المال الإماراتية CMA هي الجهة التي خلفت هيئة الأوراق المالية والسلع SCA ضمن التحديث التشريعي الذي دخل حيز التنفيذ في يناير 2026. وقد يستمر ظهور الاسم السابق في بعض الوثائق والسجلات التاريخية.",
  },

  {
    question:
      "هل جميع شركات CMA مرخصة لتنفيذ صفقات الفوركس؟",

    answer:
      "لا. تختلف الأنشطة المصرح بها بحسب فئة الترخيص والموافقات الممنوحة. وقد تحمل بعض الشركات ترخيصاً للتعريف والترويج أو الاستشارات دون أن تكون مخولة بتنفيذ صفقات الفوركس وعقود الفروقات.",
  },

  {
    question:
      "ما هو ترخيص CMA من الفئة الخامسة؟",

    answer:
      "يغطي هذا النوع من التراخيص أنشطة مالية محددة مثل الترتيب والاستشارات المالية والتعريف والترويج وفق الصلاحيات المعتمدة. ولا يمثل بحد ذاته ترخيصاً لتنفيذ صفقات الفوركس وعقود الفروقات أو الاحتفاظ بأموال التداول.",
  },

  {
    question:
      "هل CMA الإماراتية هي نفسها هيئة السوق المالية السعودية؟",

    answer:
      "لا. تستخدم الجهتان الاختصار الإنجليزي CMA، لكنهما مؤسستان رقابيتان مستقلتان، ولكل منهما اختصاصها القانوني داخل دولتها.",
  },

  {
    question:
      "هل يمكن التداول مع وسيط أجنبي في الإمارات؟",

    answer:
      "وجود ترخيص أجنبي للوسيط لا يعني تلقائياً حصوله على موافقة لتقديم خدماته داخل الإمارات. ينبغي التحقق من أهلية الكيان لتقديم الخدمة للعميل المقيم في الدولة ونطاق التراخيص والموافقات المطبقة.",
  },

  {
    question:
      "هل توجد ضرائب على أرباح تداول الفوركس في الإمارات؟",

    answer:
      "تستبعد القواعد الإماراتية دخل الاستثمار الشخصي المؤهل من نطاق أنشطة الأعمال للشخص الطبيعي لأغراض ضريبة الشركات. لكن المعاملة قد تختلف إذا كان التداول يمثل نشاطاً تجارياً أو مهنياً، أو إذا كان الشخص خاضعاً لالتزامات ضريبية في دولة أخرى.",
  },

  {
    question:
      "هل ترخيص الفوركس في الإمارات يضمن أموال المتداول؟",

    answer:
      "لا يضمن الترخيص تحقيق الأرباح أو التعويض عن خسائر التداول. وتعتمد حماية العميل على الجهة الرقابية وفئة الترخيص والكيان القانوني والقواعد التي تنطبق على حسابه.",
  },

  {
    question:
      "كيف أعرف أن شركة الفوركس مرخصة في الإمارات؟",

    answer:
      "ابحث عن اسم الكيان القانوني ورقم الترخيص في السجل الرسمي للجهة الرقابية، وتحقق من حالة الترخيص والأنشطة المصرح بها، ثم طابق هذه البيانات مع اتفاقية فتح الحساب.",
  },

  {
    question:
      "أين أقدم شكوى ضد شركة تداول في الإمارات؟",

    answer:
      "ابدأ بتقديم شكوى مكتوبة إلى الشركة، ثم راجع الجهة الرقابية المسؤولة عن الكيان الذي تعاقدت معه وفق اختصاصها وإجراءاتها. وقد تكون CMA أو DFSA أو FSRA أو جهة رقابية خارج الإمارات.",
  },
];

/* =========================================================
   SHARED ARTICLE UI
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
      className="font-bold text-brand-600 underline decoration-brand-200 underline-offset-4 transition hover:text-brand-700"
    >
      {children}
    </Link>
  );
}

function OfficialLink({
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
      className="inline-flex flex-wrap items-center gap-1.5 font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
    >
      {children}

      <ExternalLink
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      />
    </a>
  );
}

function SectionBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white md:rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
}

function VisualHeader({
  title,
  description,
  icon,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-l from-brand-50 via-white to-slate-50 px-4 py-4 md:px-6 md:py-5">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
            {icon}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="text-base font-black leading-7 text-slate-950 md:text-xl">
            {title}
          </h3>

          {description && (
            <p className="mt-1 text-xs leading-6 text-slate-500 md:text-sm">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   LEGAL SUMMARY
========================================================= */

function LegalSummary() {
  const items = [
    {
      title: "التداول الشخصي",
      description:
        "يختلف عن تقديم خدمات الوساطة أو إدارة أموال الغير.",
      icon: CheckCircle2,
    },
    {
      title: "ترخيص الشركة",
      description:
        "يجب أن يغطي النشاط المالي الذي تقدمه للعميل.",
      icon: ShieldCheck,
    },
    {
      title: "الكيان القانوني",
      description:
        "هو الذي يحدد الجهة الرقابية المرتبطة بحسابك.",
      icon: Building2,
    },
  ];

  return (
    <SectionBox>
      <div className="border-b border-emerald-100 bg-emerald-50 px-4 py-4 md:px-6 md:py-5">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          الإجابة المختصرة
        </div>

        <h3 className="mt-2 text-lg font-black leading-8 text-slate-950 md:text-2xl">
          الفوركس نشاط مالي يمكن ممارسته ضمن
          الأطر التنظيمية المناسبة
        </h3>

        <p className="mt-2 text-sm leading-7 text-slate-700">
          لا يوجد ترخيص واحد يغطي جميع
          الشركات والأنشطة المالية في الإمارات،
          ولذلك يجب معرفة نطاق الترخيص
          والكيان الذي يقدم الخدمة فعلياً.
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-x-reverse md:divide-y-0">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 p-4 md:p-5"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </div>

                <h4 className="min-w-0 text-sm font-black leading-6 text-slate-950 md:text-base">
                  {item.title}
                </h4>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   FINANCIAL ACTIVITY TABLE
   RESPONSIVE MOBILE CARDS
========================================================= */

function FinancialActivityTable() {
  return (
    <SectionBox>
      <VisualHeader
        title="الفرق بين الأنشطة المالية"
        description="نوع النشاط هو الذي يحدد طبيعة الترخيص المطلوب."
        icon={<Scale className="h-5 w-5" />}
      />

      {/* Desktop */}

      <div className="hidden md:block">
        <table className="w-full table-fixed text-right text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="w-[22%] px-4 py-4">
                النشاط
              </th>

              <th className="w-[38%] px-4 py-4">
                طبيعة الخدمة
              </th>

              <th className="w-[40%] px-4 py-4">
                المتطلبات التنظيمية
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {ACTIVITY_TYPES.map((item) => (
              <tr
                key={item.activity}
                className="align-top"
              >
                <td className="px-4 py-4 font-black text-slate-950">
                  {item.activity}
                </td>

                <td className="px-4 py-4 leading-7 text-slate-600">
                  {item.description}
                </td>

                <td className="px-4 py-4">
                  <div className="font-bold leading-7 text-brand-700">
                    {item.requirement}
                  </div>

                  <div className="mt-1 text-xs leading-6 text-slate-500">
                    {item.note}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {ACTIVITY_TYPES.map((item) => (
          <div
            key={item.activity}
            className="p-4"
          >
            <h4 className="font-black leading-7 text-slate-950">
              {item.activity}
            </h4>

            <p className="mt-1.5 text-sm leading-7 text-slate-600">
              {item.description}
            </p>

            <div className="mt-3 rounded-xl bg-brand-50 px-3 py-2.5">
              <div className="text-[11px] font-black text-slate-500">
                المتطلب التنظيمي
              </div>

              <div className="mt-1 text-sm font-bold leading-6 text-brand-700">
                {item.requirement}
              </div>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   REGULATORY TIMELINE
========================================================= */

function RegulatoryTimeline() {
  return (
    <SectionBox>
      <VisualHeader
        title="من SCA إلى CMA"
        description="تطور الإطار التنظيمي الاتحادي في الإمارات."
        icon={<Landmark className="h-5 w-5" />}
      />

      <div className="p-4 md:p-6">
        <div className="grid items-center gap-3 md:grid-cols-[1fr_60px_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <div className="text-xs font-bold text-slate-500">
              الاسم السابق
            </div>

            <div
              dir="ltr"
              className="mt-2 text-4xl font-black text-slate-500"
            >
              SCA
            </div>

            <div className="mt-2 text-sm font-bold leading-7 text-slate-700">
              هيئة الأوراق المالية والسلع
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowLeft className="h-6 w-6 -rotate-90 text-brand-500 md:rotate-0" />
          </div>

          <Link
            href={LINKS.cma}
            className="rounded-2xl border border-brand-200 bg-brand-50 p-5 text-center transition hover:border-brand-400"
          >
            <div className="text-xs font-black text-brand-600">
              الاسم الحالي
            </div>

            <div
              dir="ltr"
              className="mt-2 text-4xl font-black text-brand-700"
            >
              CMA
            </div>

            <div className="mt-2 text-sm font-bold leading-7 text-slate-950">
              هيئة سوق المال الإماراتية
            </div>
          </Link>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-black text-brand-600">
              المرسوم بقانون رقم 32 لسنة 2025
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              يتعلق بهيئة سوق المال وإطارها
              التنظيمي واختصاصاتها.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-black text-brand-600">
              المرسوم بقانون رقم 33 لسنة 2025
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              يتعلق بتنظيم سوق المال
              والأنشطة المالية الواقعة ضمن
              نطاق تطبيقه.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center text-sm font-bold leading-7 text-slate-600">
          دخل الإطار التشريعي الجديد حيز
          التنفيذ في 1 يناير 2026.
        </div>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   UAE REGULATOR CARDS
========================================================= */

function RegulatorCards() {
  return (
    <div className="my-6 grid gap-4 lg:grid-cols-3">
      {REGULATORS.map((regulator) => {
        const Icon = regulator.icon;

        return (
          <div
            key={regulator.code}
            className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm"
          >
            <div className="border-b border-brand-100 bg-gradient-to-l from-brand-50 to-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div
                  dir="ltr"
                  className="text-2xl font-black tracking-tight text-brand-700"
                >
                  {regulator.code}
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-white text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
              </div>

              <h3 className="mt-3 text-base font-black leading-7 text-slate-950">
                {regulator.name}
              </h3>

              <p
                dir="ltr"
                className="mt-1 text-left text-[11px] leading-5 text-slate-500"
              >
                {regulator.english}
              </p>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-600">
                <MapPin className="h-4 w-4 shrink-0" />

                {regulator.location}
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm font-bold leading-6 text-slate-700">
                {regulator.jurisdiction}
              </div>

              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                {regulator.description}
              </p>

              <Link
                href={regulator.href}
                className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-sm font-black text-brand-600 transition hover:bg-brand-50"
              >
                تفاصيل الترخيص

                <ArrowLeft className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   REGULATOR COMPARISON
========================================================= */

function RegulatorComparison() {
  const comparison = [
    {
      label: "الاختصاص",
      cma: "اتحادي",
      dfsa: "DIFC",
      fsra: "ADGM",
    },

    {
      label: "نطاق الخدمات",
      cma: "حسب الترخيص",
      dfsa: "حسب التصريح",
      fsra: "حسب التصريح",
    },

    {
      label: "سجل رسمي",
      cma: "متاح",
      dfsa: "متاح",
      fsra: "متاح",
    },

    {
      label: "خدمة الأفراد",
      cma: "حسب الموافقة",
      dfsa: "حسب الموافقة",
      fsra: "حسب الموافقة",
    },

    {
      label: "حماية العميل",
      cma: "حسب القواعد",
      dfsa: "حسب القواعد",
      fsra: "حسب القواعد",
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="مقارنة الجهات الرقابية الإماراتية"
        icon={<Scale className="h-5 w-5" />}
      />

      <div className="hidden md:block">
        <table className="w-full table-fixed text-center text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="w-[28%] px-3 py-4 text-right">
                المقارنة
              </th>

              <th className="px-3 py-4 text-brand-700">
                CMA
              </th>

              <th className="px-3 py-4 text-brand-700">
                DFSA
              </th>

              <th className="px-3 py-4 text-brand-700">
                FSRA
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {comparison.map((row) => (
              <tr key={row.label}>
                <td className="px-3 py-4 text-right font-bold text-slate-950">
                  {row.label}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.cma}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.dfsa}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.fsra}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-200 md:hidden">
        {comparison.map((row) => (
          <div
            key={row.label}
            className="px-3 py-3"
          >
            <div className="mb-2 text-sm font-black text-slate-950">
              {row.label}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                ["CMA", row.cma],
                ["DFSA", row.dfsa],
                ["FSRA", row.fsra],
              ].map(([code, value]) => (
                <div
                  key={code}
                  className="min-w-0 rounded-lg bg-slate-50 px-1.5 py-2 text-center"
                >
                  <div className="text-xs font-black text-brand-700">
                    {code}
                  </div>

                  <div className="mt-1 text-[11px] font-bold leading-5 text-slate-600">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
        توضح المقارنة الاختصاصات بصورة عامة،
        ولا تعني أن التراخيص الصادرة عن الجهات
        الثلاث متطابقة في الصلاحيات أو مستويات
        حماية العملاء.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   LICENSE CATEGORY CARDS
========================================================= */

function LicenseCategoryCards() {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {LICENSE_TYPES.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-black leading-7 text-slate-950">
                {item.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {item.description}
            </p>

            <div className="mt-3 inline-flex rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-600">
              {item.permission}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   CATEGORY 5 EXPLANATION
========================================================= */

function CategoryFiveBox() {
  return (
    <SectionBox className="border-amber-200">
      <div className="border-b border-amber-100 bg-amber-50 p-4 md:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700">
            <Info className="h-6 w-6" />
          </div>

          <div>
            <div className="text-xs font-black text-amber-700">
              نقطة تنظيمية مهمة
            </div>

            <h3 className="mt-1 text-lg font-black leading-7 text-slate-950">
              ماذا يعني ترخيص Category 5؟
            </h3>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
          <h4 className="flex items-center gap-2 text-sm font-black text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />

            قد يشمل وفق التصريح
          </h4>

          <div className="mt-3 space-y-3">
            {[
              "الاستشارات المالية",
              "ترتيب الأنشطة المالية",
              "التعريف بمقدمي الخدمات",
              "الترويج المالي",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-sm leading-6 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
          <h4 className="flex items-center gap-2 text-sm font-black text-amber-800">
            <AlertTriangle className="h-4 w-4" />

            لا يمنح تلقائياً صلاحية
          </h4>

          <div className="mt-3 space-y-3">
            {[
              "تنفيذ صفقات الفوركس",
              "الوساطة في عقود الفروقات",
              "الاحتفاظ بأموال التداول",
              "إدارة محافظ المستثمرين",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-sm leading-6 text-slate-700"
              >
                <Info className="mt-1 h-4 w-4 shrink-0 text-amber-600" />

                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-amber-100 bg-white px-4 py-3 text-xs leading-6 text-slate-600 md:px-5">
        يجب الرجوع إلى الأنشطة المعتمدة للكيان
        في السجل الرسمي. وقد تمتلك المجموعة
        شركات أخرى تحمل تراخيص مختلفة
        عن ترخيص كيانها الإماراتي.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   BROKER LOGO
   LARGE MOBILE LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: BrokerRow;
}) {
  const displayName =
    broker.name_en ||
    broker.name ||
    broker.slug;

  const logoScale: Record<string, string> = {
    "capital-com": "scale-[3.4]",
    xs: "scale-[1.8]",
    activtrade: "scale-[1.8]",
    multibank: "scale-[2.0]",
  };

  const scaleClass =
    logoScale[broker.slug] || "scale-[1.8]";

  return (
    <div className="flex h-[96px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white md:h-[105px]">
      {broker.logo ? (
        <div className="flex h-[82px] w-[240px] max-w-[90%] items-center justify-center md:h-[90px] md:w-[270px]">
          <img
            src={broker.logo}
            alt={`شعار شركة ${displayName}`}
            loading="lazy"
            decoding="async"
            width={270}
            height={90}
            className={`block h-full w-full max-w-none object-contain ${scaleClass}`}
          />
        </div>
      ) : (
        <span
          dir="ltr"
          className="px-4 text-center text-2xl font-black text-slate-900 md:text-3xl"
        >
          {displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   LICENSE NUMBER FORMAT
========================================================= */

function formatLicenseNumber(
  value: string | null
) {
  if (!value) {
    return "يراجع في السجل الرسمي";
  }

  const normalized = value.trim();

  const unavailable = [
    "غير محدد",
    "غير متاح",
    "غير متاح علنًا",
    "غير متاح علناً",
    "n/a",
    "not available",
    "-",
  ];

  if (
    unavailable.includes(
      normalized.toLowerCase()
    )
  ) {
    return "يراجع في السجل الرسمي";
  }

  return normalized;
}

/* =========================================================
   BROKER CARD
========================================================= */

function UAEForexBrokerCard({
  item,
}: {
  item: BrokerCardData;
}) {
  const { broker, licenses } = item;

  const editorial =
    BROKER_INFORMATION[broker.slug];

  const rating = Number(broker.rating);

  const hasRating =
    Number.isFinite(rating) &&
    rating > 0;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm md:rounded-3xl">
      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white p-3.5 md:p-4">
        <Link
          href={`/brokers/${broker.slug}`}
          aria-label={`تقييم شركة ${broker.name}`}
        >
          <BrokerLogo broker={broker} />
        </Link>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Link
            href={LINKS.cma}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-black text-brand-700 hover:border-brand-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />

            CMA
          </Link>

          {hasRating && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800">
              <span>★</span>

              <span dir="ltr">
                {rating.toFixed(2)} / 5
              </span>
            </div>
          )}

          <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600">
            الإمارات
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="sr-only">
          {editorial?.name || broker.name}
        </h3>

        <p className="text-sm leading-7 text-slate-600">
          {editorial?.description ||
            "شركة تداول مدرجة ضمن دليل الشركات والتراخيص في بروكر العرب."}
        </p>

        <div className="mt-4 space-y-3">
          {licenses.map((license) => (
            <div
              key={license.id}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 bg-slate-50">
                <div className="min-w-0 p-2.5 text-center">
                  <div className="text-[11px] font-bold text-slate-500">
                    الجهة الرقابية
                  </div>

                  <div className="mt-1 text-sm font-black text-brand-700">
                    CMA
                  </div>
                </div>

                <div className="min-w-0 p-2.5 text-center">
                  <div className="text-[11px] font-bold text-slate-500">
                    رقم الترخيص
                  </div>

                  <div
                    dir="auto"
                    className="mt-1 break-words text-xs font-black leading-6 text-slate-950"
                  >
                    {formatLicenseNumber(
                      license.license_number
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 px-3 py-3">
                <div className="text-[11px] font-black text-slate-500">
                  الكيان القانوني
                </div>

                <div
                  dir="ltr"
                  className="mt-1 break-words text-right text-xs font-semibold leading-6 text-slate-700"
                >
                  {license.entity_name_en ||
                    license.entity_name_ar ||
                    "يراجع في السجل الرسمي"}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/70 p-3">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-800">
            <Info className="h-4 w-4 shrink-0" />

            نطاق الترخيص
          </div>

          <p className="mt-1.5 text-xs leading-6 text-slate-700">
            {editorial?.scope ||
              "تحقق من الأنشطة المالية المصرح بها قبل فتح الحساب."}
          </p>
        </div>

        <div className="mt-auto pt-4">
  <div
    className={
      broker.real_account_url
        ? "grid grid-cols-2 gap-2.5"
        : "grid grid-cols-1"
    }
  >
    <Link
      href={`/brokers/${broker.slug}`}
      className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-3 text-center text-sm font-black text-brand-600 transition hover:bg-brand-50"
    >
      عرض التقييم
    </Link>

    {broker.real_account_url && (
      <a
        href={broker.real_account_url}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 py-3 text-center text-sm font-black text-white transition hover:bg-brand-700"
      >
        فتح حساب

        <ExternalLink className="h-4 w-4 shrink-0" />
      </a>
    )}
  </div>
</div>
      </div>
    </article>
  );
}

/* =========================================================
   FOUR BROKER GRID
========================================================= */

function UAEForexBrokers({
  brokers,
}: {
  brokers: BrokerCardData[];
}) {
  if (!brokers.length) {
    return (
      <SectionBox>
        <div className="p-5 text-center">
          <ShieldCheck className="mx-auto h-8 w-8 text-brand-600" />

          <h3 className="mt-3 font-black text-slate-950">
            شركات تحمل تراخيص إماراتية
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            يمكنك الاطلاع على قائمة الشركات
            والتراخيص المتاحة من خلال دليل
            هيئة سوق المال الإماراتية.
          </p>

          <Link
            href={LINKS.cma}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-black text-white"
          >
            عرض الشركات

            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </SectionBox>
    );
  }

  return (
    <div className="my-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-black text-slate-950">
          <BadgeCheck className="h-5 w-5 text-brand-600" />

          شركات تحمل تراخيص إماراتية
        </div>

        <div className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-black text-brand-700">
          {brokers.length} شركات
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {brokers.map((item) => (
          <UAEForexBrokerCard
            key={item.broker.id}
            item={item}
          />
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
        تعرض البطاقات بيانات الشركات
        والتراخيص المسجلة في بروكر العرب.
        ولا يمثل إدراج الشركة توصية
        استثمارية أو تأكيداً بأن جميع
        خدماتها وحساباتها تخضع للترخيص
        الإماراتي. قد يحصل بروكر العرب
        على عمولة من بعض روابط فتح الحسابات.
      </div>
    </div>
  );
}

/* =========================================================
   UAE BROKER DIRECTORY CTA
========================================================= */

function UAETradingCTA() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-l from-brand-50 via-white to-slate-50 md:rounded-3xl">
      <div className="p-4 md:flex md:items-center md:gap-6 md:p-6">
        <div className="mx-auto flex h-[76px] w-[112px] shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white p-3 shadow-sm md:mx-0">
          <svg
            viewBox="0 0 120 60"
            role="img"
            aria-label="علم الإمارات العربية المتحدة"
            className="h-auto w-full overflow-hidden rounded-md"
          >
            <rect
              width="120"
              height="20"
              fill="#00732F"
            />

            <rect
              y="20"
              width="120"
              height="20"
              fill="#FFFFFF"
            />

            <rect
              y="40"
              width="120"
              height="20"
              fill="#000000"
            />

            <rect
              width="30"
              height="60"
              fill="#FF0000"
            />
          </svg>
        </div>

        <div className="mt-4 flex-1 text-center md:mt-0 md:text-right">
          <div className="text-xs font-black text-brand-600">
            دليل بروكر العرب
          </div>

          <h3 className="mt-1 text-lg font-black leading-8 text-slate-950 md:text-xl">
            قارن شركات التداول في الإمارات
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            اطلع على التقييمات والتراخيص
            وأنواع الحسابات وشروط التداول
            قبل اختيار شركة الوساطة.
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              href={LINKS.uaeBrokers}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 py-3 text-center text-xs font-black text-white md:text-sm"
            >
              شركات التداول في الإمارات

              <ArrowLeft className="h-4 w-4 shrink-0" />
            </Link>

            <Link
              href={LINKS.compare}
              className="flex min-h-11 items-center justify-center rounded-xl border border-brand-100 bg-white px-3 py-3 text-center text-xs font-black text-brand-600 md:text-sm"
            >
              مقارنة شركات التداول
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   CLIENT PROTECTION GRID
========================================================= */

function ClientProtectionGrid() {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {PROTECTION_ITEMS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-black leading-7 text-slate-950">
                {item.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   VERIFICATION STEPS
========================================================= */

function VerificationSteps() {
  return (
    <SectionBox>
      <VisualHeader
        title="6 خطوات للتحقق من ترخيص وسيط الفوركس"
        icon={<Search className="h-5 w-5" />}
      />

      <div className="divide-y divide-slate-100">
        {VERIFICATION_STEPS.map(
          (item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-4 md:gap-4 md:px-6 md:py-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-700 md:h-11 md:w-11">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-black leading-7 text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          )
        )}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-black text-white"
        >
          <Search className="h-4 w-4 shrink-0" />

          تحقق من ترخيص شركة التداول
        </Link>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   TAX COMPARISON
========================================================= */

function TaxComparison() {
  return (
    <SectionBox>
      <VisualHeader
        title="الاستثمار الشخصي مقابل النشاط التجاري"
        icon={<Banknote className="h-5 w-5" />}
      />

      <div className="grid gap-3 p-4 md:grid-cols-2 md:p-5">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />

            الاستثمار الشخصي
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-700">
            قد يستبعد دخل الاستثمار الشخصي
            المؤهل من نطاق ضريبة الشركات
            المطبقة على الشخص الطبيعي،
            عند استيفاء الشروط المحددة
            في القواعد الضريبية.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-brand-700">
            <Building2 className="h-4 w-4 shrink-0" />

            النشاط التجاري
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-700">
            قد يخضع الشخص الطبيعي
            لالتزامات ضريبة الشركات
            عند ممارسة أعمال أو أنشطة
            أعمال في الإمارات وتجاوز
            الحدود المقررة قانوناً.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-600">
        يعتمد التصنيف الضريبي على طبيعة
        النشاط والظروف الفعلية، وليس على
        قيمة الأرباح وحدها.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   COMPLAINTS FLOW
========================================================= */

function ComplaintsFlow() {
  const steps = [
    {
      number: "01",
      title: "احتفظ بالمستندات",
      description:
        "اتفاقية العميل، سجل المعاملات، طلبات السحب والمراسلات.",
    },
    {
      number: "02",
      title: "قدم شكوى للشركة",
      description:
        "استخدم قناة الشكاوى الرسمية واحتفظ بالرد ورقم الشكوى.",
    },
    {
      number: "03",
      title: "راجع الجهة المختصة",
      description:
        "حدد الجهة الرقابية المسؤولة عن الكيان وطبيعة الخدمة.",
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="المسار الأولي لمعالجة الشكاوى"
        icon={<Gavel className="h-5 w-5" />}
      />

      <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-3 md:p-4">
        {steps.map((step) => (
          <div
            key={step.number}
            className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 md:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div
                dir="ltr"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-base font-black text-brand-700"
              >
                {step.number}
              </div>

              <h3 className="min-w-0 text-sm font-black leading-6 text-slate-950 md:text-base">
                {step.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 text-xs font-black text-slate-500">
          أدلة الجهات الرقابية
        </div>

        <div className="grid grid-cols-3 gap-2">
          {REGULATORS.map((regulator) => (
            <Link
              key={regulator.code}
              href={regulator.href}
              className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-brand-100 bg-brand-50 px-2 text-xs font-black text-brand-700 transition hover:border-brand-300 md:text-sm"
            >
              {regulator.code}

              <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   RELATED CONTENT
========================================================= */

function RelatedArticles() {
  const related = [
    {
      title:
        "كيفية فتح حساب فوركس في الإمارات",

      description:
        "خطوات فتح الحساب والوثائق المطلوبة واختيار الكيان القانوني.",

      href:
        LINKS.openAccountUAE,

      icon:
        FileText,
    },

    {
      title:
        "هل تداول الفوركس قانوني في السعودية؟",

      description:
        "تعرف على الوضع التنظيمي للفوركس في المملكة العربية السعودية.",

      href:
        LINKS.saudiLegality,

      icon:
        Scale,
    },

    {
      title:
        "كيفية التحقق من ترخيص شركة التداول",

      description:
        "دليل عملي لمراجعة التراخيص والسجلات الرقابية الرسمية.",

      href:
        LINKS.verifyLicense,

      icon:
        ShieldCheck,
    },

    {
      title:
        "كيف تكتشف شركات التداول النصابة؟",

      description:
        "تعرف على علامات التحذير وأساليب انتحال التراخيص المالية.",

      href:
        LINKS.scamBrokers,

      icon:
        ShieldAlert,
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="أدلة ومقالات ذات صلة"
        icon={<BookOpen className="h-5 w-5" />}
      />

      <div className="grid gap-3 p-3 sm:grid-cols-2 md:p-4">
        {related.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-200 hover:bg-brand-50/30"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-black leading-7 text-slate-950 group-hover:text-brand-600">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>

              <ChevronLeft className="mt-2 h-4 w-4 shrink-0 text-brand-500" />
            </Link>
          );
        })}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type":
        "Question",

      name:
        faq.question,

      acceptedAnswer: {
        "@type":
          "Answer",

        text:
          faq.answer,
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

export default async function
  UAEForexLegalityPage() {

  const brokers =
    await getUAEBrokers();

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
            تعد دولة الإمارات العربية المتحدة
            من أبرز المراكز المالية في الشرق
            الأوسط، حيث تستضيف العديد من
            شركات الوساطة المالية العالمية
            والمؤسسات الاستثمارية ومقدمي
            خدمات تداول العملات الأجنبية.
          </Paragraph>

          <Paragraph>
            ومع انتشار منصات تداول الفوركس
            والعقود مقابل الفروقات، يتساءل
            العديد من المستثمرين والمقيمين:
            {" "}
            <Strong>
              هل تداول الفوركس قانوني في
              الإمارات؟
            </Strong>
            {" "}
            وما الجهات التي تنظم شركات
            التداول في دبي وأبوظبي وبقية
            الإمارات؟
          </Paragraph>

          <Paragraph>
            تختلف الإجابة بحسب طبيعة
            النشاط المالي وفئة الترخيص
            والكيان القانوني الذي يقدم
            خدمات التداول. فوجود مكتب
            للشركة في الإمارات لا يعني
            بالضرورة أنها مخولة بتنفيذ
            جميع أنواع الصفقات المالية.
          </Paragraph>

          <Paragraph>
            يقدم بروكر العرب في هذا الدليل
            شرحاً للإطار التنظيمي الإماراتي،
            والتغييرات المتعلقة بهيئة سوق
            المال CMA، والفرق بين التراخيص
            المحلية وكيفية التحقق من
            شركات الفوركس قبل فتح الحساب.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1
          FOREX LEGALITY
      ===================================================== */}

      <ArticleSection
        id="forex-legality"
        eyebrow="الوضع القانوني"
        title="هل تداول الفوركس قانوني في الإمارات؟"
      >
        <Paragraph>
          نعم، يمكن ممارسة تداول الفوركس
          في الإمارات ضمن الأطر القانونية
          والتنظيمية المناسبة. وتوجد جهات
          رقابية مالية تتولى الإشراف على
          المؤسسات التي تقدم خدمات مالية
          منظمة داخل نطاق اختصاصها.
        </Paragraph>

        <Paragraph>
          لكن قانونية تداول الشخص لأمواله
          الخاصة تختلف عن قانونية ممارسة
          شركة الوساطة لنشاط مالي داخل
          الدولة، كما تختلف عن إدارة
          أموال المستثمرين أو الترويج
          لخدمات ومنتجات مالية للجمهور.
        </Paragraph>

        <LegalSummary />

        <SubHeading>
          الفرق بين تداول العملات وتقديم الخدمات المالية
        </SubHeading>

        <Paragraph>
          عندما يشتري الشخص عملة أجنبية
          من بنك أو مؤسسة صرافة، فهو يمارس
          نشاطاً مختلفاً عن فتح صفقة على
          زوج اليورو مقابل الدولار باستخدام
          الرافعة المالية عبر منصة تداول.
        </Paragraph>

        <Paragraph>
          كذلك، فإن تقديم خدمات الفوركس
          للآخرين أو استقبال أموالهم
          أو إدارة حساباتهم أو الترويج
          لمنتجات مالية قد يتطلب تراخيص
          وموافقات خاصة بحسب طبيعة
          النشاط.
        </Paragraph>

        <FinancialActivityTable />

        <Note title="قانونية التداول لا تعني ضمان الأرباح">
          قد يكون المنتج المالي متاحاً ضمن
          إطار تنظيمي معتمد، لكنه يظل
          معرضاً لمخاطر السوق. وقد تؤدي
          الرافعة المالية إلى خسائر
          كبيرة خلال فترة قصيرة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          UAE FOREX LAWS
      ===================================================== */}

      <ArticleSection
        id="uae-forex-laws"
        eyebrow="القوانين والتشريعات"
        title="القوانين المنظمة لتداول الفوركس في الإمارات"
      >
        <Paragraph>
          شهد الإطار التنظيمي لأسواق
          المال في الإمارات تحديثاً
          تشريعياً مهماً خلال عام 2026،
          بعد صدور المرسومين بقانون
          اتحادي رقم 32 ورقم 33 لسنة
          2025.
        </Paragraph>

        <Paragraph>
          يتناول المرسوم الأول الإطار
          القانوني لهيئة سوق المال،
          بينما يتناول المرسوم الثاني
          تنظيم سوق المال والأنشطة
          المالية الواقعة ضمن نطاق
          تطبيقه.
        </Paragraph>

        <RegulatoryTimeline />

        <SubHeading>
          ما الفرق بين هيئة CMA وهيئة SCA؟
        </SubHeading>

        <Paragraph>
          يشير اختصار SCA إلى هيئة
          الأوراق المالية والسلع،
          وهي الجهة التي خلفتها هيئة
          سوق المال الإماراتية CMA
          ضمن الإطار التشريعي الجديد.
        </Paragraph>

        <Paragraph>
          لذلك قد يجد المتداول اسم SCA
          في بعض التراخيص أو الوثائق
          التاريخية، بينما يظهر اسم
          CMA في السجلات والإفصاحات
          التنظيمية الأحدث.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على دليل
          {" "}
          <InternalLink href={LINKS.cma}>
            ترخيص CMA الإماراتي
          </InternalLink>
          {" "}
          للتعرف على الهيئة وشركات
          التداول المسجلة ضمن بياناتها
          في بروكر العرب.
        </Paragraph>

        <Note title="لا تخلط بين CMA الإماراتية والسعودية">
          تستخدم هيئة سوق المال
          الإماراتية وهيئة السوق
          المالية السعودية الاختصار
          الإنجليزي CMA، لكنهما جهتان
          مستقلتان، ولكل منهما نطاق
          اختصاص قانوني مختلف.
        </Note>

        <Paragraph>
          يمكن الرجوع إلى
          {" "}
          <OfficialLink href={OFFICIAL.cma}>
            التشريعات الرسمية لهيئة سوق المال الإماراتية
          </OfficialLink>
          {" "}
          للاطلاع على الإطار التنظيمي
          والنصوص القانونية المعتمدة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          FINANCIAL REGULATORS
      ===================================================== */}

      <ArticleSection
        id="uae-regulators"
        eyebrow="الرقابة المالية"
        title="من ينظم شركات الفوركس والتداول في الإمارات؟"
      >
        <Paragraph>
          تتميز الإمارات بوجود أكثر من
          جهة رقابية مالية، نتيجة وجود
          إطار تنظيمي اتحادي إلى جانب
          الأنظمة المالية المتخصصة
          في مركز دبي المالي العالمي
          وسوق أبوظبي العالمي.
        </Paragraph>

        <Paragraph>
          ومن أبرز الجهات التي ينبغي
          للمتداول معرفتها عند مراجعة
          تراخيص شركات الفوركس
          والعقود مقابل الفروقات:
        </Paragraph>

        <RegulatorCards />

        <SubHeading>
          الفرق بين تراخيص CMA وDFSA وFSRA
        </SubHeading>

        <RegulatorComparison />

        <Paragraph>
          لا يعني حصول الشركة على
          ترخيص من هيئة سوق المال
          الإماراتية أنها تحمل أيضاً
          ترخيصاً من سلطة دبي للخدمات
          المالية أو سلطة تنظيم
          الخدمات المالية في أبوظبي.
        </Paragraph>

        <Paragraph>
          لكل جهة نطاق اختصاص منفصل،
          وقد تعمل مجموعة الوساطة من
          خلال عدة شركات قانونية
          تحمل تراخيص مختلفة داخل
          الإمارات وخارجها.
        </Paragraph>

        <SubHeading>
          ماذا عن مصرف الإمارات المركزي؟
        </SubHeading>

        <Paragraph>
          يتولى مصرف الإمارات العربية
          المتحدة المركزي الإشراف على
          البنوك والمؤسسات المالية
          وأنشطة الصرافة الواقعة ضمن
          اختصاصه.
        </Paragraph>

        <Paragraph>
          وينبغي التمييز بين تراخيص
          الخدمات المصرفية وتبادل
          العملات وبين التصاريح
          المتعلقة بالوساطة المالية
          وتقديم منتجات الفوركس
          والعقود مقابل الفروقات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LICENSE CATEGORIES
      ===================================================== */}

      <ArticleSection
        id="license-categories"
        eyebrow="أنواع التراخيص"
        title="هل جميع تراخيص الفوركس في الإمارات متشابهة؟"
      >
        <Paragraph>
          لا. يعد نطاق الترخيص من أهم
          العناصر التي يجب مراجعتها
          عند اختيار شركة فوركس في
          الإمارات، لأن وجود اسم الشركة
          في السجل الرقابي لا يعني
          بالضرورة أنها تستطيع تقديم
          جميع الخدمات المالية.
        </Paragraph>

        <Paragraph>
          قد تكون الشركة مخولة بتقديم
          خدمات الوساطة وتنفيذ
          المعاملات المالية، بينما
          تحمل شركة أخرى تصريحاً
          للاستشارات أو التعريف
          والترويج فقط.
        </Paragraph>

        <LicenseCategoryCards />

        <SubHeading>
          ترخيص الوساطة مقابل ترخيص التعريف والترويج
        </SubHeading>

        <Paragraph>
          يختلف الكيان الذي ينفذ
          صفقات التداول عن الكيان
          الذي يقوم بتعريف العملاء
          بخدمات شركة أخرى ضمن
          المجموعة نفسها.
        </Paragraph>

        <Paragraph>
          وقد يزور العميل مكتباً لشركة
          عالمية داخل دبي، بينما
          تنص اتفاقية فتح الحساب
          على أن خدمات التداول الفعلية
          تقدم من خلال كيان قانوني
          مرخص في دولة أخرى.
        </Paragraph>

        <CategoryFiveBox />

        <SubHeading>
          هل يكفي الترخيص التجاري لممارسة الفوركس؟
        </SubHeading>

        <Paragraph>
          لا يمثل تسجيل الشركة تجارياً
          أو حصولها على رخصة تجارية
          عادية تصريحاً تلقائياً
          لممارسة الخدمات المالية
          المنظمة.
        </Paragraph>

        <Paragraph>
          وهذا ينطبق أيضاً على الشركات
          المسجلة في مركز دبي المالي
          العالمي أو سوق أبوظبي العالمي.
          فالتسجيل التجاري يختلف عن
          الحصول على تصريح مالي
          مناسب لطبيعة النشاط.
        </Paragraph>

        <Note title="راجع النشاط وليس اسم الهيئة فقط">
          قد تحمل شركتان ترخيصاً
          من الجهة الرقابية نفسها،
          لكن تختلف صلاحياتهما
          القانونية بصورة كبيرة.
          لذلك يجب مراجعة فئة الترخيص
          والأنشطة المعتمدة والكيان
          المتعاقد قبل الإيداع.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          FOUR UAE BROKERS
      ===================================================== */}

      <ArticleSection
        id="cma-brokers"
        eyebrow="شركات التداول والتراخيص"
        title="شركات تداول تحمل تراخيص CMA في الإمارات"
      >
        <Paragraph>
          توجد مجموعات وساطة مالية
          دولية تمتلك كيانات مرخصة
          من هيئة سوق المال الإماراتية
          ضمن فئات مختلفة من
          التراخيص المالية.
        </Paragraph>

        <Paragraph>
          فيما يلي أمثلة على الشركات
          المدرجة في دليل بروكر العرب
          والتي تمتلك تراخيص إماراتية
          مسجلة في قاعدة بياناتنا.
          وتعرض البطاقات اسم الكيان
          القانوني ورقم الترخيص
          عند توفره، مع توضيح النقاط
          المتعلقة بنطاق الترخيص.
        </Paragraph>

        <UAEForexBrokers brokers={brokers} />

        <Paragraph>
          تجدر الإشارة إلى أن شركة
          ActivTrades، على سبيل المثال،
          تحمل ترخيصاً إماراتياً من
          الفئة الخامسة لأنشطة محددة
          تشمل الاستشارات والترتيب
          والتعريف والترويج.
        </Paragraph>

        <Paragraph>
          لذلك لا ينبغي التعامل مع
          هذا الترخيص باعتباره مماثلاً
          بصورة تلقائية لترخيص يسمح
          بتنفيذ صفقات الفوركس أو
          عقود الفروقات.
        </Paragraph>

        <div className="my-5 rounded-2xl border border-brand-100 bg-brand-50 p-4 md:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-brand-600" />

            <div className="min-w-0">
              <h3 className="font-black leading-7 text-slate-950">
                القائمة الكاملة لتراخيص CMA
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                راجع صفحة هيئة سوق المال
                الإماراتية للاطلاع على
                الكيانات القانونية وأرقام
                التراخيص وروابط التحقق
                الرسمية المتوفرة لكل شركة.
              </p>

              <Link
                href={LINKS.cma}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-black text-brand-600 shadow-sm"
              >
                دليل ترخيص CMA

                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <UAETradingCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          INTERNATIONAL BROKERS
      ===================================================== */}

      <ArticleSection
        id="international-brokers"
        eyebrow="شركات الفوركس العالمية"
        title="هل يمكن التداول مع شركات فوركس مرخصة خارج الإمارات؟"
      >
        <Paragraph>
          تعمل شركات الوساطة العالمية
          من خلال كيانات قانونية متعددة،
          وقد تحمل تراخيص من جهات
          رقابية في بريطانيا وأستراليا
          وقبرص ودول أخرى.
        </Paragraph>

        <Paragraph>
          لكن وجود ترخيص دولي لا يعني
          تلقائياً أن الشركة تمتلك
          جميع الموافقات المطلوبة
          لتقديم خدماتها داخل الإمارات.
        </Paragraph>

        <Paragraph>
          يجب على المتداول التمييز بين
          الترخيص الذي تمتلكه مجموعة
          الوساطة بصورة عامة والترخيص
          الذي يخضع له حسابه الفعلي.
          كما ينبغي مراجعة أهلية
          الشركة لتقديم الخدمة في
          بلد إقامته.
        </Paragraph>

        <SectionBox>
          <VisualHeader
            title="مثال توضيحي على اختلاف الكيانات"
            icon={<Globe2 className="h-5 w-5" />}
          />

          <div className="p-4 md:p-6">
            <div className="mx-auto max-w-sm rounded-xl border border-brand-100 bg-brand-50 p-4 text-center">
              <div className="text-sm font-black text-brand-700">
                مجموعة وساطة عالمية
              </div>

              <p className="mt-1 text-xs text-slate-500">
                علامة تجارية واحدة
              </p>
            </div>

            <div className="mx-auto h-6 w-px bg-slate-300" />

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <Landmark className="mx-auto h-6 w-6 text-brand-600" />

                <h3 className="mt-2 text-sm font-black leading-6 text-slate-950">
                  الكيان الإماراتي
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  قد يقدم خدمات التعريف
                  والترويج وفق تصريح محلي
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <Globe2 className="mx-auto h-6 w-6 text-brand-600" />

                <h3 className="mt-2 text-sm font-black leading-6 text-slate-950">
                  الكيان الدولي
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  قد يكون مسؤولاً عن
                  تنفيذ الصفقات والحساب
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-amber-50 p-3 text-center text-xs font-bold leading-6 text-amber-900">
              الجهة الرقابية المرتبطة بحسابك
              تعتمد على الكيان المتعاقد
              ونطاق الخدمات المقدمة.
            </div>
          </div>
        </SectionBox>

        <SubHeading>
          ما الذي يجب التحقق منه قبل التسجيل؟
        </SubHeading>

        <Paragraph>
          اقرأ اتفاقية العميل لمعرفة
          الدولة التي تأسس فيها الكيان،
          والجهة الرقابية المسؤولة عنه،
          والمنتجات التي يسمح له
          بتقديمها، والقانون الذي
          يحكم العلاقة التعاقدية.
        </Paragraph>

        <Paragraph>
          وتناولنا خطوات التسجيل
          والوثائق المطلوبة بصورة
          أكثر تفصيلاً في دليل
          {" "}
          <InternalLink href={LINKS.openAccountUAE}>
            كيفية فتح حساب فوركس في الإمارات
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          CLIENT FUND PROTECTION
      ===================================================== */}

      <ArticleSection
        id="client-protection"
        eyebrow="حماية المستثمرين"
        title="كيف تتم حماية أموال المتداولين في الإمارات؟"
      >
        <Paragraph>
          يساعد وجود إطار تنظيمي مالي
          في تعزيز الشفافية ومراقبة
          المؤسسات المرخصة وتحديد
          التزاماتها تجاه العملاء،
          لكن مستوى الحماية ليس
          متطابقاً بين جميع أنواع
          التراخيص والحسابات.
        </Paragraph>

        <Paragraph>
          وتعتمد حماية العميل على
          طبيعة الخدمة المالية والكيان
          القانوني وفئة الترخيص
          والأنظمة التي يخضع لها
          الحساب.
        </Paragraph>

        <ClientProtectionGrid />

        <SubHeading>
          هل يوجد تعويض مضمون عند إفلاس شركة التداول؟
        </SubHeading>

        <Paragraph>
          لا ينبغي افتراض وجود نظام
          تعويض موحد يضمن أموال جميع
          عملاء شركات الفوركس في
          الإمارات.
        </Paragraph>

        <Paragraph>
          قد تختلف حقوق العملاء
          وآليات المطالبة بالأموال
          بحسب الجهة الرقابية
          والكيان القانوني وطبيعة
          الحساب وترتيبات الاحتفاظ
          بالأموال.
        </Paragraph>

        <Paragraph>
          ويجب التمييز أيضاً بين
          التعويض عن حالات معينة
          تتعلق بفشل المؤسسة المالية
          وبين الخسائر الناتجة عن
          تغير أسعار العملات، والتي
          لا يغطيها الترخيص لمجرد
          حدوثها.
        </Paragraph>

        <Note title="الرافعة المالية تزيد مخاطر الخسارة">
          يمكن أن تضخم الرافعة المالية
          أثر تحركات الأسعار في
          الاتجاهين. لذلك يجب مراجعة
          متطلبات الهامش وسياسة
          إغلاق الصفقات والحماية من
          الرصيد السلبي قبل التداول.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          VERIFY LICENSE
      ===================================================== */}

      <ArticleSection
        id="verify-broker"
        eyebrow="التحقق من التراخيص"
        title="كيفية التحقق من ترخيص شركة فوركس في الإمارات"
      >
        <Paragraph>
          يعد التحقق من الترخيص
          خطوة أساسية قبل فتح حساب
          حقيقي، خصوصاً مع انتشار
          مواقع تنتحل أسماء شركات
          مالية معروفة أو تستخدم
          أرقام تراخيص لا تخصها.
        </Paragraph>

        <VerificationSteps />

        <SubHeading>
          علامات تستدعي الحذر
        </SubHeading>

        <div className="my-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 md:p-5">
          <div className="space-y-3">
            {[
              "ادعاء الحصول على ترخيص إماراتي دون تحديد اسم الهيئة أو رقم الترخيص.",
              "استخدام اسم شركة مرخصة مع نطاق إلكتروني أو بيانات اتصال مختلفة.",
              "الخلط بين الرخصة التجارية وترخيص الخدمات المالية.",
              "عدم توضيح الكيان القانوني المسؤول عن تنفيذ الصفقات.",
              "الوعد بأرباح مضمونة أو عوائد ثابتة من تداول الفوركس.",
              "طلب تحويل الأموال إلى حساب شخصي لا يتطابق مع بيانات الشركة.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm leading-7 text-slate-700"
              >
                <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          يمكنك الاطلاع على دليل
          {" "}
          <InternalLink href={LINKS.verifyLicense}>
            كيفية التحقق من ترخيص شركة التداول
          </InternalLink>
          {" "}
          لمعرفة خطوات البحث في
          السجلات الرقابية، بالإضافة
          إلى دليل
          {" "}
          <InternalLink href={LINKS.scamBrokers}>
            اكتشاف شركات التداول النصابة
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          UAE FOREX TAX
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="الضرائب والاستثمار"
        title="هل توجد ضرائب على أرباح تداول الفوركس في الإمارات؟"
      >
        <Paragraph>
          يعد الجانب الضريبي من
          الموضوعات التي يهتم بها
          المستثمرون والمتداولون
          المقيمون في الإمارات،
          خصوصاً عند المقارنة بين
          الاستثمار الشخصي وممارسة
          الأنشطة التجارية.
        </Paragraph>

        <Paragraph>
          وفقاً للقواعد المنشورة من
          الهيئة الاتحادية للضرائب،
          لا يدخل دخل الاستثمار
          الشخصي المؤهل ضمن الأنشطة
          التي تعامل باعتبارها
          أعمالاً للشخص الطبيعي
          لأغراض ضريبة الشركات.
        </Paragraph>

        <TaxComparison />

        <SubHeading>
          متى قد تنشأ التزامات ضريبية؟
        </SubHeading>

        <Paragraph>
          قد يخضع الشخص الطبيعي
          لضريبة الشركات إذا مارس
          أعمالاً أو أنشطة أعمال
          في الإمارات وتجاوز إجمالي
          إيرادات تلك الأعمال مليون
          درهم إماراتي خلال السنة
          الميلادية، وفق الشروط
          والاستثناءات المطبقة.
        </Paragraph>

        <Paragraph>
          ويجب الانتباه إلى أن حد
          المليون درهم يتعلق بإيرادات
          الأعمال الداخلة في نطاق
          القواعد الضريبية، وليس
          قاعدة عامة تفرض ضريبة
          على أرباح جميع المتداولين
          بمجرد تجاوز هذا المبلغ.
        </Paragraph>

        <Paragraph>
          كذلك، قد يكون المتداول
          المقيم في الإمارات خاضعاً
          لالتزامات ضريبية في دولة
          أخرى بناءً على إقامته
          الضريبية أو ظروفه القانونية.
        </Paragraph>

        <Paragraph>
          ويمكن الرجوع إلى
          {" "}
          <OfficialLink href={OFFICIAL.tax}>
            الهيئة الاتحادية للضرائب
          </OfficialLink>
          {" "}
          للاطلاع على القواعد المتعلقة
          بالاستثمار الشخصي وخضوع
          الأشخاص الطبيعيين لضريبة
          الشركات.
        </Paragraph>

        <Note title="تنبيه ضريبي">
          لا تمثل هذه المعلومات
          استشارة ضريبية شخصية.
          ويجب مراجعة مختص ضريبي
          عند عدم وضوح تصنيف النشاط
          أو وجود التزامات مرتبطة
          بأكثر من دولة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          BROKER COMPLAINTS
      ===================================================== */}

      <ArticleSection
        id="complaints"
        eyebrow="حقوق المتداول"
        title="كيف تقدم شكوى ضد شركة تداول في الإمارات؟"
      >
        <Paragraph>
          إذا واجه المتداول مشكلة
          تتعلق بالسحب أو تنفيذ
          المعاملات أو التعامل مع
          أمواله، فمن المهم تحديد
          الكيان القانوني المسؤول
          عن الحساب قبل اختيار
          الجهة التي ستقدم إليها
          الشكوى.
        </Paragraph>

        <ComplaintsFlow />

        <Paragraph>
          قد تكون الجهة المختصة
          هي هيئة سوق المال
          الإماراتية CMA، أو سلطة
          دبي للخدمات المالية DFSA،
          أو سلطة تنظيم الخدمات
          المالية FSRA، بحسب
          اختصاصها والكيان الذي
          يقدم الخدمة.
        </Paragraph>

        <Paragraph>
          أما إذا كان الحساب مفتوحاً
          تحت كيان قانوني خارج
          الإمارات، فقد تخضع
          الشكوى لإجراءات الجهة
          الرقابية أو آليات تسوية
          النزاعات المرتبطة بذلك
          الكيان.
        </Paragraph>

        <Paragraph>
          وفي حالات الاشتباه بالاحتيال
          أو انتحال صفة مؤسسة مالية،
          ينبغي الاحتفاظ بالمستندات
          والمراسلات ومراجعة الجهات
          الأمنية والتنظيمية المختصة،
          وعدم تحويل مبالغ إضافية
          بحجة استرداد الأموال.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة الدليل"
        title="الخلاصة: هل الفوركس قانوني في الإمارات؟"
      >
        <Paragraph>
          يمكن ممارسة تداول الفوركس
          في الإمارات ضمن الأطر
          القانونية والتنظيمية
          المناسبة، وتتميز الدولة
          بوجود جهات رقابية مالية
          متعددة تشرف على المؤسسات
          والأنشطة الواقعة ضمن
          نطاق اختصاصها.
        </Paragraph>

        <Paragraph>
          وتعد هيئة سوق المال
          الإماراتية CMA، وسلطة
          دبي للخدمات المالية DFSA،
          وسلطة تنظيم الخدمات
          المالية FSRA في سوق
          أبوظبي العالمي، من أبرز
          الجهات التي ينبغي التعرف
          على اختصاصاتها عند تقييم
          شركات التداول.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يكفي وجود
          ترخيص إماراتي لاختيار
          الوسيط، بل يجب التأكد
          من فئة الترخيص والأنشطة
          المعتمدة والكيان القانوني
          الذي سيفتح العميل حسابه
          من خلاله.
        </Paragraph>

        <div className="my-6 rounded-2xl border border-brand-100 bg-gradient-to-l from-brand-50 to-white p-4 md:p-6">
          <h3 className="flex items-center gap-2 font-black text-slate-950">
            <ClipboardCheck className="h-5 w-5 text-brand-600" />

            قبل فتح حساب فوركس في الإمارات
          </h3>

          <div className="mt-4 space-y-3">
            {[
              "حدد الجهة الرقابية المسؤولة عن الوسيط.",
              "تحقق من فئة الترخيص والأنشطة المسموح بها.",
              "طابق اسم الكيان القانوني مع اتفاقية العميل.",
              "راجع شروط حماية الأموال والسحب والرافعة المالية.",
              "قارن تكاليف التداول ومخاطر المنتج المالي.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm leading-7 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          يوفر بروكر العرب أدلة
          التراخيص وتقييمات شركات
          التداول وأدوات المقارنة
          لمساعدة المستخدم على فهم
          الاختلافات التنظيمية
          وشروط التداول قبل اتخاذ
          قراره.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول قانونية الفوركس في الإمارات"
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
          SECTION 13
          OFFICIAL SOURCES
      ===================================================== */}

      <ArticleSection
        id="official-sources"
        eyebrow="المراجع التنظيمية"
        title="المصادر الرسمية"
      >
        <Paragraph>
          يستند هذا الدليل إلى
          الإطار التشريعي والتنظيمي
          المنشور من الجهات الرسمية
          الإماراتية، إلى جانب بيانات
          الشركات والتراخيص المتاحة
          في بروكر العرب.
        </Paragraph>

        <div className="my-5 space-y-3">
          {sources.map((source, index) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-600">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-sm font-black leading-7 text-slate-950 group-hover:text-brand-600">
                  {source.title}
                </div>

                <div className="text-xs text-slate-500">
                  مصدر حكومي رسمي
                </div>
              </div>

              <ExternalLink className="h-4 w-4 shrink-0 text-brand-600" />
            </a>
          ))}
        </div>

        <div className="my-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="flex items-center gap-2 text-sm font-black text-slate-950">
            <Info className="h-4 w-4 text-slate-500" />

            إخلاء المسؤولية
          </h3>

          <p className="mt-2 text-xs leading-7 text-slate-600">
            هذا المحتوى لأغراض
            تعليمية ومعلوماتية فقط،
            ولا يمثل استشارة قانونية
            أو ضريبية أو توصية
            استثمارية. قد تتغير
            الأنظمة والتراخيص
            والأنشطة المصرح بها،
            ولذلك ينبغي مراجعة
            السجلات الرسمية والجهات
            المختصة قبل اتخاذ أي
            قرار مالي. ينطوي تداول
            الفوركس والعقود مقابل
            الفروقات على مخاطر
            مرتفعة وقد يؤدي إلى
            خسارة رأس المال.
          </p>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}