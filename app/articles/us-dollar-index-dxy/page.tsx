import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowLeft,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChartCandlestick,
  CircleAlert,
  DollarSign,
  ExternalLink,
  Globe2,
  Landmark,
  TrendingUp,
  Layers,
  Search,
  CheckCircle2,
  ShieldCheck,
  Info,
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
   ARABIC ARTICLE — US DOLLAR INDEX (DXY)
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-dollar-index-dxy";

const HERO_IMAGE =
  "/articles/us-dollar-index-dxy.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title: "مؤشر الدولار DXY وتأثيره على سوق الفوركس",

  seoTitle: "مؤشر الدولار DXY وتأثيره على الفوركس",

  titleMain: "مؤشر الدولار DXY",

  titleHighlight: "وتأثيره على سوق الفوركس",

  description:
    "تعرف على مؤشر الدولار DXY وطريقة حسابه والعملات المكونة له، وكيفية استخدامه في تحليل أزواج الفوركس والذهب ومتابعة الأخبار الاقتصادية الأمريكية.",

  subcategory: "الأسواق والاقتصاد",

  articleType: "دليل وتحليل اقتصادي",

  breadcrumb: "مؤشر الدولار DXY",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "مؤشر الدولار الأمريكي DXY وتأثير قوة الدولار على أزواج العملات وأسواق الفوركس",

  heroCaption:
    "يقيس مؤشر الدولار الأمريكي أداء الدولار مقابل سلة مكونة من ست عملات رئيسية بأوزان مختلفة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  economicCalendar: "/tools/economic-calendar",

  marketHours: "/tools/market-hours",

  interestRates: "/interest-rates",

  fed: "/interest-rates/fed",

  usdForecast: "/articles/us-dollar-forecast-2027",

  eurUsdForecast: "/articles/eur-usd-forecast-2027",

  goldDollar: "/articles/gold-us-dollar-relationship",

  usYields: "/articles/us-treasury-yields-impact-on-gold",

  interestForecast:
    "/articles/us-interest-rate-forecast-2027",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "ICE — منهجية حساب مؤشر الدولار الأمريكي",
    url: "https://www.ice.com/publicdocs/futures_us/ICE_Dollar_Index_FAQ.pdf",
  },
  {
    title: "Federal Reserve — مؤشرات قيمة الدولار الأمريكي",
    url: "https://www.federalreserve.gov/releases/h10/summary/default.htm",
  },
];

/* =========================================================
   BROKER SELECTION — TWO BROKERS ONLY
========================================================= */

const BROKER_SELECTION = [
  {
    slug: "exness",

    name: "Exness",

    symbol: "DXY",

    instrument: "عقود فروقات على مؤشر الدولار",

    description:
      "توفر الشركة أداة DXY وصفحة مخصصة لمتابعة الرسم البياني ومواصفات تداول مؤشر الدولار الأمريكي.",

    officialUrl:
      "https://www.exness.com/forex/dxy/",

    officialLabel: "شارت المؤشر ومواصفات التداول",
  },
  {
    slug: "icmarkets",

    name: "IC Markets",

    symbol: "DXY",

    instrument: "عقود فروقات على العقود الآجلة",

    description:
      "توفر الشركة عقود فروقات مرتبطة بالعقود الآجلة لمؤشر الدولار الأمريكي ICE Dollar Index Futures.",

    officialUrl:
      "https://cdn.icmarkets.com/uploads/FSA/Futures-Product-Specification-Sheet.pdf",

    officialLabel: "مواصفات عقود المؤشر",
  },
];

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

function validReferral(value: string | null | undefined) {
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

function formatRating(value: number | string | null) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return null;
  }

  return Number(value).toFixed(2);
}

async function getBrokers(): Promise<Broker[]> {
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
      .in("slug", ["exness", "icmarkets"])
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[DXY AR]", error.message);
      return [];
    }

    return (data ?? []) as Broker[];
  } catch (error) {
    console.error("[DXY AR]", error);
    return [];
  }
}

/* =========================================================
   FAQ
========================================================= */

const FAQs = [
  {
    question: "ما هو مؤشر الدولار DXY؟",

    answer:
      "مؤشر الدولار الأمريكي DXY هو مقياس لأداء الدولار مقابل سلة من ست عملات رئيسية، تشمل اليورو والين الياباني والجنيه الإسترليني والدولار الكندي والكرونة السويدية والفرنك السويسري.",
  },
  {
    question: "ماذا يعني ارتفاع مؤشر الدولار؟",

    answer:
      "يعني ارتفاع المؤشر أن الدولار اكتسب قوة مقابل سلة العملات المكونة له بصورة إجمالية، لكنه لا يعني بالضرورة ارتفاع الدولار مقابل جميع العملات دون استثناء.",
  },
  {
    question: "لماذا يؤثر اليورو بشكل كبير على مؤشر الدولار؟",

    answer:
      "لأن اليورو يمثل 57.6% من وزن مؤشر الدولار، ولذلك يكون لتحركات زوج EUR/USD تأثير كبير على قيمة المؤشر مقارنة بالعملات الأخرى المكونة له.",
  },
  {
    question: "هل ارتفاع مؤشر الدولار يؤدي إلى انخفاض الذهب؟",

    answer:
      "قد يؤدي ارتفاع الدولار إلى ضغوط هبوطية على الذهب، لكن العلاقة ليست ثابتة، إذ تتأثر أسعار الذهب أيضاً بالعوائد الحقيقية وأسعار الفائدة والطلب على الملاذات الآمنة.",
  },
  {
    question: "هل يمكن تداول مؤشر الدولار DXY مباشرة؟",

    answer:
      "يمكن الحصول على تعرض لتحركات مؤشر الدولار من خلال العقود الآجلة والخيارات المرتبطة به، أو عقود الفروقات التي توفرها بعض شركات التداول. وتختلف مواصفات هذه الأدوات ومخاطرها حسب الشركة والكيان القانوني.",
  },
  {
    question: "كيف أتابع مؤشر الدولار على منصة التداول؟",

    answer:
      "يمكن البحث عن رموز مثل DXY أو USDX أو USDINDEX في قائمة الأدوات المالية على منصة التداول، حيث تختلف التسمية وإتاحة المؤشر حسب شركة التداول ونوع الحساب والمنصة المستخدمة.",
  },
  {
    question: "هل الدولار الأسترالي واليوان الصيني ضمن مؤشر الدولار؟",

    answer:
      "لا، لا يدخل الدولار الأسترالي أو اليوان الصيني ضمن العملات الست المكونة لمؤشر DXY التقليدي، رغم أهميتهما في الاقتصاد العالمي وأسواق العملات.",
  },
  {
    question: "هل يكفي مؤشر الدولار لاتخاذ قرار التداول؟",

    answer:
      "لا، يستخدم المؤشر كأداة مساعدة لفهم قوة الدولار، ويجب دمجه مع تحليل زوج العملات والأخبار الاقتصادية والسياسة النقدية وإدارة المخاطر.",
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
    "مؤشر الدولار",
    "DXY",
    "الدولار الأمريكي",
    "سوق الفوركس",
    "تحليل العملات",
    "أسعار الفائدة",
  ],

  keywords: [
    "مؤشر الدولار",
    "مؤشر الدولار الأمريكي",
    "مؤشر الدولار DXY",
    "ما هو مؤشر الدولار",
    "شارت مؤشر الدولار",
    "تحليل مؤشر الدولار",
    "تداول مؤشر الدولار",
    "رمز مؤشر الدولار",
    "مكونات مؤشر الدولار",
    "طريقة حساب مؤشر الدولار",
    "تأثير مؤشر الدولار على الفوركس",
    "العلاقة بين الدولار واليورو",
    "مؤشر الدولار والذهب",
    "US Dollar Index",
    "DXY Index",
  ],

  about: [
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Currency Pairs",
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
    id: "what-is-dxy",
    label: "ما هو مؤشر الدولار DXY؟",
  },
  {
    id: "index-composition",
    label: "العملات المكونة لمؤشر الدولار",
  },
  {
    id: "index-calculation",
    label: "كيف يتم حساب مؤشر الدولار؟",
  },
  {
    id: "dxy-drivers",
    label: "العوامل المؤثرة على مؤشر الدولار",
  },
  {
    id: "forex-pairs",
    label: "تأثير مؤشر الدولار على أزواج الفوركس",
  },
  {
    id: "market-scenarios",
    label: "سيناريوهات عملية لتحركات المؤشر",
  },
  {
    id: "gold-and-markets",
    label: "تأثير الدولار على الذهب والأسواق",
  },
  {
    id: "using-dxy",
    label: "كيفية استخدام المؤشر في تحليل الفوركس",
  },
  {
    id: "trading-dxy",
    label: "شارت مؤشر الدولار وشركات التداول",
  },
  {
    id: "broad-dollar-index",
    label: "الفرق بين DXY ومؤشر الدولار الواسع",
  },
  {
    id: "common-mistakes",
    label: "أخطاء شائعة عند تحليل مؤشر الدولار",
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
   LINKS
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
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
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
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}
      <ExternalLink
        size={12}
        className="mr-1 inline-block"
      />
    </a>
  );
}

