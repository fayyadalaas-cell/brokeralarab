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
  CalendarDays,
  Landmark,
  Flame,
  Snowflake,
  Sun,
  Factory,
  Ship,
  Database,
  Zap,
  Thermometer,
  Fuel,
  DollarSign,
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

const SLUG = "factors-affecting-natural-gas-prices";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "العوامل المؤثرة على أسعار الغاز الطبيعي",

  seoTitle:
    "ما العوامل المؤثرة على أسعار الغاز الطبيعي؟",

  shortTitle:
    "العوامل المؤثرة على أسعار الغاز",

  description:
    "تعرف على أهم العوامل المؤثرة على أسعار الغاز الطبيعي، من العرض والطلب والطقس والمخزونات الأمريكية إلى صادرات الغاز المسال والأزمات الجيوسياسية وعلاقته بالنفط والدولار.",

  subcategory: CATEGORY,

  articleType: "تقرير اقتصادي وتحليل أسواق الطاقة",

  author: "فريق أبحاث بروكر العرب",

  published: "2026-12-30",
  modified: "2026-12-30",

  heroAlt:
    "العوامل المؤثرة على أسعار الغاز الطبيعي والإنتاج العالمي والمخزونات وأسواق الطاقة والغاز الطبيعي المسال",

  heroCaption:
    "تتأثر أسعار الغاز الطبيعي بتوازن العرض والطلب والظروف الجوية والمخزونات وقدرات النقل والتصدير بين الأسواق العالمية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  oilTrading:
    "/articles/how-to-trade-oil-online",

  oilForecast:
    "/articles/oil-price-forecast-2027",

  opec:
    "/articles/how-opec-decisions-affect-oil-prices",

  dxy:
    "/articles/us-dollar-index-dxy",

  dollarForecast:
    "/articles/us-dollar-forecast-2027",

  inflation:
    "/articles/us-inflation-impact-on-gold",

  technicalAnalysis:
    "/articles/what-is-technical-analysis",

  fundamentalAnalysis:
    "/articles/what-is-fundamental-analysis",

  riskManagement:
    "/articles/forex-risk-money-management",

  vix:
    "/articles/vix-volatility-index",

  atr:
    "/articles/atr-indicator",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  gaps:
    "/articles/price-gaps-trading",

  spread:
    "/articles/fixed-vs-variable-spread",

  calendar:
    "/tools/economic-calendar",

  interestRates:
    "/interest-rates",

  riskCalculator:
    "/tools/risk-calculator",

  xm:
    "/brokers/xm",
};

const SOURCES = {
  eiaFactors:
    "https://www.eia.gov/energyexplained/natural-gas/factors-affecting-natural-gas-prices.php",

  eiaStorage:
    "https://ir.eia.gov/ngs/ngs.html",

  eiaStorageSchedule:
    "https://ir.eia.gov/ngs/schedule.html",

  eiaHistorical:
    "https://www.eia.gov/dnav/ng/hist/rngwhhdA.htm",

  iea:
    "https://www.iea.org/reports/gas-market-lessons-from-the-2022-2023-energy-crisis",

  ieaCrisis:
    "https://www.iea.org/reports/gas-market-lessons-from-the-2022-2023-energy-crisis/anatomy-of-a-natural-gas-crisis",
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
    "الغاز الطبيعي",
    "أسعار الغاز الطبيعي",
    "أسواق الطاقة",
    "مخزونات الغاز الطبيعي",
    "الغاز الطبيعي المسال",
    "العرض والطلب",
    "Henry Hub",
    "TTF",
    "LNG",
    "Natural Gas",
  ],

  keywords: [
    "العوامل المؤثرة على أسعار الغاز الطبيعي",
    "أسباب ارتفاع أسعار الغاز الطبيعي",
    "أسباب انخفاض أسعار الغاز الطبيعي",
    "ما الذي يحرك أسعار الغاز الطبيعي",
    "تحليل أسعار الغاز الطبيعي",
    "سعر الغاز الطبيعي العالمي",
    "مخزونات الغاز الطبيعي الأمريكي",
    "تقرير مخزونات الغاز الطبيعي",
    "موعد صدور مخزونات الغاز الطبيعي",
    "تأثير الطقس على أسعار الغاز",
    "أسعار الغاز الطبيعي في الشتاء",
    "أسعار الغاز الطبيعي في الصيف",
    "علاقة الغاز الطبيعي بالنفط",
    "علاقة الغاز الطبيعي بالدولار",
    "أسعار الغاز الأمريكي والأوروبي",
    "سعر غاز هنري هب",
    "سعر الغاز الأوروبي TTF",
    "الغاز الطبيعي المسال LNG",
    "أزمة الغاز الطبيعي",
    "العقود الآجلة للغاز الطبيعي",
    "NGAS",
    "NATGAS",
    "Natural Gas Prices",
    "Factors Affecting Natural Gas Prices",
    "Natural Gas Inventories",
    "Natural Gas Seasonality",
    "Henry Hub Natural Gas",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Natural Gas",
    },
    {
      "@type": "Thing",
      name: "Natural Gas Prices",
    },
    {
      "@type": "Thing",
      name: "Energy Markets",
    },
    {
      "@type": "Thing",
      name: "Henry Hub",
    },
    {
      "@type": "Thing",
      name: "Liquefied Natural Gas",
    },
    {
      "@type": "Thing",
      name: "Natural Gas Storage",
    },
    {
      "@type": "Thing",
      name: "Supply and Demand",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "natural-gas-pricing",
    label: "كيف يتم تسعير الغاز الطبيعي؟",
  },
  {
    id: "global-gas-markets",
    label: "أسواق الغاز الطبيعي العالمية",
  },
  {
    id: "supply-demand",
    label: "العرض والطلب والإنتاج العالمي",
  },
  {
    id: "weather-seasonality",
    label: "تأثير الطقس وموسمية الأسعار",
  },
  {
    id: "gas-inventories",
    label: "تقرير مخزونات الغاز الطبيعي الأمريكي",
  },
  {
    id: "lng-exports",
    label: "تأثير الغاز المسال والصادرات",
  },
  {
    id: "geopolitical-risks",
    label: "الأزمات الجيوسياسية والإمدادات",
  },
  {
    id: "infrastructure",
    label: "خطوط الأنابيب والتخزين والنقل",
  },
  {
    id: "gas-oil-correlation",
    label: "العلاقة بين الغاز الطبيعي والنفط",
  },
  {
    id: "gas-dollar-correlation",
    label: "علاقة الغاز الطبيعي بالدولار",
  },
  {
    id: "economic-growth",
    label: "النمو الاقتصادي وتوليد الكهرباء",
  },
  {
    id: "futures-markets",
    label: "العقود الآجلة والمضاربات",
  },
  {
    id: "historical-gas-prices",
    label: "أزمات الغاز الطبيعي والأسعار التاريخية",
  },
  {
    id: "gas-price-scenarios",
    label: "سيناريوهات ارتفاع وانخفاض الأسعار",
  },
  {
    id: "monitoring-natural-gas",
    label: "كيفية متابعة وتحليل أسعار الغاز",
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
    question:
      "ما أهم العوامل المؤثرة على أسعار الغاز الطبيعي؟",

    answer:
      "تتأثر أسعار الغاز الطبيعي بحجم الإنتاج والطلب على التدفئة والكهرباء والمخزونات والصادرات والواردات وقدرات خطوط الأنابيب ومحطات الغاز المسال، بالإضافة إلى الأحداث الجيوسياسية وتوقعات النمو الاقتصادي.",
  },
  {
    question:
      "متى ترتفع أسعار الغاز الطبيعي عادة؟",

    answer:
      "قد ترتفع عند زيادة الطلب على التدفئة أو توليد الكهرباء، أو عند تراجع الإنتاج وانخفاض المخزونات واضطراب الإمدادات. ولا توجد فترة زمنية ترتفع فيها الأسعار بصورة مضمونة.",
  },
  {
    question:
      "لماذا تنخفض أسعار الغاز الطبيعي؟",

    answer:
      "يمكن أن تنخفض الأسعار نتيجة زيادة الإنتاج أو ارتفاع المخزونات أو اعتدال الطقس أو ضعف الطلب الصناعي أو تراجع الصادرات، خصوصاً عندما يتجاوز المعروض حجم الاستهلاك المتوقع.",
  },
  {
    question:
      "هل ترتفع أسعار الغاز الطبيعي في الشتاء؟",

    answer:
      "غالباً ما يرتفع استهلاك الغاز في الشتاء بسبب التدفئة، لكن الأسعار تعتمد أيضاً على المخزونات والإنتاج وتوقعات الطقس السابقة. وقد تنخفض الأسعار خلال الشتاء إذا كانت الإمدادات كافية أو جاء الطقس أكثر اعتدالاً من المتوقع.",
  },
  {
    question:
      "لماذا ترتفع أسعار الغاز الطبيعي في الصيف أحياناً؟",

    answer:
      "قد تزيد موجات الحر الطلب على الكهرباء المستخدمة في التكييف، وترفع استهلاك الغاز في محطات توليد الكهرباء، خصوصاً في المناطق التي تعتمد على الغاز بصورة كبيرة.",
  },
  {
    question:
      "ما هو تقرير مخزونات الغاز الطبيعي الأمريكي؟",

    answer:
      "هو تقرير أسبوعي تصدره إدارة معلومات الطاقة الأمريكية EIA، ويعرض تقديرات مخزونات الغاز القابل للسحب من منشآت التخزين تحت الأرض، والتغير الأسبوعي مقارنة بالبيانات التاريخية.",
  },
  {
    question:
      "متى تصدر بيانات مخزونات الغاز الطبيعي الأمريكية؟",

    answer:
      "يصدر التقرير عادة يوم الخميس الساعة 10:30 صباحاً بتوقيت شرق الولايات المتحدة، مع احتمالية تغيير اليوم أو الساعة خلال العطلات. ويمكن التحقق من الموعد الرسمي عبر EIA أو التقويم الاقتصادي.",
  },
  {
    question:
      "ماذا يعني انخفاض مخزونات الغاز الطبيعي؟",

    answer:
      "يعني أن صافي كمية الغاز القابل للسحب من المخزونات قد انخفض خلال الفترة المقاسة. وقد يشير سحب أكبر من المتوقع إلى ضيق نسبي في السوق، لكن رد فعل الأسعار يعتمد على التوقعات والإنتاج والطقس والظروف الأخرى.",
  },
  {
    question:
      "ما هو Henry Hub؟",

    answer:
      "هو مركز رئيسي لتجميع وتسعير الغاز الطبيعي في ولاية لويزيانا الأمريكية، ويستخدم سعره مرجعاً مهماً للغاز الطبيعي الأمريكي وللعقود الآجلة المرتبطة به.",
  },
  {
    question:
      "ما الفرق بين الغاز الأمريكي والغاز الأوروبي؟",

    answer:
      "يعتمد الغاز الأمريكي بصورة كبيرة على الإنتاج المحلي والبنية التحتية الأمريكية، بينما تتأثر الأسعار الأوروبية بصورة أكبر بتوازن الواردات والمخزونات والغاز الطبيعي المسال والإمدادات الإقليمية. وتختلف مؤشرات التسعير والعملات ووحدات القياس بين السوقين.",
  },
  {
    question:
      "ما هو الغاز الطبيعي المسال LNG؟",

    answer:
      "هو الغاز الطبيعي بعد تبريده إلى درجة حرارة منخفضة جداً لتحويله إلى سائل يسمح بنقله في السفن، ما يربط أسواق الغاز الإقليمية بالتجارة العالمية مع بقاء تكاليف وقدرات النقل والتسييل مؤثرة في الأسعار.",
  },
  {
    question:
      "هل ترتفع أسعار الغاز عندما ترتفع أسعار النفط؟",

    answer:
      "ليس بالضرورة. قد يتحرك الغاز والنفط في الاتجاه نفسه بسبب الطلب على الطاقة أو الأحداث الجيوسياسية، لكن لكل منهما عوامل عرض وطلب خاصة. وقد يؤدي ارتفاع إنتاج النفط المصحوب بإنتاج الغاز إلى زيادة معروض الغاز الطبيعي.",
  },
  {
    question:
      "هل يؤثر الدولار الأمريكي على أسعار الغاز الطبيعي؟",

    answer:
      "قد يؤثر الدولار على القدرة الشرائية للمستوردين وتكلفة الطاقة بالعملات المحلية، لكن أسعار الغاز تعتمد بدرجة كبيرة على العرض والطلب الإقليميين والمخزونات والطقس، ولا توجد علاقة عكسية ثابتة مع الدولار.",
  },
  {
    question:
      "هل الغاز الطبيعي أكثر تقلباً من النفط؟",

    answer:
      "يمكن أن يشهد الغاز الطبيعي تقلبات حادة نتيجة تغير الطقس ومحدودية مرونة الإمدادات والتخزين. لكن المقارنة مع النفط تختلف بحسب السوق والفترة الزمنية والأداة المالية ومقياس التقلب المستخدم.",
  },
  {
    question:
      "ما الفرق بين سعر الغاز الطبيعي الفوري والعقود الآجلة؟",

    answer:
      "يعكس السعر الفوري سعر الغاز للتسليم القريب في سوق محددة، بينما يمثل سعر العقد الآجل سعراً مرتبطاً بالتسليم أو التسوية في تاريخ مستقبلي. وقد تختلف أسعار العقود بسبب الموسم والمخزونات وتوقعات العرض والطلب.",
  },
  {
    question:
      "كيف يمكن متابعة أخبار أسعار الغاز الطبيعي؟",

    answer:
      "يمكن متابعة تقارير EIA للمخزونات والإنتاج والأسعار، وتقارير وكالة الطاقة الدولية IEA، وتوقعات الطقس وبيانات التجارة والطاقة، بالإضافة إلى التقويم الاقتصادي ومؤشرات أسعار الغاز الإقليمية.",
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
   FEATURED BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<
  FeaturedBroker | null
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "xm")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Natural Gas XM Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Natural Gas XM Broker]",
      error
    );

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
   REUSABLE UI COMPONENTS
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
    <div
      dir="rtl"
      className="my-6 min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl"
    >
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
   RESPONSIVE DATA TABLE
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

      {/* Compact mobile cards */}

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

                  <dd className="!m-0 min-w-0 break-words text-center font-medium text-slate-700">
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
      icon: <Flame size={23} />,
      value: "Henry Hub",
      label: "المرجع الأمريكي",
      description:
        "أحد أهم مؤشرات تسعير الغاز",
    },
    {
      icon: <Globe2 size={23} />,
      value: "TTF",
      label: "المرجع الأوروبي",
      description:
        "مركز التداول الهولندي",
    },
    {
      icon: <Database size={23} />,
      value: "EIA",
      label: "بيانات المخزونات",
      description:
        "التقرير الأمريكي الأسبوعي",
    },
    {
      icon: <Ship size={23} />,
      value: "LNG",
      label: "الغاز المسال",
      description:
        "التجارة الدولية للغاز الطبيعي",
    },
  ];

  return (
    <Panel
      title="سوق الغاز الطبيعي في لمحة"
      icon={<Flame size={22} />}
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

            <div className="my-1 break-words text-[16px] font-black text-[#102747] sm:text-[22px]">
              {item.value}
            </div>

            <div className="text-[11px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[13px] leading-7 text-[#174c80] sm:text-[15px]">
        <strong>المعلومة الأساسية:</strong>{" "}
        لا يوجد سعر عالمي واحد للغاز الطبيعي،
        إذ تختلف الأسعار بين الأسواق وفق
        الإنتاج المحلي والمخزونات وقدرات
        النقل والاستيراد والتصدير.
      </div>
    </Panel>
  );
}

