import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  ArrowUpLeft,
  BarChart3,
  Gauge,
  Globe2,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Layers3,
  Calculator,
  Scale,
  BookOpen,
  Building2,
  ExternalLink,
  Coins,
  CalendarDays,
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
   ARTICLE CONFIGURATION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "vix-volatility-index";
const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "مؤشر الخوف VIX وعلاقته بأسواق الأسهم",

  seoTitle: "ما هو مؤشر الخوف VIX وعلاقته بأسواق الأسهم؟",

  shortTitle: "مؤشر الخوف VIX",

  description:
    "تعرف على مؤشر الخوف VIX وكيفية قراءته واحتسابه، وما تعنيه مستوياته المختلفة، وعلاقته بأسواق الأسهم الأمريكية والذهب والدولار خلال الأزمات الاقتصادية.",

  subcategory: CATEGORY,

  articleType: "تقرير اقتصادي وتحليل الأسواق",

  author: "فريق أبحاث بروكر العرب",

  published: "2026-12-30",
  modified: "2026-12-30",

  heroAlt:
    "مؤشر الخوف VIX وقياس تقلبات أسواق الأسهم الأمريكية وعلاقته بمؤشر S&P 500 والأسواق المالية",

  heroCaption:
    "يقيس مؤشر VIX التقلبات الضمنية المتوقعة في سوق الأسهم الأمريكية، ويعد أحد المقاييس المهمة لمتابعة حالة عدم اليقين في الأسواق المالية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  sp500: "/articles/sp500-trading-guide",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  us30: "/articles/how-to-trade-us30",

  dowForecast: "/articles/dow-jones-forecast-2027",

  dxy: "/articles/us-dollar-index-dxy",

  technicalAnalysis: "/articles/what-is-technical-analysis",

  fundamentalAnalysis: "/articles/what-is-fundamental-analysis",

  riskManagement: "/articles/forex-risk-money-management",

  atr: "/articles/atr-indicator",

  inflation: "/articles/us-inflation-impact-on-gold",

  jobs: "/articles/us-jobs-report-impact-on-gold",

  fedGold: "/articles/gold-reaction-fed-decisions",

  bondYields: "/articles/us-treasury-yields-impact-on-gold",

  goldSilver: "/articles/gold-silver-ratio",

  goldCentralBanks: "/articles/why-central-banks-buy-gold",

  leverage: "/articles/high-leverage-trading-risks",

  slippage: "/articles/forex-slippage",

  gaps: "/articles/price-gaps-trading",

  spread: "/articles/fixed-vs-variable-spread",

  calendar: "/tools/economic-calendar",

  interestRates: "/interest-rates",

  fed: "/interest-rates/fed",

  riskCalculator: "/tools/risk-calculator",

  equity: "/brokers/equiti",
};