/* =========================================================
   DXY QUICK SUMMARY
========================================================= */

function DXYQuickSummary() {
  const items = [
    {
      label: "رمز المؤشر",
      value: "DXY",
      icon: ChartCandlestick,
    },
    {
      label: "عدد العملات",
      value: "6",
      icon: Globe2,
    },
    {
      label: "وزن اليورو",
      value: "57.6%",
      icon: BarChart3,
    },
    {
      label: "سنة الإطلاق",
      value: "1973",
      icon: CalendarDays,
    },
    {
      label: "القيمة الأساسية",
      value: "100",
      icon: Activity,
    },
    {
      label: "الجهة المديرة",
      value: "ICE",
      icon: Landmark,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#25486b] px-4 py-4">
        <DollarSign
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[17px] font-black !text-white sm:text-xl">
          مؤشر الدولار الأمريكي في سطور
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-[#f5f8fc] p-3 lg:grid-cols-6">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white px-1.5 py-3 text-center sm:p-4"
            >
              <Icon
                size={23}
                className="mb-2 text-[#176ac8]"
              />

              <div
                dir="ltr"
                className="text-lg font-black text-[#102747] sm:text-2xl"
              >
                {item.value}
              </div>

              <div className="mt-1 text-[10px] font-bold !leading-5 text-slate-500 sm:text-xs">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

/* =========================================================
   CURRENCY WEIGHTS
========================================================= */

const CURRENCIES = [
  {
    name: "اليورو",
    code: "EUR",
    flag: "eu",
    weight: 57.6,
    color: "#176ac8",
    pair: "EUR/USD",
  },
  {
    name: "الين الياباني",
    code: "JPY",
    flag: "jp",
    weight: 13.6,
    color: "#64748b",
    pair: "USD/JPY",
  },
  {
    name: "الجنيه الإسترليني",
    code: "GBP",
    flag: "gb",
    weight: 11.9,
    color: "#0891b2",
    pair: "GBP/USD",
  },
  {
    name: "الدولار الكندي",
    code: "CAD",
    flag: "ca",
    weight: 9.1,
    color: "#dc6470",
    pair: "USD/CAD",
  },
  {
    name: "الكرونة السويدية",
    code: "SEK",
    flag: "se",
    weight: 4.2,
    color: "#d6a84e",
    pair: "USD/SEK",
  },
  {
    name: "الفرنك السويسري",
    code: "CHF",
    flag: "ch",
    weight: 3.6,
    color: "#31947d",
    pair: "USD/CHF",
  },
];

function CurrencyWeights() {
  return (
    <figure className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">
        <Globe2
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="font-black !text-white sm:text-lg">
          التركيبة النسبية لمؤشر الدولار الأمريكي
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div
          dir="ltr"
          className="mb-5 flex h-9 overflow-hidden rounded-lg"
          aria-label="توزيع أوزان العملات المكونة لمؤشر الدولار"
        >
          {CURRENCIES.map((currency) => (
            <div
              key={currency.code}
              title={`${currency.code}: ${currency.weight}%`}
              style={{
                width: `${currency.weight}%`,
                backgroundColor: currency.color,
              }}
            />
          ))}
        </div>

        <div className="space-y-4">
          {CURRENCIES.map((currency) => (
            <div key={currency.code}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <img
  src={`https://flagcdn.com/${currency.flag}.svg`}
  alt={`علم ${currency.name}`}
  width={30}
  height={22}
  loading="lazy"
  className="!m-0 !h-[22px] !w-[30px] shrink-0 !rounded-[3px] border border-slate-200 object-cover"
/>

                  <span className="text-[12px] font-bold text-[#102747] sm:text-sm">
                    {currency.name}
                  </span>

                  <span
                    dir="ltr"
                    className="text-[10px] font-bold text-slate-500 sm:text-xs"
                  >
                    {currency.code}
                  </span>
                </div>

                <span
                  dir="ltr"
                  className="shrink-0 text-sm font-black text-[#102747] sm:text-lg"
                >
                  {currency.weight.toFixed(1)}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${currency.weight}%`,
                    backgroundColor: currency.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">
          <div className="text-sm font-black text-[#176ac8]">
            أوروبا تمثل 77.3% من وزن المؤشر
          </div>

          <div className="mt-1 text-xs !leading-6 text-slate-600">
            اليورو والجنيه الإسترليني والكرونة
            السويدية والفرنك السويسري.
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#dce6ef] bg-slate-50 px-3 py-2 text-center text-[11px] text-slate-500">
        المصدر: منهجية مؤشر الدولار الأمريكي — ICE.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   SENSITIVITY ANALYSIS
========================================================= */

function SensitivityAnalysis() {
  const data = CURRENCIES.map((currency) => ({
    ...currency,

    /*
      A 1% appreciation of the foreign currency
      against USD, holding other components constant.
    */

    effect:
      (Math.pow(1.01, -currency.weight / 100) - 1) *
      100,
  }));

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef]">
      <div className="bg-[#102747] px-4 py-4">
        <div className="text-base font-black !text-white">
          كيف يتأثر المؤشر بارتفاع كل عملة بنسبة 1%؟
        </div>

        <div className="mt-1 text-xs !leading-6 text-blue-100">
          مع افتراض ثبات العملات الخمس الأخرى
        </div>
      </div>

      <table className="!m-0 w-full table-fixed border-collapse text-center">
        <thead className="bg-[#edf4fc]">
          <tr>
            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              العملة
            </th>

            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              الوزن
            </th>

            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              تغير DXY
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.code}
              className={
                index % 2
                  ? "bg-[#f8fafc]"
                  : "bg-white"
              }
            >
              <td className="border-b border-slate-100 p-2.5">
                <img
  src={`https://flagcdn.com/${item.flag}.svg`}
  alt={`علم ${item.name}`}
  width={26}
  height={19}
  loading="lazy"
  className="!my-0 !mr-0 !ml-2 !inline-block !h-[19px] !w-[26px] !rounded-[3px] border border-slate-200 object-cover align-middle"
/>

                <span
                  dir="ltr"
                  className="text-xs font-bold sm:text-sm"
                >
                  {item.code}
                </span>
              </td>

              <td
                dir="ltr"
                className="border-b border-slate-100 p-2.5 text-xs font-bold sm:text-sm"
              >
                {item.weight}%
              </td>

              <td
                dir="ltr"
                className="border-b border-slate-100 p-2.5 text-xs font-black text-rose-600 sm:text-sm"
              >
                {item.effect.toFixed(3)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-[#f5f8fc] p-3 text-center text-[11px] !leading-6 text-slate-500">
        حسابات توضيحية أعدها فريق بروكر العرب
        باستخدام أوزان المؤشر ومعادلته الهندسية.
        لا تمثل نتائج دراسة تاريخية أو توقعات سعرية.
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

function EconomicDrivers() {
  const data = [
    {
      icon: Landmark,
      title: "قرارات الفيدرالي الأمريكي",
      text: "تؤثر توقعات أسعار الفائدة على جاذبية الأصول المقومة بالدولار مقارنة بالعملات الأخرى.",
    },
    {
      icon: Activity,
      title: "بيانات التضخم الأمريكية",
      text: "قد تؤدي مفاجآت التضخم إلى إعادة تسعير توقعات الفائدة وتحريك الدولار.",
    },
    {
      icon: TrendingUp,
      title: "عوائد السندات الأمريكية",
      text: "يجب متابعة تغير العوائد الأمريكية مقارنة بعوائد الاقتصادات الرئيسية الأخرى.",
    },
    {
      icon: BarChart3,
      title: "بيانات الوظائف والنمو",
      text: "تعكس مؤشرات التوظيف والنشاط الاقتصادي قوة الاقتصاد وتؤثر على توقعات السياسة النقدية.",
    },
    {
      icon: Globe2,
      title: "السياسة النقدية العالمية",
      text: "قد يرتفع الدولار نتيجة ضعف اليورو أو الين حتى دون صدور أخبار أمريكية إيجابية.",
    },
    {
      icon: ShieldCheck,
      title: "المخاطر والسيولة العالمية",
      text: "قد تؤدي الاضطرابات المالية والجيوسياسية إلى زيادة الطلب على الدولار أو تغير اتجاه التدفقات المالية.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={22} />
              </div>

              <div className="text-sm font-black text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[13px] !leading-7 text-slate-600">
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FOREX PAIRS
========================================================= */

const FOREX_PAIRS = [
  {
    pair: "EUR/USD",
    flags: "🇪🇺 🇺🇸",
    direction: "inverse",
    composition: true,
    driver: "سياسة الفيدرالي والبنك المركزي الأوروبي",
  },
  {
    pair: "GBP/USD",
    flags: "🇬🇧 🇺🇸",
    direction: "inverse",
    composition: true,
    driver: "الفائدة البريطانية والبيانات الاقتصادية",
  },
  {
    pair: "USD/JPY",
    flags: "🇺🇸 🇯🇵",
    direction: "direct",
    composition: true,
    driver: "فروق العائد وسياسة بنك اليابان",
  },
  {
    pair: "USD/CAD",
    flags: "🇺🇸 🇨🇦",
    direction: "direct",
    composition: true,
    driver: "أسعار النفط والفائدة الكندية",
  },
  {
    pair: "USD/CHF",
    flags: "🇺🇸 🇨🇭",
    direction: "direct",
    composition: true,
    driver: "الملاذات الآمنة والسياسة النقدية",
  },
  {
    pair: "AUD/USD",
    flags: "🇦🇺 🇺🇸",
    direction: "inverse",
    composition: false,
    driver: "النمو الصيني والسلع وشهية المخاطر",
  },
  {
    pair: "NZD/USD",
    flags: "🇳🇿 🇺🇸",
    direction: "inverse",
    composition: false,
    driver: "الفائدة النيوزيلندية والنمو العالمي",
  },
  {
    pair: "USD/SEK",
    flags: "🇺🇸 🇸🇪",
    direction: "direct",
    composition: true,
    driver: "الفائدة السويدية والاقتصاد الأوروبي",
  },
];

function ForexPairsTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef]">
      <div className="bg-[#102747] px-4 py-4">
        <div className="font-black !text-white sm:text-lg">
          الاتجاه المعتاد للأزواج عند ارتفاع مؤشر الدولار
        </div>
      </div>

      <table className="!m-0 w-full table-fixed border-collapse text-center">
        <thead className="bg-[#edf4fc]">
          <tr>
            <th className="w-[36%] px-1 py-3 text-[11px] text-[#102747] sm:text-sm">
              زوج العملات
            </th>

            <th className="px-1 py-3 text-[11px] text-[#102747] sm:text-sm">
              الاتجاه المحتمل
            </th>

            <th className="hidden px-2 py-3 text-sm text-[#102747] sm:table-cell">
              ضمن المؤشر
            </th>

            <th className="hidden w-[30%] px-2 py-3 text-sm text-[#102747] lg:table-cell">
              مؤثرات إضافية
            </th>
          </tr>
        </thead>

        <tbody>
          {FOREX_PAIRS.map((item, index) => (
            <tr
              key={item.pair}
              className={
                index % 2
                  ? "bg-[#f8fafc]"
                  : "bg-white"
              }
            >
              <td className="border-b border-[#e4ebf2] px-1 py-3">
                <div className="text-lg">
                  {item.flags}
                </div>

                <div
                  dir="ltr"
                  className="text-[12px] font-black text-[#102747] sm:text-sm"
                >
                  {item.pair}
                </div>
              </td>

              <td className="border-b border-[#e4ebf2] px-1 py-3">
                {item.direction === "inverse" ? (
                  <div className="flex items-center justify-center gap-1 text-xs font-black text-rose-600 sm:text-sm">
                    <ArrowDownRight
                      size={17}
                      className="shrink-0"
                    />
                    ضغوط هبوطية
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-1 text-xs font-black text-emerald-600 sm:text-sm">
                    <ArrowUpRight
                      size={17}
                      className="shrink-0"
                    />
                    دعم صعودي
                  </div>
                )}
              </td>

              <td className="hidden border-b border-[#e4ebf2] p-2 text-sm sm:table-cell">
                {item.composition ? (
                  <span className="font-bold text-emerald-700">
                    نعم
                  </span>
                ) : (
                  <span className="text-slate-500">
                    لا
                  </span>
                )}
              </td>

              <td className="hidden border-b border-[#e4ebf2] p-2 text-xs !leading-6 text-slate-600 lg:table-cell">
                {item.driver}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-[#f5f8fc] p-3 text-center text-[11px] !leading-6 text-slate-500">
        توضح الاتجاهات العلاقة المحتملة مع قوة
        الدولار، ولا تمثل إشارات بيع أو شراء
        أو معاملات ارتباط تاريخية محسوبة.
      </div>
    </div>
  );
}

/* =========================================================
   MARKET SCENARIOS
========================================================= */

function MarketScenarios() {
  const scenarios = [
    {
      title: "ارتفاع واسع للدولار",
      values: [
        ["DXY", "صعود"],
        ["EUR/USD", "هبوط"],
        ["USD/JPY", "صعود"],
        ["GBP/USD", "هبوط"],
      ],
      explanation:
        "قد تشير التحركات المتزامنة إلى قوة عامة للدولار، خصوصاً إذا تزامنت مع ارتفاع العوائد الأمريكية.",
      color: "bg-emerald-50 border-emerald-200",
    },
    {
      title: "ارتفاع المؤشر بسبب ضعف اليورو",
      values: [
        ["DXY", "صعود"],
        ["EUR/USD", "هبوط"],
        ["USD/JPY", "مستقر"],
        ["GBP/USD", "مستقر"],
      ],
      explanation:
        "قد يكون ارتفاع المؤشر ناتجاً أساساً عن ضعف اليورو، وليس عن قوة الدولار أمام جميع العملات.",
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "تراجع واسع للدولار",
      values: [
        ["DXY", "هبوط"],
        ["EUR/USD", "صعود"],
        ["USD/JPY", "هبوط"],
        ["GBP/USD", "صعود"],
      ],
      explanation:
        "قد يعكس هذا السيناريو تراجع توقعات الفائدة الأمريكية أو انخفاض الطلب على الدولار.",
      color: "bg-rose-50 border-rose-200",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
      {scenarios.map((scenario) => (
        <div
          key={scenario.title}
          className={`flex flex-col rounded-xl border p-4 ${scenario.color}`}
        >
          <div className="mb-3 text-sm font-black text-[#102747] sm:text-base">
            {scenario.title}
          </div>

          <div className="overflow-hidden rounded-lg border border-white bg-white/90">
            {scenario.values.map(([pair, direction]) => (
              <div
                key={pair}
                className="flex items-center justify-between border-b border-slate-100 px-3 py-2 last:border-0"
              >
                <span
                  dir="ltr"
                  className="text-xs font-bold text-[#102747]"
                >
                  {pair}
                </span>

                <span
                  className={`text-xs font-black ${
                    direction === "صعود"
                      ? "text-emerald-600"
                      : direction === "هبوط"
                        ? "text-rose-600"
                        : "text-slate-500"
                  }`}
                >
                  {direction}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex-1 text-xs !leading-7 text-slate-600">
            {scenario.explanation}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PRACTICAL ANALYSIS WORKFLOW
========================================================= */

function AnalysisWorkflow() {
  const steps = [
    {
      title: "حدد اتجاه مؤشر الدولار",
      text: "ابدأ بالإطار اليومي أو الأربع ساعات لمعرفة الاتجاه العام، وتجنب الاعتماد على حركة قصيرة ومعزولة.",
      icon: ChartCandlestick,
    },
    {
      title: "قارن حركة العملات الرئيسية",
      text: "راقب EUR/USD وGBP/USD وUSD/JPY، وحدد ما إذا كانت الحركة واسعة أم تتركز في عملة واحدة.",
      icon: Globe2,
    },
    {
      title: "راجع الأخبار الاقتصادية",
      text: "تحقق من قرارات الفائدة والبيانات الأمريكية والأوروبية والأخبار المرتبطة بالعملة المقابلة.",
      icon: CalendarDays,
    },
    {
      title: "راقب العوائد وتوقعات الفائدة",
      text: "حاول تحديد ما إذا كانت حركة الدولار تتوافق مع تغير عوائد السندات وتوقعات السياسة النقدية.",
      icon: Landmark,
    },
    {
      title: "حلل الزوج بصورة مستقلة",
      text: "حدد مستويات الدعم والمقاومة والتقلبات والمخاطر الخاصة بالزوج، ولا تتخذ قراراً اعتماداً على DXY وحده.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className="flex items-start gap-3 border-b border-[#e4ebf2] p-4 last:border-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-base font-black text-white">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon
                  size={18}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-sm font-black text-[#102747] sm:text-base">
                  {step.title}
                </div>
              </div>

              <div className="mt-1.5 text-[13px] !leading-7 text-slate-600">
                {step.text}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   ECONOMIC CALENDAR AND INTEREST RATES
========================================================= */

function MarketTools() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Link
        href={LINKS.economicCalendar}
        className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
          <CalendarDays size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747]">
            التقويم الاقتصادي
          </div>

          <div className="mt-1 text-xs !leading-5 text-slate-500">
            تابع البيانات المؤثرة على الدولار.
          </div>
        </div>

        <ArrowLeft
          size={19}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>

      <Link
        href={LINKS.interestRates}
        className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
          <Landmark size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747]">
            أسعار الفائدة العالمية
          </div>

          <div className="mt-1 text-xs !leading-5 text-slate-500">
            قارن سياسات البنوك المركزية.
          </div>
        </div>

        <ArrowLeft
          size={19}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>
    </div>
  );
}



/* =========================================================
   DXY BROKER SHOWCASE
   TWO BROKERS — HORIZONTAL PRODUCT DESIGN
========================================================= */

function DXYBrokerShowcase({
  brokers,
}: {
  brokers: Broker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-[#f5f8fc]"
    >
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
          <ChartCandlestick
            size={26}
            className="text-[#e8bd64]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-base font-black !text-white sm:text-xl">
            شركات توفر تداول مؤشر الدولار
          </div>

          <div className="mt-1 text-xs !leading-6 text-blue-100">
            تعرف على رمز المؤشر ونوع الأداة
            لدى كل شركة.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 lg:grid-cols-2">
        {BROKER_SELECTION.map((item) => {
          const broker = brokers.find(
            (b) => b.slug === item.slug
          );

          if (!broker) return null;

          const rating = formatRating(broker.rating);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >
              {/* LOGO AND RATING */}

              <div className="flex min-w-0 items-center gap-3 border-b border-[#e4ebf2] px-3 py-3 sm:px-4">
                <Link
                  href={`/brokers/${broker.slug}`}
                  aria-label={`تقييم ${item.name}`}
                  className="!flex h-[90px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:h-[100px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`شعار ${item.name}`}
                      loading="lazy"
                      className={`!m-0 !block !max-w-full !max-h-none !rounded-none object-contain ${
                        broker.slug === "exness"
                          ? "!h-[72px] !w-[190px]"
                          : "!h-[92px] !w-[235px]"
                      }`}
                    />
                  ) : (
                    <span
                      dir="ltr"
                      className="text-xl font-black text-[#102747]"
                    >
                      {item.name}
                    </span>
                  )}
                </Link>

                {rating && (
                  <div className="flex min-h-[66px] w-[80px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-2.5 sm:w-[105px]">
                    <div
                      dir="ltr"
                      className="flex items-center gap-1 text-[23px] font-black !leading-none text-[#176ac8]"
                    >
                      {rating}

                      <span className="text-sm text-amber-500">
                        ★
                      </span>
                    </div>

                    <div className="mt-1.5 text-center text-[9px] font-bold !leading-4 text-slate-500 sm:text-[10px]">
                      تقييم بروكر العرب
                    </div>
                  </div>
                )}
              </div>

              {/* INSTRUMENT DETAILS */}

              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-slate-500">
                      الأداة المالية
                    </div>

                    <div className="mt-1 text-xs font-black !leading-6 text-[#102747] sm:text-sm">
                      {item.instrument}
                    </div>
                  </div>

                  <div
                    dir="ltr"
                    className="rounded-lg bg-[#102747] px-4 py-2 text-base font-black tracking-wider text-white"
                  >
                    {item.symbol}
                  </div>
                </div>

                <div className="mt-3 flex flex-1 items-start gap-2 px-1 text-[13px] !leading-7 text-slate-600">
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-emerald-600"
                  />

                  {item.description}
                </div>

                <div className="mt-3 px-1 text-xs">
                  <SourceLink href={item.officialUrl}>
                    {item.officialLabel}
                  </SourceLink>
                </div>

                {/* ACTION BUTTONS */}

                <div
                  className={`mt-4 grid gap-2 ${
                    validReferral(broker.real_account_url)
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="!flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-sm"
                  >
                    تقييم الشركة
                    <ArrowLeft size={15} />
                  </Link>

                  {validReferral(
                    broker.real_account_url
                  ) && (
                    <a
                      href={broker.real_account_url!}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="!flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-blue-700 sm:text-sm"
                    >
                      فتح حساب
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-4 py-3 text-[11px] !leading-6 text-slate-500">
        <Info
          size={15}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          قد تختلف إتاحة مؤشر الدولار ومواصفات
          تداوله حسب الكيان القانوني ونوع الحساب
          والمنصة. قد يحصل بروكر العرب على عمولة
          عند التسجيل من خلال بعض الروابط.
        </span>
      </div>
    </aside>
  );
}

/* =========================================================
   DXY VS FED BROAD DOLLAR INDEX
========================================================= */

function IndexComparison() {
  const items = [
    {
      title: "مؤشر الدولار التقليدي",
      symbol: "DXY",
      organization: "ICE",
      features: [
        "يتكون من ست عملات رئيسية.",
        "أوزان العملات ثابتة.",
        "يمثل اليورو 57.6% من وزنه.",
        "يستخدم على نطاق واسع في التحليل الفني للفوركس.",
      ],
    },
    {
      title: "مؤشر الدولار واسع النطاق",
      symbol: "Broad Dollar Index",
      organization: "Federal Reserve",
      features: [
        "يغطي مجموعة أوسع من الشركاء التجاريين.",
        "تتغير أوزان العملات وفق بيانات التجارة.",
        "يشمل اقتصادات غير ممثلة في DXY.",
        "يستخدم في الدراسات الاقتصادية وتحليل التجارة.",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.symbol}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div className="bg-[#102747] p-4 text-center">
            <div
              dir="ltr"
              className="text-lg font-black !text-white"
            >
              {item.symbol}
            </div>

            <div className="mt-1 text-xs text-blue-100">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-xs font-bold text-[#e8bd64]"
            >
              {item.organization}
            </div>
          </div>

          <div className="space-y-3 p-4">
            {item.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2 text-[13px] !leading-6 text-slate-600"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-[#176ac8]"
                />

                {feature}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const items = [
    {
      mistake: "اعتبار ارتفاع المؤشر قوة مطلقة للدولار",
      correction:
        "تحقق من العملات التي تقود الحركة، خصوصاً اليورو بسبب وزنه المرتفع.",
    },
    {
      mistake: "التعامل مع DXY وEUR/USD كإشارتين مستقلتين",
      correction:
        "زوج اليورو مقابل الدولار جزء أساسي من معادلة المؤشر، ولذلك قد تعبر الإشارتان عن الحركة نفسها.",
    },
    {
      mistake: "افتراض أن الذهب يتحرك عكس الدولار دائماً",
      correction:
        "راقب العوائد الحقيقية والمخاطر العالمية والطلب على الذهب أيضاً.",
    },
    {
      mistake: "مقارنة التحركات على أطر زمنية مختلفة",
      correction:
        "قارن المؤشر والزوج خلال الفترة الزمنية نفسها.",
    },
    {
      mistake: "تجاهل أخبار العملة المقابلة",
      correction:
        "قد تؤدي قرارات بنك اليابان أو المركزي الأوروبي إلى تغير اتجاه الزوج بصورة مختلفة عن المؤشر.",
    },
    {
      mistake: "فتح عدة صفقات تحمل التعرض نفسه للدولار",
      correction:
        "قيّم التعرض الإجمالي للدولار، لأن تعدد الأزواج لا يعني بالضرورة تنويع المخاطر.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.mistake}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div className="flex items-start gap-2 border-b border-rose-100 bg-rose-50 p-3">
            <CircleAlert
              size={18}
              className="mt-0.5 shrink-0 text-rose-600"
            />

            <div className="text-[13px] font-black !leading-6 text-rose-800">
              {item.mistake}
            </div>
          </div>

          <div className="flex items-start gap-2 p-3">
            <CheckCircle2
              size={17}
              className="mt-1 shrink-0 text-emerald-600"
            />

            <div className="text-xs !leading-7 text-slate-600">
              {item.correction}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      {sources.map((source, index) => (
        <div
          key={source.url}
          className="flex items-center gap-3 border-b border-[#e4ebf2] p-3 last:border-0"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-xs font-black text-[#176ac8]">
            {index + 1}
          </div>

          <div className="min-w-0 flex-1 text-xs !leading-6 sm:text-sm">
            <SourceLink href={source.url}>
              {source.title}
            </SourceLink>
          </div>
        </div>
      ))}

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] !leading-6 text-slate-500">
        تمت مراجعة المصادر في 20 ديسمبر 2026.
        الجداول والأمثلة الحسابية من إعداد
        فريق تحرير بروكر العرب.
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

export default async function USDollarIndexPage() {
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
            يعد{" "}
            <Strong>
              مؤشر الدولار الأمريكي (DXY)
            </Strong>{" "}
            من أبرز المؤشرات التي يتابعها
            المتداولون في سوق الفوركس، إذ يساعد
            على قياس أداء الدولار مقابل مجموعة
            من العملات الرئيسية وفهم الاتجاه
            العام لتحركاته.
          </Paragraph>

          <Paragraph>
            لكن ارتفاع مؤشر الدولار لا يعني
            بالضرورة أن العملة الأمريكية ترتفع
            أمام جميع العملات، كما أن انخفاضه
            لا يمثل إشارة مباشرة لشراء الذهب
            أو بيع أزواج الدولار.
          </Paragraph>

          <Paragraph>
            يستعرض فريق بروكر العرب طريقة حساب
            مؤشر الدولار، وأوزان العملات المكونة
            له، وتأثيره المحتمل على أزواج الفوركس،
            وكيفية استخدامه بصورة عملية في تحليل
            الأسواق المالية.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1 — WHAT IS DXY?
      ===================================================== */}

      <ArticleSection
        id="what-is-dxy"
        title="ما هو مؤشر الدولار DXY؟"
      >
        <Paragraph>
          مؤشر الدولار الأمريكي، المعروف
          باسم US Dollar Index ويرمز إليه
          عادة بـ DXY أو USDX، هو مؤشر
          يقيس التغير النسبي في قيمة الدولار
          الأمريكي مقابل سلة من ست عملات
          أجنبية رئيسية.
        </Paragraph>

        <Paragraph>
          انطلق المؤشر في مارس 1973 بعد
          التحول إلى أنظمة أسعار الصرف
          المرنة، وكانت قيمته الأساسية
          عند مستوى 100 نقطة. وتتولى
          ICE Data Indices إدارة المؤشر
          وفق منهجية حسابية محددة.
        </Paragraph>

        <DXYQuickSummary />

        <SubHeading>
          ماذا تعني مستويات مؤشر الدولار؟
        </SubHeading>

        <Paragraph>
          إذا بلغ المؤشر مستوى 105 نقاط،
          فهذا يعني أن قيمته أعلى بنسبة 5%
          من مستواه الأساسي. أما وصوله
          إلى 95 نقطة فيعني أن قيمته أقل
          من المستوى الأساسي بنسبة 5%.
        </Paragraph>

        <Paragraph>
          لا تعبر هذه المستويات عن سعر
          صرف الدولار مقابل عملة واحدة،
          ولا يعني ارتفاع المؤشر فوق 100
          أن الدولار مبالغ في تقييمه،
          أو أن انخفاضه دون هذا المستوى
          يجعله رخيصاً بالضرورة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2 — INDEX COMPOSITION
      ===================================================== */}

      <ArticleSection
        id="index-composition"
        title="ما العملات المكونة لمؤشر الدولار الأمريكي؟"
      >
        <Paragraph>
          يتكون مؤشر الدولار من ست عملات
          بأوزان غير متساوية. ويحتل اليورو
          الحصة الأكبر، يليه الين الياباني
          والجنيه الإسترليني.
        </Paragraph>

        <CurrencyWeights />

        <SubHeading>
          لماذا يملك اليورو التأثير الأكبر؟
        </SubHeading>

        <Paragraph>
          يمثل اليورو 57.6% من وزن المؤشر،
          ولذلك قد يؤدي ضعف العملة الأوروبية
          إلى ارتفاع مؤشر الدولار حتى إذا
          كانت تحركات الدولار أمام العملات
          الأخرى محدودة.
        </Paragraph>

        <Paragraph>
          ويعد فهم هذا التركيب مهماً عند
          تحليل زوج EUR/USD، لأن العلاقة
          بينه وبين مؤشر الدولار ليست مجرد
          علاقة اقتصادية، بل ترتبط مباشرة
          بطريقة حساب المؤشر.
        </Paragraph>

        <Note title="عملات مهمة لا تدخل ضمن المؤشر">
          لا يتضمن مؤشر DXY اليوان الصيني
          أو الدولار الأسترالي أو النيوزيلندي
          أو البيزو المكسيكي. ولذلك لا يمثل
          أداء الدولار أمام جميع العملات
          أو جميع الشركاء التجاريين للولايات المتحدة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3 — CALCULATION
      ===================================================== */}

      <ArticleSection
        id="index-calculation"
        title="كيف يتم حساب مؤشر الدولار DXY؟"
      >
        <Paragraph>
          يعتمد مؤشر الدولار على المتوسط
          الهندسي المرجح لأسعار صرف العملات
          الست. ولكل عملة أس يمثل وزنها
          في معادلة المؤشر، مع استخدام
          ثابت حسابي يربط النتيجة بالمستوى
          الأساسي للمؤشر.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">
          <div className="bg-[#102747] px-4 py-3 font-black !text-white">
            المعادلة الرسمية لمؤشر الدولار
          </div>

          <div
            dir="ltr"
            className="space-y-2 bg-[#f5f8fc] px-3 py-5 text-center font-mono text-xs font-bold !leading-8 text-[#102747] sm:text-sm"
          >
            <div>
              DXY = 50.14348112
            </div>

            <div>
              × (EUR/USD)<sup>-0.576</sup>
              {" × "}
              (USD/JPY)<sup>0.136</sup>
            </div>

            <div>
              × (GBP/USD)<sup>-0.119</sup>
              {" × "}
              (USD/CAD)<sup>0.091</sup>
            </div>

            <div>
              × (USD/SEK)<sup>0.042</sup>
              {" × "}
              (USD/CHF)<sup>0.036</sup>
            </div>
          </div>
        </div>

        <SubHeading>
          تحليل بروكر العرب لحساسية المؤشر
          تجاه العملات الرئيسية
        </SubHeading>

        <Paragraph>
          لتوضيح أهمية أوزان العملات بصورة
          عملية، يمكن حساب التغير النظري
          في المؤشر إذا ارتفعت إحدى العملات
          الأجنبية بنسبة 1% أمام الدولار،
          مع بقاء العملات الأخرى ثابتة.
        </Paragraph>

        <SensitivityAnalysis />

        <Paragraph>
          تظهر الحسابات أن ارتفاع اليورو
          بنسبة 1% أمام الدولار، مع ثبات
          بقية العملات، يؤدي إلى انخفاض
          مؤشر الدولار بنحو 0.572%. وهو
          تأثير أكبر بكثير من تأثير حركة
          مماثلة في الين أو الفرنك السويسري.
        </Paragraph>

        <Paragraph>
          أما في السوق الفعلية، فتتحرك
          العملات بالتزامن وبنسب مختلفة،
          ولذلك تتحدد قيمة المؤشر بالمحصلة
          الإجمالية لتحركاتها جميعاً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4 — ECONOMIC DRIVERS
      ===================================================== */}

      <ArticleSection
        id="dxy-drivers"
        title="ما العوامل المؤثرة على مؤشر الدولار؟"
      >
        <Paragraph>
          تتغير قوة الدولار استجابة لمجموعة
          من العوامل الاقتصادية والمالية،
          ولا يقتصر تأثيرها على البيانات
          الأمريكية وحدها، بل يشمل أيضاً
          تطورات الاقتصادات الأخرى المكونة
          للمؤشر.
        </Paragraph>

        <EconomicDrivers />

        <SubHeading>
          توقعات الفائدة أهم من القرار وحده
        </SubHeading>

        <Paragraph>
          قد يخفض الاحتياطي الفيدرالي أسعار
          الفائدة ويرتفع الدولار رغم ذلك،
          إذا كان الخفض أقل مما توقعته
          الأسواق، أو إذا أشار البنك
          المركزي إلى تباطؤ وتيرة التخفيضات
          مستقبلاً.
        </Paragraph>

        <Paragraph>
          لذلك من المهم مقارنة البيانات
          الفعلية بتوقعات الأسواق، ومتابعة{" "}
          <InternalLink href={LINKS.interestForecast}>
            توقعات أسعار الفائدة الأمريكية
          </InternalLink>
          {" "}إلى جانب السياسات النقدية
          للبنوك المركزية الأخرى.
        </Paragraph>

        <MarketTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 5 — FOREX PAIRS
      ===================================================== */}

      <ArticleSection
        id="forex-pairs"
        title="كيف يؤثر مؤشر الدولار على أزواج الفوركس؟"
      >
        <Paragraph>
          تختلف العلاقة بين مؤشر الدولار
          وأزواج الفوركس حسب موقع الدولار
          في الزوج. فعندما يكون الدولار
          العملة الأساسية، قد تدعم قوته
          ارتفاع سعر الزوج، وعندما يكون
          عملة التسعير، قد تؤدي قوته إلى
          ضغوط هبوطية على الزوج.
        </Paragraph>

        <ForexPairsTable />

        <SubHeading>
          مؤشر الدولار وزوج EUR/USD
        </SubHeading>

        <Paragraph>
          يشكل اليورو أكبر مكونات المؤشر،
          ولذلك تظهر بين DXY وEUR/USD
          علاقة عكسية مهمة من الناحية
          الحسابية.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يعني انخفاض مؤشر
          الدولار بنسبة 1% أن زوج اليورو
          مقابل الدولار سيرتفع بنسبة 1%.
          فحركة المؤشر تتأثر أيضاً
          بالعملات الخمس الأخرى.
        </Paragraph>

        <SubHeading>
          مؤشر الدولار وزوج USD/JPY
        </SubHeading>

        <Paragraph>
          يتأثر الدولار مقابل الين بشكل
          ملحوظ بفروق أسعار الفائدة
          الأمريكية واليابانية، وقد يتراجع
          الزوج رغم صعود مؤشر الدولار إذا
          أدت قرارات بنك اليابان أو زيادة
          الطلب على الين إلى دعم العملة
          اليابانية.
        </Paragraph>

        <SubHeading>
          تأثير المؤشر على العملات غير المكونة له
        </SubHeading>

        <Paragraph>
          قد يتأثر AUD/USD وNZD/USD
          بحركة الدولار العامة، رغم أنهما
          ليسا جزءاً من مؤشر DXY. وتتداخل
          مع ذلك عوامل أخرى مثل أسعار
          السلع والنمو الصيني وسياسات البنوك
          المركزية المحلية.
        </Paragraph>

        <Note title="انتبه إلى تكرار إشارات التحليل">
          إذا انخفض EUR/USD وارتفع DXY
          في الوقت نفسه، فلا تتعامل مع
          ذلك باعتباره تأكيداً مستقلاً بالكامل،
          لأن تغير أسعار اليورو يدخل مباشرة
          في حساب قيمة مؤشر الدولار.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6 — MARKET SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="market-scenarios"
        title="سيناريوهات عملية لفهم تحركات مؤشر الدولار"
      >
        <Paragraph>
          لا يكفي النظر إلى اتجاه مؤشر
          الدولار وحده لفهم ما يحدث في
          سوق العملات. بل يجب تحديد
          مصادر الحركة ومعرفة ما إذا كانت
          قوة الدولار عامة أم مرتبطة بضعف
          إحدى العملات المكونة للمؤشر.
        </Paragraph>

        <MarketScenarios />

        <SubHeading>
          مثال حسابي: ماذا يحدث إذا تحركت
          ثلاث عملات في اتجاهات مختلفة؟
        </SubHeading>

        <Paragraph>
          لنفترض أن مؤشر الدولار يبدأ
          عند 100 نقطة، ثم ينخفض EUR/USD
          بنسبة 1%، بينما ينخفض USD/JPY
          بنسبة 0.5% ويرتفع GBP/USD
          بنسبة 0.3%، مع ثبات أسعار
          العملات الأخرى.
        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              pair: "EUR/USD",
              value: "-1.00%",
              color: "text-rose-600",
            },
            {
              pair: "USD/JPY",
              value: "-0.50%",
              color: "text-rose-600",
            },
            {
              pair: "GBP/USD",
              value: "+0.30%",
              color: "text-emerald-600",
            },
            {
              pair: "DXY",
              value: `+${(
                (
                  Math.pow(0.99, -0.576) *
                    Math.pow(0.995, 0.136) *
                    Math.pow(1.003, -0.119) -
                  1
                ) *
                100
              ).toFixed(3)}%`,

              color: "text-emerald-600",
            },
          ].map((item) => (
            <div
              key={item.pair}
              className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] px-2 py-4 text-center"
            >
              <div
                dir="ltr"
                className="text-xs font-black text-[#102747] sm:text-sm"
              >
                {item.pair}
              </div>

              <div
                dir="ltr"
                className={`mt-2 text-xl font-black ${item.color}`}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          في هذا المثال الافتراضي، يرتفع
          مؤشر الدولار رغم تراجع الدولار
          مقابل الين والجنيه الإسترليني،
          وذلك لأن تأثير انخفاض اليورو
          يفوق تأثير تحركات العملتين الأخريين.
        </Paragraph>

        <Paragraph>
          يوضح هذا المثال لماذا قد يكون
          شراء الدولار أمام جميع العملات
          اعتماداً على صعود DXY وحده
          استنتاجاً غير دقيق.
        </Paragraph>

        <Note title="منهجية الأمثلة">
          هذه السيناريوهات افتراضية، والحسابات
          مبنية على المعادلة الرسمية للمؤشر.
          وهي لا تمثل تحركات تاريخية فعلية
          أو توقعات مستقبلية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7 — GOLD AND GLOBAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="gold-and-markets"
        title="تأثير مؤشر الدولار على الذهب والأسواق المالية"
      >
        <Paragraph>
          لا تقتصر أهمية مؤشر الدولار على
          سوق الفوركس، إذ يتابعه أيضاً
          متداولو الذهب والنفط والأسهم
          وغيرها من الأصول المالية.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "الذهب",
              symbol: "XAU/USD",
              explanation:
                "قد تؤدي قوة الدولار إلى ضغوط هبوطية على الذهب، لكن العوائد الحقيقية والطلب على الملاذات الآمنة قد يغيران هذه العلاقة.",
              style: "border-amber-200 bg-amber-50",
              symbolColor: "text-amber-700",
            },
            {
              title: "النفط",
              symbol: "WTI / Brent",
              explanation:
                "قد تزيد قوة الدولار تكلفة النفط على المشترين بالعملات الأخرى، إلا أن العرض والطلب والمخاطر الجيوسياسية عوامل مؤثرة أيضاً.",
              style: "border-slate-200 bg-slate-50",
              symbolColor: "text-slate-700",
            },
            {
              title: "الأسهم الأمريكية",
              symbol: "S&P 500",
              explanation:
                "قد تؤثر قوة الدولار على أرباح الشركات ذات الإيرادات الدولية، بينما يعتمد اتجاه الأسهم كذلك على النمو والأرباح والعوائد.",
              style: "border-blue-200 bg-blue-50",
              symbolColor: "text-[#176ac8]",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border p-4 ${item.style}`}
            >
              <div className="font-black text-[#102747]">
                {item.title}
              </div>

              <div
                dir="ltr"
                className={`mt-1 text-right text-xs font-black ${item.symbolColor}`}
              >
                {item.symbol}
              </div>

              <div className="mt-3 text-xs !leading-7 text-slate-600">
                {item.explanation}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          ويمكنك التعرف بصورة أوسع على
          العلاقة التاريخية بين الذهب والدولار،
          ومتى قد يرتفعان معاً، من خلال
          التقرير المتخصص حول{" "}
          <InternalLink href={LINKS.goldDollar}>
            العلاقة بين الذهب والدولار الأمريكي
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          كما يساعد فهم{" "}
          <InternalLink href={LINKS.usYields}>
            تأثير عوائد السندات الأمريكية
            على الذهب
          </InternalLink>
          {" "}على تفسير الفترات التي
          لا تتحرك فيها أسعار الذهب بصورة
          عكسية مع مؤشر الدولار.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8 — PRACTICAL ANALYSIS
      ===================================================== */}

      <ArticleSection
        id="using-dxy"
        title="كيفية استخدام مؤشر الدولار في تحليل الفوركس"
      >
        <Paragraph>
          يمكن استخدام مؤشر الدولار كأداة
          مساعدة لتقييم الاتجاه العام للعملة
          الأمريكية، وفهم الخلفية الاقتصادية
          لتحركات أزواج الفوركس، بدلاً من
          التعامل معه كإشارة تداول مستقلة.
        </Paragraph>

        <AnalysisWorkflow />

        <SubHeading>
          متى يكون مؤشر الدولار أكثر أهمية؟
        </SubHeading>

        <Paragraph>
          تزداد أهمية متابعة المؤشر خلال
          الفترات التي تشهد صدور بيانات
          اقتصادية أمريكية مؤثرة، مثل
          بيانات التضخم والوظائف وقرارات
          الاحتياطي الفيدرالي، وكذلك خلال
          فترات النشاط المرتفع في جلسة
          نيويورك وتداخلها مع جلسة لندن.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة ساعات افتتاح الأسواق
          وفترات التداخل بتوقيت بلدك عبر{" "}
          <InternalLink href={LINKS.marketHours}>
            أداة ساعات عمل أسواق الفوركس
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          ماذا يخبرك اختلاف حركة المؤشر عن الزوج؟
        </SubHeading>

        <Paragraph>
          إذا ارتفع DXY بينما بقي زوج
          USD/JPY مستقراً أو اتجه إلى
          الانخفاض، فقد يشير ذلك إلى وجود
          عوامل تدعم الين أو ضعف خاص
          بإحدى العملات الأخرى، وليس
          بالضرورة إلى فرصة تداول مؤكدة.
        </Paragraph>

        <Paragraph>
          يساعد هذا النوع من المقارنات
          على التمييز بين تحركات الدولار
          العامة والتحركات الخاصة بكل
          زوج من أزواج العملات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
    SECTION 9 — CHART AND BROKERS
===================================================== */}

<ArticleSection
  id="trading-dxy"
  title="كيفية متابعة وتداول مؤشر الدولار DXY"
>
  <Paragraph>
    توفر بعض شركات الفوركس أدوات مالية
    مرتبطة بمؤشر الدولار الأمريكي، مما
    يتيح للمتداول متابعة تحركات المؤشر
    وتحليلها مباشرة عبر منصات التداول،
    دون الحاجة إلى فتح صفقة عليه.
  </Paragraph>

  <SubHeading>
    كيفية العثور على مؤشر الدولار في منصة التداول
  </SubHeading>

  <Paragraph>
    ابحث في قائمة الأدوات المالية
    على منصة شركة التداول عن الرمز
    DXY أو USDX أو USDINDEX،
    بحسب تسمية الأداة لدى الشركة.
  </Paragraph>

  <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
    {[
      {
        icon: Search,

        text: "افتح قائمة الأدوات أو نافذة مراقبة السوق.",
      },
      {
        icon: DollarSign,

        text: "ابحث عن رمز مؤشر الدولار لدى شركتك.",
      },
      {
        icon: ChartCandlestick,

        text: "افتح الرسم البياني وحدد الإطار الزمني.",
      },
      {
        icon: Layers,

        text: "راجع مواصفات العقد لمعرفة نوع الأداة وتكاليفها وتاريخ انتهائها إن وجد.",
      },
    ].map((item, index) => {
      const Icon = item.icon;

      return (
        <div
          key={item.text}
          className="flex items-center gap-3 border-b border-[#e4ebf2] p-3 last:border-0"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
            <Icon size={20} />
          </div>

          <div className="text-[13px] !leading-7 text-slate-600">
            <span className="font-black text-[#102747]">
              {index + 1}.
            </span>{" "}

            {item.text}
          </div>
        </div>
      );
    })}
  </div>

  <SubHeading>
    شركات تداول توفر مؤشر الدولار
  </SubHeading>

  <Paragraph>
    توفر بعض شركات الفوركس عقود
    فروقات تتيح التعرض لتحركات مؤشر
    الدولار بصورة مباشرة، بدلاً من
    تداول أحد أزواج العملات فقط.
    ومن المهم التحقق من طبيعة الأداة
    المالية ومواصفاتها قبل التداول.
  </Paragraph>

  <Paragraph>
    اختار فريق بروكر العرب شركتين
    توفران معلومات رسمية حول إمكانية
    تداول مؤشر الدولار، مع توضيح
    رمز الأداة المالية وطبيعة العقد
    المتاح لدى كل شركة.
  </Paragraph>

  <DXYBrokerShowcase brokers={brokers} />

  <SubHeading>
    الفرق بين المؤشر وعقود تداوله
  </SubHeading>

  <Paragraph>
    مؤشر DXY بحد ذاته مقياس حسابي
    لقيمة الدولار، بينما قد توفر
    شركات التداول عقود فروقات
    مرتبطة بالمؤشر أو بعقوده الآجلة.
  </Paragraph>

  <Paragraph>
    وقد تختلف أسعار هذه الأدوات
    قليلاً عن قيمة المؤشر المرجعي
    بسبب فروق التسعير والسبريد
    ومواصفات العقد ومدة استحقاقه.
    لذلك لا ينبغي افتراض تطابق
    الرسم البياني لدى كل وسيط
    مع الرسم البياني المرجعي.
  </Paragraph>

  <Note title="قبل تداول مؤشر الدولار">
    تحقق من حجم العقد وقيمة النقطة
    والسبريد ومتطلبات الهامش ورسوم
    التمويل إن وجدت، بالإضافة إلى
    تاريخ انتهاء العقد وآلية التمديد
    بالنسبة للأدوات المرتبطة بالعقود الآجلة.
  </Note>
</ArticleSection>

      {/* =====================================================
          SECTION 10 — BROAD DOLLAR INDEX
      ===================================================== */}

      <ArticleSection
        id="broad-dollar-index"
        title="الفرق بين مؤشر DXY ومؤشر الدولار واسع النطاق"
      >
        <Paragraph>
          مؤشر DXY ليس المقياس الوحيد
          لقوة الدولار الأمريكي. وينشر
          الاحتياطي الفيدرالي مؤشرات أخرى
          لقيمة الدولار، من بينها مؤشر
          الدولار واسع النطاق، الذي يعتمد
          على مجموعة أوسع من العملات
          والشركاء التجاريين.
        </Paragraph>

        <IndexComparison />

        <Paragraph>
          قد يختلف اتجاه المؤشرين خلال
          بعض الفترات، خصوصاً عندما
          يتحرك الدولار بصورة مختلفة
          أمام العملات الأوروبية مقارنة
          بعملات الاقتصادات الناشئة.
        </Paragraph>

        <Paragraph>
          ولهذا السبب يكون مؤشر DXY
          مفيداً في متابعة تحركات العملات
          الرئيسية، بينما يقدم مؤشر
          الاحتياطي الفيدرالي واسع النطاق
          منظوراً اقتصادياً أوسع لقيمة
          الدولار أمام الشركاء التجاريين.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11 — COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        title="أخطاء شائعة عند استخدام مؤشر الدولار"
      >
        <Paragraph>
          رغم أهمية مؤشر الدولار في تحليل
          سوق الفوركس، فإن سوء تفسير
          تحركاته قد يؤدي إلى استنتاجات
          غير دقيقة وإهمال عوامل مهمة
          تؤثر على العملات والأسواق.
        </Paragraph>

        <CommonMistakes />
      </ArticleSection>

      {/* =====================================================
          SECTION 12 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول مؤشر الدولار DXY"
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
          SECTION 13 — CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="الخلاصة: كيف ينظر بروكر العرب إلى مؤشر الدولار؟"
      >
        <Paragraph>
          يمثل مؤشر الدولار الأمريكي
          أداة مهمة لفهم تحركات العملة
          الأمريكية في سوق الفوركس،
          لكن فائدته الحقيقية لا تقتصر
          على معرفة ما إذا كان المؤشر
          يرتفع أو ينخفض.
        </Paragraph>

        <Paragraph>
          يرى فريق تحرير بروكر العرب
          أن فهم تركيبة المؤشر وتحديد
          العملات التي تقود تحركاته،
          ومقارنة ذلك بتوقعات الفائدة
          والعوائد والبيانات الاقتصادية،
          يساعد على بناء قراءة أكثر
          شمولاً لسوق العملات.
        </Paragraph>

        <Paragraph>
          ومن المهم عدم التعامل مع DXY
          باعتباره إشارة تداول مستقلة،
          خصوصاً عند تحليل زوج اليورو
          مقابل الدولار، نظراً لوزن
          اليورو المرتفع في معادلة المؤشر.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={LINKS.usdForecast}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
          >
            <DollarSign
              size={25}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1 text-sm font-black text-[#102747]">
              توقعات الدولار الأمريكي 2027
            </div>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>

          <Link
            href={LINKS.eurUsdForecast}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
          >
            <TrendingUp
              size={25}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1 text-sm font-black text-[#102747]">
              توقعات اليورو مقابل الدولار 2027
            </div>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          المصادر الرسمية
        </SubHeading>

        <ArticleSources />

        <Note title="تنبيه بشأن مخاطر التداول">
          أعدت هذه المقالة لأغراض تعليمية
          ومعلوماتية، ولا تمثل توصية
          استثمارية. ينطوي تداول الفوركس
          وعقود الفروقات على مخاطر
          مرتفعة، وقد يؤدي استخدام
          الرافعة المالية إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}