/* =========================================================
   GLOBAL NATURAL GAS BENCHMARKS
========================================================= */

function GlobalGasMarkets() {
  const markets = [
    {
      region: "الولايات المتحدة",
      symbol: "Henry Hub",
      unit: "USD/MMBtu",
      location: "لويزيانا – الولايات المتحدة",

      description:
        "مرجع رئيسي للغاز الطبيعي الأمريكي والعقود الآجلة المرتبطة به.",

      color: "#176ac8",
    },
    {
      region: "أوروبا",
      symbol: "TTF",
      unit: "EUR/MWh",
      location: "هولندا – أوروبا",

      description:
        "مرجع مهم لأسعار الغاز الأوروبية وتوازن الإمدادات والمخزونات والواردات.",

      color: "#059669",
    },
    {
      region: "شمال شرق آسيا",
      symbol: "JKM",
      unit: "USD/MMBtu",
      location: "الأسواق الآسيوية",

      description:
        "مؤشر مرجعي لتقييم أسعار شحنات الغاز الطبيعي المسال الفورية في شمال شرق آسيا.",

      color: "#b58b14",
    },
  ];

  return (
    <Panel
      title="أهم مؤشرات تسعير الغاز الطبيعي عالمياً"
      icon={<Globe2 size={22} />}
      footer="تختلف المؤشرات من حيث السوق المرجعية وطبيعة التسليم والعملات ووحدات قياس الطاقة."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {markets.map((market) => (
          <div
            key={market.symbol}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div
              className="h-[3px]"
              style={{
                backgroundColor: market.color,
              }}
            />

            <div className="p-4 text-center">
              <div className="mb-2 text-[12px] font-bold text-slate-500 sm:text-[13px]">
                {market.region}
              </div>

              <div
                dir="ltr"
                className="text-[23px] font-black sm:text-[29px]"
                style={{ color: market.color }}
              >
                {market.symbol}
              </div>

              <div
                dir="ltr"
                className="mx-auto mt-2 inline-block rounded-lg bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#102747]"
              >
                {market.unit}
              </div>

              <div className="mt-3 text-[12px] font-bold text-[#102747] sm:text-[13px]">
                {market.location}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {market.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SUPPLY AND DEMAND
========================================================= */

function SupplyDemandDiagram() {
  const groups = [
    {
      title: "عوامل زيادة المعروض",
      icon: <TrendingDown size={24} />,
      color: "#059669",

      items: [
        "ارتفاع إنتاج الغاز الطبيعي",
        "زيادة الواردات",
        "توسع قدرات خطوط الأنابيب",
        "وفرة المخزونات",
        "تراجع الصادرات من السوق المحلية",
      ],

      result: "ضغوط انخفاض محتملة على الأسعار",
    },
    {
      title: "عوامل زيادة الطلب",
      icon: <TrendingUp size={24} />,
      color: "#dc2626",

      items: [
        "زيادة الطلب على التدفئة",
        "ارتفاع استهلاك الكهرباء",
        "نمو النشاط الصناعي",
        "زيادة صادرات الغاز المسال",
        "ارتفاع الطلب على إعادة ملء المخزونات",
      ],

      result: "ضغوط ارتفاع محتملة على الأسعار",
    },
  ];

  return (
    <Panel
      title="العرض والطلب وتأثيرهما على أسعار الغاز"
      icon={<Scale size={22} />}
      footer="يفترض الرسم ثبات العوامل الأخرى. وقد تتغير النتيجة عندما تتزامن عدة تطورات في الإنتاج والاستهلاك والمخزونات."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.title}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="p-4 sm:p-5">
              <div
                className="mb-4 flex items-center gap-2 text-[15px] font-black sm:text-[17px]"
                style={{ color: group.color }}
              >
                {group.icon}

                {group.title}
              </div>

              <ul className="!m-0 space-y-3 !p-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex list-none items-start gap-2 text-[13px] leading-6 text-slate-700 sm:text-[14px]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#176ac8]"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="border-t border-slate-100 px-3 py-3 text-center text-[12px] font-black sm:text-[14px]"
              style={{
                color: group.color,
                backgroundColor:
                  group.color === "#059669"
                    ? "#ecfdf5"
                    : "#fef2f2",
              }}
            >
              {group.result}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SEASONALITY
========================================================= */

function SeasonalityChart() {
  const seasons = [
    {
      icon: <Snowflake size={22} />,
      title: "الشتاء",
      months: "ديسمبر – فبراير",
      description:
        "ارتفاع احتياجات التدفئة والسحب من المخزونات.",
      color: "#176ac8",
      background: "#eff6ff",
    },
    {
      icon: <Flame size={22} />,
      title: "الربيع",
      months: "مارس – مايو",
      description:
        "تراجع الطلب على التدفئة وبداية إعادة ملء المخزونات.",
      color: "#059669",
      background: "#ecfdf5",
    },
    {
      icon: <Sun size={22} />,
      title: "الصيف",
      months: "يونيو – أغسطس",
      description:
        "زيادة الطلب المحتمل على الكهرباء والتكييف.",
      color: "#d97706",
      background: "#fffbeb",
    },
    {
      icon: <Database size={22} />,
      title: "الخريف",
      months: "سبتمبر – نوفمبر",
      description:
        "الاستعداد للشتاء ومتابعة مستويات التخزين.",
      color: "#b45309",
      background: "#fff7ed",
    },
  ];

  return (
    <Panel
      title="موسمية الطلب على الغاز الطبيعي خلال العام"
      icon={<CalendarDays size={22} />}
      footer="رسم موسمي افتراضي للطلب في سوق مناخية معتدلة في نصف الكرة الشمالي، وليس نمطاً سعرياً ثابتاً أو بيانات تاريخية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 640 260"
          role="img"
          aria-label="رسم توضيحي لموسمية الطلب على الغاز الطبيعي مع ارتفاع الطلب شتاء وإمكانية ارتفاعه صيفاً"
          className="!m-0 block h-auto w-full"
          style={{ direction: "ltr" }}
        >
          <rect
            x="20"
            y="20"
            width="150"
            height="200"
            fill="#eff6ff"
          />

          <rect
            x="170"
            y="20"
            width="150"
            height="200"
            fill="#ecfdf5"
          />

          <rect
            x="320"
            y="20"
            width="150"
            height="200"
            fill="#fffbeb"
          />

          <rect
            x="470"
            y="20"
            width="150"
            height="200"
            fill="#fff7ed"
          />

          {[50, 90, 130, 170, 210].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="620"
              y2={y}
              stroke="#dce4ee"
            />
          ))}

          <path
            d="
              M45 65
              C95 22 130 42 170 105
              S250 215 320 145
              S410 65 470 150
              S550 175 595 75
            "
            fill="none"
            stroke="#176ac8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {[
            {
              x: 95,
              text: "الشتاء",
            },
            {
              x: 245,
              text: "الربيع",
            },
            {
              x: 395,
              text: "الصيف",
            },
            {
              x: 545,
              text: "الخريف",
            },
          ].map((item) => (
            <text
              key={item.text}
              x={item.x}
              y="245"
              direction="rtl"
              textAnchor="middle"
              fill="#102747"
              fontSize="16"
              fontWeight="700"
            >
              {item.text}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4 sm:gap-3">
        {seasons.map((season) => (
          <div
            key={season.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-lg"
              style={{
                color: season.color,
                backgroundColor:
                  season.background,
              }}
            >
              {season.icon}
            </div>

            <div className="font-black text-[#102747]">
              {season.title}
            </div>

            <div className="mt-1 text-[11px] font-medium text-slate-500">
              {season.months}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {season.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   WEATHER FACTORS
========================================================= */

function WeatherFactors() {
  return (
    <Panel
      title="كيف يؤثر الطقس في استهلاك الغاز الطبيعي؟"
      icon={<Thermometer size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-blue-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-[#176ac8] sm:text-[17px]">
            <Snowflake size={24} />

            درجات التدفئة HDD
          </div>

          <div
            dir="ltr"
            className="mb-3 rounded-lg bg-blue-50 p-3 text-center text-[13px] font-bold text-[#176ac8]"
          >
            Heating Degree Days
          </div>

          <div className="text-[13px] leading-7 text-slate-600 sm:text-[14px]">
            مقياس يساعد على تقدير احتياجات
            التدفئة استناداً إلى درجات الحرارة.
            وقد يرتبط ارتفاعه بزيادة الطلب
            على الغاز المستخدم في التدفئة.
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-amber-700 sm:text-[17px]">
            <Sun size={24} />

            درجات التبريد CDD
          </div>

          <div
            dir="ltr"
            className="mb-3 rounded-lg bg-amber-50 p-3 text-center text-[13px] font-bold text-amber-700"
          >
            Cooling Degree Days
          </div>

          <div className="text-[13px] leading-7 text-slate-600 sm:text-[14px]">
            مقياس يرتبط باحتياجات التبريد
            والتكييف، وقد يعني ارتفاعه زيادة
            الطلب على الكهرباء والغاز المستخدم
            في محطات توليد الطاقة.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAS STORAGE REPORT EXAMPLE
========================================================= */

function StorageReportExample() {
  const previousStorage = 2800;

  const expectedChange = -70;

  const actualChange = -100;

  const currentStorage =
    previousStorage + actualChange;

  const difference =
    actualChange - expectedChange;

  const formatSigned = (value: number) =>
    `${value >= 0 ? "+" : ""}${value}`;

  return (
    <Panel
      title="مثال عملي على قراءة تقرير مخزونات الغاز الطبيعي"
      icon={<Database size={22} />}
      footer="جميع الأرقام في المثال افتراضية لأغراض الشرح، ولا تمثل تقريراً اقتصادياً فعلياً أو توقعاً لحركة الأسعار."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          {
            title: "المخزون السابق",
            value:
              previousStorage.toLocaleString("en-US"),
            color: "#102747",
          },
          {
            title: "التوقعات",
            value: formatSigned(expectedChange),
            color: "#176ac8",
          },
          {
            title: "التغير الفعلي",
            value: formatSigned(actualChange),
            color: "#dc2626",
          },
          {
            title: "المخزون الحالي",
            value:
              currentStorage.toLocaleString("en-US"),
            color: "#102747",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[11px] font-medium text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[22px] font-black sm:text-[28px]"
              style={{ color: item.color }}
            >
              {item.value}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[10px] text-slate-500 sm:text-[12px]"
            >
              Bcf
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 text-center text-[13px] font-bold text-slate-600 sm:text-sm">
          مقارنة السحب المتوقع بالسحب الفعلي
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[12px] font-bold text-[#102747] sm:text-[14px]">
              <span>السحب المتوقع</span>

              <span dir="ltr">
                70 Bcf
              </span>
            </div>

            <div
              dir="ltr"
              className="h-7 overflow-hidden rounded-lg bg-slate-100"
            >
              <div className="h-full w-[70%] rounded-lg bg-[#176ac8]" />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-[12px] font-bold text-[#102747] sm:text-[14px]">
              <span>السحب الفعلي</span>

              <span dir="ltr">
                100 Bcf
              </span>
            </div>

            <div
              dir="ltr"
              className="h-7 overflow-hidden rounded-lg bg-slate-100"
            >
              <div className="h-full w-full rounded-lg bg-red-600" />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg bg-[#edf4fc] p-3 text-center">
            <div className="text-[12px] font-bold text-slate-600">
              مفاجأة البيانات
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[21px] font-black text-[#176ac8]"
            >
              {formatSigned(difference)} Bcf
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 p-3 text-center">
            <div className="text-[12px] font-bold text-amber-800">
              التفسير المحتمل
            </div>

            <div className="mt-1 text-[14px] font-black leading-6 text-amber-800">
              سحب أكبر من المتوقع
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[12px] leading-7 text-[#174c80] sm:text-[14px]">
        انخفض المخزون بمقدار 100 مليار قدم
        مكعبة مقابل توقعات بانخفاضه 70 ملياراً.
        وقد تعكس هذه المفاجأة ضيقاً نسبياً
        أكبر من المتوقع في توازن السوق.
      </div>
    </Panel>
  );
}

/* =========================================================
   STORAGE RELEASE SCENARIOS
========================================================= */

function StorageReactionTable() {
  return (
    <Panel
      title="كيف يمكن تفسير مفاجآت بيانات المخزونات؟"
      icon={<BarChart3 size={22} />}
      footer="النتائج المحتملة تفترض عدم تغير العوامل الأخرى، ولا تمثل إشارات شراء أو بيع مؤكدة."
    >
      <DataTable
        headers={[
          "التوقعات",
          "القراءة الفعلية",
          "التفسير المحتمل",
        ]}
        rows={[
          [
            <span key="e1" dir="ltr">
              -70 Bcf
            </span>,

            <span key="a1" dir="ltr">
              -100 Bcf
            </span>,

            <span
              key="r1"
              className="font-bold text-emerald-700"
            >
              سحب أكبر من المتوقع
            </span>,
          ],
          [
            <span key="e2" dir="ltr">
              -70 Bcf
            </span>,

            <span key="a2" dir="ltr">
              -40 Bcf
            </span>,

            <span
              key="r2"
              className="font-bold text-red-600"
            >
              سحب أقل من المتوقع
            </span>,
          ],
          [
            <span key="e3" dir="ltr">
              +50 Bcf
            </span>,

            <span key="a3" dir="ltr">
              +80 Bcf
            </span>,

            <span
              key="r3"
              className="font-bold text-red-600"
            >
              إضافة أكبر من المتوقع
            </span>,
          ],
          [
            <span key="e4" dir="ltr">
              +50 Bcf
            </span>,

            <span key="a4" dir="ltr">
              +25 Bcf
            </span>,

            <span
              key="r4"
              className="font-bold text-emerald-700"
            >
              إضافة أقل من المتوقع
            </span>,
          ],
          [
            <span key="e5" dir="ltr">
              +50 Bcf
            </span>,

            <span key="a5" dir="ltr">
              +50 Bcf
            </span>,

            "قراءة متوافقة مع التوقعات",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   STORAGE RELEASE TIME
========================================================= */

function StorageReleaseTimes() {
  const TimeValue = ({
    value,
  }: {
    value: string;
  }) => (
    <span
      dir="ltr"
      className="inline-block whitespace-nowrap font-black text-[#102747]"
    >
      {value}
    </span>
  );

  return (
    <Panel
      title="الموعد المعتاد لصدور مخزونات الغاز الطبيعي"
      icon={<Clock3 size={22} />}
      footer={
        <>
          التوقيت الصيفي والشتوي هنا يشيران
          إلى توقيت شرق الولايات المتحدة.
          قد يتغير الموعد خلال العطلات.
          راجع{" "}
          <a
            href={SOURCES.eiaStorageSchedule}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            الجدول الرسمي لـ EIA
          </a>
          .
        </>
      }
    >
      <DataTable
        headers={[
          "الدولة / المدينة",
          "التوقيت الصيفي الأمريكي",
          "التوقيت الشتوي الأمريكي",
        ]}
        rows={[
          [
            "نيويورك",
            <TimeValue key="ny1" value="10:30" />,
            <TimeValue key="ny2" value="10:30" />,
          ],
          [
            "السعودية",
            <TimeValue key="sa1" value="17:30" />,
            <TimeValue key="sa2" value="18:30" />,
          ],
          [
            "الإمارات",
            <TimeValue key="ae1" value="18:30" />,
            <TimeValue key="ae2" value="19:30" />,
          ],
          [
            "الكويت",
            <TimeValue key="kw1" value="17:30" />,
            <TimeValue key="kw2" value="18:30" />,
          ],
          [
            "قطر",
            <TimeValue key="qa1" value="17:30" />,
            <TimeValue key="qa2" value="18:30" />,
          ],
          [
            "البحرين",
            <TimeValue key="bh1" value="17:30" />,
            <TimeValue key="bh2" value="18:30" />,
          ],
          [
            "عمان",
            <TimeValue key="om1" value="18:30" />,
            <TimeValue key="om2" value="19:30" />,
          ],
          [
            "الأردن",
            <TimeValue key="jo1" value="17:30" />,
            <TimeValue key="jo2" value="18:30" />,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   LNG SUPPLY CHAIN
========================================================= */

function LngSupplyChain() {
  const steps = [
    {
      icon: <Flame size={23} />,
      title: "إنتاج الغاز",
      description:
        "استخراج ومعالجة الغاز الطبيعي.",
    },
    {
      icon: <Snowflake size={23} />,
      title: "التسييل",
      description:
        "تبريد الغاز وتحويله إلى سائل.",
    },
    {
      icon: <Ship size={23} />,
      title: "الشحن البحري",
      description:
        "نقل الغاز المسال عبر السفن.",
    },
    {
      icon: <Factory size={23} />,
      title: "إعادة التغويز",
      description:
        "تحويل الغاز المسال مجدداً إلى غاز.",
    },
    {
      icon: <Zap size={23} />,
      title: "الاستهلاك",
      description:
        "توزيع الغاز على الصناعة والطاقة.",
    },
  ];

  return (
    <Panel
      title="كيف يربط الغاز الطبيعي المسال الأسواق العالمية؟"
      icon={<Ship size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`relative min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4 ${
              index === steps.length - 1
                ? "col-span-2 md:col-span-1"
                : ""
            }`}
          >
            <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded bg-[#eaf2fb] text-[10px] font-bold text-[#176ac8]">
              {index + 1}
            </div>

            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {step.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER - COMPACT XM CARD
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  const displayName =
    broker.name_en || broker.name || "XM";

  const reviewHref =
    `/brokers/${broker.slug}`;

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة XM"
      className="relative my-6 min-w-0 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm sm:my-7 sm:rounded-2xl"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#b88d39]" />

      <div className="grid min-w-0 grid-cols-1 items-center gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-5">
        {/* Company logo and information */}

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
              <span className="text-[17px] font-black text-[#102747]">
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
              تعرف على حسابات XM ومنصاتها
              وشروط تداول أدوات الطاقة والغاز
              الطبيعي المتاحة بحسب الحساب
              والكيان القانوني.
            </div>
          </div>
        </div>

        {/* Compact buttons */}

        <div
          className={`grid min-w-0 gap-2 ${
            accountUrl
              ? "grid-cols-2"
              : "grid-cols-1"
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

        تختلف الأدوات وشروط التداول بحسب
        الحساب والكيان القانوني، وينطوي
        التداول على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   GAS AND OIL COMPARISON
========================================================= */

function GasOilComparison() {
  return (
    <Panel
      title="الفرق بين أسواق الغاز الطبيعي والنفط الخام"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "وجه المقارنة",
          "الغاز الطبيعي",
          "النفط الخام",
        ]}
        rows={[
          [
            "أشهر المؤشرات",
            "Henry Hub وTTF وJKM",
            "Brent وWTI",
          ],
          [
            "طبيعة السوق",
            "أسواق إقليمية مترابطة جزئياً",
            "سوق عالمي أكثر تكاملاً",
          ],
          [
            "الاستخدام الرئيسي",
            "الكهرباء والتدفئة والصناعة",
            "النقل والصناعة والبتروكيماويات",
          ],
          [
            "تأثير الطقس",
            "مرتفع خصوصاً في مواسم التدفئة والتبريد",
            "متفاوت بحسب المنطقة والموسم",
          ],
          [
            "النقل",
            "خطوط الأنابيب والغاز المسال",
            "الناقلات وخطوط الأنابيب",
          ],
          [
            "تأثير أوبك+",
            "غير مباشر في كثير من الحالات",
            "مؤثر في سياسات إنتاج النفط",
          ],
          [
            "التسعير",
            "وحدات الطاقة مثل MMBtu وMWh",
            "الدولار لكل برميل غالباً",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FUTURES TERM STRUCTURE
========================================================= */

function FuturesCurve() {
  const charts = [
    {
      title: "Contango",

      subtitle: "منحنى العقود الصاعد",

      color: "#176ac8",

      background: "#edf4fc",

      points: [
        [45, 180],
        [115, 145],
        [190, 105],
        [275, 70],
      ],

      description:
        "أسعار العقود الأبعد استحقاقاً أعلى من أسعار العقود الأقرب في المثال.",
    },
    {
      title: "Backwardation",

      subtitle: "منحنى العقود الهابط",

      color: "#dc2626",

      background: "#fef2f2",

      points: [
        [45, 60],
        [115, 105],
        [190, 145],
        [275, 175],
      ],

      description:
        "أسعار العقود الأقرب استحقاقاً أعلى من أسعار العقود الأبعد في المثال.",
    },
  ];

  return (
    <Panel
      title="هيكل أسعار العقود الآجلة للغاز الطبيعي"
      icon={<Layers3 size={22} />}
      footer="رسومات افتراضية لتوضيح أشكال منحنيات العقود الآجلة، وليست أسعاراً فعلية لعقود الغاز الطبيعي."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {charts.map((chart) => (
          <div
            key={chart.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div
              dir="ltr"
              style={{ color: chart.color }}
              className="text-center text-[18px] font-black sm:text-xl"
            >
              {chart.title}
            </div>

            <div className="mb-3 text-center text-[12px] font-bold text-[#102747] sm:text-sm">
              {chart.subtitle}
            </div>

            <svg
              viewBox="0 0 320 230"
              role="img"
              aria-label={chart.subtitle}
              className="!m-0 block h-auto w-full"
              style={{ direction: "ltr" }}
            >
              {[50, 95, 140, 185].map((y) => (
                <line
                  key={y}
                  x1="20"
                  x2="300"
                  y1={y}
                  y2={y}
                  stroke="#dce4ee"
                />
              ))}

              <polyline
                points={chart.points
                  .map(([x, y]) => `${x},${y}`)
                  .join(" ")}
                fill="none"
                stroke={chart.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {chart.points.map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="5"
                  fill="white"
                  stroke={chart.color}
                  strokeWidth="3"
                />
              ))}

              {[45, 115, 190, 275].map(
                (x, index) => (
                  <text
                    key={x}
                    x={x}
                    y="215"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="12"
                  >
                    M{index + 1}
                  </text>
                )
              )}
            </svg>

            <div
              className="rounded-lg p-3 text-[12px] leading-6 text-slate-700 sm:text-[13px]"
              style={{
                backgroundColor:
                  chart.background,
              }}
            >
              {chart.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL HENRY HUB PRICES
========================================================= */

const HISTORICAL_PRICES = [
  {
    year: "2020",
    price: 2.03,
  },
  {
    year: "2021",
    price: 3.89,
  },
  {
    year: "2022",
    price: 6.45,
  },
  {
    year: "2023",
    price: 2.53,
  },
  {
    year: "2024",
    price: 2.19,
  },
  {
    year: "2025",
    price: 3.52,
  },
];

function HistoricalGasPrices() {
  const maxScale = 7;

  const chartTop = 30;

  const chartBottom = 230;

  const chartHeight =
    chartBottom - chartTop;

  return (
    <Panel
      title="متوسط أسعار الغاز الطبيعي الأمريكي Henry Hub"
      icon={<BarChart3 size={22} />}
      footer={
        <>
          متوسط الأسعار الفورية السنوية
          بالدولار لكل مليون وحدة حرارية
          بريطانية، وفق سلسلة البيانات
          التاريخية المنشورة لدى{" "}
          <a
            href={SOURCES.eiaHistorical}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            إدارة معلومات الطاقة الأمريكية EIA
          </a>
          .
        </>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <div
          dir="ltr"
          className="mb-3 text-center text-[12px] font-bold text-slate-500 sm:text-sm"
        >
          Annual Average Spot Price
          (USD/MMBtu)
        </div>

        <svg
          viewBox="0 0 640 275"
          role="img"
          aria-label="متوسط أسعار الغاز الطبيعي الأمريكي من عام 2020 إلى عام 2025"
          className="!m-0 block h-auto w-full"
          style={{ direction: "ltr" }}
        >
          {[0, 2, 4, 6].map((value) => {
            const y =
              chartBottom -
              (value / maxScale) * chartHeight;

            return (
              <g key={value}>
                <line
                  x1="45"
                  x2="620"
                  y1={y}
                  y2={y}
                  stroke="#dce4ee"
                />

                <text
                  x="34"
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="13"
                >
                  ${value}
                </text>
              </g>
            );
          })}

          {HISTORICAL_PRICES.map(
            (item, index) => {
              const width = 52;

              const x = 67 + index * 95;

              const height =
                (item.price / maxScale) *
                chartHeight;

              const y =
                chartBottom - height;

              return (
                <g key={item.year}>
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    rx="5"
                    fill={
                      item.year === "2022"
                        ? "#d97706"
                        : "#176ac8"
                    }
                  />

                  <text
                    x={x + width / 2}
                    y={y - 9}
                    textAnchor="middle"
                    fill="#102747"
                    fontSize="15"
                    fontWeight="700"
                  >
                    ${item.price.toFixed(2)}
                  </text>

                  <text
                    x={x + width / 2}
                    y="255"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {item.year}
                  </text>
                </g>
              );
            }
          )}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {HISTORICAL_PRICES.map((item) => (
          <div
            key={item.year}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[12px] font-bold text-slate-500">
              {item.year}
            </div>

            <div
              dir="ltr"
              className={`mt-1 text-[20px] font-black ${
                item.year === "2022"
                  ? "text-amber-600"
                  : "text-[#176ac8]"
              }`}
            >
              ${item.price.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   NATURAL GAS PRICE DRIVERS
========================================================= */

function GasDriversOverview() {
  const drivers = [
    {
      icon: <Flame size={22} />,
      title: "الإنتاج",
      description:
        "الإنتاج المحلي والغاز المصاحب لإنتاج النفط.",
    },
    {
      icon: <Thermometer size={22} />,
      title: "الطقس",
      description:
        "التدفئة والتبريد وتوقعات درجات الحرارة.",
    },
    {
      icon: <Database size={22} />,
      title: "المخزونات",
      description:
        "مستويات التخزين والسحب والإضافات الأسبوعية.",
    },
    {
      icon: <Ship size={22} />,
      title: "الغاز المسال",
      description:
        "التصدير والاستيراد وقدرات التسييل.",
    },
    {
      icon: <Globe2 size={22} />,
      title: "الجيوسياسة",
      description:
        "الأزمات والعقوبات واضطرابات الإمدادات.",
    },
    {
      icon: <Factory size={22} />,
      title: "الطلب الصناعي",
      description:
        "الإنتاج الصناعي وتوليد الكهرباء.",
    },
    {
      icon: <Fuel size={22} />,
      title: "الوقود البديل",
      description:
        "أسعار النفط والفحم ومصادر الطاقة.",
    },
    {
      icon: <DollarSign size={22} />,
      title: "العملات",
      description:
        "الدولار وتكلفة الطاقة بالعملات المحلية.",
    },
    {
      icon: <BarChart3 size={22} />,
      title: "العقود الآجلة",
      description:
        "التوقعات والمضاربات وهيكل آجال الاستحقاق.",
    },
  ];

  return (
    <Panel
      title="أبرز العوامل المحركة لسوق الغاز الطبيعي"
      icon={<Activity size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3 sm:gap-3">
        {drivers.map((driver) => (
          <div
            key={driver.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              {driver.icon}
            </div>

            <div className="min-w-0">
              <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                {driver.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {driver.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE SCENARIOS
========================================================= */

function GasPriceScenarios() {
  const scenarios = [
    {
      title: "شتاء بارد ومخزونات منخفضة",

      icon: <Snowflake size={24} />,

      direction: "ضغوط صعودية محتملة",

      bullish: true,

      description:
        "زيادة استهلاك التدفئة وتسارع السحب من المخزونات، مع محدودية قدرة المعروض على الاستجابة السريعة.",
    },
    {
      title: "ارتفاع الإنتاج واعتدال الطقس",

      icon: <Flame size={24} />,

      direction: "ضغوط هبوطية محتملة",

      bullish: false,

      description:
        "زيادة الإمدادات بالتزامن مع تراجع احتياجات التدفئة أو التبريد.",
    },
    {
      title: "تعطل خط أنابيب رئيسي",

      icon: <AlertTriangle size={24} />,

      direction: "ارتفاع محتمل في السوق المتضررة",

      bullish: true,

      description:
        "انخفاض قدرة السوق المحلية على الحصول على الكميات المطلوبة من الغاز.",
    },
    {
      title: "تعطل محطة تصدير الغاز المسال",

      icon: <Ship size={24} />,

      direction: "استجابة مختلفة حسب المنطقة",

      bullish: null,

      description:
        "قد يزيد المعروض المحلي في الدولة المصدرة بينما تتعرض الأسواق المستوردة لضغوط ارتفاع.",
    },
    {
      title: "ارتفاع الحرارة في الصيف",

      icon: <Sun size={24} />,

      direction: "زيادة محتملة في الطلب",

      bullish: true,

      description:
        "ارتفاع الطلب على الكهرباء ومحطات التوليد التي تعمل بالغاز.",
    },
    {
      title: "ضعف النشاط الصناعي",

      icon: <Factory size={24} />,

      direction: "ضغوط هبوطية محتملة",

      bullish: false,

      description:
        "تراجع احتياجات المصانع والطاقة المستخدمة في العمليات الصناعية.",
    },
  ];

  return (
    <Panel
      title="سيناريوهات محتملة لتحركات أسعار الغاز الطبيعي"
      icon={<TrendingUp size={22} />}
      footer="السيناريوهات توضيحية، وتعتمد الاستجابة الفعلية للسعر على تفاعل جميع العوامل المؤثرة ومدى استيعاب السوق للحدث مسبقاً."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div
                  className={`mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold sm:text-[13px] ${
                    item.bullish === true
                      ? "text-emerald-700"
                      : item.bullish === false
                      ? "text-red-600"
                      : "text-amber-700"
                  }`}
                >
                  {item.bullish === true ? (
                    <TrendingUp size={15} />
                  ) : item.bullish === false ? (
                    <TrendingDown size={15} />
                  ) : (
                    <Activity size={15} />
                  )}

                  {item.direction}
                </div>
              </div>
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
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
      title: "تحديد السوق المرجعية",

      description:
        "تمييز أسعار Henry Hub الأمريكية عن TTF الأوروبية وJKM الآسيوية.",
    },
    {
      title: "متابعة الإنتاج والمخزونات",

      description:
        "دراسة التغيرات في الإنتاج ورصيد التخزين مقارنة بالمستويات الموسمية.",
    },
    {
      title: "متابعة توقعات الطقس",

      description:
        "معرفة التغيرات المحتملة في طلب التدفئة والتكييف.",
    },
    {
      title: "مراجعة الصادرات والإمدادات",

      description:
        "متابعة تشغيل محطات الغاز المسال وخطوط الأنابيب والأخبار المؤثرة.",
    },
    {
      title: "دراسة العقود الآجلة",

      description:
        "فهم اختلاف الأسعار بين العقود وتواريخ الاستحقاق والترحيل.",
    },
    {
      title: "ربط التحليل بالسياق الاقتصادي",

      description:
        "مراجعة النمو الصناعي وتوليد الكهرباء والعملات وأسعار الوقود البديل.",
    },
  ];

  return (
    <Panel
      title="كيفية تحليل سوق الغاز الطبيعي خطوة بخطوة"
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
      mistake:
        "يوجد سعر عالمي واحد للغاز الطبيعي.",

      correction:
        "تختلف الأسعار بين الأسواق الإقليمية بحسب الإمدادات والتخزين والنقل.",
    },
    {
      mistake:
        "الغاز الطبيعي يرتفع دائماً في الشتاء.",

      correction:
        "قد تستوعب الأسعار الطلب الشتوي مسبقاً، ويمكن أن ينخفض السعر عند اعتدال الطقس أو وفرة المخزونات.",
    },
    {
      mistake:
        "انخفاض المخزونات يعني ارتفاع الأسعار دائماً.",

      correction:
        "تعتمد الاستجابة على الفرق مع التوقعات ومستوى الإنتاج والظروف الموسمية.",
    },
    {
      mistake:
        "الغاز الطبيعي والنفط يتحركان دائماً معاً.",

      correction:
        "لكل سوق عوامل خاصة، وقد تختلف تحركاتهما بسبب الإنتاج والاستهلاك والبنية التحتية.",
    },
    {
      mistake:
        "سعر NGAS في المنصة يمثل جميع أسواق الغاز.",

      correction:
        "قد يكون السعر مرتبطاً بعقد مرجعي محدد، ولا يمثل بالضرورة الغاز الأوروبي أو الآسيوي.",
    },
    {
      mistake:
        "فرق السعر عند ترحيل العقد يمثل حركة فعلية مباشرة.",

      correction:
        "يمكن أن ينتج الفرق عن اختلاف أسعار استحقاقات العقود الآجلة.",
    },
  ];

  return (
    <Panel
      title="أخطاء شائعة عند تحليل أسعار الغاز الطبيعي"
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
      title: "توقعات أسعار النفط 2027",

      description:
        "تحليل مستقبل أسعار النفط والعرض والطلب العالمي.",

      href: LINKS.oilForecast,

      icon: <Fuel size={21} />,
    },
    {
      title: "كيفية تداول النفط",

      description:
        "تعرف على عقود النفط ورموزه وتكاليف تداوله.",

      href: LINKS.oilTrading,

      icon: <BarChart3 size={21} />,
    },
    {
      title: "تأثير قرارات أوبك على أسعار النفط",

      description:
        "فهم سياسات الإنتاج وتأثيرها على أسواق الطاقة.",

      href: LINKS.opec,

      icon: <Globe2 size={21} />,
    },
    {
      title: "مؤشر الدولار الأمريكي DXY",

      description:
        "تحليل قوة الدولار وعلاقته بالأسواق المالية.",

      href: LINKS.dxy,

      icon: <DollarSign size={21} />,
    },
    {
      title: "مؤشر الخوف VIX",

      description:
        "فهم تقلبات الأسواق وشهية المخاطرة.",

      href: LINKS.vix,

      icon: <Gauge size={21} />,
    },
    {
      title: "التحليل الأساسي",

      description:
        "دراسة المؤشرات الاقتصادية وعوامل العرض والطلب.",

      href: LINKS.fundamentalAnalysis,

      icon: <Landmark size={21} />,
    },
  ];

  return (
    <Panel
      title="مقالات وتقارير مرتبطة بأسواق الطاقة"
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
   OFFICIAL SOURCES
========================================================= */

function OfficialSources() {
  const sources = [
    {
      name: "U.S. Energy Information Administration",

      title: "إدارة معلومات الطاقة الأمريكية EIA",

      description:
        "بيانات إنتاج الغاز الطبيعي والمخزونات والأسعار والعوامل المؤثرة في سوق الطاقة الأمريكي.",

      href: SOURCES.eiaFactors,
    },
    {
      name: "International Energy Agency",

      title: "وكالة الطاقة الدولية IEA",

      description:
        "أبحاث أسواق الغاز العالمية والطاقة والتجارة الدولية وتحليل أزمات الإمدادات.",

      href: SOURCES.iea,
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
            className="group block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1 text-[14px] font-black text-[#102747] sm:text-[15px]">
                {source.title}
              </div>

              <ExternalLink
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </div>

            <div
              dir="ltr"
              className="mt-2 text-right text-[11px] font-bold text-[#176ac8] sm:text-[12px]"
            >
              {source.name}
            </div>

            <div className="mt-2 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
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

export default async function NaturalGasArabicPage() {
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
              الغاز الطبيعي
            </Strong>{" "}
            أحد أهم مصادر الطاقة في العالم،
            إذ يستخدم بصورة واسعة في
            توليد الكهرباء والتدفئة
            والعمليات الصناعية وإنتاج
            الأسمدة والمواد الكيميائية،
            ما يجعله جزءاً أساسياً من
            الاقتصاد العالمي وأسواق
            السلع والطاقة.
          </Paragraph>

          <Paragraph>
            وتتأثر أسعار الغاز الطبيعي
            بمجموعة من العوامل، أبرزها
            مستويات العرض والطلب والإنتاج
            والمخزونات وتوقعات الطقس،
            بالإضافة إلى صادرات الغاز
            الطبيعي المسال والأزمات
            الجيوسياسية وقدرات النقل
            والتخزين.
          </Paragraph>

          <Paragraph>
            وعلى عكس بعض السلع التي
            ترتبط بأسواق عالمية أكثر
            تكاملاً، يمكن أن تختلف
            أسعار الغاز الطبيعي بصورة
            كبيرة بين الولايات المتحدة
            وأوروبا وآسيا، نتيجة اختلاف
            مصادر الإمدادات والبنية
            التحتية وتكاليف النقل.
          </Paragraph>

          <Paragraph>
            في هذا التقرير من بروكر العرب،
            نستعرض أهم العوامل المؤثرة
            على أسعار الغاز الطبيعي،
            وكيفية قراءة بيانات المخزونات
            الأمريكية، وتأثير الطقس
            والغاز المسال والنفط
            والدولار، مع أمثلة تاريخية
            وسيناريوهات توضيحية تساعد
            على فهم تحركات أسواق الغاز.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="natural-gas-pricing"
        eyebrow="أسواق الطاقة العالمية"
        title="كيف يتم تسعير الغاز الطبيعي في الأسواق العالمية؟"
      >
        <Paragraph>
          يعتمد تسعير الغاز الطبيعي
          بصورة أساسية على التوازن
          بين الكميات المتاحة من
          الغاز والطلب الفعلي
          والمتوقع عليه، بالإضافة
          إلى الظروف الخاصة بالسوق
          التي يتم فيها تسليم الغاز
          أو تداوله.
        </Paragraph>

        <Paragraph>
          ويتميز سوق الغاز الطبيعي
          بارتباطه الوثيق بالبنية
          التحتية، إذ يحتاج إلى
          خطوط أنابيب ومنشآت تخزين،
          أو محطات تسييل وسفن
          متخصصة ومحطات استقبال
          لإتمام عمليات النقل
          لمسافات طويلة.
        </Paragraph>

        <Paragraph>
          ونتيجة لهذه الخصائص،
          قد تواجه إحدى المناطق
          نقصاً في الإمدادات
          وارتفاعاً في الأسعار،
          بينما تتوفر كميات كافية
          من الغاز في منطقة أخرى
          يصعب نقلها إليها بسرعة.
        </Paragraph>

        <SubHeading>
          ما وحدة قياس سعر الغاز الطبيعي؟
        </SubHeading>

        <Paragraph>
          يستخدم الغاز الطبيعي عدة
          وحدات لقياس الكمية أو
          المحتوى الحراري، وتختلف
          وحدات التسعير حسب المنطقة
          ونوع السوق والعقد المالي.
        </Paragraph>

        <Panel
          title="أشهر وحدات قياس وتسعير الغاز الطبيعي"
          icon={<Calculator size={22} />}
        >
          <DataTable
            headers={[
              "الوحدة",
              "المعنى",
              "الاستخدام",
            ]}
            rows={[
              [
                "MMBtu",
                "مليون وحدة حرارية بريطانية",
                "تسعير الغاز الأمريكي والعديد من شحنات LNG",
              ],
              [
                "MWh",
                "ميغاواط ساعة",
                "تسعير الطاقة والغاز في الأسواق الأوروبية",
              ],
              [
                "Bcf",
                "مليار قدم مكعبة",
                "قياس كميات الغاز والمخزونات الأمريكية",
              ],
              [
                "Bcm",
                "مليار متر مكعب",
                "قياس الإنتاج والاستهلاك والتجارة الدولية",
              ],
              [
                "Bcf/d",
                "مليار قدم مكعبة يومياً",
                "قياس معدلات الإنتاج أو التدفقات اليومية",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ولذلك فإن سعر الغاز الأمريكي
          البالغ مثلاً 3 دولارات لكل
          MMBtu لا يمكن مقارنته بصورة
          مباشرة مع سعر الغاز الأوروبي
          البالغ 30 يورو لكل MWh،
          دون توحيد العملة ووحدة الطاقة
          وطبيعة فترة التسليم.
        </Paragraph>

        <Note title="الغاز الطبيعي ليس له سعر عالمي موحد">
          عند قراءة خبر عن ارتفاع أسعار
          الغاز الطبيعي، يجب تحديد السوق
          المرجعية والعقد ووحدة القياس
          والفترة الزمنية قبل تفسير
          الحركة السعرية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="global-gas-markets"
        eyebrow="مؤشرات تسعير الغاز"
        title="الفرق بين أسواق الغاز الطبيعي الأمريكية والأوروبية والآسيوية"
      >
        <Paragraph>
          تعتمد أسواق الغاز العالمية
          على عدد من المؤشرات المرجعية
          التي تستخدم في تسعير الغاز
          الفوري والعقود الآجلة
          واتفاقيات شراء الطاقة.
        </Paragraph>

        <GlobalGasMarkets />

        <SubHeading>
          مؤشر Henry Hub الأمريكي
        </SubHeading>

        <Paragraph>
          يعتبر Henry Hub أحد أهم
          مراكز تجميع وتسعير الغاز
          الطبيعي في الولايات المتحدة،
          ويقع في ولاية لويزيانا.
          ويستخدم سعره مرجعاً أساسياً
          للغاز الأمريكي ولعقود
          الغاز الطبيعي الآجلة المرتبطة
          به.
        </Paragraph>

        <Paragraph>
          ويتأثر سعر Henry Hub
          بالإنتاج الأمريكي المحلي
          ومخزونات الغاز والطقس
          والطلب على الكهرباء
          وصادرات الغاز الطبيعي
          المسال.
        </Paragraph>

        <SubHeading>
          مؤشر TTF الأوروبي
        </SubHeading>

        <Paragraph>
          يعد مركز التداول الهولندي
          Title Transfer Facility،
          المعروف باسم TTF، أحد
          المراجع المهمة لتسعير
          الغاز الطبيعي في أوروبا.
        </Paragraph>

        <Paragraph>
          وتتأثر أسعاره بصورة كبيرة
          بمستويات التخزين الأوروبية
          والواردات عبر خطوط الأنابيب
          وشحنات الغاز الطبيعي
          المسال وتوقعات الطلب
          خلال الشتاء.
        </Paragraph>

        <SubHeading>
          مؤشر JKM في آسيا
        </SubHeading>

        <Paragraph>
          يستخدم Japan Korea Marker
          أو JKM مؤشراً مرجعياً
          مهماً لتقييم أسعار
          الشحنات الفورية للغاز
          الطبيعي المسال التي يتم
          تسليمها في شمال شرق آسيا.
        </Paragraph>

        <Paragraph>
          وتتأثر هذه السوق بالطلب
          الآسيوي على الطاقة،
          وقدرات الشحن والمنافسة
          مع المستوردين الأوروبيين
          على شحنات الغاز المتاحة
          عالمياً.
        </Paragraph>

        <SubHeading>
          لماذا قد يكون الغاز الأوروبي أغلى من الغاز الأمريكي؟
        </SubHeading>

        <Paragraph>
          يرتبط الفرق بين الأسعار
          الإقليمية بتكلفة نقل
          الغاز وتسييله وشحنه
          وإعادة تحويله إلى الحالة
          الغازية، بالإضافة إلى
          ظروف العرض والطلب
          المختلفة في كل سوق.
        </Paragraph>

        <Paragraph>
          وقد يرتفع سعر الغاز في
          أوروبا بسبب اضطراب
          الواردات، رغم أن الإنتاج
          المحلي الأمريكي مستقر
          أو مرتفع. وفي المقابل،
          قد ترتفع الأسعار الأمريكية
          نتيجة موجة برد محلية
          لا تؤثر بالدرجة نفسها
          على الأسواق الأوروبية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="supply-demand"
        eyebrow="أساسيات العرض والطلب"
        title="تأثير العرض والطلب والإنتاج العالمي على أسعار الغاز الطبيعي"
      >
        <Paragraph>
          يمثل العرض والطلب العامل
          الأساسي الذي يحدد ظروف
          سوق الغاز، إلا أن قدرة
          الإنتاج والاستهلاك على
          التغير بسرعة تكون محدودة
          في كثير من الحالات.
        </Paragraph>

        <Paragraph>
          فقد يستغرق توسيع الإنتاج أو
          إنشاء خطوط الأنابيب أو
          محطات الغاز المسال فترات
          طويلة، في حين يمكن أن
          يرتفع استهلاك الغاز
          بصورة مفاجئة بسبب تغير
          الطقس.
        </Paragraph>

        <SupplyDemandDiagram />

        <SubHeading>
          تأثير ارتفاع إنتاج الغاز الطبيعي
        </SubHeading>

        <Paragraph>
          يمكن لزيادة الإنتاج المحلي
          أو تطوير حقول جديدة أن
          ترفع المعروض من الغاز
          وتؤدي إلى ضغوط انخفاض
          الأسعار إذا لم يتزامن
          ذلك مع زيادة مماثلة
          في الطلب أو الصادرات أو
          الكميات المخزنة.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يؤدي
          تراجع الإنتاج بسبب أعمال
          الصيانة أو الظروف الجوية
          أو انخفاض النشاط الاستثماري
          إلى تشديد ظروف المعروض.
        </Paragraph>

        <SubHeading>
          ما هو الغاز المصاحب لإنتاج النفط؟
        </SubHeading>

        <Paragraph>
          يتم إنتاج جزء من الغاز
          الطبيعي بالتزامن مع
          استخراج النفط الخام،
          ويعرف باسم الغاز المصاحب
          Associated Gas.
        </Paragraph>

        <Paragraph>
          وقد تشجع أسعار النفط
          المرتفعة شركات الطاقة على
          زيادة إنتاج النفط، مما
          يؤدي في بعض المناطق
          إلى زيادة إنتاج الغاز
          المصاحب، حتى دون حدوث
          ارتفاع مماثل في أسعار
          الغاز الطبيعي.
        </Paragraph>

        <SubHeading>
          لماذا تتغير الأسعار بسرعة؟
        </SubHeading>

        <Paragraph>
          عندما يواجه السوق زيادة
          مفاجئة في الطلب مع محدودية
          القدرة على رفع الإنتاج
          أو سحب المزيد من المخزونات،
          يمكن أن ترتفع الأسعار
          بصورة كبيرة حتى يصبح
          المعروض المتاح متناسباً
          مع الاستهلاك.
        </Paragraph>

        <Paragraph>
          ويظهر هذا التأثير بصورة
          واضحة خلال موجات البرد
          الشديدة أو عند تعطل
          منشآت رئيسية في منظومة
          إنتاج ونقل الغاز.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="weather-seasonality"
        eyebrow="الموسمية والظروف الجوية"
        title="تأثير الطقس وموسمية أسعار الغاز الطبيعي"
      >
        <Paragraph>
          يعد الطقس أحد أهم العوامل
          قصيرة الأجل التي تؤثر
          في الطلب على الغاز
          الطبيعي، خصوصاً في
          الولايات المتحدة والمناطق
          التي تعتمد على الغاز في
          التدفئة وتوليد الكهرباء.
        </Paragraph>

        <SeasonalityChart />

        <SubHeading>
          لماذا يرتفع الطلب على الغاز في الشتاء؟
        </SubHeading>

        <Paragraph>
          يؤدي انخفاض درجات الحرارة
          إلى زيادة احتياجات تدفئة
          المنازل والمباني، وقد
          يرتفع استهلاك الغاز بصورة
          ملحوظة خلال موجات البرد
          التي تشمل مناطق واسعة.
        </Paragraph>

        <Paragraph>
          وتزداد أهمية هذه الزيادة عندما
          تكون مستويات المخزونات
          منخفضة أو عندما يتزامن
          ارتفاع الطلب مع اضطراب
          الإنتاج نتيجة تجمد بعض
          معدات ومنشآت الغاز.
        </Paragraph>

        <SubHeading>
          لماذا قد ترتفع أسعار الغاز في الصيف؟
        </SubHeading>

        <Paragraph>
          رغم انخفاض احتياجات
          التدفئة خلال الصيف، يمكن
          لدرجات الحرارة المرتفعة
          أن تزيد الطلب على
          الكهرباء المستخدمة في
          تشغيل أجهزة التكييف.
        </Paragraph>

        <Paragraph>
          وفي الأسواق التي تعتمد
          على محطات الكهرباء العاملة
          بالغاز الطبيعي، قد يؤدي
          ارتفاع استهلاك الكهرباء
          إلى زيادة الطلب على الغاز.
        </Paragraph>

        <WeatherFactors />

        <SubHeading>
          تأثير توقعات الطقس قبل تغير درجات الحرارة
        </SubHeading>

        <Paragraph>
          لا تنتظر أسواق الغاز حدوث
          موجة البرد أو الحر فعلياً،
          إذ يمكن أن تتغير أسعار
          العقود الآجلة بمجرد تعديل
          توقعات الطقس للفترات المقبلة.
        </Paragraph>

        <Paragraph>
          فإذا كانت السوق تتوقع
          شتاءً بارداً ثم أشارت
          التوقعات الجديدة إلى
          درجات حرارة أكثر اعتدالاً،
          قد تتراجع أسعار الغاز
          حتى لو بقيت درجات
          الحرارة منخفضة.
        </Paragraph>

        <Note title="الموسمية لا تعني ارتفاع الأسعار أو انخفاضها دائماً">
          تتغير الأسعار وفق توقعات
          السوق مقارنة بالظروف
          الفعلية، وقد يتم تسعير
          زيادة الطلب الشتوي أو
          الصيفي قبل حدوثه بفترة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="gas-inventories"
        eyebrow="البيانات الاقتصادية الأمريكية"
        title="تقرير مخزونات الغاز الطبيعي الأمريكي وتأثيره على الأسعار"
      >
        <Paragraph>
          يعتبر التقرير الأسبوعي
          لمخزونات الغاز الطبيعي
          الصادر عن إدارة معلومات
          الطاقة الأمريكية EIA
          من أهم البيانات التي
          يتابعها المشاركون في
          سوق الغاز الأمريكي.
        </Paragraph>

        <Paragraph>
          ويعرض التقرير تقديرات
          كميات الغاز القابل للسحب
          من منشآت التخزين تحت
          الأرض، ويشار إليه باسم
          Weekly Natural Gas
          Storage Report.
        </Paragraph>

        <SubHeading>
          ما الفرق بين إضافة الغاز إلى المخزون والسحب منه؟
        </SubHeading>

        <Paragraph>
          خلال فترات ارتفاع الإنتاج
          مقارنة بالاستهلاك، يمكن
          إضافة كميات من الغاز
          إلى منشآت التخزين، وهو
          ما يعرف بعملية الحقن
          أو الإضافة Injection.
        </Paragraph>

        <Paragraph>
          وعندما تحتاج السوق إلى
          كميات إضافية لتلبية
          الاستهلاك، يمكن سحب
          الغاز من منشآت التخزين،
          وتعرف هذه العملية باسم
          Withdrawal.
        </Paragraph>

        <Panel
          title="معنى الإشارات الإيجابية والسلبية في تقرير المخزونات"
          icon={<Database size={22} />}
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-blue-200 bg-white p-3 text-center sm:p-4">
              <TrendingUp
                size={25}
                className="mx-auto mb-2 text-[#176ac8]"
              />

              <div
                dir="ltr"
                className="text-[21px] font-black text-[#176ac8] sm:text-[27px]"
              >
                +50 Bcf
              </div>

              <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                إضافة إلى المخزونات
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                ارتفاع صافي المخزون
                بمقدار 50 مليار قدم مكعبة.
              </div>
            </div>

            <div className="rounded-xl border border-red-200 bg-white p-3 text-center sm:p-4">
              <TrendingDown
                size={25}
                className="mx-auto mb-2 text-red-600"
              />

              <div
                dir="ltr"
                className="text-[21px] font-black text-red-600 sm:text-[27px]"
              >
                -50 Bcf
              </div>

              <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                سحب من المخزونات
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                انخفاض صافي المخزون
                بمقدار 50 مليار قدم مكعبة.
              </div>
            </div>
          </div>
        </Panel>

        <SubHeading>
          كيفية قراءة تقرير مخزونات الغاز الطبيعي
        </SubHeading>

        <Paragraph>
          لا يكفي معرفة ما إذا كانت
          المخزونات قد ارتفعت أو
          انخفضت، إذ يهتم المشاركون
          في السوق أيضاً بمقدار
          التغير مقارنة بالتوقعات
          السابقة.
        </Paragraph>

        <StorageReportExample />

        <Paragraph>
          في المثال السابق، بلغ
          السحب الفعلي من المخزونات
          100 مليار قدم مكعبة،
          مقابل توقعات بسحب 70
          ملياراً. وقد يشير ذلك
          إلى زيادة الطلب أو
          محدودية المعروض بصورة
          أكبر مما كانت تتوقعه السوق.
        </Paragraph>

        <StorageReactionTable />

        <SubHeading>
          أهمية مقارنة المخزونات بمتوسط خمس سنوات
        </SubHeading>

        <Paragraph>
          توفر مقارنة المخزون الحالي
          بمتوسط المخزونات خلال
          الفترة نفسها من السنوات
          الخمس السابقة مرجعاً
          يساعد على فهم ما إذا
          كان مستوى التخزين مرتفعاً
          أو منخفضاً نسبياً وفق
          الموسم.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، قد يكون
          المخزون الأمريكي عند
          2,700 مليار قدم مكعبة،
          مقابل متوسط موسمي يبلغ
          2,900 مليار قدم مكعبة.
          وفي هذه الحالة يكون
          المخزون أقل من المتوسط
          بنحو 200 مليار قدم مكعبة،
          أي ما يقارب 6.9%.
        </Paragraph>

        <SubHeading>
          متى يصدر تقرير مخزونات الغاز الطبيعي؟
        </SubHeading>

        <Paragraph>
          يصدر التقرير عادة يوم
          الخميس من كل أسبوع الساعة
          10:30 صباحاً بتوقيت شرق
          الولايات المتحدة، مع
          استثناءات محتملة خلال
          العطلات الرسمية.
        </Paragraph>

        <StorageReleaseTimes />

        <Paragraph>
          ومن خلال{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي لبروكر العرب
          </ArticleLink>
          ، يمكن متابعة مواعيد
          البيانات الاقتصادية
          المؤثرة في أسواق الطاقة
          والتغيرات في التوقيت
          وفق المنطقة الزمنية.
        </Paragraph>

        <Note title="مفاجأة المخزون ليست العامل الوحيد المؤثر">
          قد تكون قراءة المخزونات
          أقل أو أعلى من المتوقع،
          بينما يتحرك سعر الغاز
          بصورة مختلفة نتيجة تغير
          توقعات الطقس أو الإنتاج
          أو الصادرات أو استيعاب
          السوق لهذه التطورات مسبقاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="lng-exports"
        eyebrow="التجارة العالمية للغاز"
        title="تأثير الغاز الطبيعي المسال LNG والصادرات العالمية"
      >
        <Paragraph>
          الغاز الطبيعي المسال
          Liquefied Natural Gas
          أو LNG هو الغاز بعد
          تبريده إلى نحو 162
          درجة مئوية تحت الصفر
          عند ظروف مناسبة، بهدف
          تحويله إلى سائل يسهل
          نقله وتخزينه بكثافة
          أعلى.
        </Paragraph>

        <Paragraph>
          وقد ساهم توسع صناعة
          الغاز المسال في ربط
          الأسواق التي كانت تعتمد
          بدرجة كبيرة على خطوط
          الأنابيب والإمدادات
          الإقليمية.
        </Paragraph>

        <LngSupplyChain />

        <SubHeading>
          كيف تؤثر صادرات الغاز المسال على الأسعار الأمريكية؟
        </SubHeading>

        <Paragraph>
          عندما ترتفع كميات الغاز
          الطبيعي المستخدمة لتغذية
          محطات التسييل والتصدير
          الأمريكية، يمكن أن يزداد
          الطلب على الغاز داخل
          الولايات المتحدة.
        </Paragraph>

        <Paragraph>
          وإذا لم ترتفع الإمدادات
          المحلية بالتزامن مع زيادة
          هذا الطلب، فقد يؤدي ذلك
          إلى تشديد توازن السوق
          وارتفاع الأسعار المرجعية
          الأمريكية.
        </Paragraph>

        <SubHeading>
          ماذا يحدث عند تعطل محطة لتصدير الغاز المسال؟
        </SubHeading>

        <Paragraph>
          يوضح هذا السيناريو سبب
          اختلاف استجابة الأسعار
          بين الأسواق الإقليمية.
          فقد يؤدي تعطل محطة تصدير
          أمريكية إلى انخفاض الطلب
          المحلي على الغاز المخصص
          للتسييل، وزيادة الكميات
          المتاحة داخل الولايات
          المتحدة.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يؤدي
          انخفاض الشحنات المتاحة
          للمستوردين في أوروبا
          أو آسيا إلى ارتفاع
          الضغوط السعرية لديهم،
          خصوصاً إذا كانت البدائل
          محدودة.
        </Paragraph>

        <Panel
          title="الأثر المحتمل لتعطل محطة تصدير أمريكية"
          icon={<Ship size={22} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
              <TrendingDown
                size={26}
                className="mx-auto mb-3 text-emerald-700"
              />

              <div className="text-[15px] font-black text-[#102747]">
                السوق الأمريكية
              </div>

              <div className="mt-2 font-bold text-emerald-700">
                زيادة محتملة في المعروض المحلي
              </div>

              <div className="mt-2 text-[12px] leading-6 text-slate-600">
                قد تتراجع الضغوط على الأسعار
                نتيجة انخفاض استهلاك الغاز
                المخصص للتصدير.
              </div>
            </div>

            <div className="rounded-xl border border-red-100 bg-white p-4 text-center">
              <TrendingUp
                size={26}
                className="mx-auto mb-3 text-red-600"
              />

              <div className="text-[15px] font-black text-[#102747]">
                الأسواق المستوردة
              </div>

              <div className="mt-2 font-bold text-red-600">
                نقص محتمل في الشحنات
              </div>

              <div className="mt-2 text-[12px] leading-6 text-slate-600">
                قد ترتفع تكلفة شراء الغاز
                من مصادر بديلة.
              </div>
            </div>
          </div>
        </Panel>

        <Paragraph>
          يوضح ذلك أن الخبر نفسه يمكن
          أن تكون له نتائج مختلفة
          على Henry Hub وTTF وJKM،
          بحسب دور كل سوق في منظومة
          إنتاج الغاز واستهلاكه
          وتجارته العالمية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FEATURED XM BROKER CARD
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="geopolitical-risks"
        eyebrow="المخاطر الجيوسياسية"
        title="تأثير الحروب والأزمات الجيوسياسية على أسعار الغاز الطبيعي"
      >
        <Paragraph>
          يمكن أن تؤثر الأحداث
          الجيوسياسية في أسعار
          الغاز الطبيعي عندما تهدد
          استمرار الإنتاج أو النقل
          أو الاستيراد والتصدير.
        </Paragraph>

        <Paragraph>
          وقد ترتفع الأسعار بمجرد
          زيادة المخاوف بشأن
          الإمدادات المستقبلية،
          حتى قبل حدوث انخفاض
          فعلي في كميات الغاز
          المتاحة.
        </Paragraph>

        <SubHeading>
          أهمية أمن إمدادات الطاقة
        </SubHeading>

        <Paragraph>
          تعتمد بعض الاقتصادات
          بصورة كبيرة على استيراد
          الغاز الطبيعي، ولذلك
          قد يكون تعطل مورد رئيسي
          أكثر تأثيراً في أسعارها
          من تأثيره في الدول التي
          تمتلك إنتاجاً محلياً
          ومصادر توريد متنوعة.
        </Paragraph>

        <SubHeading>
          تأثير العقوبات والقيود التجارية
        </SubHeading>

        <Paragraph>
          قد تؤدي العقوبات والقيود
          المتعلقة بتجارة الطاقة
          إلى تغيير مسارات الإمدادات
          أو زيادة تكاليف النقل
          والتأمين أو تقليل عدد
          الموردين المتاحين لبعض
          الأسواق.
        </Paragraph>

        <Paragraph>
          ومن المهم التمييز بين
          اضطرابات تؤدي إلى تراجع
          فعلي في المعروض العالمي،
          وأحداث تغير اتجاه
          الشحنات وتوزيعها بين
          الأسواق دون تقليل إجمالي
          الإنتاج بالقدر نفسه.
        </Paragraph>

        <SubHeading>
          تأثير شهية المخاطرة في الأسواق العالمية
        </SubHeading>

        <Paragraph>
          قد تتزامن التوترات
          الجيوسياسية مع زيادة
          التقلبات في الأسواق
          المالية، وتغير توقعات
          المستثمرين بشأن النمو
          العالمي والتضخم والطلب
          على الطاقة.
        </Paragraph>

        <Paragraph>
          وتوفر متابعة{" "}
          <ArticleLink href={LINKS.vix}>
            مؤشر الخوف VIX
          </ArticleLink>{" "}
          سياقاً إضافياً لفهم
          ظروف المخاطرة في
          الأسواق المالية، لكنه
          ليس مؤشراً مباشراً
          لتقلب أسعار الغاز
          الطبيعي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="infrastructure"
        eyebrow="البنية التحتية والتخزين"
        title="تأثير خطوط الأنابيب ومنشآت التخزين على أسعار الغاز"
      >
        <Paragraph>
          تختلف طبيعة نقل الغاز
          الطبيعي عن كثير من
          السلع الأخرى، إذ يعتمد
          توافره في الأسواق بصورة
          كبيرة على القدرة الفعلية
          لمنشآت النقل والتخزين
          على إيصال الكميات المطلوبة
          في الوقت المناسب.
        </Paragraph>

        <SubHeading>
          خطوط الأنابيب Pipeline Capacity
        </SubHeading>

        <Paragraph>
          حتى عندما يكون الإنتاج
          مرتفعاً، قد يؤدي عدم
          توفر سعة كافية في
          خطوط الأنابيب إلى عدم
          القدرة على نقل الغاز
          من مناطق الإنتاج إلى
          مناطق الاستهلاك.
        </Paragraph>

        <Paragraph>
          وقد يتسبب ذلك بانخفاض
          أسعار الغاز في منطقة
          تمتلك إنتاجاً فائضاً،
          بينما ترتفع الأسعار في
          منطقة أخرى تواجه نقصاً
          في الإمدادات.
        </Paragraph>

        <SubHeading>
          منشآت التخزين وتوازن الطلب الموسمي
        </SubHeading>

        <Paragraph>
          تساعد منشآت التخزين على
          الاحتفاظ بكميات الغاز
          خلال الفترات التي يكون
          المعروض فيها كافياً،
          وإعادة ضخ هذه الكميات
          في السوق عند زيادة
          الاستهلاك أو تراجع
          الإمدادات.
        </Paragraph>

        <Paragraph>
          لكن القدرة على السحب
          من المخزون ليست غير
          محدودة، إذ تتأثر
          بخصائص المنشآت وقدرات
          خطوط الأنابيب ومعدلات
          السحب والضغط وغيرها
          من العوامل التشغيلية.
        </Paragraph>

        <SubHeading>
          ماذا يحدث إذا امتلأت المخزونات؟
        </SubHeading>

        <Paragraph>
          عندما يقترب التخزين
          من قدرته الفعلية القصوى
          في بعض المناطق، قد
          تتراجع قدرة السوق على
          استيعاب الإنتاج الفائض.
          ويمكن أن يؤدي ذلك إلى
          ضغوط إضافية على الأسعار
          المحلية إذا لم تتوفر
          طرق بديلة لاستهلاك الغاز
          أو تصديره.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="gas-oil-correlation"
        eyebrow="العلاقات بين أسواق الطاقة"
        title="العلاقة بين أسعار الغاز الطبيعي والنفط الخام"
      >
        <Paragraph>
          رغم انتماء النفط والغاز
          الطبيعي إلى أسواق الطاقة
          واعتمادهما على عوامل
          اقتصادية مشتركة، فإن
          أسعار السلعتين لا تتحرك
          بالضرورة في الاتجاه
          نفسه.
        </Paragraph>

        <GasOilComparison />

        <SubHeading>
          متى يتحرك النفط والغاز في الاتجاه نفسه؟
        </SubHeading>

        <Paragraph>
          قد يستفيد النفط والغاز
          من ارتفاع الطلب العالمي
          على الطاقة خلال فترات
          النمو الاقتصادي، كما قد
          يتأثران معاً بالأحداث
          الجيوسياسية التي تهدد
          استمرار الإمدادات.
        </Paragraph>

        <Paragraph>
          ويمكن أيضاً لارتفاع سعر
          أحد أنواع الوقود أن
          يزيد الطلب على الوقود
          البديل عندما تتوفر
          الإمكانية التقنية
          والاقتصادية لاستبداله.
        </Paragraph>

        <SubHeading>
          لماذا يمكن أن يرتفع النفط وينخفض الغاز؟
        </SubHeading>

        <Paragraph>
          إذا شجع ارتفاع أسعار
          النفط الشركات على توسيع
          إنتاجه، فقد ترتفع كميات
          الغاز المصاحب للإنتاج.
          وقد يؤدي ذلك إلى زيادة
          معروض الغاز والضغط على
          أسعاره حتى مع استمرار
          ارتفاع النفط.
        </Paragraph>

        <Paragraph>
          بالإضافة إلى ذلك، قد
          تؤثر قرارات إنتاج النفط
          أو اضطرابات الإمدادات
          البحرية في النفط بصورة
          مختلفة عن الغاز المحلي
          الذي يتم نقله عبر
          خطوط الأنابيب.
        </Paragraph>

        <SubHeading>
          هل تؤثر قرارات أوبك+ في أسعار الغاز؟
        </SubHeading>

        <Paragraph>
          تستهدف سياسات الإنتاج
          الرئيسية لأوبك+ سوق
          النفط الخام، وليست
          آلية مباشرة لتحديد
          أسعار الغاز الطبيعي.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد تؤثر هذه
          السياسات بصورة غير
          مباشرة في سوق الغاز
          من خلال أسعار الوقود
          البديل والإنتاج المصاحب
          والعقود طويلة الأجل
          المرتبطة بأسعار النفط.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على تقرير{" "}
          <ArticleLink href={LINKS.opec}>
            تأثير قرارات أوبك على أسعار النفط
          </ArticleLink>{" "}
          ومقالة{" "}
          <ArticleLink href={LINKS.oilForecast}>
            توقعات أسعار النفط لعام 2027
          </ArticleLink>{" "}
          لفهم العوامل المؤثرة في
          سوق الطاقة بصورة أوسع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gas-dollar-correlation"
        eyebrow="العملات وأسعار السلع"
        title="علاقة أسعار الغاز الطبيعي بالدولار الأمريكي"
      >
        <Paragraph>
          يتم تسعير الغاز الطبيعي
          الأمريكي والعديد من
          عقود الغاز المسال
          الدولية بالدولار الأمريكي،
          ما يجعل تغير سعر
          الدولار مؤثراً في تكلفة
          شراء الطاقة بالعملات
          المحلية لدى الدول
          المستوردة.
        </Paragraph>

        <Paragraph>
          وعندما يرتفع الدولار أمام
          عملة الدولة المستوردة،
          يمكن أن ترتفع تكلفة
          الطاقة الفعلية على
          الشركات والمستهلكين،
          حتى إذا بقي سعر الغاز
          بالدولار دون تغيير.
        </Paragraph>

        <Panel
          title="مثال على تأثير تغير أسعار العملات في تكلفة الغاز"
          icon={<Calculator size={22} />}
          footer="مثال افتراضي لسعر غاز يبلغ 10 دولارات لكل MMBtu لدى مستورد يدفع باليورو، قبل تكاليف النقل والضرائب والرسوم."
        >
          <DataTable
            headers={[
              "الحالة",
              "سعر الغاز بالدولار",
              "EUR/USD",
              "التكلفة باليورو",
            ]}
            rows={[
              [
                "الحالة الأولى",

                <span key="usd1" dir="ltr">
                  $10.00
                </span>,

                <span key="fx1" dir="ltr">
                  1.10
                </span>,

                <span
                  key="eur1"
                  dir="ltr"
                  className="font-bold"
                >
                  €9.09
                </span>,
              ],
              [
                "ارتفاع الدولار",

                <span key="usd2" dir="ltr">
                  $10.00
                </span>,

                <span key="fx2" dir="ltr">
                  1.00
                </span>,

                <span
                  key="eur2"
                  dir="ltr"
                  className="font-bold text-red-600"
                >
                  €10.00
                </span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          في هذا المثال بقي سعر
          الغاز بالدولار ثابتاً،
          لكن تكلفة شرائه باليورو
          ارتفعت بنحو 10% نتيجة
          تغير سعر الصرف.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا توجد علاقة
          عكسية ثابتة بين{" "}
          <ArticleLink href={LINKS.dxy}>
            مؤشر الدولار الأمريكي DXY
          </ArticleLink>{" "}
          وأسعار الغاز الطبيعي،
          إذ يمكن أن يكون تأثير
          الطقس والمخزونات والإنتاج
          أكبر بكثير من تأثير
          تغير العملة في بعض الفترات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="economic-growth"
        eyebrow="الاقتصاد والاستهلاك"
        title="تأثير النمو الاقتصادي وتوليد الكهرباء على الطلب على الغاز"
      >
        <Paragraph>
          يستخدم الغاز الطبيعي
          في العديد من القطاعات
          الاقتصادية، ويعتمد
          جزء مهم من الطلب عليه
          على النشاط الصناعي
          واستهلاك الكهرباء وأساليب
          التدفئة والطاقة المستخدمة
          في كل دولة.
        </Paragraph>

        <SubHeading>
          تأثير النشاط الصناعي
        </SubHeading>

        <Paragraph>
          تعتمد قطاعات صناعية
          متعددة على الغاز الطبيعي
          مصدراً للطاقة أو مادة
          أولية، ومنها صناعة
          الأسمدة والمواد الكيميائية
          وبعض عمليات إنتاج
          المعادن والمنتجات
          الصناعية.
        </Paragraph>

        <Paragraph>
          وقد يؤدي توسع النشاط
          الصناعي إلى زيادة
          الطلب على الغاز، بينما
          يمكن أن يؤدي الركود
          أو انخفاض الإنتاج
          الصناعي إلى تراجع
          الاستهلاك.
        </Paragraph>

        <SubHeading>
          تأثير الطلب على الكهرباء
        </SubHeading>

        <Paragraph>
          تستخدم محطات توليد
          الكهرباء الغاز الطبيعي
          لتلبية جزء من احتياجات
          الطاقة، وقد تتغير
          كميات الغاز المطلوبة
          وفق الاستهلاك اليومي
          والطقس ومزيج التوليد.
        </Paragraph>

        <Paragraph>
          كما يمكن أن يؤثر
          انخفاض إنتاج الطاقة
          الكهرومائية أو النووية
          أو المتجددة بصورة
          مؤقتة في الحاجة إلى
          تشغيل محطات الغاز
          لتغطية الطلب على
          الكهرباء، بحسب نظام
          الطاقة المحلي.
        </Paragraph>

        <SubHeading>
          تأثير أسعار الفائدة والتضخم
        </SubHeading>

        <Paragraph>
          تؤثر أسعار الفائدة
          في النشاط الاقتصادي
          وتكاليف التمويل والاستثمار،
          وقد ينعكس ذلك على
          الطلب الصناعي ومشروعات
          إنتاج الطاقة الجديدة.
        </Paragraph>

        <Paragraph>
          وفي المقابل، يمكن أن
          يؤدي ارتفاع أسعار
          الغاز إلى زيادة تكاليف
          الكهرباء والتدفئة
          والصناعة، ما قد يساهم
          في زيادة الضغوط التضخمية
          داخل الاقتصادات المستهلكة.
        </Paragraph>

        <Paragraph>
          وتوفر متابعة{" "}
          <ArticleLink href={LINKS.interestRates}>
            أسعار الفائدة العالمية
          </ArticleLink>{" "}
          ومؤشرات النمو والتضخم
          إطاراً لفهم العلاقة
          بين الاقتصاد وأسواق
          الطاقة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="futures-markets"
        eyebrow="العقود الآجلة للغاز الطبيعي"
        title="تأثير العقود الآجلة والمضاربات على أسعار الغاز الطبيعي"
      >
        <Paragraph>
          توفر أسواق العقود الآجلة
          آلية لتسعير الغاز الطبيعي
          للتسليم أو التسوية في
          مواعيد مستقبلية، وتستخدمها
          شركات الطاقة والمستهلكون
          والمستثمرون لأغراض متعددة،
          تشمل التحوط والتعرض
          لتغيرات الأسعار.
        </Paragraph>

        <SubHeading>
          الفرق بين السعر الفوري وسعر العقد الآجل
        </SubHeading>

        <Paragraph>
          يرتبط السعر الفوري
          Spot Price بظروف
          العرض والطلب للتسليم
          القريب، في حين تعكس
          أسعار العقود الآجلة
          ظروف السوق وتكاليف
          التخزين والموسمية
          والتوقعات المتعلقة بفترة
          الاستحقاق.
        </Paragraph>

        <Paragraph>
          ولهذا يمكن أن يختلف
          سعر عقد الغاز المخصص
          للتسليم في الشتاء عن
          سعر عقد مخصص لشهر
          من شهور الربيع أو
          الصيف.
        </Paragraph>

        <FuturesCurve />

        <SubHeading>
          ما المقصود بـ Contango وBackwardation؟
        </SubHeading>

        <Paragraph>
          يستخدم مصطلح Contango
          لوصف حالة تكون فيها
          أسعار العقود الأبعد
          استحقاقاً أعلى من
          أسعار العقود الأقرب،
          بينما يصف Backwardation
          الحالة المعاكسة.
        </Paragraph>

        <Paragraph>
          وتكتسب هذه المفاهيم أهمية
          في سوق الغاز الطبيعي،
          لأن الموسمية وتغيرات
          المخزونات والتوقعات
          المتعلقة بالإنتاج
          والاستهلاك قد تؤدي إلى
          اختلاف أسعار العقود
          بصورة كبيرة.
        </Paragraph>

        <SubHeading>
          تأثير ترحيل عقود الغاز الطبيعي
        </SubHeading>

        <Paragraph>
          قد تتغير العقود المرجعية
          التي تعتمد عليها بعض
          الأدوات المالية عند
          الاقتراب من تاريخ
          الاستحقاق، وتعرف هذه
          العملية باسم ترحيل
          العقد Rollover.
        </Paragraph>

        <Paragraph>
          وإذا كان سعر العقد
          التالي مختلفاً عن سعر
          العقد الحالي، فإن فرق
          التسعير لا يمثل بالضرورة
          تغيراً مماثلاً في سعر
          الغاز الفوري، وقد تطبق
          بعض الأدوات تسويات
          مرتبطة بالترحيل وفق
          مواصفات العقد.
        </Paragraph>

        <SubHeading>
          رموز الغاز الطبيعي في منصات التداول
        </SubHeading>

        <Paragraph>
          يمكن أن تظهر الأدوات
          المرتبطة بالغاز الطبيعي
          تحت رموز مختلفة مثل
          NG وNGAS وNATGAS،
          أو رموز أخرى تعتمد
          على شركة التداول
          والمنصة والعقد المرجعي.
        </Paragraph>

        <Paragraph>
          ولا تعني هذه الأسماء
          أن جميع الأدوات تمثل
          السوق نفسها أو تستخدم
          طريقة التسعير نفسها.
          فقد تختلف أحجام العقود
          وقيم حركة السعر
          والاستحقاق والتمويل
          وشروط التنفيذ.
        </Paragraph>

        <Note
          title="مخاطر تداول الأدوات المرتبطة بالغاز الطبيعي"
          tone="amber"
        >
          يمكن أن تشهد أسعار
          الغاز الطبيعي تحركات
          واسعة خلال فترات قصيرة.
          وقد تؤدي الرافعة المالية
          والفجوات السعرية والانزلاق
          السعري إلى زيادة أثر
          الخسائر. وتختلف مخاطر
          الأدوات المالية وفق
          مواصفاتها وشروط التداول.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="historical-gas-prices"
        eyebrow="الأسعار التاريخية وأسواق الطاقة"
        title="الأزمات التاريخية وتأثيرها على أسعار الغاز الطبيعي"
      >
        <Paragraph>
          شهدت أسواق الغاز الطبيعي
          دورات سعرية متباينة
          خلال السنوات الأخيرة،
          نتيجة تغير ظروف الإنتاج
          والطلب العالمي والتخزين
          والطقس والتجارة الدولية.
        </Paragraph>

        <HistoricalGasPrices />

        <SubHeading>
          انخفاض أسعار الغاز الطبيعي خلال عام 2020
        </SubHeading>

        <Paragraph>
          تزامنت جائحة كورونا مع
          تراجع النشاط الاقتصادي
          وتغير الطلب على الطاقة
          في العديد من الأسواق،
          وسجل متوسط سعر Henry Hub
          الأمريكي نحو 2.03 دولار
          لكل مليون وحدة حرارية
          بريطانية خلال عام 2020.
        </Paragraph>

        <SubHeading>
          تعافي الطلب وارتفاع الأسعار عام 2021
        </SubHeading>

        <Paragraph>
          شهدت أسواق الطاقة تعافياً
          مع عودة النشاط الاقتصادي،
          وتغيرت ظروف العرض
          والطلب في عدد من
          الأسواق الرئيسية.
          وارتفع متوسط سعر
          Henry Hub إلى 3.89
          دولار خلال عام 2021.
        </Paragraph>

        <SubHeading>
          أزمة الغاز الطبيعي الأوروبية عام 2022
        </SubHeading>

        <Paragraph>
          شهدت أوروبا اضطراباً
          كبيراً في إمدادات الغاز
          خلال عام 2022، نتيجة
          تراجع الاعتماد على
          التدفقات الروسية عبر
          خطوط الأنابيب، وتصاعد
          المنافسة على واردات
          الغاز الطبيعي المسال.
        </Paragraph>

        <Paragraph>
          وترتب على ذلك تغير
          كبير في مسارات التجارة
          العالمية وارتفاع
          الضغوط على أسواق
          الغاز الأوروبية وبعض
          الأسواق الآسيوية المنافسة
          على الشحنات.
        </Paragraph>

        <Paragraph>
          وفي الولايات المتحدة،
          ارتفع متوسط سعر Henry
          Hub إلى 6.45 دولار لكل
          مليون وحدة حرارية
          بريطانية خلال عام 2022،
          مقارنة بـ3.89 دولار
          في العام السابق، وفق
          بيانات EIA التاريخية.
        </Paragraph>

        <SubHeading>
          تراجع أسعار الغاز خلال عامي 2023 و2024
        </SubHeading>

        <Paragraph>
          شهدت الفترة التالية
          تغيراً في توازنات السوق
          وظروف الإمدادات والطلب،
          وتراجع متوسط سعر
          Henry Hub إلى 2.53
          دولار خلال عام 2023،
          ثم إلى 2.19 دولار
          خلال عام 2024.
        </Paragraph>

        <Paragraph>
          وتوضح هذه التحركات أن
          ارتفاع أسعار الغاز لفترة
          معينة لا يعني استمرار
          الظروف المسببة لهذا
          الارتفاع بصورة دائمة،
          إذ قد تؤدي استجابة
          الإنتاج وانخفاض الطلب
          وتحسن التخزين إلى
          تغير اتجاه الأسعار.
        </Paragraph>

        <SubHeading>
          لماذا تختلف الأزمات السعرية بين الأسواق؟
        </SubHeading>

        <Paragraph>
          توضح أزمة 2022 أهمية
          التمييز بين السوق
          الأمريكية التي تعتمد
          بدرجة كبيرة على
          الإنتاج المحلي، والسوق
          الأوروبية التي تتأثر
          بتوافر الواردات
          وبدائل الإمدادات
          الخارجية.
        </Paragraph>

        <Paragraph>
          وقد أدى توسع التجارة
          الدولية للغاز المسال
          إلى انتقال جزء من
          آثار الأزمة بين الأسواق،
          دون أن يعني ذلك تطابق
          مستويات الأسعار في
          المناطق المختلفة.
        </Paragraph>

        <Note title="البيانات التاريخية ليست توقعات مستقبلية">
          توضح البيانات السنوية
          ظروف التسعير خلال فترات
          سابقة، ولا تمثل أسعار
          عقود الفروقات الحالية
          أو تقديرات مؤكدة
          لتحركات الغاز المستقبلية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="gas-price-scenarios"
        eyebrow="تحليل اتجاهات الأسعار"
        title="متى ترتفع أسعار الغاز الطبيعي ومتى تنخفض؟"
      >
        <Paragraph>
          لا يعتمد اتجاه أسعار الغاز
          على عامل منفرد، وإنما على
          التغير الصافي في التوازن
          بين الإمدادات والكميات
          المطلوبة، مقارنة بما
          كانت السوق تتوقعه قبل
          حدوث التطور الاقتصادي.
        </Paragraph>

        <GasPriceScenarios />

        <SubHeading>
          أهم العوامل التي قد تؤدي إلى ارتفاع الأسعار
        </SubHeading>

        <Paragraph>
          قد تتعرض أسعار الغاز إلى
          ضغوط صعودية عندما يرتفع
          استهلاك التدفئة أو
          الكهرباء، أو يتراجع الإنتاج
          أو تنخفض المخزونات.
        </Paragraph>

        <Paragraph>
          وقد يساهم توسع الطلب على
          الصادرات أو تعطل مصدر
          رئيسي للإمدادات في
          زيادة هذه الضغوط، وفق
          قدرة السوق على الحصول
          على الغاز من مصادر
          بديلة.
        </Paragraph>

        <SubHeading>
          أهم العوامل التي قد تؤدي إلى انخفاض الأسعار
        </SubHeading>

        <Paragraph>
          يمكن أن تنخفض الأسعار
          عندما يتجاوز نمو الإنتاج
          نمو الاستهلاك أو عندما
          ترتفع المخزونات إلى
          مستويات مريحة نسبياً،
          خصوصاً مع اعتدال الطقس.
        </Paragraph>

        <Paragraph>
          كما قد يتراجع السعر
          عند ضعف النشاط الصناعي
          أو انخفاض الطلب على
          الصادرات أو توافر
          مصادر طاقة بديلة
          أقل تكلفة.
        </Paragraph>

        <GasDriversOverview />
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="monitoring-natural-gas"
        eyebrow="متابعة وتحليل أسواق الطاقة"
        title="كيفية متابعة وتحليل أسعار الغاز الطبيعي"
      >
        <Paragraph>
          يتطلب فهم سوق الغاز
          الطبيعي متابعة المعلومات
          المتعلقة بالإنتاج
          والاستهلاك والطقس
          والتخزين والتجارة،
          إلى جانب دراسة التحركات
          السعرية الفعلية للأداة
          المالية أو السوق
          المرجعية محل التحليل.
        </Paragraph>

        <MarketMonitoringWorkflow />

        <SubHeading>
          التقارير التي تؤثر في سوق الغاز الطبيعي
        </SubHeading>

        <Panel
          title="أبرز البيانات المستخدمة لتحليل الغاز الطبيعي"
          icon={<CalendarDays size={22} />}
        >
          <DataTable
            headers={[
              "البيانات",
              "الفائدة التحليلية",
              "وتيرة المتابعة",
            ]}
            rows={[
              [
                "مخزونات الغاز EIA",
                "دراسة تغير رصيد التخزين",
                "أسبوعياً",
              ],
              [
                "الإنتاج والتدفقات",
                "تقييم توافر الغاز",
                "حسب مصدر البيانات",
              ],
              [
                "توقعات الطقس",
                "تقدير احتمالات تغير الطلب",
                "يومياً",
              ],
              [
                "تدفقات الغاز المسال",
                "متابعة الصادرات والواردات",
                "حسب مصدر البيانات",
              ],
              [
                "تقارير الطاقة EIA",
                "تحليل توازنات العرض والطلب",
                "دورياً",
              ],
              [
                "تقارير الغاز IEA",
                "فهم التطورات العالمية",
                "دورياً",
              ],
              [
                "العقود الآجلة",
                "دراسة منحنى الأسعار والاستحقاقات",
                "خلال جلسات السوق",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          استخدام التحليل الأساسي في دراسة الغاز الطبيعي
        </SubHeading>

        <Paragraph>
          يساعد{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            التحليل الأساسي
          </ArticleLink>{" "}
          على فهم الأسباب الاقتصادية
          والمالية وراء تحركات
          سعر الغاز، بما في ذلك
          البيانات الأسبوعية
          وتوقعات الطقس وتغير
          مستويات الإنتاج
          والاستهلاك.
        </Paragraph>

        <Paragraph>
          أما{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            التحليل الفني
          </ArticleLink>{" "}
          فيوفر أدوات لدراسة
          الاتجاهات السعرية
          ومستويات الدعم والمقاومة
          والتقلبات على الرسم
          البياني.
        </Paragraph>

        <Paragraph>
          ومن الممكن أيضاً استخدام
          مقاييس مثل{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر ATR
          </ArticleLink>{" "}
          لفهم نطاق الحركة
          التاريخية للأداة المالية
          محل التحليل.
        </Paragraph>

        <SubHeading>
          لماذا تعتبر مراعاة المخاطر مهمة في سوق الغاز؟
        </SubHeading>

        <Paragraph>
          قد تشهد أدوات الغاز الطبيعي
          فترات من التحركات السعرية
          السريعة، خصوصاً عند
          تغير توقعات الطقس أو
          صدور تقارير المخزونات
          أو حدوث اضطرابات مفاجئة
          في الإمدادات.
        </Paragraph>

        <Paragraph>
          وقد تتغير تكاليف التداول
          والسبريد والسيولة
          وظروف التنفيذ في هذه
          الفترات، مما يجعل
          معرفة مواصفات الأداة
          وفهم التعرض المالي
          من العناصر الأساسية
          في دراسة المخاطر.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على هذه
          المفاهيم بصورة أوسع
          من خلال مقالة{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          ودليل{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>
          .
        </Paragraph>

        <CommonMistakes />

        <OfficialSources />
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المستثمرين والمتداولين"
        title="الأسئلة الشائعة حول أسعار الغاز الطبيعي"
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
          title="خلاصة العوامل المؤثرة على أسعار الغاز الطبيعي"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              تتحدد أسعار الغاز الطبيعي
              نتيجة تفاعل العرض والطلب
              مع العوامل الموسمية
              والإنتاج والمخزونات
              وقدرات النقل والتخزين.
              ويمكن أن تؤدي تغيرات
              محدودة في التوازن بين
              هذه العوامل إلى تحركات
              سعرية واسعة في بعض
              ظروف السوق.
            </p>

            <p className="!m-0">
              ويعتبر الطقس من أهم
              العوامل قصيرة الأجل،
              بينما تؤثر الاستثمارات
              في الإنتاج والتسييل
              وخطوط الأنابيب
              والتجارة الدولية في
              هيكل السوق على
              المدى الأطول.
            </p>

            <p className="!m-0">
              كما تختلف أسعار الغاز
              بين الولايات المتحدة
              وأوروبا وآسيا، ولذلك
              يجب التمييز بين مؤشر
              Henry Hub الأمريكي
              وTTF الأوروبي وJKM
              المرتبط بسوق الغاز
              المسال في آسيا.
            </p>

            <p className="!m-0">
              ولا يمكن لعامل اقتصادي
              واحد تفسير جميع
              التحركات السعرية.
              وتبقى دراسة ظروف
              السوق والتوقعات
              والبيانات الفعلية
              والعوامل المؤثرة
              مجتمعة أساساً لفهم
              سوق الغاز الطبيعي.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن المخاطر المالية"
          tone="amber"
        >
          يقدم بروكر العرب محتوى
          اقتصادياً وتعليمياً حول
          أسواق الطاقة والأسواق
          المالية، ولا يقدم توصيات
          استثمارية شخصية أو ضمانات
          بشأن نتائج التداول.

          جميع الأمثلة الحسابية
          والرسومات التوضيحية
          افتراضية ما لم يذكر
          مصدر البيانات التاريخية
          بصورة صريحة.

          ينطوي تداول الغاز الطبيعي
          عبر المشتقات المالية
          وعقود الفروقات والأدوات
          ذات الرافعة المالية
          على مخاطر قد تؤدي إلى
          خسارة جزء من رأس المال
          أو خسارته بالكامل.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}