const SOURCES = {
  cboe: "https://www.cboe.com/tradable_products/vix/faqs/",

  fred: "https://fred.stlouisfed.org/series/VIXCLS",

  fredResearch:
    "https://fred.stlouisfed.org/blog/2025/02/measuring-fear-what-the-vix-reveals-about-market-uncertainty/",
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
    "مؤشر الخوف",
    "VIX",
    "مؤشر التقلبات",
    "أسواق الأسهم",
    "وول ستريت",
    "الأسواق المالية",
    "S&P 500",
    "الذهب",
    "Volatility Index",
    "Market Volatility",
  ],

  keywords: [
    "مؤشر الخوف VIX",
    "ما هو مؤشر الخوف",
    "مؤشر التقلبات VIX",
    "مؤشر الخوف في البورصة",
    "مؤشر الخوف الأمريكي",
    "مؤشر الخوف في وول ستريت",
    "كيفية قراءة مؤشر VIX",
    "ماذا يعني ارتفاع مؤشر VIX",
    "علاقة مؤشر الخوف بالأسهم",
    "علاقة مؤشر الخوف بالذهب",
    "مؤشر الخوف والدولار",
    "مؤشر الخوف والطمع",
    "الفرق بين VIX وATR",
    "تداول مؤشر الخوف",
    "مؤشر تقلبات الأسواق",
    "VIX Fear Index",
    "Cboe Volatility Index",
    "VIX and S&P 500",
    "VIX Index",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Cboe Volatility Index",
    },
    {
      "@type": "Thing",
      name: "Implied Volatility",
    },
    {
      "@type": "Thing",
      name: "S&P 500",
    },
    {
      "@type": "Thing",
      name: "Investor Sentiment",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Market Risk",
    },
  ],

  sources: [],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-vix",
    label: "ما هو مؤشر الخوف VIX؟",
  },
  {
    id: "vix-calculation",
    label: "كيف يتم احتساب مؤشر VIX؟",
  },
  {
    id: "vix-levels",
    label: "كيفية قراءة مستويات مؤشر الخوف",
  },
  {
    id: "vix-stock-market",
    label: "علاقة مؤشر الخوف بأسواق الأسهم",
  },
  {
    id: "vix-history",
    label: "مؤشر الخوف خلال الأزمات العالمية",
  },
  {
    id: "vix-drivers",
    label: "العوامل المؤثرة في مؤشر VIX",
  },
  {
    id: "vix-other-assets",
    label: "علاقة مؤشر الخوف بالذهب والدولار",
  },
  {
    id: "vix-fear-greed",
    label: "الفرق بين VIX ومؤشر الخوف والطمع",
  },
  {
    id: "vix-vs-atr",
    label: "الفرق بين VIX ومؤشر ATR",
  },
  {
    id: "vix-market-analysis",
    label: "استخدام مؤشر VIX في تحليل الأسواق",
  },
  {
    id: "vix-futures",
    label: "العقود الآجلة وتداول مؤشر الخوف",
  },
  {
    id: "vix-limitations",
    label: "الأخطاء الشائعة وحدود المؤشر",
  },
  {
    id: "vix-data",
    label: "أين يمكن متابعة مؤشر الخوف؟",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هو مؤشر الخوف VIX؟",
    answer:
      "مؤشر الخوف VIX هو مؤشر تصدره Cboe ويقيس التقلبات الضمنية المتوقعة لمؤشر S&P 500 خلال الثلاثين يوماً المقبلة، استناداً إلى أسعار عقود الخيارات. ويستخدم لمتابعة مستوى عدم اليقين في سوق الأسهم الأمريكية.",
  },
  {
    question: "ما هو المستوى الطبيعي لمؤشر VIX؟",
    answer:
      "تعد القراءات بين 15 و20 مستويات معتدلة في كثير من ظروف السوق تاريخياً، لكن لا يوجد مستوى طبيعي ثابت لجميع الفترات. ويجب تفسير المؤشر وفق الظروف الاقتصادية ومستوياته السابقة.",
  },
  {
    question: "ماذا يعني ارتفاع مؤشر الخوف فوق 30؟",
    answer:
      "يشير ذلك عادة إلى توقعات بتقلبات مرتفعة نسبياً في سوق الأسهم الأمريكية. ولا يعني أن الأسهم ستنخفض بنسبة 30% أو أن انهياراً مؤكداً سيحدث.",
  },
  {
    question: "ماذا يعني وصول مؤشر VIX إلى 40؟",
    answer:
      "يعكس مستوى 40 توقعات بتقلبات مرتفعة جداً مقارنة بفترات السوق الهادئة. وقد تظهر هذه القراءة خلال الأزمات أو الأحداث الاقتصادية الكبيرة، لكنها لا تحدد اتجاه الأسعار بصورة مؤكدة.",
  },
  {
    question: "هل يتنبأ مؤشر الخوف بانهيار الأسهم؟",
    answer:
      "لا، يقيس المؤشر التقلبات التي تعكسها أسعار الخيارات وليس احتمال انهيار محدد أو موعد حدوثه. وقد يرتفع بعد بدء الهبوط بالفعل، أو قبل أحداث اقتصادية تزيد حالة عدم اليقين.",
  },
  {
    question: "هل يرتفع الذهب عندما يرتفع مؤشر الخوف؟",
    answer:
      "قد يستفيد الذهب من الطلب على الملاذات الآمنة عند ارتفاع مخاوف المستثمرين، لكن العلاقة ليست ثابتة. فقد يتراجع الذهب أيضاً عند ارتفاع الدولار والعوائد الحقيقية أو اضطرار المستثمرين إلى توفير السيولة.",
  },
  {
    question: "هل يمكن أن ترتفع الأسهم ومؤشر VIX معاً؟",
    answer:
      "نعم، لأن مؤشر VIX يقيس حجم التقلبات المتوقعة وليس اتجاه السوق. وقد ترتفع الأسهم بالتزامن مع زيادة أسعار الخيارات أو توقع تحركات سعرية كبيرة بعد أحداث اقتصادية مهمة.",
  },
  {
    question: "ما الفرق بين مؤشر الخوف ومؤشر الخوف والطمع؟",
    answer:
      "يعتمد VIX على أسعار خيارات مؤشر S&P 500 لقياس التقلبات الضمنية. أما مؤشر الخوف والطمع الخاص بسوق الأسهم، مثل مؤشر CNN، فيجمع عدة مقاييس للسوق لتقدير معنويات المستثمرين.",
  },
  {
    question: "هل يمكن شراء مؤشر VIX مباشرة؟",
    answer:
      "لا، مؤشر VIX نفسه مقياس مالي غير قابل للشراء مباشرة. وتوجد عقود آجلة وخيارات ومنتجات مالية مرتبطة به، وقد تختلف حركة أسعارها عن قراءة المؤشر الفورية.",
  },
  {
    question: "هل يمكن تداول مؤشر الخوف على MT4 أو MT5؟",
    answer:
      "يعتمد توفر الأدوات المرتبطة بالتقلبات على شركة التداول ونوع الحساب والكيان القانوني. وقد تشير بعض الرموز المتاحة إلى عقود فروقات مرتبطة بالعقود الآجلة وليس إلى المؤشر الفوري نفسه.",
  },
  {
    question: "ما الفرق بين مؤشر VIX ومؤشر ATR؟",
    answer:
      "يقيس VIX التقلبات الضمنية المتوقعة لمؤشر S&P 500 خلال 30 يوماً، بينما يقيس ATR متوسط النطاق الحقيقي للحركات السعرية التاريخية على أصل مالي وإطار زمني معين.",
  },
  {
    question: "لماذا ينخفض مؤشر الخوف بسرعة بعد الأزمات؟",
    answer:
      "قد يؤدي تراجع حالة عدم اليقين وانخفاض الطلب على عقود الخيارات إلى هبوط التقلبات الضمنية. وقد يحدث ذلك حتى مع بقاء أسعار الأسهم دون مستوياتها السابقة.",
  },
  {
    question: "هل مؤشر VIX يقيس تقلبات جميع الأسواق العالمية؟",
    answer:
      "لا، يعتمد VIX على خيارات مؤشر S&P 500 الأمريكي. لكن المستثمرين يتابعونه عالمياً بسبب أهمية السوق الأمريكية وتأثير تغير شهية المخاطرة في الأسواق الأخرى.",
  },
  {
    question: "ما أعلى قراءة إغلاق تاريخية لمؤشر VIX خلال أزمة كورونا؟",
    answer:
      "بلغ المؤشر 82.69 نقطة عند إغلاق جلسة 16 مارس 2020 وفق سلسلة البيانات التاريخية المنشورة عبر FRED، مقارنة بقمة إغلاق بلغت 80.86 خلال الأزمة المالية عام 2008.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",

  mainEntity: FAQS.map((item) => ({
    "@type": "Question",

    name: item.question,

    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/* =========================================================
   BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "equiti")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[VIX Equiti Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[VIX Equiti Broker]", error);

    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function ArticleLink({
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
    <div className="my-6 min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black !leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="min-w-0 p-3 sm:p-5">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
          {footer}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div
      dir="rtl"
      className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200"
    >
      {/* Desktop and tablet */}

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-[14px] leading-7 lg:text-[15px]">
          <thead className="bg-[#e7eef7]">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-4 py-3.5 font-black text-[#102747] ${
                    index === 0
                      ? "text-right"
                      : "text-center"
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fb]"
                }
              >
                {row.map((cell, columnIndex) => (
                  <td
                    key={columnIndex}
                    className={`border-t border-slate-200 px-4 py-3.5 align-middle ${
                      columnIndex === 0
                        ? "text-right font-bold text-[#102747]"
                        : "text-center text-slate-700"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Compact mobile layout */}

      <div className="divide-y divide-slate-200 bg-white sm:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`p-3 ${
              rowIndex % 2 === 0
                ? "bg-white"
                : "bg-[#f7f9fb]"
            }`}
          >
            <div className="mb-2 border-b border-slate-200 pb-2 text-[13px] font-black text-[#102747]">
              {row[0]}
            </div>

            <dl className="space-y-2">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-2 text-[12px] leading-6"
                >
                  <dt className="font-medium text-slate-500">
                    {headers[index + 1]}
                  </dt>

                  <dd className="!m-0 min-w-0 text-center font-medium text-slate-700">
                    {cell}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      icon: <Gauge size={23} />,
      value: "VIX",
      label: "رمز المؤشر",
      description: "مؤشر التقلبات الأمريكي",
    },
    {
      icon: <Clock3 size={23} />,
      value: "30 يوماً",
      label: "الفترة",
      description: "التقلبات المستقبلية المتوقعة",
    },
    {
      icon: <BarChart3 size={23} />,
      value: "S&P 500",
      label: "السوق المرجعي",
      description: "خيارات مؤشر الأسهم الأمريكية",
    },
    {
      icon: <Building2 size={23} />,
      value: "Cboe",
      label: "الجهة المصدرة",
      description: "المصدر الرسمي للمؤشر",
    },
  ];

  return (
    <Panel
      title="مؤشر الخوف VIX في لمحة"
      icon={<Activity size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">
              {item.icon}
            </div>

            <div className="text-[11px] font-medium text-slate-500 sm:text-[13px]">
              {item.label}
            </div>

            <div className="my-1 text-[17px] font-black text-[#102747] sm:text-[23px]">
              {item.value}
            </div>

            <div className="text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[13px] leading-7 text-[#174c80] sm:text-[15px]">
        <strong>المعلومة الأساسية:</strong>{" "}
        يقيس مؤشر VIX حجم التقلبات المتوقعة في
        السوق، ولا يحدد ما إذا كانت الأسعار
        سترتفع أو تنخفض.
      </div>
    </Panel>
  );
}

/* =========================================================
   VIX CALCULATION DIAGRAM
========================================================= */

function CalculationProcess() {
  const steps = [
    {
      icon: <BarChart3 size={22} />,
      title: "خيارات S&P 500",
      description:
        "أسعار خيارات الشراء والبيع على المؤشر.",
    },
    {
      icon: <Calculator size={22} />,
      title: "التقلبات الضمنية",
      description:
        "استخلاص توقعات التباين من أسعار الخيارات.",
    },
    {
      icon: <CalendarDays size={22} />,
      title: "30 يوماً",
      description:
        "توحيد الفترة الزمنية التي يقيسها المؤشر.",
    },
    {
      icon: <Gauge size={22} />,
      title: "قراءة VIX",
      description:
        "التعبير عن التقلب المتوقع على أساس سنوي.",
    },
  ];

  return (
    <Panel
      title="كيف تتكون قراءة مؤشر VIX؟"
      icon={<Calculator size={22} />}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded bg-[#eaf2fb] text-[10px] font-bold text-[#176ac8]">
              {index + 1}
            </div>

            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="mb-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
              {step.title}
            </div>

            <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   EXPECTED VOLATILITY EXAMPLE
========================================================= */

function VolatilityExample() {
  const indexValue = 6000;

  const levels = [15, 20, 30, 40, 60];

  const rows = levels.map((level) => {
    const monthlyVolatility =
      level * Math.sqrt(30 / 365);

    const lower =
      indexValue * (1 - monthlyVolatility / 100);

    const upper =
      indexValue * (1 + monthlyVolatility / 100);

    return [
      <span
        key={`level-${level}`}
        dir="ltr"
        className="font-black text-[#176ac8]"
      >
        {level}
      </span>,

      <span
        key={`volatility-${level}`}
        dir="ltr"
        className="font-bold"
      >
        ±{monthlyVolatility.toFixed(2)}%
      </span>,

      <span
        key={`lower-${level}`}
        dir="ltr"
        className="font-bold text-red-600"
      >
        {Math.round(lower).toLocaleString("en-US")}
      </span>,

      <span
        key={`upper-${level}`}
        dir="ltr"
        className="font-bold text-emerald-700"
      >
        {Math.round(upper).toLocaleString("en-US")}
      </span>,
    ];
  });

  return (
    <Panel
      title="ماذا تعني قراءة مؤشر VIX بالأرقام؟"
      icon={<Calculator size={22} />}
      footer="مثال تعليمي يفترض أن مؤشر S&P 500 عند 6,000 نقطة. النطاقات تقديرات تقريبية للتقلب ولا تمثل أهدافاً سعرية أو حدوداً مضمونة لحركة السوق."
    >
      <div className="mb-4 rounded-xl border border-blue-100 bg-white p-4 text-center">
        <div className="text-[12px] font-bold text-slate-500 sm:text-[14px]">
          معادلة تقريبية للتقلب خلال 30 يوماً
        </div>

        <div
          dir="ltr"
          className="my-3 break-words text-[19px] font-black text-[#102747] sm:text-[26px]"
        >
          VIX × √(30 ÷ 365)
        </div>

        <div className="text-[12px] leading-6 text-slate-600 sm:text-sm">
          عند قراءة 20، يكون التقلب الشهري التقديري
          نحو 5.73%.
        </div>
      </div>

      <DataTable
        headers={[
          "مستوى VIX",
          "التقلب التقريبي",
          "الحد السفلي",
          "الحد العلوي",
        ]}
        rows={rows}
      />
    </Panel>
  );
}

/* =========================================================
   VIX LEVELS
========================================================= */

const VIX_LEVELS = [
  {
    range: "< 15",
    title: "تقلبات منخفضة",
    description:
      "هدوء نسبي وانخفاض توقعات التحركات السعرية الكبيرة.",
    color: "#059669",
    background: "#ecfdf5",
  },
  {
    range: "15 – 20",
    title: "تقلبات معتدلة",
    description:
      "مستويات اعتيادية نسبياً في كثير من ظروف السوق.",
    color: "#65a30d",
    background: "#f7fee7",
  },
  {
    range: "20 – 30",
    title: "ارتفاع عدم اليقين",
    description:
      "تزايد توقعات التقلب والاهتمام بالحماية من المخاطر.",
    color: "#b58b14",
    background: "#fefce8",
  },
  {
    range: "30 – 40",
    title: "توتر مرتفع",
    description:
      "توقع تحركات واسعة نسبياً واضطراب ظروف السوق.",
    color: "#ea580c",
    background: "#fff7ed",
  },
  {
    range: "40+",
    title: "تقلبات استثنائية",
    description:
      "مستويات قد تظهر خلال الأزمات والصدمات الاقتصادية.",
    color: "#dc2626",
    background: "#fef2f2",
  },
];

function VixLevelsGauge() {
  return (
    <Panel
      title="مقياس مستويات مؤشر الخوف VIX"
      icon={<Gauge size={22} />}
      footer="هذه المستويات تقسيمات تفسيرية تقريبية وليست حدوداً رسمية صادرة عن Cboe، ويختلف تفسيرها باختلاف الظروف الاقتصادية."
    >
      <div
        dir="ltr"
        className="mb-4 grid grid-cols-5 gap-1"
      >
        {VIX_LEVELS.map((item) => (
          <div
            key={item.range}
            className="min-w-0 text-center"
          >
            <div
              className="h-4 rounded-sm sm:h-6"
              style={{
                backgroundColor: item.color,
              }}
            />

            <div className="mt-2 text-[10px] font-black text-[#102747] sm:text-[14px]">
              {item.range}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {VIX_LEVELS.map((item) => (
          <div
            key={item.range}
            className="grid grid-cols-[65px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-[105px_minmax(0,1fr)] sm:p-3.5"
          >
            <div
              dir="ltr"
              className="rounded-lg px-1 py-3 text-center text-[13px] font-black sm:text-[17px]"
              style={{
                color: item.color,
                backgroundColor: item.background,
              }}
            >
              {item.range}
            </div>

            <div className="min-w-0">
              <div className="mb-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   INVERSE RELATIONSHIP CHART
========================================================= */

function StockMarketRelationshipChart() {
  const gridLines = [65, 120, 175, 230, 285];

  return (
    <Panel
      title="العلاقة بين مؤشر الخوف وS&P 500"
      icon={<Activity size={22} />}
      footer="رسم بياني افتراضي لتوضيح العلاقة العكسية الشائعة بين المؤشرين، وليس عرضاً لبيانات تاريخية فعلية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-2 text-[12px] font-bold text-[#102747] sm:text-sm">
            <span className="h-2.5 w-5 rounded bg-[#059669]" />

            <span dir="ltr">S&P 500</span>
          </div>

          <div className="flex items-center gap-2 text-[12px] font-bold text-[#102747] sm:text-sm">
            <span className="h-2.5 w-5 rounded bg-[#dc2626]" />

            <span dir="ltr">VIX</span>
          </div>
        </div>

        <svg
          viewBox="0 0 640 335"
          role="img"
          aria-label="رسم توضيحي يظهر ارتفاع مؤشر الخوف عند تراجع الأسهم وانخفاضه مع تعافيها"
          className="!m-0 block h-auto w-full"
          style={{
            direction: "ltr",
          }}
        >
          <rect
            x="35"
            y="34"
            width="585"
            height="265"
            rx="10"
            fill="#f7f9fc"
          />

          {gridLines.map((y) => (
            <line
              key={y}
              x1="45"
              y1={y}
              x2="610"
              y2={y}
              stroke="#dce4ee"
              strokeWidth="1"
            />
          ))}

          <rect
            x="260"
            y="35"
            width="130"
            height="263"
            fill="#fef2f2"
          />

          <line
            x1="325"
            x2="325"
            y1="35"
            y2="299"
            stroke="#94a3b8"
            strokeDasharray="6 6"
          />

          <polyline
            points="
              45,90
              75,95
              105,72
              135,91
              165,78
              200,110
              230,100
              260,150
              290,205
              325,270
              355,220
              385,235
              420,170
              450,185
              480,130
              515,145
              550,102
              580,115
              610,75
            "
            fill="none"
            stroke="#059669"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <polyline
            points="
              45,249
              75,258
              105,240
              135,250
              165,239
              200,218
              230,235
              260,163
              290,94
              325,48
              355,113
              385,132
              420,185
              450,166
              480,220
              515,205
              550,245
              580,239
              610,261
            "
            fill="none"
            stroke="#dc2626"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="325"
            cy="48"
            r="7"
            fill="white"
            stroke="#dc2626"
            strokeWidth="3"
          />

          <circle
            cx="325"
            cy="270"
            r="7"
            fill="white"
            stroke="#059669"
            strokeWidth="3"
          />

          <text
            x="130"
            y="22"
            textAnchor="middle"
            fill="#64748b"
            fontSize="15"
            direction="rtl"
          >
            هدوء السوق
          </text>

          <text
            x="325"
            y="22"
            textAnchor="middle"
            fill="#b91c1c"
            fontWeight="700"
            fontSize="15"
            direction="rtl"
          >
            اضطراب الأسواق
          </text>

          <text
            x="520"
            y="22"
            textAnchor="middle"
            fill="#64748b"
            fontSize="15"
            direction="rtl"
          >
            تعافي السوق
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center">
          <TrendingUp
            size={23}
            className="mx-auto mb-2 text-red-600"
          />

          <div className="text-[13px] font-black text-red-700 sm:text-[15px]">
            ارتفاع VIX
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            تزايد التقلبات المتوقعة
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center">
          <TrendingDown
            size={23}
            className="mx-auto mb-2 text-emerald-700"
          />

          <div className="text-[13px] font-black text-emerald-700 sm:text-[15px]">
            انخفاض VIX
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            تراجع التقلبات المتوقعة
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET SCENARIOS
========================================================= */

function MarketScenarios() {
  const scenarios = [
    {
      stocks: "ارتفاع الأسهم",
      vix: "انخفاض VIX",
      stocksUp: true,
      vixUp: false,
      title: "تحسن الثقة",
      description:
        "ارتفاع الأسعار مع تراجع توقعات التقلب، وقد يعكس تحسناً في ظروف السوق.",
    },
    {
      stocks: "انخفاض الأسهم",
      vix: "ارتفاع VIX",
      stocksUp: false,
      vixUp: true,
      title: "تزايد المخاوف",
      description:
        "سيناريو شائع خلال موجات البيع وارتفاع الطلب على الحماية.",
    },
    {
      stocks: "ارتفاع الأسهم",
      vix: "ارتفاع VIX",
      stocksUp: true,
      vixUp: true,
      title: "صعود مصحوب بعدم اليقين",
      description:
        "قد ترتفع أسعار الأسهم مع توقع نطاقات حركة أوسع أو أحداث مهمة.",
    },
    {
      stocks: "انخفاض الأسهم",
      vix: "انخفاض VIX",
      stocksUp: false,
      vixUp: false,
      title: "هبوط مع تراجع التوتر",
      description:
        "قد يواصل السوق انخفاضه بصورة تدريجية مع تراجع توقعات التقلب.",
    },
  ];

  return (
    <Panel
      title="أربعة سيناريوهات للعلاقة بين الأسهم ومؤشر الخوف"
      icon={<Layers3 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="mb-3 grid grid-cols-2 gap-2">
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#f1f5f9] px-2 py-2.5 text-center text-[11px] font-bold text-[#102747] sm:text-[13px]">
                {item.stocksUp ? (
                  <TrendingUp
                    size={17}
                    className="shrink-0 text-emerald-600"
                  />
                ) : (
                  <TrendingDown
                    size={17}
                    className="shrink-0 text-red-600"
                  />
                )}

                {item.stocks}
              </div>

              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#f1f5f9] px-2 py-2.5 text-center text-[11px] font-bold text-[#102747] sm:text-[13px]">
                {item.vixUp ? (
                  <TrendingUp
                    size={17}
                    className="shrink-0 text-red-600"
                  />
                ) : (
                  <TrendingDown
                    size={17}
                    className="shrink-0 text-emerald-600"
                  />
                )}

                {item.vix}
              </div>
            </div>

            <div className="mb-1 text-[14px] font-black text-[#102747] sm:text-base">
              {item.title}
            </div>

            <div className="text-[12px] leading-7 text-slate-600 sm:text-sm">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL VIX LEVELS
========================================================= */

function HistoricalVixChart() {
  const events = [
    {
      year: "2008",
      title: "الأزمة المالية العالمية",
      value: 80.86,
      date: "20 نوفمبر 2008",
      color: "#c2410c",
    },
    {
      year: "2020",
      title: "جائحة كورونا",
      value: 82.69,
      date: "16 مارس 2020",
      color: "#dc2626",
    },
  ];

  return (
    <Panel
      title="مستويات مؤشر الخوف خلال الأزمات الكبرى"
      icon={<BarChart3 size={22} />}
      footer={
        <>
          البيانات تمثل قراءات إغلاق يومية.
          المصدر:{" "}
          <a
            href={SOURCES.fred}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            FRED – Federal Reserve Bank of St. Louis
          </a>
          .
        </>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.year}>
              <div className="mb-2 flex items-end justify-between gap-2">
                <div>
                  <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                    {event.title}
                  </div>

                  <div className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                    {event.date}
                  </div>
                </div>

                <div
                  dir="ltr"
                  style={{ color: event.color }}
                  className="shrink-0 text-[23px] font-black sm:text-[29px]"
                >
                  {event.value.toFixed(2)}
                </div>
              </div>

              <div
                dir="ltr"
                className="h-7 overflow-hidden rounded-lg bg-slate-100 sm:h-10"
              >
                <div
                  className="flex h-full items-center justify-end rounded-lg px-3 text-[12px] font-bold text-white sm:text-[14px]"
                  style={{
                    width: `${event.value}%`,
                    backgroundColor: event.color,
                  }}
                >
                  {event.value.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          dir="ltr"
          className="mt-3 flex justify-between text-[10px] text-slate-400 sm:text-xs"
        >
          {[0, 20, 40, 60, 80, 100].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {events.map((event) => (
          <div
            key={event.year}
            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div
              dir="ltr"
              className="mb-2 text-right text-[22px] font-black text-[#176ac8]"
            >
              {event.year}
            </div>

            <div className="mb-1 text-[14px] font-black text-[#102747] sm:text-[15px]">
              {event.title}
            </div>

            <div className="text-[12px] leading-7 text-slate-600 sm:text-sm">
              {event.year === "2008"
                ? "ارتفاع المخاوف بشأن النظام المصرفي والائتمان والاستقرار المالي."
                : "عدم اليقين بشأن النشاط الاقتصادي العالمي وآثار الإغلاقات الصحية."}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

function EconomicDrivers() {
  const items = [
    {
      icon: <Landmark size={22} />,
      title: "السياسة النقدية",
      description:
        "قرارات أسعار الفائدة وتغير توقعات السياسة النقدية.",
      href: LINKS.interestRates,
      linkLabel: "أسعار الفائدة العالمية",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "التضخم",
      description:
        "مفاجآت التضخم وتأثيرها في تقييمات الأسهم والعوائد.",
      href: LINKS.inflation,
      linkLabel: "تأثير التضخم الأمريكي",
    },
    {
      icon: <Building2 size={22} />,
      title: "سوق العمل",
      description:
        "تغير توقعات النمو والسياسة النقدية بعد بيانات التوظيف.",
      href: LINKS.jobs,
      linkLabel: "تقرير الوظائف الأمريكية",
    },
    {
      icon: <Globe2 size={22} />,
      title: "المخاطر الجيوسياسية",
      description:
        "التوترات الدولية واضطرابات التجارة والطاقة.",
    },
    {
      icon: <BarChart3 size={22} />,
      title: "أرباح الشركات",
      description:
        "تغير توقعات الأرباح والنمو وتقييمات الشركات الكبرى.",
    },
    {
      icon: <AlertTriangle size={22} />,
      title: "الأزمات المالية",
      description:
        "المخاوف المتعلقة بالسيولة والائتمان والنظام المصرفي.",
    },
  ];

  return (
    <Panel
      title="أبرز العوامل الاقتصادية المحركة لمؤشر الخوف"
      icon={<Globe2 size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="min-w-0">
              <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

              {item.href && (
                <Link
                  href={item.href}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#176ac8] hover:underline sm:text-[13px]"
                >
                  {item.linkLabel}

                  <ArrowLeft size={13} />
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
   ASSET CLASS RELATIONSHIP
========================================================= */

function AssetRelationshipTable() {
  return (
    <Panel
      title="كيف تتفاعل الأصول المالية مع ارتفاع VIX؟"
      icon={<Globe2 size={22} />}
      footer="تمثل الجدول علاقات اقتصادية محتملة وليست ارتباطات إحصائية ثابتة أو توقعات مؤكدة لحركة الأصول."
    >
      <DataTable
        headers={[
          "الأصل المالي",
          "التأثير المحتمل",
          "العوامل المؤثرة",
        ]}
        rows={[
          [
            <span key="sp" dir="ltr">
              S&P 500
            </span>,

            <span
              key="sp-down"
              className="font-bold text-red-600"
            >
              ضغوط بيعية محتملة
            </span>,

            "مخاطر الشركات وتراجع شهية المخاطرة",
          ],
          [
            "ناسداك 100",

            <span
              key="nasdaq-down"
              className="font-bold text-red-600"
            >
              زيادة التقلبات
            </span>,

            "تقييمات شركات النمو وأسعار الفائدة",
          ],
          [
            "داو جونز",
            "تراجع محتمل",
            "النمو الاقتصادي وأرباح الشركات",
          ],
          [
            "الذهب",

            <span
              key="gold-up"
              className="font-bold text-emerald-700"
            >
              ارتفاع محتمل
            </span>,

            "الملاذات الآمنة والعوائد الحقيقية",
          ],
          [
            "الدولار الأمريكي",
            "قد يستفيد من طلب السيولة",
            "السيولة والفائدة ومصدر الأزمة",
          ],
          [
            "الين الياباني",
            "قد يستفيد من تراجع المخاطرة",
            "إغلاق صفقات الكاري تريد",
          ],
          [
            "السندات الأمريكية",
            "ارتفاع محتمل للأسعار",
            "طلب الأمان والتضخم والعوائد",
          ],
          [
            "البيتكوين",
            "تقلبات وضغوط بيع محتملة",
            "السيولة وشهية المخاطرة",
          ],
          [
            "النفط",
            "يتوقف على طبيعة الأزمة",
            "الطلب العالمي والعرض والمخاطر الجيوسياسية",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FEAR AND GREED COMPARISON
========================================================= */

function FearGreedComparison() {
  return (
    <Panel
      title="مقارنة مؤشر VIX ومؤشر الخوف والطمع"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "وجه المقارنة",
          "مؤشر VIX",
          "مؤشر الخوف والطمع",
        ]}
        rows={[
          [
            "الهدف",
            "قياس التقلبات الضمنية",
            "تقدير معنويات المستثمرين",
          ],
          [
            "مصدر البيانات",
            "خيارات S&P 500",
            "مجموعة من مؤشرات السوق",
          ],
          [
            "طبيعة القراءة",
            "تقلبات سنوية متوقعة",
            "درجة معنويات مركبة",
          ],
          [
            "القراءة المرتفعة",
            "تقلبات متوقعة مرتفعة",
            "طمع أكبر",
          ],
          [
            "القراءة المنخفضة",
            "تقلبات متوقعة منخفضة",
            "خوف أكبر",
          ],
          [
            "النطاق",
            "لا يقتصر على نطاق ثابت من 0 إلى 100",
            "من 0 إلى 100 في مؤشر CNN",
          ],
          [
            "الاستخدام",
            "دراسة توقعات التقلب والمخاطر",
            "متابعة معنويات السوق بصورة أوسع",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   VIX VS ATR
========================================================= */

function AtrComparison() {
  return (
    <Panel
      title="الفرق بين مؤشر VIX ومؤشر ATR"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "وجه المقارنة",
          "VIX",
          "ATR",
        ]}
        rows={[
          [
            "نوع التقلب",
            "تقلب ضمني متوقع",
            "نطاق حركة سعرية تاريخية",
          ],
          [
            "مصدر البيانات",
            "أسعار عقود الخيارات",
            "الأسعار الفعلية للأصل",
          ],
          [
            "السوق",
            "S&P 500",
            "الأصول التي تتوفر لها بيانات سعرية",
          ],
          [
            "الفترة",
            "30 يوماً مستقبلياً",
            "فترة يحددها إعداد المؤشر",
          ],
          [
            "وحدة القياس",
            "تقلب سنوي بالنسبة المئوية",
            "وحدات سعر الأصل",
          ],
          [
            "طبيعة الاستخدام",
            "دراسة مخاطر السوق العامة",
            "دراسة نطاق حركة أصل محدد",
          ],
          [
            "تحديد اتجاه السعر",
            "لا",
            "لا",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   BROKER CARD - COMPACT EQUITI DESIGN
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const displayName =
    broker.name_en || broker.name || "Equiti";

  const reviewHref = `/brokers/${broker.slug}`;

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة إيكويتي"
      className="relative my-6 min-w-0 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm sm:my-7 sm:rounded-2xl"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#b88d39]" />

      <div className="grid min-w-0 grid-cols-1 items-center gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-5">
        {/* Company information */}

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Link
            href={reviewHref}
            className="flex h-[58px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 !no-underline sm:h-[76px] sm:w-[126px] sm:rounded-xl"
          >
            {broker.logo ? (
              <img
                src={broker.logo}
                alt={`${displayName} logo`}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain md:origin-center md:scale-[1.45]"
              />
            ) : (
              <span className="text-[15px] font-black text-[#102747]">
                {displayName}
              </span>
            )}
          </Link>

          <div className="min-w-0 flex-1">
            <div className="mb-1 text-[10px] font-bold text-[#e1b95c] sm:text-[12px]">
              تعرف على شركة التداول
            </div>

            <div
              dir="ltr"
              className="text-right text-[19px] font-black leading-tight text-white sm:text-[24px]"
            >
              {displayName}
            </div>

            <div className="mt-1 hidden text-[12px] leading-6 text-blue-100 sm:block lg:text-[13px]">
              اكتشف حسابات التداول والمنصات وشروط
              الخدمات المالية المتاحة لدى إيكويتي.
            </div>
          </div>
        </div>

        {/* Compact account and review buttons */}

        <div
          className={`grid min-w-0 gap-2 ${
            accountUrl ? "grid-cols-2" : "grid-cols-1"
          } lg:w-[275px]`}
        >
          <Link
            href={reviewHref}
            className="flex min-h-[39px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-2 !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:min-h-[43px] sm:!text-[13px]"
          >
            تقييم الشركة

            <ArrowUpLeft
              size={14}
              className="shrink-0"
            />
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[39px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-l from-[#f8d76d] to-[#e5b947] px-2 !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:min-h-[43px] sm:!text-[13px]"
            >
              فتح حساب

              <ArrowLeft
                size={14}
                className="shrink-0"
              />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[10px] leading-5 text-slate-300 sm:px-4 sm:text-[11px]">
        {accountUrl && (
          <>
            قد يحصل بروكر العرب على مقابل عبر
            روابط الإحالة.{" "}
          </>
        )}

        تختلف شروط التداول بحسب الحساب والكيان
        القانوني، وينطوي التداول على مخاطر
        خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   VOLATILITY TERM STRUCTURE
========================================================= */

function TermStructureChart() {
  const lines = [50, 95, 140, 185];

  return (
    <Panel
      title="هيكل أسعار العقود الآجلة لمؤشر VIX"
      icon={<Layers3 size={22} />}
      footer="رسومات افتراضية لتوضيح شكل منحنى العقود الآجلة. لا تمثل أسعار عقود حقيقية."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {/* Contango */}

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div
            dir="ltr"
            className="text-center text-[17px] font-black text-[#176ac8] sm:text-xl"
          >
            Contango
          </div>

          <div className="mb-3 text-center text-[12px] font-bold text-[#102747] sm:text-sm">
            منحنى العقود الصاعد
          </div>

          <svg
            viewBox="0 0 320 235"
            role="img"
            aria-label="منحنى صاعد لأسعار العقود الآجلة"
            className="!m-0 block h-auto w-full"
            style={{ direction: "ltr" }}
          >
            {lines.map((y) => (
              <line
                key={y}
                x1="25"
                x2="300"
                y1={y}
                y2={y}
                stroke="#dce4ee"
              />
            ))}

            <polyline
              points="50,185 115,145 195,105 275,75"
              fill="none"
              stroke="#176ac8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {[
              [50, 185],
              [115, 145],
              [195, 105],
              [275, 75],
            ].map(([x, y], index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="5"
                fill="white"
                stroke="#176ac8"
                strokeWidth="3"
              />
            ))}

            <text
              x="50"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M1
            </text>

            <text
              x="115"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M2
            </text>

            <text
              x="195"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M3
            </text>

            <text
              x="275"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M4
            </text>
          </svg>

          <div className="rounded-lg bg-[#edf4fc] p-3 text-[12px] leading-6 text-slate-700 sm:text-[13px]">
            أسعار العقود الأبعد زمنياً أعلى من
            أسعار العقود الأقرب في هذا المثال.
          </div>
        </div>

        {/* Backwardation */}

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div
            dir="ltr"
            className="text-center text-[17px] font-black text-red-600 sm:text-xl"
          >
            Backwardation
          </div>

          <div className="mb-3 text-center text-[12px] font-bold text-[#102747] sm:text-sm">
            منحنى العقود الهابط
          </div>

          <svg
            viewBox="0 0 320 235"
            role="img"
            aria-label="منحنى هابط لأسعار العقود الآجلة"
            className="!m-0 block h-auto w-full"
            style={{ direction: "ltr" }}
          >
            {lines.map((y) => (
              <line
                key={y}
                x1="25"
                x2="300"
                y1={y}
                y2={y}
                stroke="#dce4ee"
              />
            ))}

            <polyline
              points="50,55 115,110 195,150 275,175"
              fill="none"
              stroke="#dc2626"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {[
              [50, 55],
              [115, 110],
              [195, 150],
              [275, 175],
            ].map(([x, y], index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="5"
                fill="white"
                stroke="#dc2626"
                strokeWidth="3"
              />
            ))}

            <text
              x="50"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M1
            </text>

            <text
              x="115"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M2
            </text>

            <text
              x="195"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M3
            </text>

            <text
              x="275"
              y="215"
              textAnchor="middle"
              fill="#64748b"
              fontSize="11"
            >
              M4
            </text>
          </svg>

          <div className="rounded-lg bg-red-50 p-3 text-[12px] leading-6 text-slate-700 sm:text-[13px]">
            أسعار العقود الأقرب زمنياً أعلى من
            أسعار العقود الأبعد في هذا المثال.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET MONITORING WORKFLOW
========================================================= */

function MarketMonitoringWorkflow() {
  const steps = [
    {
      title: "متابعة مستوى VIX الحالي",
      description:
        "مقارنة القراءة مع مستويات المؤشر خلال الفترات السابقة.",
    },
    {
      title: "دراسة حركة الأسهم",
      description:
        "متابعة تزامن تغير التقلبات مع حركة S&P 500 والمؤشرات الأمريكية.",
    },
    {
      title: "تحديد سبب تغير التقلب",
      description:
        "مراجعة الأخبار الاقتصادية والفائدة وأرباح الشركات.",
    },
    {
      title: "متابعة الأسواق الأخرى",
      description:
        "دراسة الدولار والذهب وعوائد السندات لفهم طبيعة المخاطر.",
    },
    {
      title: "تحليل ظروف التنفيذ",
      description:
        "فهم اتساع السبريد والانزلاق السعري والفجوات المحتملة.",
    },
    {
      title: "تمييز التقلب عن الاتجاه",
      description:
        "عدم اعتبار تغير VIX إشارة مستقلة تحدد اتجاه الأسعار.",
    },
  ];

  return (
    <Panel
      title="كيفية تحليل الأسواق باستخدام مؤشر الخوف"
      icon={<Activity size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2 sm:gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[13px] font-black text-[#176ac8] sm:h-10 sm:w-10">
              {index + 1}
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {step.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      mistake: "ارتفاع VIX إلى 30 يعني هبوط الأسهم بنسبة 30%.",

      correction:
        "القراءة تمثل التقلب السنوي الضمني، وليس توقع نسبة هبوط محددة.",
    },
    {
      mistake: "ارتفاع مؤشر الخوف يعني البيع دائماً.",

      correction:
        "قد ترتفع توقعات التقلب سواء تحركت الأسهم صعوداً أو هبوطاً.",
    },
    {
      mistake: "انخفاض VIX يعني عدم وجود مخاطر.",

      correction:
        "تعكس القراءة المنخفضة ظروف التسعير الحالية ولا تمنع حدوث صدمات مفاجئة.",
    },
    {
      mistake: "الذهب يرتفع دائماً عند ارتفاع VIX.",

      correction:
        "تختلف استجابة الذهب وفق الدولار والعوائد الحقيقية والطلب على السيولة.",
    },
    {
      mistake: "العقود الآجلة لمؤشر VIX تتحرك مثل المؤشر الفوري.",

      correction:
        "تختلف أسعار الأدوات المرتبطة بالمؤشر وفق آجال الاستحقاق وشروط التسعير.",
    },
    {
      mistake: "ارتفاع VIX يؤكد قرب الوصول إلى قاع السوق.",

      correction:
        "يمكن أن تستمر التقلبات المرتفعة والضغوط البيعية لفترات طويلة.",
    },
  ];

  return (
    <Panel
      title="مفاهيم خاطئة حول مؤشر الخوف"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.mistake}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex items-start gap-2 border-b border-red-100 bg-red-50 p-3">
              <AlertTriangle
                size={17}
                className="mt-0.5 shrink-0 text-red-600"
              />

              <div className="text-[12px] font-bold leading-6 text-red-700 sm:text-[14px]">
                {item.mistake}
              </div>
            </div>

            <div className="flex items-start gap-2 p-3">
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.correction}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "كيفية تداول مؤشر S&P 500",
      description:
        "تعرف على مؤشر الأسهم الأمريكية ورموزه وتكاليف تداوله.",
      href: LINKS.sp500,
      icon: <BarChart3 size={21} />,
    },
    {
      title: "كيفية تداول مؤشر داو جونز",
      description:
        "دليل مؤشر US30 والعوامل المؤثرة في تحركاته.",
      href: LINKS.us30,
      icon: <TrendingUp size={21} />,
    },
    {
      title: "كيفية تداول مؤشر ناسداك 100",
      description:
        "فهم مؤشر الشركات الكبرى المدرجة في ناسداك.",
      href: LINKS.nasdaq,
      icon: <Activity size={21} />,
    },
    {
      title: "مؤشر الدولار الأمريكي DXY",
      description:
        "دراسة قوة الدولار الأمريكي وعلاقته بالأسواق المالية.",
      href: LINKS.dxy,
      icon: <Globe2 size={21} />,
    },
    {
      title: "التحليل الأساسي في الأسواق المالية",
      description:
        "فهم المؤشرات الاقتصادية والسياسة النقدية والأخبار.",
      href: LINKS.fundamentalAnalysis,
      icon: <Landmark size={21} />,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      description:
        "تعرف على مفاهيم المخاطر والتعرض المالي في التداول.",
      href: LINKS.riskManagement,
      icon: <ShieldCheck size={21} />,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بمؤشر الخوف والأسواق المالية"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.href}
            href={article.href}
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:shadow-sm sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              {article.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {article.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                {article.description}
              </div>
            </div>

            <ArrowLeft
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL DATA SOURCES
========================================================= */

function OfficialSources() {
  const sources = [
    {
      name: "Cboe Global Markets",

      title: "منهجية ومعلومات مؤشر VIX",

      description:
        "المصدر الرسمي للتعريف بالمؤشر وخصائص المنتجات المالية المرتبطة به.",

      href: SOURCES.cboe,
    },
    {
      name: "Federal Reserve Bank of St. Louis",

      title: "البيانات التاريخية لمؤشر VIX",

      description:
        "سلسلة بيانات VIXCLS التاريخية وإغلاقات المؤشر اليومية عبر منصة FRED.",

      href: SOURCES.fred,
    },
  ];

  return (
    <Panel
      title="المصادر الرسمية للمقالة"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {sources.map((source) => (
          <a
            key={source.name}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline hover:border-blue-300 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div
                dir="ltr"
                className="min-w-0 flex-1 text-right text-[13px] font-black text-[#102747] sm:text-[15px]"
              >
                {source.name}
              </div>

              <ExternalLink
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </div>

            <div className="mt-2 text-[13px] font-bold text-[#176ac8]">
              {source.title}
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
              {source.description}
            </div>
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function VixArabicArticlePage() {
  const broker = await getFeaturedBroker();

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
      breadcrumbTitle={ARTICLE.shortTitle}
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

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(FAQ_SCHEMA).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            يعد{" "}
            <Strong>
              مؤشر الخوف VIX
            </Strong>{" "}
            أحد أشهر المقاييس المستخدمة في الأسواق
            المالية لمتابعة توقعات المستثمرين بشأن
            التقلبات المستقبلية في سوق الأسهم
            الأمريكية، ويعرف أيضاً باسم مؤشر
            التقلبات أو مقياس الخوف في وول ستريت.
          </Paragraph>

          <Paragraph>
            وتزداد أهمية المؤشر خلال الأزمات
            الاقتصادية وموجات البيع الحادة في
            البورصات، عندما تتغير توقعات المستثمرين
            بشأن حجم التحركات السعرية المحتملة،
            وترتفع الحاجة إلى الحماية من المخاطر.
          </Paragraph>

          <Paragraph>
            فعندما يهبط مؤشر S&P 500 بصورة حادة،
            غالباً ما يرتفع مؤشر VIX نتيجة تزايد
            توقعات التقلب. إلا أن هذه العلاقة ليست
            ثابتة، إذ يمكن أن ترتفع الأسهم ومؤشر
            الخوف في الوقت نفسه.
          </Paragraph>

          <Paragraph>
            في هذا التقرير من بروكر العرب، نتعرف
            على ماهية مؤشر الخوف VIX، وكيفية
            احتسابه وقراءة مستوياته، وعلاقته
            بالمؤشرات الأمريكية والذهب والدولار،
            بالإضافة إلى دوره خلال الأزمات المالية
            والاقتصادية.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-vix"
        eyebrow="مؤشرات الأسواق المالية"
        title="ما هو مؤشر الخوف VIX؟"
      >
        <Paragraph>
          مؤشر VIX هو مقياس مالي تصدره شركة
          Cboe Global Markets لقياس التقلبات
          الضمنية المتوقعة في مؤشر S&P 500 خلال
          الثلاثين يوماً المقبلة، بناءً على
          الأسعار المتداولة لعقود الخيارات
          المرتبطة بالمؤشر.
        </Paragraph>

        <Paragraph>
          ويعرف رسمياً باسم{" "}
          <Strong>
            Cboe Volatility Index
          </Strong>
          ، أي مؤشر التقلبات، بينما اشتهر في
          وسائل الإعلام المالية بين المستثمرين
          باسم مؤشر الخوف أو Fear Index.
        </Paragraph>

        <Paragraph>
          ويختلف VIX عن مؤشرات الأسهم التقليدية،
          إذ يقيس مؤشر S&P 500 أداء مجموعة واسعة
          من الشركات الأمريكية الكبرى، بينما
          يقيس VIX مقدار التقلبات التي يتوقعها
          سوق الخيارات لحركة ذلك المؤشر.
        </Paragraph>

        <SubHeading>
          متى تم إنشاء مؤشر الخوف؟
        </SubHeading>

        <Paragraph>
          قدمت Cboe مؤشر VIX عام 1993، وكان
          يعتمد في منهجيته الأصلية على خيارات
          مؤشر S&P 100. وفي عام 2003 تم تطوير
          المنهجية لتستند إلى مجموعة أوسع من
          خيارات مؤشر S&P 500.
        </Paragraph>

        <Paragraph>
          وقد أصبح المؤشر منذ ذلك الحين أحد
          المقاييس المرجعية المهمة في متابعة
          توقعات التقلب وإدارة المخاطر، وتطورت
          حوله أسواق للعقود الآجلة وعقود
          الخيارات ومنتجات مالية أخرى.
        </Paragraph>

        <SubHeading>
          لماذا يسمى VIX بمؤشر الخوف؟
        </SubHeading>

        <Paragraph>
          ترجع هذه التسمية إلى السلوك التاريخي
          للمؤشر خلال موجات الهبوط في سوق الأسهم.
          فعندما تتزايد حالة عدم اليقين، قد يرتفع
          الطلب على عقود الخيارات المستخدمة
          للحماية من المخاطر، وترتفع أسعار
          الخيارات والتقلبات الضمنية.
        </Paragraph>

        <Paragraph>
          وبذلك تصبح قراءة VIX أعلى، وهو ما
          يرتبط غالباً بفترات القلق في الأسواق.
          لكن المؤشر لا يقيس الحالة النفسية
          للمستثمرين بصورة مباشرة، وإنما يستخلص
          توقعات التقلب من أسعار أدوات مالية
          متداولة فعلياً.
        </Paragraph>

        <Note
          title="مؤشر الخوف لا يتنبأ باتجاه السوق"
        >
          تعني القراءة المرتفعة لمؤشر VIX أن
          أسعار الخيارات تعكس توقعات بتقلبات
          أكبر نسبياً، سواء كانت هذه التحركات
          المستقبلية صعودية أم هبوطية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="vix-calculation"
        eyebrow="منهجية احتساب المؤشر"
        title="كيف يتم احتساب مؤشر VIX؟"
      >
        <Paragraph>
          تعتمد منهجية احتساب VIX على أسعار
          مجموعة من عقود خيارات الشراء Call
          Options وخيارات البيع Put Options
          على مؤشر S&P 500، وعند مستويات مختلفة
          من أسعار التنفيذ.
        </Paragraph>

        <Paragraph>
          وتستخلص المنهجية تقديراً للتباين
          المتوقع من أسعار هذه الخيارات.
          وتستخدم عقوداً ذات آجال استحقاق محددة
          للوصول إلى فترة ثابتة مقدارها 30
          يوماً، ثم تعبر عن مستوى التقلب
          المتوقع على أساس سنوي.
        </Paragraph>

        <CalculationProcess />

        <SubHeading>
          ما المقصود بالتقلب الضمني Implied Volatility؟
        </SubHeading>

        <Paragraph>
          يمثل التقلب الضمني مقدار التقلب الذي
          تعكسه أسعار الخيارات في السوق، وهو
          يختلف عن التقلب التاريخي الذي يتم
          احتسابه من التحركات الفعلية للأسعار
          خلال فترات سابقة.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، قد ترتفع أسعار
          الخيارات قبل اجتماع مهم للبنك
          الاحتياطي الفيدرالي، حتى لو كانت
          التحركات الفعلية للأسهم خلال الأيام
          السابقة محدودة. ويعكس ذلك ارتفاع
          توقعات التقلب المرتبط بالحدث المرتقب.
        </Paragraph>

        <SubHeading>
          ماذا تعني قراءة VIX عند مستوى 20؟
        </SubHeading>

        <Paragraph>
          عندما يبلغ مؤشر VIX مستوى 20، فإن
          ذلك يعبر عن تقلب سنوي ضمني قدره 20%
          تقريباً، مستخلص من تسعير تقلبات
          الثلاثين يوماً المقبلة.
        </Paragraph>

        <Paragraph>
          ويمكن تقدير مقدار التقلب خلال 30
          يوماً باستخدام قاعدة الجذر التربيعي
          للزمن، ليكون الناتج في هذه الحالة
          نحو 5.73%.
        </Paragraph>

        <Paragraph>
          فإذا افترضنا أن مؤشر S&P 500 يتداول
          عند 6,000 نقطة، فإن النطاق التقديري
          لانحراف معياري واحد حول السعر الحالي
          سيكون بين نحو 5,656 و6,344 نقطة،
          وفق هذا الافتراض المبسط.
        </Paragraph>

        <VolatilityExample />

        <Note title="حدود تحويل قراءة VIX إلى نطاق سعري">
          تعتمد هذه الأمثلة على افتراضات
          مبسطة بشأن الزمن والتقلب، ولا تأخذ
          جميع خصائص التوزيع الفعلي للعوائد
          في الاعتبار. وقد تتحرك الأسعار
          خارج النطاق التقديري بصورة كبيرة،
          خصوصاً خلال الأحداث المفاجئة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="vix-levels"
        eyebrow="تفسير مؤشرات التقلب"
        title="كيفية قراءة مستويات مؤشر الخوف VIX"
      >
        <Paragraph>
          يستطيع المستثمرون متابعة مستوى VIX
          لمعرفة ما إذا كانت توقعات التقلب
          منخفضة أو مرتفعة مقارنة بالفترات
          السابقة. لكن القراءة لا تعرف بصورة
          صحيحة دون مراعاة ظروف السوق والأحداث
          الاقتصادية المرتقبة.
        </Paragraph>

        <VixLevelsGauge />

        <SubHeading>
          ماذا يعني انخفاض مؤشر VIX عن 15؟
        </SubHeading>

        <Paragraph>
          تشير القراءات المنخفضة عادة إلى
          توقعات محدودة نسبياً للتقلبات في
          سوق الأسهم الأمريكية. وقد تظهر أثناء
          الاتجاهات الصاعدة المستقرة أو فترات
          الحركة العرضية الهادئة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا تعني هذه القراءة أن
          السوق أصبح خالياً من المخاطر، إذ قد
          تتغير توقعات التقلب بسرعة عند ظهور
          أحداث غير متوقعة.
        </Paragraph>

        <SubHeading>
          ماذا يعني ارتفاع مؤشر الخوف فوق 20؟
        </SubHeading>

        <Paragraph>
          قد يشير تجاوز مستوى 20 إلى ارتفاع
          نسبي في توقعات التقلب وعدم اليقين.
          ومن الممكن أن يحدث ذلك قبل صدور
          بيانات اقتصادية مهمة أو عند تغير
          توقعات أسعار الفائدة أو أرباح الشركات.
        </Paragraph>

        <SubHeading>
          ماذا يعني ارتفاع VIX فوق 30 أو 40؟
        </SubHeading>

        <Paragraph>
          ترتبط هذه المستويات في كثير من
          الحالات بفترات اضطراب الأسواق،
          وقد تعكس توقعات بتحركات سعرية
          كبيرة نسبياً وزيادة في تكلفة
          الحماية باستخدام الخيارات.
        </Paragraph>

        <Paragraph>
          ومن المهم مقارنة القراءة الحالية
          بالقراءات السابقة، فارتفاع VIX من
          12 إلى 20 يمكن أن يعكس تغيراً ملحوظاً
          في توقعات المستثمرين، رغم أن مستوى
          20 لا يمثل بالضرورة أزمة مالية.
        </Paragraph>

        <Note title="المستوى والتغير النسبي">
          لا يقتصر تحليل VIX على معرفة رقمه
          الحالي؛ إذ توفر سرعة ارتفاع المؤشر
          أو انخفاضه معلومات إضافية حول
          تغير توقعات التقلب في الأسواق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="vix-stock-market"
        eyebrow="الأسهم الأمريكية"
        title="علاقة مؤشر الخوف VIX بأسواق الأسهم"
      >
        <Paragraph>
          تتمثل إحدى أهم خصائص مؤشر الخوف في
          علاقته التاريخية العكسية مع أسعار
          الأسهم الأمريكية، ولا سيما مؤشر
          S&P 500 الذي يعتمد عليه المؤشر
          في احتساب التقلبات.
        </Paragraph>

        <StockMarketRelationshipChart />

        <SubHeading>
          العلاقة بين VIX ومؤشر S&P 500
        </SubHeading>

        <Paragraph>
          أثناء موجات البيع الواسعة في
          البورصة الأمريكية، قد يتزايد
          الطلب على خيارات البيع التي
          تستخدم للحماية من انخفاض الأسهم.
          ويمكن أن ترتفع التقلبات الضمنية
          نتيجة تغير أسعار الخيارات.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يتراجع VIX حين
          تتحسن الظروف الاقتصادية أو
          تتراجع المخاوف المتعلقة بالشركات
          والسيولة والسياسة النقدية.
        </Paragraph>

        <Paragraph>
          يمكنك التعرف بصورة أوسع على
          طبيعة المؤشر المرجعي من خلال{" "}
          <ArticleLink href={LINKS.sp500}>
            دليل مؤشر S&P 500
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          العلاقة بين VIX ومؤشر ناسداك
        </SubHeading>

        <Paragraph>
          يتمتع مؤشر ناسداك 100 بتعرض
          ملحوظ لأسهم التكنولوجيا وشركات
          النمو، التي يمكن أن تتأثر بتغير
          أسعار الفائدة وتوقعات الأرباح
          وتقييمات الأسواق.
        </Paragraph>

        <Paragraph>
          وعندما ترتفع توقعات التقلب في
          سوق الأسهم الأمريكية، قد تشهد
          أسهم التكنولوجيا بدورها تحركات
          سعرية كبيرة. ومع ذلك، فإن VIX لا
          يقيس تقلبات ناسداك مباشرة، إذ
          توجد مقاييس أخرى ترتبط بخيارات
          ناسداك 100 بصورة أكثر تحديداً.
        </Paragraph>

        <Paragraph>
          اقرأ أيضاً{" "}
          <ArticleLink href={LINKS.nasdaq}>
            كيفية تداول مؤشر ناسداك 100
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          العلاقة بين مؤشر الخوف وداو جونز
        </SubHeading>

        <Paragraph>
          يتأثر مؤشر داو جونز الصناعي
          بتوقعات النمو وأرباح الشركات
          وأسعار الفائدة والظروف الاقتصادية
          العامة، وقد يتراجع بالتزامن مع
          ارتفاع VIX أثناء موجات العزوف
          عن المخاطرة.
        </Paragraph>

        <Paragraph>
          لكن اختلاف مكونات المؤشرات
          الأمريكية وطرق احتسابها يجعل
          استجابتها للأحداث الاقتصادية
          متفاوتة في بعض الحالات.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على{" "}
          <ArticleLink href={LINKS.us30}>
            دليل مؤشر داو جونز US30
          </ArticleLink>{" "}
          لفهم خصائصه والعوامل المحركة
          لأدائه.
        </Paragraph>

        <SubHeading>
          هل يمكن أن ترتفع الأسهم ومؤشر الخوف معاً؟
        </SubHeading>

        <Paragraph>
          نعم، فقد ترتفع الأسهم في الوقت
          الذي تزداد فيه توقعات المستثمرين
          بشأن حجم التحركات المستقبلية.
          ويمكن أن يحدث ذلك بسبب ارتفاع
          أسعار الخيارات أو قرب صدور
          بيانات اقتصادية مهمة.
        </Paragraph>

        <MarketScenarios />

        <Note title="العلاقة العكسية ليست قاعدة ثابتة">
          لا يوجد معامل ارتباط ثابت بين
          مؤشر VIX وأسواق الأسهم لجميع
          الفترات. وتتغير العلاقة وفق
          طبيعة الأحداث الاقتصادية وحالة
          السيولة وتسعير عقود الخيارات.
        </Note>
      </ArticleSection>

      {/* =====================================================
          EQUITI BROKER CARD
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="vix-history"
        eyebrow="التاريخ الاقتصادي"
        title="مؤشر الخوف VIX خلال الأزمات المالية العالمية"
      >
        <Paragraph>
          توضح البيانات التاريخية لمؤشر VIX
          مدى سرعة تغير توقعات التقلب خلال
          فترات الضغوط الاقتصادية والمالية.
          وقد سجل المؤشر مستويات استثنائية
          أثناء الأزمة المالية العالمية
          عام 2008 وجائحة كورونا عام 2020.
        </Paragraph>

        <HistoricalVixChart />

        <SubHeading>
          مؤشر الخوف خلال الأزمة المالية عام 2008
        </SubHeading>

        <Paragraph>
          شهدت الأسواق العالمية اضطرابات
          واسعة خلال الأزمة المالية، نتيجة
          المخاوف المرتبطة بأسواق الائتمان
          واستقرار المؤسسات المصرفية
          والنشاط الاقتصادي.
        </Paragraph>

        <Paragraph>
          وفي ظل تراجع الثقة وارتفاع
          التوقعات بشأن التقلبات المستقبلية،
          سجل مؤشر VIX قراءة إغلاق بلغت
          80.86 نقطة في 20 نوفمبر 2008،
          وفق البيانات التاريخية المنشورة
          على منصة FRED.
        </Paragraph>

        <SubHeading>
          مؤشر الخوف خلال جائحة كورونا عام 2020
        </SubHeading>

        <Paragraph>
          شكلت الجائحة صدمة غير متوقعة
          للاقتصاد العالمي، وترافقت مع
          مخاوف بشأن أرباح الشركات
          والإغلاقات والسيولة ومستقبل
          النشاط الاقتصادي.
        </Paragraph>

        <Paragraph>
          وارتفع مؤشر VIX إلى مستوى
          إغلاق يومي بلغ 82.69 نقطة في
          16 مارس 2020، ما يعكس حجم
          الاضطراب الذي كانت تسعره
          أسواق الخيارات خلال تلك الفترة.
        </Paragraph>

        <SubHeading>
          هل ارتفاع VIX يعني أن السوق وصل إلى القاع؟
        </SubHeading>

        <Paragraph>
          رغم أن بعض القيعان التاريخية
          للأسهم ظهرت خلال فترات ارتفاع
          التقلبات، فإن VIX لا يحدد توقيت
          انتهاء موجة الهبوط أو الوصول
          إلى أدنى سعر بصورة مؤكدة.
        </Paragraph>

        <Paragraph>
          ويمكن أن يستمر المؤشر فوق
          مستوياته الاعتيادية لأسابيع
          أو أشهر عندما تكون حالة عدم
          اليقين ممتدة، كما قد يتراجع
          قبل تعافي أسعار الأسهم بالكامل.
        </Paragraph>

        <Paragraph>
          وهذا ما يميز تحليل التقلبات
          عن محاولة توقع نقاط الانعكاس
          السعرية باستخدام أدوات{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            التحليل الفني
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="vix-drivers"
        eyebrow="العوامل الاقتصادية"
        title="ما العوامل التي تؤدي إلى ارتفاع مؤشر الخوف VIX؟"
      >
        <Paragraph>
          يرتبط تغير مؤشر VIX بتغير
          توقعات المستثمرين لحجم الحركة
          السعرية المستقبلية، وتتأثر
          هذه التوقعات بعدة عوامل
          اقتصادية ومالية وسياسية.
        </Paragraph>

        <EconomicDrivers />

        <SubHeading>
          قرارات الفيدرالي وأسعار الفائدة
        </SubHeading>

        <Paragraph>
          تؤثر السياسة النقدية الأمريكية
          في تقييمات الأسهم وتكلفة
          الاقتراض وتوقعات النمو والأرباح.
          وقد يرتفع VIX قبل اجتماعات
          الفيدرالي عندما تختلف توقعات
          المستثمرين بشأن القرار المرتقب.
        </Paragraph>

        <Paragraph>
          وتستطيع الأسواق استيعاب قرار
          رفع الفائدة أو خفضها دون
          اضطراب كبير إذا كان متوقعاً
          بدرجة واسعة. بينما قد يؤدي
          القرار المفاجئ أو تغير التوجيهات
          المستقبلية إلى زيادة التقلب.
        </Paragraph>

        <Paragraph>
          يمكن متابعة القرارات والتطورات
          المتعلقة بالسياسة النقدية من
          خلال صفحة{" "}
          <ArticleLink href={LINKS.fed}>
            أسعار الفائدة الأمريكية
          </ArticleLink>{" "}
          وصفحة{" "}
          <ArticleLink href={LINKS.interestRates}>
            أسعار الفائدة العالمية
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          بيانات التضخم والوظائف الأمريكية
        </SubHeading>

        <Paragraph>
          تؤثر بيانات التضخم مثل CPI
          وتقارير الوظائف غير الزراعية
          NFP في توقعات المستثمرين بشأن
          أوضاع الاقتصاد والسياسة النقدية.
        </Paragraph>

        <Paragraph>
          ولا يتوقف تأثير هذه البيانات
          على الرقم المعلن فقط، وإنما
          على الفرق بين القراءة الفعلية
          وتوقعات الأسواق، وما يعنيه هذا
          الفرق بالنسبة إلى الفائدة
          والأرباح والنمو الاقتصادي.
        </Paragraph>

        <SubHeading>
          المخاطر الجيوسياسية والركود الاقتصادي
        </SubHeading>

        <Paragraph>
          يمكن للأحداث التي تؤثر في
          التجارة العالمية أو إمدادات
          الطاقة أو استقرار النظام
          المالي أن تزيد حالة عدم
          اليقين وتؤدي إلى ارتفاع
          أسعار الخيارات والتقلبات.
        </Paragraph>

        <Paragraph>
          وقد تختلف استجابة VIX وفق
          مدى تأثير الحدث في الاقتصاد
          الأمريكي والشركات المدرجة
          في مؤشر S&P 500، وليس وفق
          أهمية الحدث الإعلامية فقط.
        </Paragraph>

        <SubHeading>
          أهمية متابعة التقويم الاقتصادي
        </SubHeading>

        <Paragraph>
          تساعد معرفة مواعيد البيانات
          والأحداث الاقتصادية على
          تفسير ارتفاع أو انخفاض
          توقعات التقلب قبل الأخبار
          وبعدها.
        </Paragraph>

        <div className="my-5 flex flex-col gap-3 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[#e1b95c]">
              <CalendarDays size={22} />
            </div>

            <div>
              <div className="text-[15px] font-black text-[#102747] sm:text-[17px]">
                التقويم الاقتصادي
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                تابع بيانات التضخم والوظائف
                وقرارات الفائدة ومواعيد
                الأخبار المؤثرة في الأسواق.
              </div>
            </div>
          </div>

          <Link
            href={LINKS.calendar}
            className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 !text-[13px] font-bold !text-white !no-underline hover:bg-[#125ba9]"
          >
            عرض التقويم الاقتصادي

            <ArrowLeft size={15} />
          </Link>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="vix-other-assets"
        eyebrow="العلاقات بين الأسواق"
        title="علاقة مؤشر الخوف بالذهب والدولار والأصول المالية الأخرى"
      >
        <Paragraph>
          لا يقتصر الاهتمام بمؤشر VIX
          على المستثمرين في الأسهم
          الأمريكية، إذ يستخدم أيضاً
          ضمن دراسة العلاقات بين
          الأسواق Intermarket Analysis،
          وفهم تغير شهية المخاطرة
          والطلب على السيولة والملاذات
          الآمنة.
        </Paragraph>

        <AssetRelationshipTable />

        <SubHeading>
          العلاقة بين مؤشر الخوف والذهب
        </SubHeading>

        <Paragraph>
          يعتبر الذهب أحد الأصول التي
          قد يلجأ إليها المستثمرون
          خلال فترات عدم اليقين
          الاقتصادي والمالي، ولذلك
          يمكن أن يتزامن ارتفاع VIX
          مع زيادة الطلب على الذهب.
        </Paragraph>

        <Paragraph>
          إلا أن العلاقة بين الذهب
          ومؤشر الخوف تتأثر بعوامل
          أخرى، من أهمها قوة الدولار
          الأمريكي والعوائد الحقيقية
          للسندات وتوقعات السياسة
          النقدية.
        </Paragraph>

        <Paragraph>
          ففي بعض الأزمات المالية، قد
          يبيع المستثمرون جزءاً من
          حيازاتهم من الذهب لتوفير
          السيولة أو تغطية الالتزامات
          المالية، ما يؤدي إلى هبوط
          الذهب رغم ارتفاع VIX.
        </Paragraph>

        <Paragraph>
          ويمكن دراسة هذا الجانب بصورة
          أوسع من خلال مقالتي{" "}
          <ArticleLink href={LINKS.bondYields}>
            تأثير عوائد السندات الأمريكية على الذهب
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.fedGold}>
            تأثير قرارات الفيدرالي على الذهب
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          العلاقة بين مؤشر الخوف والدولار الأمريكي
        </SubHeading>

        <Paragraph>
          قد يستفيد الدولار الأمريكي
          خلال فترات الاضطراب العالمي
          من الطلب على السيولة والأصول
          المقومة بالدولار، خصوصاً
          عندما يتراجع استعداد
          المستثمرين لتحمل المخاطر.
        </Paragraph>

        <Paragraph>
          لكن الدولار قد يتعرض أيضاً
          لضغوط إذا كانت طبيعة الأزمة
          مرتبطة مباشرة بالاقتصاد
          الأمريكي، أو إذا أدت إلى
          تغير توقعات الفائدة بصورة
          كبيرة.
        </Paragraph>

        <Paragraph>
          ولذلك تساعد متابعة{" "}
          <ArticleLink href={LINKS.dxy}>
            مؤشر الدولار الأمريكي DXY
          </ArticleLink>{" "}
          بالتزامن مع VIX على فهم
          طبيعة التحركات بين الأسهم
          والعملات والأصول الأخرى.
        </Paragraph>

        <SubHeading>
          مؤشر الخوف والين الياباني
        </SubHeading>

        <Paragraph>
          يستخدم الين الياباني أحياناً
          في عمليات الكاري تريد Carry
          Trade، التي تتضمن الاقتراض
          بعملة منخفضة التكلفة نسبياً
          لتمويل الاستثمار في أصول
          أو عملات أخرى.
        </Paragraph>

        <Paragraph>
          وعندما تزداد حالة العزوف عن
          المخاطرة، قد يتم إغلاق بعض
          هذه المراكز، مما يزيد الطلب
          على الين. لكن هذه العلاقة
          تتأثر كذلك بفروق الفائدة
          وقرارات بنك اليابان.
        </Paragraph>

        <SubHeading>
          العلاقة بين VIX والسندات الأمريكية
        </SubHeading>

        <Paragraph>
          يمكن أن يؤدي ارتفاع المخاوف
          بشأن سوق الأسهم إلى زيادة
          الطلب على سندات الخزانة
          الأمريكية، فترتفع أسعار
          السندات وتنخفض عوائدها،
          إذا بقيت العوامل الأخرى
          مستقرة.
        </Paragraph>

        <Paragraph>
          أما عندما يكون مصدر الاضطراب
          هو التضخم أو ارتفاع مخاطر
          أسعار الفائدة، فقد تتعرض
          الأسهم والسندات للضغوط في
          الوقت نفسه.
        </Paragraph>

        <SubHeading>
          العلاقة بين مؤشر الخوف والبيتكوين والنفط
        </SubHeading>

        <Paragraph>
          تتأثر العملات المشفرة بتغير
          السيولة وشهية المخاطرة،
          ولذلك قد تتزامن فترات
          ارتفاع VIX مع زيادة
          تقلباتها أو تعرضها لضغوط
          بيعية.
        </Paragraph>

        <Paragraph>
          أما النفط، فيعتمد تأثير
          الأزمات عليه بدرجة كبيرة
          على ما إذا كان مصدر الأزمة
          ضعف الطلب الاقتصادي العالمي
          أو مخاطر تتعلق بإمدادات
          الطاقة. وقد يؤدي كل منهما
          إلى استجابة سعرية مختلفة.
        </Paragraph>

        <Note title="الأصول المالية لا تتحرك وفق علاقة واحدة">
          تساعد العلاقات بين الأسواق
          على بناء صورة اقتصادية أوسع،
          لكنها تتغير بحسب مصدر الأزمة
          والظروف النقدية والسيولة.
          ولا يمثل ارتفاع VIX وحده
          توقعاً مؤكداً لحركة الذهب
          أو العملات أو السلع.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="vix-fear-greed"
        eyebrow="معنويات المستثمرين"
        title="الفرق بين مؤشر الخوف VIX ومؤشر الخوف والطمع"
      >
        <Paragraph>
          يخلط بعض المتداولين بين مؤشر
          VIX ومؤشر الخوف والطمع
          Fear and Greed Index بسبب
          ارتباط كليهما بمفهوم معنويات
          المستثمرين وحالة السوق.
        </Paragraph>

        <Paragraph>
          لكن VIX يعتمد على أسعار
          خيارات S&P 500 لقياس التقلبات
          الضمنية، بينما يعتمد مؤشر
          الخوف والطمع الخاص بالأسهم
          على مجموعة من المقاييس التي
          تعكس جوانب مختلفة من سلوك
          السوق.
        </Paragraph>

        <FearGreedComparison />

        <Paragraph>
          فعندما يرتفع VIX، فإن ذلك
          يشير إلى زيادة توقعات التقلب،
          في حين تشير القراءة المرتفعة
          لمؤشر الخوف والطمع إلى اتجاه
          المعنويات نحو الطمع وفق
          منهجيته.
        </Paragraph>

        <Paragraph>
          وقد تتوفر كذلك مؤشرات خوف
          وطمع خاصة بأسواق العملات
          المشفرة تختلف في منهجيتها عن
          المؤشر المستخدم لقياس
          معنويات سوق الأسهم الأمريكية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="vix-vs-atr"
        eyebrow="مقاييس التقلب"
        title="ما الفرق بين مؤشر VIX ومؤشر ATR؟"
      >
        <Paragraph>
          رغم أن مؤشر VIX ومؤشر متوسط
          المدى الحقيقي ATR يرتبطان
          بدراسة التقلبات، فإن لكل
          منهما منهجية مختلفة ونطاق
          استخدام مختلفاً.
        </Paragraph>

        <Paragraph>
          يعتمد ATR على النطاقات السعرية
          التاريخية للأصل المالي، ويمكن
          تطبيقه على أصول وأطر زمنية
          مختلفة. بينما يعتمد VIX على
          أسعار الخيارات لاستخلاص
          توقعات التقلب لمؤشر S&P 500.
        </Paragraph>

        <AtrComparison />

        <Paragraph>
          فعلى سبيل المثال، يمكن أن
          يرتفع VIX بسبب توقعات السوق
          بشأن حدث اقتصادي مستقبلي،
          قبل أن تظهر تحركات سعرية
          كبيرة تؤدي إلى ارتفاع ATR
          على الرسم البياني.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يبقى ATR
          مرتفعاً بسبب التقلبات التي
          حدثت فعلياً خلال الفترة
          السابقة، حتى بعد أن تتراجع
          توقعات التقلب المستقبلي.
        </Paragraph>

        <Paragraph>
          اقرأ المقالة المتخصصة حول{" "}
          <ArticleLink href={LINKS.atr}>
            شرح مؤشر ATR في التداول
          </ArticleLink>{" "}
          لفهم طريقة احتسابه
          واستخداماته بصورة تفصيلية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="vix-market-analysis"
        eyebrow="تحليل الأسواق المالية"
        title="كيف يستخدم المستثمرون مؤشر الخوف في تحليل الأسواق؟"
      >
        <Paragraph>
          يمثل مؤشر VIX أحد العناصر
          التي يمكن دمجها ضمن التحليل
          الشامل للأسواق المالية،
          ولا يقتصر دوره على متابعة
          هبوط الأسهم أو ارتفاعها.
        </Paragraph>

        <MarketMonitoringWorkflow />

        <SubHeading>
          دراسة شهية المخاطرة في الأسواق
        </SubHeading>

        <Paragraph>
          يشير مصطلح Risk-On إلى
          ظروف ترتفع فيها شهية
          المستثمرين لتحمل المخاطر،
          بينما يستخدم مصطلح Risk-Off
          لوصف ظروف تتزايد فيها
          الرغبة في تقليل التعرض
          للمخاطر أو الاحتفاظ بالسيولة.
        </Paragraph>

        <Paragraph>
          ويساعد الجمع بين قراءة VIX
          وحركة المؤشرات وأسواق العملات
          والسندات على تقييم ما إذا
          كانت ظروف السوق تتجه نحو
          زيادة المخاطرة أو تراجعها.
        </Paragraph>

        <SubHeading>
          فهم أثر التقلبات في تكاليف التداول
        </SubHeading>

        <Paragraph>
          قد تؤدي ظروف التقلب السريع
          وانخفاض السيولة إلى اتساع
          الفروق بين أسعار الشراء
          والبيع، وزيادة احتمالات
          اختلاف أسعار التنفيذ عن
          الأسعار المطلوبة.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على هذه
          المخاطر من خلال مقالتي{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد الثابت والمتغير
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري في التداول
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          العلاقة بين VIX وإدارة المخاطر
        </SubHeading>

        <Paragraph>
          تؤثر زيادة التقلبات في
          مقدار الحركة السعرية المحتملة
          وفي طبيعة تعرض المراكز
          المالية للمخاطر، خصوصاً
          عند استخدام الرافعة المالية
          أو عند وجود مراكز مفتوحة
          أثناء أحداث اقتصادية مهمة.
        </Paragraph>

        <Paragraph>
          وقد تكون الفجوات السعرية
          وأوامر التنفيذ من العوامل
          المؤثرة في الخسارة الفعلية
          عند حدوث تحركات مفاجئة.
        </Paragraph>

        <Paragraph>
          يمكن التعرف على هذه المفاهيم
          من خلال{" "}
          <ArticleLink href={LINKS.gaps}>
            دليل الفجوات السعرية
          </ArticleLink>{" "}
          ومقالة{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال في الفوركس
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          دمج VIX مع التحليل الأساسي والفني
        </SubHeading>

        <Paragraph>
          يوضح{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            التحليل الأساسي
          </ArticleLink>{" "}
          الظروف الاقتصادية وأسباب
          تغير توقعات المستثمرين،
          بينما يركز التحليل الفني
          على الاتجاهات والبنية
          السعرية ومستويات الدعم
          والمقاومة.
        </Paragraph>

        <Paragraph>
          ويضيف مؤشر VIX إلى هذه
          الصورة معلومات حول توقعات
          التقلب المستقبلي، لكنه
          لا يحل محل الأدوات الأخرى
          ولا يكفي لتحديد اتجاه
          حركة السوق.
        </Paragraph>

        <div className="my-5 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: <Landmark size={25} />,
              title: "التحليل الأساسي",
              description: "لماذا تتحرك الأسواق؟",
            },
            {
              icon: <BarChart3 size={25} />,
              title: "التحليل الفني",
              description: "كيف تتحرك الأسعار؟",
            },
            {
              icon: <Gauge size={25} />,
              title: "مؤشر VIX",
              description: "ما حجم التقلب المتوقع؟",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 text-center"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[15px] font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-2 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="vix-futures"
        eyebrow="أسواق التقلبات"
        title="هل يمكن تداول مؤشر الخوف VIX مباشرة؟"
      >
        <Paragraph>
          يمثل VIX مقياساً مالياً للتقلب،
          وليس سهماً أو أصلاً يمكن
          شراؤه والاحتفاظ به مباشرة.
          ومع ذلك، توجد أدوات مالية
          تستند في تسعيرها أو أدائها
          إلى مؤشر التقلبات أو
          العقود الآجلة المرتبطة به.
        </Paragraph>

        <Panel
          title="الأدوات المالية المرتبطة بمؤشر VIX"
          icon={<Layers3 size={22} />}
        >
          <DataTable
            headers={[
              "الأداة",
              "طبيعتها",
              "أبرز الخصائص",
            ]}
            rows={[
              [
                "العقود الآجلة Futures",
                "عقود بتاريخ استحقاق محدد",
                "التسعير المستقبلي للتقلب",
              ],
              [
                "عقود الخيارات Options",
                "مشتقات مالية مرتبطة بالمؤشر",
                "شروط تنفيذ واستحقاق محددة",
              ],
              [
                "المنتجات المتداولة ETPs",
                "منتجات تتبع استراتيجيات أو عقوداً مرتبطة بالتقلب",
                "قد تختلف نتائجها عن VIX",
              ],
              [
                "عقود الفروقات CFDs",
                "عقود يقدمها بعض الوسطاء",
                "تختلف مواصفات الأداة والتسعير والرافعة",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الفرق بين مؤشر VIX الفوري والعقود الآجلة
        </SubHeading>

        <Paragraph>
          تعكس قراءة VIX الفورية التقلبات
          الضمنية المتوقعة للثلاثين يوماً
          المقبلة، في حين تعكس أسعار
          العقود الآجلة توقعات السوق
          وتسعيره لمستويات المؤشر عند
          آجال استحقاق مستقبلية محددة.
        </Paragraph>

        <Paragraph>
          ولذلك قد تسجل قراءة المؤشر
          الفوري ارتفاعاً كبيراً خلال
          أزمة معينة، بينما ترتفع العقود
          الآجلة طويلة الأجل بصورة أقل،
          بسبب اختلاف توقعات السوق
          بشأن استمرار الأزمة.
        </Paragraph>

        <SubHeading>
          ما المقصود بـ Contango وBackwardation؟
        </SubHeading>

        <Paragraph>
          يشير مصطلح Contango إلى
          حالة تكون فيها أسعار العقود
          الأبعد استحقاقاً أعلى من
          أسعار العقود الأقرب، بينما
          يصف Backwardation الحالة
          المعاكسة.
        </Paragraph>

        <TermStructureChart />

        <Paragraph>
          ويمكن أن يؤثر شكل منحنى
          العقود الآجلة في أداء
          المنتجات التي تقوم بتجديد
          مراكزها عبر العقود بصورة
          دورية، وهو أحد أسباب
          اختلاف أدائها التراكمي عن
          قراءة مؤشر VIX الفورية.
        </Paragraph>

        <SubHeading>
          هل يمكن تداول VIX عبر منصات الفوركس؟
        </SubHeading>

        <Paragraph>
          توفر بعض شركات التداول
          أدوات مالية مرتبطة بالتقلبات،
          وقد تظهر بأسماء أو رموز
          مختلفة بحسب المنصة ونوع
          الحساب والكيان القانوني.
        </Paragraph>

        <Paragraph>
          ولا يدل تشابه رمز الأداة
          مع VIX على أنها تتبع
          المؤشر الفوري بصورة مطابقة،
          إذ قد تكون مرتبطة بعقد
          آجل أو بمنهجية تسعير
          خاصة بمقدم الخدمة.
        </Paragraph>

        <Paragraph>
          وتظل مواصفات العقد
          والتمويل ومتطلبات الهامش
          وسياسة التنفيذ من العوامل
          المؤثرة في طبيعة هذه الأدوات
          ومخاطرها.
        </Paragraph>

        <Note
          title="مخاطر المنتجات المرتبطة بالتقلب"
          tone="amber"
        >
          تعد الأدوات المالية المرتبطة
          بمؤشر VIX منتجات متخصصة قد
          تتعرض لتحركات سريعة وتغييرات
          ملحوظة في التسعير. ويمكن
          أن يتضاعف أثر الخسائر عند
          استخدام الرافعة المالية،
          كما قد تختلف نتائجها
          بصورة كبيرة عن تغير المؤشر
          الفوري.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="vix-limitations"
        eyebrow="حدود المؤشر ومخاطر التفسير"
        title="الأخطاء الشائعة عند قراءة مؤشر الخوف VIX"
      >
        <Paragraph>
          قد يؤدي الخلط بين مفاهيم
          التقلب والاتجاه والمخاطر
          إلى تفسير غير صحيح لقراءة
          مؤشر VIX، خصوصاً عند
          التعامل معه كإشارة مستقلة
          للشراء أو البيع.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          هل يميل مؤشر VIX إلى العودة إلى متوسطه؟
        </SubHeading>

        <Paragraph>
          تتميز التقلبات بخاصية
          تعرف باسم العودة نحو
          المتوسط Mean Reversion،
          إذ تميل القراءات الاستثنائية
          إلى التراجع عندما تنحسر
          أسباب التقلب، وقد ترتفع
          القراءات المنخفضة عند
          تغير ظروف السوق.
        </Paragraph>

        <Paragraph>
          ولا تعني هذه الخاصية
          وجود موعد ثابت لعودة
          المؤشر إلى متوسطه، إذ
          قد تستمر فترات الاضطراب
          مدة طويلة إذا استمرت
          المخاطر الأساسية.
        </Paragraph>

        <Panel
          title="مزايا مؤشر VIX وحدود استخدامه"
          icon={<Scale size={22} />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-emerald-700">
                <CheckCircle2 size={20} />

                مزايا المؤشر
              </div>

              <ul className="!m-0 space-y-2 !p-0 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
                {[
                  "يعكس توقعات التقلب المستقبلي.",
                  "يستند إلى أسعار أدوات مالية متداولة.",
                  "يساعد في متابعة تغير ظروف السوق.",
                  "يوفر سياقاً إضافياً لتحليل المخاطر.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex list-none items-start gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-1.5 shrink-0 text-emerald-600"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-red-200 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-red-700">
                <AlertTriangle size={20} />

                حدود المؤشر
              </div>

              <ul className="!m-0 space-y-2 !p-0 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
                {[
                  "لا يحدد اتجاه الأسعار.",
                  "يرتبط أساساً بمؤشر S&P 500.",
                  "لا يحدد توقيت انعكاس السوق.",
                  "لا يعكس جميع أنواع المخاطر المالية.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex list-none items-start gap-2"
                  >
                    <AlertTriangle
                      size={15}
                      className="mt-1.5 shrink-0 text-red-600"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="vix-data"
        eyebrow="متابعة البيانات المالية"
        title="أين يمكن متابعة مؤشر الخوف VIX؟"
      >
        <Paragraph>
          يمكن متابعة قراءة مؤشر VIX
          من خلال الموقع الرسمي لشركة
          Cboe ومنصات البيانات والرسوم
          البيانية المالية التي توفر
          تغطية للأسواق الأمريكية.
        </Paragraph>

        <Paragraph>
          كما يوفر البنك الاحتياطي
          الفيدرالي في سانت لويس،
          عبر منصة FRED، سلسلة
          بيانات تاريخية تحمل الرمز
          VIXCLS، وتعرض بيانات
          الإغلاق اليومية للمؤشر.
        </Paragraph>

        <Paragraph>
          وعند مقارنة مستويات VIX
          بين منصات مختلفة، من
          المهم التمييز بين القراءة
          الفورية وقراءة الإغلاق
          اليومي والأسعار المتأخرة
          وأسعار العقود الآجلة أو
          عقود الفروقات المرتبطة به.
        </Paragraph>

        <Panel
          title="بيانات مؤشر VIX والرموز المرتبطة به"
          icon={<MonitorIcon />}
        >
          <DataTable
            headers={[
              "الرمز أو الاسم",
              "المقصود به",
            ]}
            rows={[
              [
                <span key="vix" dir="ltr">
                  VIX
                </span>,
                "مؤشر التقلبات الفوري من Cboe",
              ],
              [
                <span key="vixcls" dir="ltr">
                  VIXCLS
                </span>,
                "سلسلة الإغلاق اليومي التاريخية على FRED",
              ],
              [
                <span key="vx" dir="ltr">
                  VX
                </span>,
                "رمز العقود الآجلة القياسية المرتبطة بمؤشر VIX",
              ],
              [
                "رموز الوسطاء",
                "أدوات تختلف بحسب شركة التداول ومواصفات العقد",
              ],
            ]}
          />
        </Panel>

        <OfficialSources />
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المستثمرين والمتداولين"
        title="الأسئلة الشائعة حول مؤشر الخوف VIX"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <Panel
          title="خلاصة مؤشر الخوف وعلاقته بالأسواق المالية"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              يمثل مؤشر الخوف VIX أحد أهم
              المقاييس المرجعية المستخدمة
              لمتابعة توقعات التقلب في
              سوق الأسهم الأمريكية،
              ويعتمد على أسعار عقود
              الخيارات لمؤشر S&P 500.
            </p>

            <p className="!m-0">
              وغالباً ما يرتفع خلال
              فترات عدم اليقين وموجات
              البيع في أسواق الأسهم،
              بينما يتراجع مع انخفاض
              توقعات التقلب وتحسن
              ظروف السوق.
            </p>

            <p className="!m-0">
              ويمكن الاستفادة منه ضمن
              دراسة العلاقات بين
              الأسهم والذهب والدولار
              والسندات، إلى جانب
              التحليل الأساسي والفني
              ومتابعة البيانات الاقتصادية.
            </p>

            <p className="!m-0">
              وتبقى أهم نقطة في تفسير
              المؤشر أنه يقيس التقلب
              المتوقع ولا يحدد اتجاه
              الأسعار أو توقيت انعكاسها،
              وأن الأدوات المالية
              المرتبطة به قد تختلف
              في أدائها عن المؤشر
              الفوري.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن مخاطر الأسواق المالية"
          tone="amber"
        >
          يقدم بروكر العرب محتوى
          اقتصادياً وتعليمياً يتعلق
          بالأسواق المالية، ولا يقدم
          توصيات استثمارية شخصية
          أو ضمانات بشأن نتائج التداول.

          الأمثلة الحسابية والرسومات
          التوضيحية افتراضية ما لم
          يذكر مصدر البيانات التاريخية
          بصورة صريحة.

          ينطوي تداول عقود الفروقات
          والمشتقات المالية والأدوات
          ذات الرافعة المالية على
          مخاطر قد تؤدي إلى خسارة
          رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   SMALL ICON HELPER
========================================================= */

function MonitorIcon() {
  return <Activity size={22} />;
}