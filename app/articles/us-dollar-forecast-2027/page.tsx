
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  ArrowLeft,
  ExternalLink,
  DollarSign,
  Landmark,
  CalendarDays,
  Globe2,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Coins,
  Droplets,
  Building2,
  BookOpen,
  Target,
  Activity,
  Percent,
  BriefcaseBusiness,
  ChartLine,
  Scale,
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
   ARABIC ARTICLE — US DOLLAR FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-dollar-forecast-2027";

const HERO_IMAGE =
  "/articles/us-dollar-forecast-2027.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "توقعات الدولار الأمريكي 2027",

  seoTitle:
    "توقعات الدولار الأمريكي 2027 – الاتجاه المتوقع",

  titleMain:
    "توقعات الدولار الأمريكي",

  titleHighlight:
    "2027",

  description:
    "تعرف على توقعات الدولار الأمريكي لعام 2027، واتجاه مؤشر DXY مقابل العملات الرئيسية، وتأثير قرارات الفيدرالي والتضخم والفائدة على قوة الدولار.",

  subcategory:
    "الأسواق والاقتصاد",

  articleType:
    "توقعات وتحليل اقتصادي",

  breadcrumb:
    "توقعات الدولار الأمريكي 2027",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-10",

  modified:
    "2026-12-10",

  heroAlt:
    "توقعات الدولار الأمريكي 2027 وتحليل مؤشر الدولار وأسعار الفائدة الأمريكية وأسواق العملات العالمية",

  heroCaption:
    "تعتمد توقعات الدولار الأمريكي خلال عام 2027 على السياسة النقدية الأمريكية وفروق أسعار الفائدة والنمو الاقتصادي وتوقعات الأسواق العالمية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestBrokers: "/best-brokers",

  licenses: "/licenses",

  marketHours:
    "/tools/market-hours",

  economicCalendar:
    "/tools/economic-calendar",

  fed:
    "/interest-rates/fed",

  interestRates:
    "/interest-rates",

  opec:
    "/articles/how-opec-decisions-affect-oil-prices",

  usMarketHours:
    "/articles/us-stock-market-hours",
};

/* =========================================================
   OFFICIAL AND RESEARCH SOURCES
========================================================= */

const sources = [
  {
    title:
      "الاحتياطي الفيدرالي الأمريكي — السياسة النقدية وقرارات الفائدة",

    url:
      "https://www.federalreserve.gov/monetarypolicy.htm",
  },
  {
    title:
      "الاحتياطي الفيدرالي — التوقعات الاقتصادية واجتماعات اللجنة",

    url:
      "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
  },
  {
    title:
      "MUFG Research — أبحاث أسواق العملات والتوقعات الاقتصادية",

    url:
      "https://www.mufgresearch.com/",
  },
  {
    title:
      "ING Think — أبحاث العملات والاقتصاد العالمي",

    url:
      "https://think.ing.com/",
  },
  {
    title:
      "مكتب إحصاءات العمل الأمريكي — التضخم وسوق العمل",

    url:
      "https://www.bls.gov/",
  },
  {
    title:
      "مكتب التحليل الاقتصادي الأمريكي — النمو وتضخم PCE",

    url:
      "https://www.bea.gov/",
  },
  {
    title:
      "وزارة الخزانة الأمريكية — عوائد السندات الحكومية",

    url:
      "https://home.treasury.gov/resource-center/data-chart-center/interest-rates",
  },
  {
    title:
      "ICE — مؤشر الدولار الأمريكي",

    url:
      "https://www.ice.com/products/194/US-Dollar-Index-Futures",
  },
  {
    title:
      "البنك المركزي الأوروبي — السياسة النقدية",

    url:
      "https://www.ecb.europa.eu/",
  },
  {
    title:
      "صندوق النقد الدولي — التوقعات الاقتصادية العالمية",

    url:
      "https://www.imf.org/en/Publications/WEO",
  },
];

/* =========================================================
   BROKER GROUPS
   SIX DIFFERENT BROKERS — NO DUPLICATES
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
  {
    name: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "royal",
    ],
  },
];

const BROKER_GROUP_TWO = [
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capitalcom",
      "capital.com",
    ],
  },
  {
    name: "Ultima Markets",
    aliases: [
      "ultima-markets",
      "ultimamarkets",
      "ultima",
    ],
  },
];

/* =========================================================
   TYPES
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
  aliases: string[];
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER DATA HELPERS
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
  group: BrokerSelection[]
): PreparedBroker[] {

  return group
    .map((item) => {

      const broker = brokers.find((broker) => {

        const slug =
          normalizeName(broker.slug);

        const nameEn =
          normalizeName(broker.name_en);

        const name =
          normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );

      });

      if (!broker) return null;

      return {
        ...broker,
        displayName: item.name,
      };

    })
    .filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
}

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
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
        "[USD Forecast 2027 AR] Broker query:",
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

    const usedSlugs =
      new Set(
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
      "[USD Forecast 2027 AR] Request:",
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
      "ما هي توقعات الدولار الأمريكي لعام 2027؟",

    answer:
      "تعتمد توقعات الدولار الأمريكي لعام 2027 على مسار التضخم وأسعار الفائدة الأمريكية وفروق العوائد بين الولايات المتحدة والاقتصادات الرئيسية. وقد يتعرض الدولار لضغوط إذا تحسنت الاقتصادات المنافسة أو تراجعت العوائد الأمريكية نسبياً، بينما قد يستفيد من استمرار السياسة النقدية المتشددة.",
  },
  {
    question:
      "هل سيرتفع الدولار الأمريكي أم ينخفض في 2027؟",

    answer:
      "لا يمكن تحديد اتجاه الدولار بصورة مؤكدة قبل معرفة تطورات البيانات الاقتصادية. وقد يواجه الدولار ضغوطاً هبوطية إذا تراجعت توقعات الفائدة الأمريكية، بينما يدعم استمرار التضخم أو ارتفاع العوائد سيناريو صعوده.",
  },
  {
    question:
      "ما هو مؤشر الدولار الأمريكي DXY؟",

    answer:
      "مؤشر الدولار الأمريكي DXY يقيس أداء الدولار مقابل سلة من ست عملات رئيسية، تشمل اليورو والين الياباني والجنيه الإسترليني والدولار الكندي والكرونة السويدية والفرنك السويسري.",
  },
  {
    question:
      "كيف تؤثر قرارات الفيدرالي على الدولار الأمريكي؟",

    answer:
      "قد تدعم توقعات ارتفاع أسعار الفائدة الأمريكية الدولار عندما تزيد جاذبية الأصول المقومة به مقارنة بالعملات الأخرى. لكن تأثير القرار يعتمد أيضاً على توقعات الأسواق المسبقة وفروق الفائدة والتضخم والنمو الاقتصادي.",
  },
  {
    question:
      "هل ارتفاع التضخم يؤدي دائماً إلى ارتفاع الدولار؟",

    answer:
      "ليس بالضرورة. قد يدعم التضخم الدولار إذا دفع الأسواق إلى توقع سياسة نقدية أكثر تشدداً، لكنه قد يضغط عليه إذا أدى إلى تراجع الثقة في الاقتصاد أو انخفاض العوائد الحقيقية.",
  },
  {
    question:
      "ما العلاقة بين الدولار الأمريكي وأسعار الذهب؟",

    answer:
      "غالباً ما يتأثر الذهب بقوة الدولار والعوائد الحقيقية الأمريكية، لكن العلاقة ليست ثابتة. وقد يرتفع الذهب والدولار معاً في بعض الظروف بسبب الطلب على الملاذات الآمنة أو تغير توقعات الأسواق.",
  },
  {
    question:
      "هل انخفاض مؤشر الدولار يعني انخفاضه مقابل الريال السعودي؟",

    answer:
      "لا. يرتبط الريال السعودي بالدولار الأمريكي بسعر صرف رسمي قريب من 3.75 ريال لكل دولار. لذلك لا ينتقل تغير مؤشر الدولار بصورة مباشرة إلى سعر الدولار مقابل الريال السعودي ما دام نظام الربط قائماً.",
  },
  {
    question:
      "ما توقعات الدولار مقابل اليورو في 2027؟",

    answer:
      "يتوقف اتجاه الدولار مقابل اليورو على فروق الفائدة بين الاحتياطي الفيدرالي والبنك المركزي الأوروبي والنمو والتضخم في الاقتصادين. ارتفاع EUR/USD يعني ارتفاع اليورو مقابل الدولار، بينما انخفاض الزوج يعني ضعف اليورو مقابل الدولار.",
  },
  {
    question:
      "ما أهم الأخبار الاقتصادية المؤثرة على الدولار الأمريكي؟",

    answer:
      "تشمل أهم الأحداث قرارات الفائدة الأمريكية، ومؤشر أسعار المستهلك CPI، وتضخم PCE، وتقرير الوظائف غير الزراعية NFP، والناتج المحلي الإجمالي، وتغير توقعات عوائد السندات الأمريكية.",
  },
  {
    question:
      "كيف أتابع توقعات الدولار خلال عام 2027؟",

    answer:
      "يمكن متابعة التوقعات الاقتصادية الدورية للفيدرالي، وتقارير أبحاث العملات الصادرة عن المؤسسات المالية، والبيانات الفعلية للتضخم والتوظيف والنمو، إلى جانب التقويم الاقتصادي ومواعيد اجتماعات البنوك المركزية.",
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
    "الدولار الأمريكي",
    "توقعات العملات",
    "مؤشر الدولار",
    "الفيدرالي الأمريكي",
    "أسعار الفائدة",
    "التضخم الأمريكي",
    "توقعات الأسواق 2027",
  ],

  keywords: [
    "توقعات الدولار الأمريكي 2027",
    "توقعات الدولار 2027",
    "توقعات سعر الدولار 2027",
    "هل سيرتفع الدولار في 2027",
    "هل سينخفض الدولار في 2027",
    "مستقبل الدولار الأمريكي",
    "اتجاه الدولار الأمريكي",
    "توقعات مؤشر الدولار DXY",
    "مؤشر الدولار الأمريكي 2027",
    "توقعات الدولار مقابل اليورو",
    "توقعات الدولار مقابل الين",
    "توقعات الدولار مقابل الجنيه الإسترليني",
    "توقعات الدولار مقابل العملات",
    "توقعات الفائدة الأمريكية 2027",
    "توقعات الفيدرالي الأمريكي",
    "تأثير التضخم على الدولار",
    "تأثير الفائدة على الدولار",
    "الدولار والذهب",
    "الدولار والنفط",
    "الدولار والريال السعودي",
    "الدولار والدرهم الإماراتي",
    "توقعات أسواق العملات 2027",
    "US Dollar Forecast 2027",
    "DXY Forecast 2027",
    "Federal Reserve Outlook 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Exchange Rates",
    },
    {
      "@type": "Thing",
      name: "US Inflation",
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
    id: "usd-outlook",
    label: "ملخص توقعات الدولار الأمريكي 2027",
  },
  {
    id: "usd-economic-position",
    label: "وضع الدولار مع نهاية 2026",
  },
  {
    id: "bank-forecasts",
    label: "توقعات البنوك والمؤسسات المالية",
  },
  {
    id: "dxy-index",
    label: "مؤشر الدولار الأمريكي DXY",
  },
  {
    id: "forex-brokers",
    label: "شركات تداول الدولار والعملات",
  },
  {
    id: "fed-outlook",
    label: "توقعات الفيدرالي والفائدة الأمريكية",
  },
  {
    id: "major-currencies",
    label: "توقعات الدولار مقابل العملات الرئيسية",
  },
  {
    id: "usd-scenarios",
    label: "السيناريوهات المحتملة للدولار",
  },
  {
    id: "usd-drivers",
    label: "أهم العوامل المؤثرة على الدولار",
  },
  {
    id: "gold-oil-stocks",
    label: "تأثير الدولار على الذهب والنفط والأسهم",
  },
  {
    id: "arab-currencies",
    label: "الدولار مقابل العملات العربية",
  },
  {
    id: "economic-tools",
    label: "متابعة الأخبار والفائدة الأمريكية",
  },
  {
    id: "compare-brokers",
    label: "مقارنة شركات تداول العملات",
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
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {

  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`علم ${name}`}
      width={32}
      height={22}
      loading="lazy"
      className="!m-0 !inline-block !h-[18px] !w-[26px] !max-w-none shrink-0 !rounded-[3px] object-contain sm:!h-[23px] sm:!w-[34px]"
    />
  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function Value({
  children,
}: {
  children: ReactNode;
}) {

  return (
    <bdi
      dir="ltr"
      className="whitespace-nowrap font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: string;
}) {

  return (
    <figure className="!my-6 w-full min-w-0">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden sm:block">

          <table
            dir="rtl"
            className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center"
          >

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-3 py-3.5 !text-center text-[13px] font-black !leading-6 !text-white lg:text-[14px]"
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
                  className="border-b border-[#dce6ef] last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-3 py-3.5 !text-center align-middle text-[13px] !leading-7 ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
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

        {/* MOBILE CARDS */}

        <div
          dir="rtl"
          className="divide-y divide-[#dce6ef] sm:hidden"
        >

          <div className="bg-[#102747] px-3 py-3 text-center text-[13px] font-black !text-white">
            {headers[0]}
          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3.5 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-3 text-[13px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div
                className={`grid gap-2 ${
                  row.length === 3 || row.length === 5
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5"
                  >

                    <div className="mb-1 text-[10px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[12px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   USD OUTLOOK SUMMARY
========================================================= */

function USDOutlookSummary() {

  const items = [
    {
      title: "العامل الداعم للدولار",

      description:
        "استمرار الفائدة الأمريكية المرتفعة أو تشدد الفيدرالي أكثر من المتوقع.",

      icon: TrendingUp,

      color:
        "bg-emerald-50 text-[#14876b]",
    },
    {
      title: "العامل الضاغط على الدولار",

      description:
        "تراجع فروق العوائد وتحسن الأداء الاقتصادي خارج الولايات المتحدة.",

      icon: TrendingDown,

      color:
        "bg-red-50 text-[#b94c4c]",
    },
    {
      title: "المتغير الرئيسي",

      description:
        "مسار التضخم وسوق العمل وتأثيرهما على توقعات السياسة النقدية.",

      icon: Target,

      color:
        "bg-[#edf4fc] text-[#176ac8]",
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-5 sm:px-6">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <DollarSign
            size={30}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[24px]">
            توقعات الدولار الأمريكي 2027
          </div>

          <div className="mt-1 text-[10px] leading-6 text-slate-300 sm:text-[12px]">
            ملخص النظرة الاقتصادية والسيناريوهات المحتملة
          </div>

        </div>

      </div>

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="text-[12px] font-bold text-[#176ac8] sm:text-[14px]">
          النظرة التحليلية
        </div>

        <div className="mt-2 text-[18px] font-black !leading-8 text-[#102747] sm:text-[24px]">
          اتجاه مشروط بمسار الفائدة وفروق العوائد
        </div>

        <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
          قد يستفيد الدولار من استمرار
          السياسة النقدية المتشددة، بينما
          تزداد احتمالات ضعفه إذا تقلصت
          ميزة العوائد الأمريكية مقارنة
          بالاقتصادات المنافسة.
        </p>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5 lg:grid-cols-3">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
              >

                <Icon size={24} />

              </div>

              <div className="mt-3 text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-center justify-center gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        <CalendarDays
          size={15}
          className="shrink-0 text-[#176ac8]"
        />

        تاريخ إعداد التوقعات: 10 ديسمبر 2026

      </div>

    </aside>
  );
}

/* =========================================================
   USD ECONOMIC POSITION
========================================================= */

function EconomicPositionCards() {

  const items = [
    {
      title: "السياسة النقدية الأمريكية",

      subtitle: "Federal Reserve",

      description:
        "مستوى الفائدة الحالي والتوجيهات المستقبلية للفيدرالي.",

      icon: Landmark,

      href: LINKS.fed,
    },
    {
      title: "التضخم الأمريكي",

      subtitle: "CPI / Core PCE",

      description:
        "مدى اقتراب التضخم من هدف الفيدرالي واستمرار ضغوط الأسعار.",

      icon: Percent,
    },
    {
      title: "سوق العمل",

      subtitle: "NFP / Unemployment",

      description:
        "نمو الوظائف والأجور وتطور معدل البطالة في الولايات المتحدة.",

      icon: BriefcaseBusiness,
    },
    {
      title: "عوائد السندات",

      subtitle: "US Treasury Yields",

      description:
        "فروق العوائد الاسمية والحقيقية بين الدولار والعملات المنافسة.",

      icon: ChartLine,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 items-stretch gap-3">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={23} />

            </div>

            <div className="mt-3 min-h-[44px] text-[12px] font-black !leading-5 text-[#102747] sm:min-h-0 sm:text-[16px] sm:!leading-7">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[10px] font-semibold !leading-5 text-[#176ac8] sm:text-[12px]"
            >
              {item.subtitle}
            </div>

            <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
              {item.description}
            </div>

            {item.href && (

              <Link
                href={item.href}
                className="mt-3 !flex min-h-[36px] items-center justify-center gap-1 rounded-lg bg-[#edf4fc] px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-100 sm:text-[12px]"
              >

                عرض التفاصيل

                <ArrowLeft size={14} />

              </Link>

            )}

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   INSTITUTIONAL FORECAST FRAMEWORK
========================================================= */

function InstitutionalOutlookTable() {

  return (
    <DataTable
      headers={[
        "المؤسسة",
        "محور التوقعات",
        "ما الذي يجب متابعته؟",
      ]}
      widths={[
        "24%",
        "38%",
        "38%",
      ]}
      rows={[
        [
          <div
            key="mufg"
            className="flex flex-col items-center gap-1 sm:items-start"
          >

            <span
              dir="ltr"
              className="text-[16px] font-black text-[#102747]"
            >
              MUFG
            </span>

            <span className="text-[10px] font-medium text-slate-500">
              أبحاث العملات
            </span>

          </div>,

          "توقعات أزواج العملات وتحركات الدولار وفروق أسعار الفائدة.",

          <a
            key="mufg-link"
            href="https://www.mufgresearch.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="!inline-flex items-center justify-center gap-1 text-[12px] font-bold !text-[#176ac8] !no-underline hover:!underline"
          >
            أحدث تقارير العملات
            <ExternalLink size={13} />
          </a>,
        ],
        [
          <div
            key="ing"
            className="flex flex-col items-center gap-1 sm:items-start"
          >

            <span
              dir="ltr"
              className="text-[16px] font-black text-[#102747]"
            >
              ING
            </span>

            <span className="text-[10px] font-medium text-slate-500">
              التحليل الاقتصادي
            </span>

          </div>,

          "مسار السياسة النقدية وتغير جاذبية الدولار أمام العملات المنافسة.",

          <a
            key="ing-link"
            href="https://think.ing.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="!inline-flex items-center justify-center gap-1 text-[12px] font-bold !text-[#176ac8] !no-underline hover:!underline"
          >
            أحدث التحليلات
            <ExternalLink size={13} />
          </a>,
        ],
        [
          <div
            key="fed"
            className="flex flex-col items-center gap-1 sm:items-start"
          >

            <span
              dir="ltr"
              className="text-[16px] font-black text-[#102747]"
            >
              Federal Reserve
            </span>

            <span className="text-[10px] font-medium text-slate-500">
              البنك المركزي الأمريكي
            </span>

          </div>,

          "التوقعات الرسمية للنمو والتضخم والبطالة والفائدة.",

          <a
            key="fed-link"
            href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="!inline-flex items-center justify-center gap-1 text-[12px] font-bold !text-[#176ac8] !no-underline hover:!underline"
          >
            التوقعات الاقتصادية
            <ExternalLink size={13} />
          </a>,
        ],
        [
          <div
            key="imf"
            className="flex flex-col items-center gap-1 sm:items-start"
          >

            <span
              dir="ltr"
              className="text-[16px] font-black text-[#102747]"
            >
              IMF
            </span>

            <span className="text-[10px] font-medium text-slate-500">
              صندوق النقد الدولي
            </span>

          </div>,

          "توقعات النمو العالمي والتضخم والمخاطر الاقتصادية.",

          <a
            key="imf-link"
            href="https://www.imf.org/en/Publications/WEO"
            target="_blank"
            rel="noopener noreferrer"
            className="!inline-flex items-center justify-center gap-1 text-[12px] font-bold !text-[#176ac8] !no-underline hover:!underline"
          >
            آفاق الاقتصاد العالمي
            <ExternalLink size={13} />
          </a>,
        ],
      ]}
      caption="مصادر لمتابعة توقعات المؤسسات المالية. لا يمثل الجدول أهدافاً سعرية رقمية أو إجماعاً مؤكداً بشأن اتجاه الدولار. ينبغي مراجعة تاريخ إصدار كل تقرير."
    />
  );
}

/* =========================================================
   QUARTERLY ECONOMIC MONITOR
========================================================= */

function QuarterlyOutlook() {

  const quarters = [
    {
      quarter: "Q1",

      period: "يناير – مارس",

      title: "إعادة تسعير التوقعات",

      description:
        "متابعة البيانات الأولى لعام 2027 ومدى توافقها مع توقعات الفائدة والنمو.",

      icon: CalendarDays,
    },
    {
      quarter: "Q2",

      period: "أبريل – يونيو",

      title: "مسار التضخم والفائدة",

      description:
        "تقييم استمرار ضغوط التضخم وتغير الفارق بين السياسات النقدية العالمية.",

      icon: Percent,
    },
    {
      quarter: "Q3",

      period: "يوليو – سبتمبر",

      title: "النمو والعوائد",

      description:
        "متابعة اتجاه النمو الاقتصادي وسوق العمل وعوائد السندات الأمريكية.",

      icon: BarChart3,
    },
    {
      quarter: "Q4",

      period: "أكتوبر – ديسمبر",

      title: "توقعات نهاية العام",

      description:
        "مراجعة المسار الاقتصادي الكامل وتوقعات السياسة النقدية لعام 2028.",

      icon: Target,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[15px] font-black !text-white sm:text-[19px]">
          ماذا نراقب في كل ربع من عام 2027؟
        </div>

        <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
          خريطة متابعة توقعات الدولار خلال العام
        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5 lg:grid-cols-4">

        {quarters.map((quarter) => {

          const Icon = quarter.icon;

          return (
            <div
              key={quarter.quarter}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center justify-between gap-2 bg-[#edf4fc] px-3 py-3">

                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div
                  dir="ltr"
                  className="text-[23px] font-black text-[#176ac8]"
                >
                  {quarter.quarter}
                </div>

              </div>

              <div className="flex flex-1 flex-col p-3">

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  {quarter.period}
                </div>

                <div className="mt-2 min-h-[40px] text-[12px] font-black !leading-5 text-[#102747] sm:min-h-[48px] sm:text-[14px]">
                  {quarter.title}
                </div>

                <div className="mt-2 text-[11px] !leading-6 text-slate-600 sm:text-[12px]">
                  {quarter.description}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        هذه خريطة متابعة تحليلية وليست توقعاً رقمياً
        لمستويات مؤشر الدولار في نهاية كل ربع.
      </div>

    </div>
  );
}

/* =========================================================
   DXY INDEX COMPONENTS
========================================================= */

const DXY_COMPONENTS = [
  {
    currency: "اليورو",
    symbol: "EUR",
    flag: "eu",
    weight: 57.6,
    color: "#176ac8",
  },
  {
    currency: "الين الياباني",
    symbol: "JPY",
    flag: "jp",
    weight: 13.6,
    color: "#14876b",
  },
  {
    currency: "الجنيه الإسترليني",
    symbol: "GBP",
    flag: "gb",
    weight: 11.9,
    color: "#d4a54e",
  },
  {
    currency: "الدولار الكندي",
    symbol: "CAD",
    flag: "ca",
    weight: 9.1,
    color: "#b94c4c",
  },
  {
    currency: "الكرونة السويدية",
    symbol: "SEK",
    flag: "se",
    weight: 4.2,
    color: "#719ed1",
  },
  {
    currency: "الفرنك السويسري",
    symbol: "CHF",
    flag: "ch",
    weight: 3.6,
    color: "#64748b",
  },
];

function DXYComposition() {

  let offset = 0;

  const gradient =
    DXY_COMPONENTS.map((item) => {

      const start = offset;

      offset += item.weight;

      return `${item.color} ${start}% ${offset}%`;

    }).join(", ");

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Globe2
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !text-white sm:text-[21px]">
            مكونات مؤشر الدولار الأمريكي
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-[11px] text-slate-300 sm:text-[13px]"
          >
            US Dollar Index — DXY
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-center gap-6 p-4 sm:p-6 lg:grid-cols-[38%_62%] lg:gap-0">

        {/* DONUT CHART */}

        <div className="flex items-center justify-center">

          <div
            role="img"
            aria-label="مؤشر الدولار يتكون من ست عملات، ويبلغ وزن اليورو 57.6 بالمئة"
            style={{
              background: `conic-gradient(${gradient})`,
            }}
            className="relative flex h-[210px] w-[210px] items-center justify-center rounded-full sm:h-[245px] sm:w-[245px]"
          >

            <div className="flex h-[142px] w-[142px] flex-col items-center justify-center rounded-full bg-white shadow-inner sm:h-[168px] sm:w-[168px]">

              <DollarSign
                size={30}
                className="text-[#176ac8]"
              />

              <div
                dir="ltr"
                className="mt-1 text-[34px] font-black !leading-none text-[#102747]"
              >
                DXY
              </div>

              <div className="mt-2 text-[12px] font-bold text-slate-500">
                6 عملات رئيسية
              </div>

            </div>

          </div>

        </div>

        {/* CURRENCY WEIGHTS */}

        <div className="space-y-3 lg:pl-2 lg:pr-6">

          {DXY_COMPONENTS.map((item) => (

            <div
              key={item.symbol}
              className="rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >

              <div className="flex items-center justify-between gap-2">

                <div className="flex min-w-0 items-center gap-2">

                  <CountryFlag
                    code={item.flag}
                    name={item.currency}
                  />

                  <div className="min-w-0">

                    <div className="text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">
                      {item.currency}
                    </div>

                    <div
                      dir="ltr"
                      className="mt-0.5 text-right text-[10px] font-bold text-slate-500"
                    >
                      {item.symbol}
                    </div>

                  </div>

                </div>

                <bdi
                  dir="ltr"
                  className="shrink-0 text-[18px] font-black tabular-nums text-[#102747] sm:text-[21px]"
                >
                  {item.weight}%
                </bdi>

              </div>

              <div
                dir="ltr"
                className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
              >

                <div
                  style={{
                    width: `${item.weight}%`,
                    backgroundColor: item.color,
                  }}
                  className="h-full rounded-full"
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-4 py-4">

        <div className="flex items-start gap-3">

          <Info
            size={20}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            يمثل اليورو وحده 57.6% من
            وزن المؤشر. ولذلك يمكن أن تؤثر
            حركة EUR/USD بصورة كبيرة على
            اتجاه مؤشر الدولار الأمريكي.

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المصدر:{" "}

        <a
          href="https://www.ice.com/products/194/US-Dollar-Index-Futures"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold !text-[#176ac8] !no-underline hover:!underline"
        >
          ICE — US Dollar Index
        </a>

        . الأوزان تمثل منهجية المؤشر،
        ولا تمثل توزيع احتياطيات العملات العالمية.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   COMPACT BROKER CARDS
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "forex",
}: {
  brokers: PreparedBroker[];
  variant?: "forex" | "compare";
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

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {variant === "forex"
              ? "شركات تداول الدولار والعملات"
              : "قارن شركات تداول العملات"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            تقييمات الشركات والحسابات وشروط التداول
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

            {/* LOGO AND RATING */}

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
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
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

                  {formatRating(broker.rating) !== "—" && (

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

            {/* COMPANY NAME — HIDDEN ON MOBILE */}

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            {/* REVIEW CRITERIA */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "أزواج العملات المتاحة",
                "شروط حسابات التداول",
                variant === "forex"
                  ? "التراخيص والرقابة"
                  : "السبريد وتكاليف التداول",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            {/* ACTIONS */}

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
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة الشركات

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
          الشركات معروضة دون ترتيب تفضيلي.
          قد يحصل بروكر العرب على مقابل من
          بعض روابط الإحالة التجارية. تختلف
          الأدوات المتاحة والشروط حسب الدولة
          والكيان التنظيمي. ينطوي تداول عقود
          الفروقات على مخاطر مالية مرتفعة.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   FED INTEREST RATE MECHANISM
========================================================= */

function FedDollarRelationship() {

  const scenarios = [
    {
      title: "سياسة نقدية أكثر تشدداً",

      subtitle: "Hawkish Fed",

      steps: [
        "توقع ارتفاع الفائدة أو استمرارها مرتفعة",
        "ارتفاع محتمل للعوائد النسبية الأمريكية",
        "زيادة محتملة في جاذبية الدولار",
      ],

      result:
        "دعم محتمل للدولار",

      color: "#14876b",

      background: "bg-emerald-50",

      icon: TrendingUp,
    },
    {
      title: "سياسة نقدية أقل تشدداً",

      subtitle: "Dovish Fed",

      steps: [
        "توقع انخفاض الفائدة أو تراجع مسارها",
        "انخفاض محتمل للعوائد النسبية الأمريكية",
        "تراجع محتمل في جاذبية الدولار",
      ],

      result:
        "ضغط محتمل على الدولار",

      color: "#b94c4c",

      background: "bg-red-50",

      icon: TrendingDown,
    },
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[15px] font-black !text-white sm:text-[20px]">
          كيف تؤثر سياسة الفيدرالي على الدولار؟
        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        {scenarios.map((scenario) => {

          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className="flex min-w-0 flex-col"
            >

              <div className="flex min-h-[90px] flex-col items-center justify-center rounded-lg bg-[#173553] px-2 py-3 text-center sm:min-h-[85px]">

                <div className="text-[12px] font-black !leading-5 !text-white sm:text-[16px]">
                  {scenario.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[9px] font-medium text-slate-300 sm:text-[12px]"
                >
                  {scenario.subtitle}
                </div>

              </div>

              {scenario.steps.map((step) => (

                <div key={step}>

                  <div className="flex h-8 items-center justify-center text-[22px] font-bold text-slate-400">
                    ↓
                  </div>

                  <div className="flex min-h-[90px] items-center justify-center rounded-lg border border-[#dce6ef] bg-white p-2 text-center text-[11px] font-bold !leading-6 text-[#102747] sm:min-h-[80px] sm:p-3 sm:text-[14px]">
                    {step}
                  </div>

                </div>

              ))}

              <div className="flex h-8 items-center justify-center text-[22px] font-bold text-slate-400">
                ↓
              </div>

              <div
                style={{
                  backgroundColor: scenario.color,
                }}
                className="flex h-[105px] shrink-0 flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center sm:h-[95px]"
              >

                <Icon
                  size={28}
                  className="shrink-0 text-white"
                />

                <div className="text-[12px] font-black !leading-5 !text-white sm:text-[16px]">
                  {scenario.result}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        يفترض المخطط ثبات العوامل الأخرى.
        قد تختلف استجابة الدولار إذا كان القرار
        متوقعاً مسبقاً أو تغيرت السياسات النقدية
        في الاقتصادات المنافسة.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   FED POLICY MONITOR
========================================================= */

function FedPolicyMonitor() {

  return (
    <DataTable
      headers={[
        "المؤشر",
        "ماذا يقيس؟",
        "علاقته بالدولار",
      ]}
      widths={[
        "25%",
        "37%",
        "38%",
      ]}
      rows={[
        [
          "الفائدة الأمريكية",
          "مستوى الفائدة وتوقعات تغيرها خلال العام.",
          "ارتفاع العوائد النسبية قد يدعم الدولار.",
        ],
        [
          "تضخم PCE",
          "تطور الأسعار وفق أحد المقاييس الرئيسية التي يتابعها الفيدرالي.",
          "استمرار التضخم قد يؤثر على توقعات الفائدة.",
        ],
        [
          "تضخم Core PCE",
          "التضخم باستثناء الغذاء والطاقة.",
          "يساعد في تقييم استمرارية الضغوط التضخمية.",
        ],
        [
          "معدل البطالة",
          "حالة سوق العمل ومستوى التوظيف.",
          "قد يؤثر ارتفاع البطالة على توقعات السياسة النقدية.",
        ],
        [
          "النمو GDP",
          "وتيرة نمو الاقتصاد الأمريكي.",
          "التفوق الاقتصادي النسبي قد يدعم الطلب على الدولار.",
        ],
      ]}
      caption="توقعات أعضاء الفيدرالي الاقتصادية تعكس تقديراتهم المشروطة بالبيانات والسياسة المناسبة، وليست التزاماً بقرارات مستقبلية."
    />
  );
}

/* =========================================================
   MAJOR CURRENCY PAIRS
========================================================= */

const MAJOR_CURRENCY_PAIRS = [
  {
    pair: "EUR/USD",

    base: "eu",
    quote: "us",

    title: "اليورو مقابل الدولار",

    driver:
      "فروق الفائدة والنمو بين الولايات المتحدة ومنطقة اليورو.",

    rise:
      "ضعف الدولار أمام اليورو",

    fall:
      "قوة الدولار أمام اليورو",
  },
  {
    pair: "GBP/USD",

    base: "gb",
    quote: "us",

    title: "الإسترليني مقابل الدولار",

    driver:
      "سياسة بنك إنجلترا والتضخم والنمو البريطاني.",

    rise:
      "ضعف الدولار أمام الإسترليني",

    fall:
      "قوة الدولار أمام الإسترليني",
  },
  {
    pair: "USD/JPY",

    base: "us",
    quote: "jp",

    title: "الدولار مقابل الين",

    driver:
      "فروق عوائد السندات وسياسة بنك اليابان.",

    rise:
      "قوة الدولار أمام الين",

    fall:
      "ضعف الدولار أمام الين",
  },
  {
    pair: "USD/CAD",

    base: "us",
    quote: "ca",

    title: "الدولار مقابل الكندي",

    driver:
      "الفائدة الأمريكية والكندية وأسعار النفط.",

    rise:
      "قوة الدولار الأمريكي",

    fall:
      "ضعف الدولار الأمريكي",
  },
  {
    pair: "AUD/USD",

    base: "au",
    quote: "us",

    title: "الأسترالي مقابل الدولار",

    driver:
      "النمو العالمي والطلب على السلع وسياسة بنك أستراليا.",

    rise:
      "ضعف الدولار الأمريكي",

    fall:
      "قوة الدولار الأمريكي",
  },
  {
    pair: "NZD/USD",

    base: "nz",
    quote: "us",

    title: "النيوزيلندي مقابل الدولار",

    driver:
      "الفائدة النيوزيلندية وتوقعات النمو والطلب العالمي.",

    rise:
      "ضعف الدولار الأمريكي",

    fall:
      "قوة الدولار الأمريكي",
  },
];

function MajorCurrencyCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {MAJOR_CURRENCY_PAIRS.map((item) => (

        <div
          key={item.pair}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-3.5">

            <div className="min-w-0">

              <div
                dir="ltr"
                className="text-right text-[21px] font-black text-[#e8bd64]"
              >
                {item.pair}
              </div>

              <div className="mt-1 text-[11px] font-bold !leading-5 !text-white sm:text-[13px]">
                {item.title}
              </div>

            </div>

            <div
              dir="ltr"
              className="flex shrink-0 items-center gap-1.5"
            >

              <CountryFlag
                code={item.base}
                name={item.pair.split("/")[0]}
              />

              <CountryFlag
                code={item.quote}
                name={item.pair.split("/")[1]}
              />

            </div>

          </div>

          <div className="flex flex-1 flex-col p-4">

            <div className="text-[10px] font-black text-[#176ac8] sm:text-[12px]">
              المحرك الرئيسي خلال 2027
            </div>

            <p className="!mb-0 !mt-1 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.driver}
            </p>

            <div className="mt-4 grid grid-cols-2 items-stretch gap-2">

              <div className="flex min-h-[105px] flex-col items-center justify-center rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-3 text-center">

                <TrendingUp
                  size={21}
                  className="shrink-0 text-[#14876b]"
                />

                <div className="mt-2 text-[10px] font-black text-[#14876b] sm:text-[12px]">
                  ارتفاع الزوج
                </div>

                <div className="mt-1 text-[10px] font-bold !leading-5 text-[#102747] sm:text-[12px]">
                  {item.rise}
                </div>

              </div>

              <div className="flex min-h-[105px] flex-col items-center justify-center rounded-lg border border-red-100 bg-red-50 px-2 py-3 text-center">

                <TrendingDown
                  size={21}
                  className="shrink-0 text-[#b94c4c]"
                />

                <div className="mt-2 text-[10px] font-black text-[#b94c4c] sm:text-[12px]">
                  انخفاض الزوج
                </div>

                <div className="mt-1 text-[10px] font-bold !leading-5 text-[#102747] sm:text-[12px]">
                  {item.fall}
                </div>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   CONDITIONAL FORECAST SCENARIOS
========================================================= */

const USD_SCENARIOS = [
  {
    title: "السيناريو الصعودي",

    subtitle: "Bullish USD",

    icon: TrendingUp,

    color: "#14876b",

    background: "bg-emerald-50",

    conditions: [
      "استمرار التضخم أعلى من التوقعات.",
      "ارتفاع توقعات الفائدة الأمريكية.",
      "تفوق النمو الأمريكي نسبياً.",
      "اتساع فروق العوائد لصالح الدولار.",
    ],

    outcome:
      "ارتفاع محتمل للدولار أمام العملات المنافسة.",
  },
  {
    title: "السيناريو المحايد",

    subtitle: "Neutral USD",

    icon: ArrowLeftRight,

    color: "#64748b",

    background: "bg-slate-100",

    conditions: [
      "قرارات الفيدرالي ضمن توقعات الأسواق.",
      "استقرار فروق أسعار الفائدة.",
      "تباطؤ التضخم بصورة تدريجية.",
      "توازن نسبي في تدفقات رؤوس الأموال.",
    ],

    outcome:
      "تحركات متذبذبة دون اتجاه مستدام.",
  },
  {
    title: "السيناريو الهبوطي",

    subtitle: "Bearish USD",

    icon: TrendingDown,

    color: "#b94c4c",

    background: "bg-red-50",

    conditions: [
      "تراجع التضخم أسرع من المتوقع.",
      "انخفاض توقعات الفائدة الأمريكية.",
      "تحسن الاقتصادات المنافسة.",
      "تقلص فروق العوائد لصالح الدولار.",
    ],

    outcome:
      "تراجع محتمل في قيمة الدولار.",
  },
];

function USDScenarioCards() {

  return (
    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Activity
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[21px]">
            السيناريوهات المحتملة للدولار 2027
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            تحليل مشروط بالبيانات الاقتصادية المستقبلية
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-4 lg:grid-cols-3">

        {USD_SCENARIOS.map((scenario) => {

          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                style={{
                  backgroundColor: scenario.color,
                }}
                className="flex items-center gap-3 px-4 py-4"
              >

                <Icon
                  size={27}
                  className="shrink-0 text-white"
                />

                <div className="min-w-0">

                  <div className="text-[15px] font-black !text-white">
                    {scenario.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[11px] font-medium !text-white opacity-80"
                  >
                    {scenario.subtitle}
                  </div>

                </div>

              </div>

              <div className="flex flex-1 flex-col p-4">

                <div className="flex-1 space-y-3">

                  {scenario.conditions.map(
                    (condition) => (

                      <div
                        key={condition}
                        className="flex items-start gap-2 text-[12px] leading-6 text-slate-600"
                      >

                        <CheckCircle2
                          size={16}
                          style={{
                            color: scenario.color,
                          }}
                          className="mt-1 shrink-0"
                        />

                        {condition}

                      </div>

                    )
                  )}

                </div>

                <div
                  className={`mt-4 flex min-h-[90px] flex-col items-center justify-center rounded-lg px-3 py-3 text-center ${scenario.background}`}
                >

                  <div className="text-[10px] font-bold text-slate-500">
                    النتيجة المحتملة
                  </div>

                  <div
                    style={{
                      color: scenario.color,
                    }}
                    className="mt-1 text-[13px] font-black !leading-6"
                  >
                    {scenario.outcome}
                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        السيناريوهات من إعداد فريق التحرير
        لأغراض التحليل الاقتصادي. لا تستند إلى
        احتمالات إحصائية محددة، ولا تمثل
        توصيات شراء أو بيع.
      </div>

    </div>
  );
}

/* =========================================================
   KEY DOLLAR DRIVERS
========================================================= */

const DOLLAR_DRIVERS = [
  {
    title: "فروق أسعار الفائدة",

    subtitle: "Interest Rate Differentials",

    description:
      "تزداد جاذبية الدولار عندما تتحسن العوائد الأمريكية المتوقعة مقارنة بالعوائد المتاحة على العملات المنافسة.",

    icon: Landmark,
  },
  {
    title: "التضخم الأمريكي",

    subtitle: "CPI / PCE",

    description:
      "تغير توقعات التضخم قد يؤثر على مسار الفائدة والعوائد الحقيقية والقدرة الشرائية للدولار.",

    icon: Percent,
  },
  {
    title: "الوظائف والبطالة",

    subtitle: "US Labour Market",

    description:
      "بيانات التوظيف والأجور والبطالة تساعد في تقييم قوة الاقتصاد واحتمالات تغير سياسة الفيدرالي.",

    icon: BriefcaseBusiness,
  },
  {
    title: "عوائد السندات",

    subtitle: "Treasury Yields",

    description:
      "تؤثر عوائد السندات الأمريكية، خصوصاً عند مقارنتها بالعوائد العالمية، على قرارات المستثمرين وتدفقات رؤوس الأموال.",

    icon: ChartLine,
  },
  {
    title: "النمو الاقتصادي",

    subtitle: "GDP / PMI",

    description:
      "قد يدعم تفوق النمو الأمريكي على الاقتصادات المنافسة الطلب على الدولار والأصول الأمريكية.",

    icon: BarChart3,
  },
  {
    title: "التجارة والسياسة المالية",

    subtitle: "Trade & Fiscal Policy",

    description:
      "قد تغير الرسوم الجمركية والعجز المالي والإنفاق الحكومي توقعات التضخم والنمو وثقة المستثمرين.",

    icon: Scale,
  },
  {
    title: "المخاطر العالمية",

    subtitle: "Global Risk Sentiment",

    description:
      "قد يرتفع الطلب على الدولار خلال فترات القلق المالي، لكن طبيعة الأزمة ومصدرها يؤثران في النتيجة.",

    icon: Globe2,
  },
  {
    title: "سياسات البنوك الأخرى",

    subtitle: "Global Central Banks",

    description:
      "قد تتغير قوة الدولار حتى مع ثبات الفائدة الأمريكية إذا غيرت البنوك المركزية المنافسة مسار سياساتها.",

    icon: Building2,
  },
];

function DollarDriverCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {DOLLAR_DRIVERS.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

              <Icon size={23} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-right text-[10px] font-semibold !leading-5 text-[#176ac8]"
              >
                {item.subtitle}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   GOLD / OIL / US STOCKS
========================================================= */

function CrossAssetImpact() {

  const items = [
    {
      title: "الذهب",

      symbol: "XAU/USD",

      icon: Coins,

      iconStyle:
        "bg-amber-50 text-amber-600",

      stronger:
        "ضغط محتمل نتيجة ارتفاع تكلفة الفرصة البديلة أو قوة الدولار.",

      weaker:
        "دعم محتمل إذا ترافق الضعف مع تراجع العوائد الحقيقية.",

      note:
        "يتأثر الذهب أيضاً بطلب البنوك المركزية والمخاطر العالمية.",
    },
    {
      title: "النفط الخام",

      symbol: "Brent / WTI",

      icon: Droplets,

      iconStyle:
        "bg-slate-100 text-slate-700",

      stronger:
        "قد ترتفع تكلفة شراء النفط بالنسبة للمستهلكين بعملات أخرى.",

      weaker:
        "قد تتحسن القدرة الشرائية للمستوردين بعملات أخرى.",

      note:
        "تبقى قرارات أوبك والعرض والطلب من المحركات الرئيسية.",

      href: LINKS.opec,

      linkTitle:
        "تأثير قرارات أوبك على أسعار النفط",
    },
    {
      title: "الأسهم الأمريكية",

      symbol: "S&P 500 / Nasdaq",

      icon: BarChart3,

      iconStyle:
        "bg-[#edf4fc] text-[#176ac8]",

      stronger:
        "قد يؤثر على تنافسية الصادرات وترجمة الإيرادات الخارجية.",

      weaker:
        "قد يدعم القيمة الدولارية لبعض الإيرادات الأجنبية.",

      note:
        "تتأثر الأسهم كذلك بالنمو والأرباح والفائدة والتقييمات.",

      href: LINKS.usMarketHours,

      linkTitle:
        "مواعيد فتح وإغلاق البورصة الأمريكية",
    },
  ];

  return (
    <div className="!my-6 space-y-3">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] px-4 py-4">

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
              >

                <Icon size={26} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[11px] font-bold text-slate-500"
                >
                  {item.symbol}
                </div>

              </div>

            </div>

            <div className="grid grid-cols-2 items-stretch gap-3 p-3 sm:p-4">

              <div className="flex min-w-0 flex-col rounded-lg border border-blue-100 bg-[#edf4fc] p-3">

                <div className="flex min-h-[28px] items-center gap-1.5 text-[11px] font-black !leading-5 text-[#176ac8] sm:text-[14px]">

                  <TrendingUp
                    size={18}
                    className="shrink-0"
                  />

                  قوة الدولار

                </div>

                <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                  {item.stronger}
                </div>

              </div>

              <div className="flex min-w-0 flex-col rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3">

                <div className="flex min-h-[28px] items-center gap-1.5 text-[11px] font-black !leading-5 text-[#64748b] sm:text-[14px]">

                  <TrendingDown
                    size={18}
                    className="shrink-0"
                  />

                  ضعف الدولار

                </div>

                <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                  {item.weaker}
                </div>

              </div>

            </div>

            <div className="px-4 pb-4 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              {item.note}
            </div>

            {item.href && (

              <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3">

                <Link
                  href={item.href}
                  className="!flex items-center justify-between gap-3 text-[12px] font-black !text-[#176ac8] !no-underline hover:!underline sm:text-[14px]"
                >

                  {item.linkTitle}

                  <ArrowLeft
                    size={17}
                    className="shrink-0"
                  />

                </Link>

              </div>

            )}

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   USD AGAINST ARAB CURRENCIES
========================================================= */

const ARAB_CURRENCIES = [
  {
    country: "السعودية",
    currency: "الريال السعودي",
    code: "sa",
    symbol: "SAR",
    regime: "ربط بالدولار",
    reference: "3.75 SAR",
    explanation:
      "لا يتغير سعر الصرف الرسمي مباشرة مع حركة مؤشر الدولار ما دام نظام الربط قائماً.",
  },
  {
    country: "الإمارات",
    currency: "الدرهم الإماراتي",
    code: "ae",
    symbol: "AED",
    regime: "ربط بالدولار",
    reference: "3.6725 AED",
    explanation:
      "ترتبط حركة الدرهم مقابل العملات الأجنبية الأخرى بدرجة كبيرة بحركة الدولار.",
  },
  {
    country: "قطر",
    currency: "الريال القطري",
    code: "qa",
    symbol: "QAR",
    regime: "ربط بالدولار",
    reference: "3.64 QAR",
    explanation:
      "يظل السعر الرسمي مقابل الدولار مستقراً ضمن نظام الربط القائم.",
  },
  {
    country: "البحرين",
    currency: "الدينار البحريني",
    code: "bh",
    symbol: "BHD",
    regime: "ربط بالدولار",
    reference: "0.376 BHD",
    explanation:
      "لا يعني ارتفاع أو انخفاض DXY تغير السعر الرسمي للدينار مقابل الدولار مباشرة.",
  },
  {
    country: "عُمان",
    currency: "الريال العُماني",
    code: "om",
    symbol: "OMR",
    regime: "ربط بالدولار",
    reference: "≈ 0.3845 OMR",
    explanation:
      "يعتمد السعر الرسمي على استمرار نظام الربط النقدي بالدولار.",
  },
  {
    country: "الأردن",
    currency: "الدينار الأردني",
    code: "jo",
    symbol: "JOD",
    regime: "ربط بالدولار",
    reference: "≈ 0.709 JOD",
    explanation:
      "يتحدد السعر الرسمي في إطار نظام الصرف المرتبط بالدولار.",
  },
  {
    country: "الكويت",
    currency: "الدينار الكويتي",
    code: "kw",
    symbol: "KWD",
    regime: "ربط بسلة عملات",
    reference: "متغير",
    explanation:
      "لا يرتبط بالدولار وحده، ولذلك قد يتغير سعر الدولار مقابل الدينار ضمن سياسة السلة.",
  },
  {
    country: "مصر",
    currency: "الجنيه المصري",
    code: "eg",
    symbol: "EGP",
    regime: "سعر صرف مرن",
    reference: "متغير",
    explanation:
      "يتأثر بعوامل محلية تشمل تدفقات النقد الأجنبي والتضخم والسياسة النقدية والتمويل الخارجي.",
  },
];

function ArabCurrencyTable() {

  return (
    <DataTable
      headers={[
        "الدولة والعملة",
        "نظام سعر الصرف",
        "القيمة المرجعية لدولار واحد",
      ]}
      widths={[
        "36%",
        "32%",
        "32%",
      ]}
      rows={ARAB_CURRENCIES.map((item) => [

        <div
          key={item.symbol}
          className="flex items-center gap-3 text-right"
        >

          <CountryFlag
            code={item.code}
            name={item.country}
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747]">
              {item.country}
            </div>

            <div className="mt-1 text-[11px] font-medium leading-5 text-slate-500">
              {item.currency}
            </div>

          </div>

        </div>,

        <span
          key={`${item.symbol}-regime`}
          className="inline-flex rounded-lg bg-[#edf4fc] px-2.5 py-2 text-[11px] font-bold !leading-5 text-[#176ac8] sm:text-[12px]"
        >
          {item.regime}
        </span>,

        item.reference === "متغير" ? (

          <span
            key={`${item.symbol}-value`}
            className="font-bold text-slate-600"
          >
            متغير
          </span>

        ) : (

          <Value key={`${item.symbol}-value`}>
            {item.reference}
          </Value>

        ),

      ])}
      caption="القيم المعروضة مستويات ربط نقدي مرجعية تقريبية لبعض العملات وليست أسعار تحويل تجارية مباشرة أو توقعات مستقبلية. قد تختلف أسعار البنوك والصرافة، كما يمكن أن تتغير أنظمة الصرف بقرارات رسمية."
    />
  );
}

/* =========================================================
   ECONOMIC DATA RELEASES
========================================================= */

function EconomicReleaseTable() {

  return (
    <DataTable
      headers={[
        "الخبر الاقتصادي",
        "ما الذي يجب مراقبته؟",
      ]}
      widths={[
        "37%",
        "63%",
      ]}
      rows={[
        [
          "قرار الفائدة FOMC",
          "مقارنة القرار والتوجيهات المستقبلية بما توقعته الأسواق قبل الاجتماع.",
        ],
        [
          "التضخم CPI",
          "مدى استمرار ضغوط الأسعار مقارنة بالتوقعات والقراءات السابقة.",
        ],
        [
          "تضخم Core PCE",
          "مسار التضخم الأساسي ومدى اقترابه من هدف الفيدرالي.",
        ],
        [
          "الوظائف NFP",
          "نمو الوظائف والأجور ومراجعات القراءات السابقة.",
        ],
        [
          "معدل البطالة",
          "مؤشرات قوة سوق العمل أو تباطئه.",
        ],
        [
          "النمو GDP",
          "وتيرة النشاط الاقتصادي الأمريكي مقارنة بالتوقعات.",
        ],
        [
          "مؤشرات PMI",
          "مؤشرات نشاط الأعمال والصناعة والخدمات.",
        ],
      ]}
      caption="قد يتفاعل الدولار مع الفرق بين النتيجة الفعلية والتوقعات، وليس مع الرقم المنشور بصورة منفردة."
    />
  );
}

/* =========================================================
   ECONOMIC DATA SURPRISE EXAMPLE
========================================================= */

function InflationSurpriseExample() {

  const examples = [
    {
      name: "أعلى من المتوقع",

      forecast: "2.8%",
      actual: "3.1%",

      explanation:
        "قد ترتفع توقعات الفائدة إذا اعتبرت الأسواق أن التضخم أكثر استمراراً.",

      result:
        "دعم محتمل للدولار",

      color: "#14876b",

      background: "bg-emerald-50",

      icon: TrendingUp,
    },
    {
      name: "أقل من المتوقع",

      forecast: "2.8%",
      actual: "2.5%",

      explanation:
        "قد تتراجع توقعات الفائدة إذا اعتبرت الأسواق أن التضخم يتباطأ.",

      result:
        "ضغط محتمل على الدولار",

      color: "#b94c4c",

      background: "bg-red-50",

      icon: TrendingDown,
    },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[14px] font-black !text-white sm:text-[19px]">
          كيف يتفاعل الدولار مع مفاجآت التضخم؟
        </div>

        <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
          مثال تعليمي افتراضي
        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        {examples.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="flex min-h-[45px] items-center justify-center text-center text-[12px] font-black !leading-5 text-[#102747] sm:min-h-0 sm:text-[16px]">
                {item.name}
              </div>

              <div className="mt-2 rounded-lg bg-[#f5f8fc] p-2.5 text-center">

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  التوقع
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[23px] font-black !leading-none text-[#102747] sm:text-[30px]"
                >
                  {item.forecast}
                </div>

              </div>

              <div className="mt-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  النتيجة الفعلية
                </div>

                <div
                  dir="ltr"
                  style={{
                    color: item.color,
                  }}
                  className="mt-1 text-[25px] font-black !leading-none sm:text-[34px]"
                >
                  {item.actual}
                </div>

              </div>

              <div className="mt-3 flex-1 text-center text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                {item.explanation}
              </div>

              <div
                className={`mt-3 flex h-[95px] shrink-0 flex-col items-center justify-center gap-2 rounded-lg p-2 text-center ${item.background}`}
              >

                <Icon
                  size={24}
                  style={{
                    color: item.color,
                  }}
                  className="shrink-0"
                />

                <div
                  style={{
                    color: item.color,
                  }}
                  className="text-[12px] font-black !leading-5 sm:text-[14px]"
                >
                  {item.result}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        الأرقام افتراضية لأغراض الشرح فقط،
        ولا تمثل بيانات تضخم فعلية أو توقعات
        اقتصادية منشورة لعام 2027.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   ECONOMIC TOOLS SHOWCASE
========================================================= */

function EconomicToolsShowcase() {

  const items = [
    {
      title: "التقويم الاقتصادي",

      subtitle: "Economic Calendar",

      description:
        "تابع نتائج البيانات الاقتصادية والتوقعات والقراءات السابقة ومواعيد صدور الأخبار الأمريكية.",

      features: [
        "مواعيد التضخم والوظائف",
        "النتائج الفعلية والتوقعات",
        "تحليل أثر الأخبار المختارة",
      ],

      href: LINKS.economicCalendar,

      button: "عرض التقويم الاقتصادي",

      icon: CalendarDays,
    },
    {
      title: "الفائدة الأمريكية",

      subtitle: "Federal Reserve",

      description:
        "تابع مستوى الفائدة الأمريكية الحالي وقرارات الفيدرالي ومواعيد الاجتماعات القادمة.",

      features: [
        "سعر الفائدة الحالي",
        "مواعيد اجتماعات الفيدرالي",
        "سجل قرارات الفائدة",
      ],

      href: LINKS.fed,

      button: "متابعة الفائدة الأمريكية",

      icon: Landmark,
    },
    {
      title: "أسعار الفائدة العالمية",

      subtitle: "Global Interest Rates",

      description:
        "قارن أسعار الفائدة بين البنوك المركزية الرئيسية لفهم تغير فروق العوائد بين العملات.",

      features: [
        "البنوك المركزية الرئيسية",
        "مقارنة أسعار الفائدة",
        "مواعيد القرارات النقدية",
      ],

      href: LINKS.interestRates,

      button: "عرض أسعار الفائدة",

      icon: Globe2,
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="relative overflow-hidden bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-5 sm:px-6">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full border-[28px] border-white/5"
        />

        <div className="relative flex items-center gap-3">

          <BarChart3
            size={32}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">
              تابع العوامل المؤثرة على الدولار
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              أدوات التحليل الاقتصادي من بروكر العرب
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5 lg:grid-cols-3">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.href}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={24} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[10px] font-medium leading-5 text-slate-500"
                  >
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

              <div className="mt-4 flex-1 space-y-3">

                {item.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                  >

                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#14876b]"
                    />

                    {feature}

                  </div>

                ))}

              </div>

              <Link
                href={item.href}
                className="mt-5 !flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
              >

                {item.button}

                <ArrowLeft
                  size={16}
                  className="shrink-0"
                />

              </Link>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        يتم عرض المعلومات وفق البيانات المتاحة
        في الأدوات. تعتمد التحليلات التاريخية
        على توفر بيانات الحدث والأسعار.
      </div>

    </aside>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {

  return (
    <Link
      href={href}
      className="!my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-4 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <BookOpen size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="text-[10px] font-bold text-[#176ac8]">
          اقرأ أيضاً
        </div>

        <div className="mt-1 text-[13px] font-black !leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowLeft
        size={18}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   OFFICIAL SOURCES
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

export default async function USDollarForecast2027Page() {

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
              ما هي توقعات الدولار الأمريكي لعام 2027؟
            </Strong>{" "}
            يدخل الدولار العام الجديد وسط
            تساؤلات بشأن مسار أسعار الفائدة
            الأمريكية واستمرار التضخم وقوة
            الاقتصاد الأمريكي مقارنة بالاقتصادات
            الرئيسية الأخرى.
          </Paragraph>

          <Paragraph>
            وقد يشهد مؤشر الدولار تحركات
            متباينة خلال 2027، إذ تعتمد قوته
            على تطور توقعات السياسة النقدية
            وفروق العوائد وتدفقات رؤوس الأموال،
            وليس على قرار واحد من الاحتياطي
            الفيدرالي.
          </Paragraph>

          <Paragraph>
            نستعرض في هذا التحليل من بروكر
            العرب السيناريوهات المحتملة للدولار
            الأمريكي، وأهم العوامل التي ستحدد
            اتجاهه مقابل العملات الرئيسية،
            وتأثير تحركاته على الذهب والنفط
            والأسهم والعملات العربية.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          USD OUTLOOK SUMMARY
      ===================================================== */}

      <ArticleSection
        id="usd-outlook"
        eyebrow="النظرة المستقبلية للدولار"
        title="توقعات الدولار الأمريكي 2027 – هل يرتفع أم ينخفض؟"
      >

        <Paragraph>
          يعتمد الاتجاه المحتمل للدولار
          الأمريكي خلال عام 2027 بصورة
          أساسية على تطور ميزة العوائد
          الأمريكية مقارنة بالاقتصادات
          المنافسة.
        </Paragraph>

        <USDOutlookSummary />

        <Paragraph>
          إذا استمر التضخم الأمريكي في
          دفع توقعات الفائدة نحو مستويات
          أعلى، فقد يحافظ الدولار على
          جاذبيته أمام عدد من العملات
          الرئيسية.
        </Paragraph>

        <Paragraph>
          أما إذا تحسنت الاقتصادات الأخرى
          وتقلصت فروق العوائد أو تراجعت
          توقعات الفائدة الأمريكية، فقد
          يواجه الدولار ضغوطاً تدريجية
          خلال العام.
        </Paragraph>

        <Note title="لا يوجد اتجاه مضمون للدولار خلال 2027">
          تعتمد جميع التوقعات الاقتصادية
          على افتراضات قابلة للتغير. وقد
          تؤدي البيانات الجديدة أو قرارات
          البنوك المركزية أو الأحداث
          العالمية إلى تغير مسار الدولار
          بصورة تختلف عن التوقعات الأولية.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          USD ECONOMIC POSITION
      ===================================================== */}

      <ArticleSection
        id="usd-economic-position"
        eyebrow="الاقتصاد الأمريكي مع نهاية 2026"
        title="ما وضع الدولار الأمريكي قبل بداية 2027؟"
      >

        <Paragraph>
          لتقييم فرص استمرار قوة الدولار
          أو تراجعه خلال العام الجديد،
          ينبغي النظر إلى الوضع الاقتصادي
          الذي يدخل به العام بدلاً من
          الاعتماد على تغير سعر العملة
          خلال فترة قصيرة.
        </Paragraph>

        <EconomicPositionCards />

        <Paragraph>
          ومن أهم المؤشرات التي تحدد
          نقطة البداية لعام 2027 مسار
          التضخم الأمريكي، وقرارات
          الفيدرالي، وعوائد السندات
          الحكومية، وقوة سوق العمل.
        </Paragraph>

        <Paragraph>
          وتساعد قراءة هذه المؤشرات معاً
          على معرفة ما إذا كانت قوة
          الدولار مرتبطة بتفوق اقتصادي
          مستدام، أو بتغير مؤقت في
          توقعات الأسواق للسياسة النقدية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          FINANCIAL INSTITUTION OUTLOOKS
      ===================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="توقعات المؤسسات المالية العالمية"
        title="كيف تقيم البنوك والمؤسسات المالية مستقبل الدولار؟"
      >

        <Paragraph>
          لا تعتمد المؤسسات المالية على
          نموذج واحد لتوقع حركة الدولار.
          فبعض المؤسسات تركز على فروق
          أسعار الفائدة، بينما تركز
          مؤسسات أخرى على النمو الاقتصادي
          وتدفقات رؤوس الأموال وتقييم
          العملات.
        </Paragraph>

        <InstitutionalOutlookTable />

        <SubHeading>
          لماذا تختلف توقعات البنوك للدولار الأمريكي؟
        </SubHeading>

        <Paragraph>
          قد يفترض أحد البنوك استمرار
          الفائدة الأمريكية المرتفعة،
          بينما يفترض بنك آخر تحسن
          النمو الأوروبي أو تغير السياسة
          النقدية اليابانية بصورة أسرع
          من توقعات السوق.
        </Paragraph>

        <Paragraph>
          ويؤدي اختلاف هذه الافتراضات
          إلى اختلاف التوقعات المتعلقة
          بمؤشر الدولار وأزواج العملات
          خلال العام.
        </Paragraph>

        <QuarterlyOutlook />

        <Paragraph>
          عند مراجعة توقعات أي مؤسسة
          مالية، يجب الانتباه إلى تاريخ
          إصدار التقرير والفترة الزمنية
          التي يغطيها، وما إذا كان قد صدر
          قبل أو بعد آخر اجتماع للفيدرالي.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          US DOLLAR INDEX
      ===================================================== */}

      <ArticleSection
        id="dxy-index"
        eyebrow="تحليل مؤشر الدولار الأمريكي"
        title="ما هو مؤشر الدولار DXY ولماذا يعد مهماً في 2027؟"
      >

        <Paragraph>
          يستخدم مؤشر الدولار الأمريكي
          DXY لمتابعة أداء الدولار مقابل
          سلة محددة من ست عملات رئيسية.
          ويعد من المؤشرات المرجعية التي
          يتابعها المتداولون عند تحليل
          اتجاه العملة الأمريكية.
        </Paragraph>

        <DXYComposition />

        <Paragraph>
          بسبب الوزن الكبير لليورو في
          المؤشر، فإن ارتفاع اليورو مقابل
          الدولار قد يؤدي إلى انخفاض
          DXY، حتى إذا حافظ الدولار
          على قوته مقابل بعض العملات
          الأخرى.
        </Paragraph>

        <Note title="مؤشر الدولار لا يشمل جميع العملات">
          لا يتضمن مؤشر DXY العملات
          العربية أو اليوان الصيني
          أو الرينغيت الماليزي أو الروبية
          الإندونيسية. ولذلك لا ينبغي
          استخدامه بصورة منفردة لتوقع
          سعر الدولار مقابل أي عملة
          خارج سلة المؤشر.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          FIRST BROKER GROUP
      ===================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="شركات تداول العملات الأجنبية"
        title="شركات تداول الدولار الأمريكي والعملات الرئيسية"
      >

        <Paragraph>
          يتابع متداولو الفوركس تحركات
          الدولار من خلال أزواج مثل
          EUR/USD وGBP/USD وUSD/JPY،
          والتي تختلف شروط تداولها
          وتكاليفها بين الشركات والحسابات.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="forex"
        />

        <Paragraph>
          يمكن مراجعة{" "}
          <InternalLink href={LINKS.brokers}>
            تقييمات شركات التداول
          </InternalLink>
          {" "}والتحقق من التراخيص وشروط
          الحساب والأدوات المتاحة قبل
          اختيار الوسيط.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          FEDERAL RESERVE OUTLOOK
      ===================================================== */}

      <ArticleSection
        id="fed-outlook"
        eyebrow="أسعار الفائدة والسياسة النقدية"
        title="كيف ستؤثر قرارات الفيدرالي على الدولار في 2027؟"
      >

        <Paragraph>
          تعد السياسة النقدية للاحتياطي
          الفيدرالي من أهم المحركات
          المحتملة للدولار، لأن أسعار
          الفائدة تؤثر على العوائد
          المتوقعة للأصول المقومة
          بالعملة الأمريكية.
        </Paragraph>

        <FedDollarRelationship />

        <Paragraph>
          لا تعتمد استجابة الدولار على
          رفع الفائدة أو خفضها فقط،
          بل على الفرق بين القرار
          الفعلي وما قامت الأسواق
          بتسعيره قبل الاجتماع.
        </Paragraph>

        <SubHeading>
          ما أهم توقعات الفيدرالي التي يجب مراقبتها؟
        </SubHeading>

        <FedPolicyMonitor />

        <Paragraph>
          ينشر الفيدرالي توقعات اقتصادية
          دورية تتضمن تقديرات النمو
          والبطالة والتضخم والمسار
          المناسب للفائدة وفق رؤية
          المشاركين في اللجنة.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة{" "}
          <InternalLink href={LINKS.fed}>
            أسعار الفائدة الأمريكية
          </InternalLink>
          {" "}ومواعيد الاجتماعات والقرارات
          التاريخية، بدلاً من الاعتماد
          على مستوى فائدة ثابت داخل
          مقالة تتغير بياناتها بمرور الوقت.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          MAJOR CURRENCY PAIRS
      ===================================================== */}

      <ArticleSection
        id="major-currencies"
        eyebrow="توقعات أسواق الفوركس"
        title="توقعات الدولار الأمريكي مقابل العملات الرئيسية 2027"
      >

        <Paragraph>
          قد يختلف اتجاه الدولار مقابل
          اليورو عن اتجاهه مقابل الين
          الياباني أو الدولار الكندي،
          نظراً لاختلاف السياسات النقدية
          والظروف الاقتصادية في كل دولة.
        </Paragraph>

        <MajorCurrencyCards />

        <SubHeading>
          توقعات الدولار مقابل اليورو
        </SubHeading>

        <Paragraph>
          سيعتمد اتجاه EUR/USD خلال
          عام 2027 بصورة كبيرة على
          الفارق بين السياسة النقدية
          للاحتياطي الفيدرالي والبنك
          المركزي الأوروبي، بالإضافة
          إلى النمو والتضخم في الاقتصادين.
        </Paragraph>

        <SubHeading>
          توقعات الدولار مقابل الين الياباني
        </SubHeading>

        <Paragraph>
          قد يؤدي تقلص الفارق بين
          العوائد الأمريكية واليابانية
          إلى دعم الين مقابل الدولار،
          بينما قد يساعد استمرار الفارق
          الكبير في الحفاظ على جاذبية
          الدولار الأمريكي.
        </Paragraph>

        <Note title="انتبه إلى ترتيب العملات في زوج الفوركس">
          ارتفاع EUR/USD يعني قوة اليورو
          أمام الدولار. أما ارتفاع USD/JPY
          فيعني قوة الدولار أمام الين.
          ولذلك يجب معرفة موقع الدولار
          داخل الزوج قبل تفسير اتجاه السعر.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          USD SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="usd-scenarios"
        eyebrow="التحليل الاقتصادي لعام 2027"
        title="ثلاثة سيناريوهات محتملة لاتجاه الدولار الأمريكي"
      >

        <Paragraph>
          بدلاً من الاعتماد على توقع
          سعري واحد طوال العام، يمكن
          متابعة مجموعة من السيناريوهات
          التي تتغير وفق تطور البيانات
          الاقتصادية والسياسات النقدية.
        </Paragraph>

        <USDScenarioCards />

        <Paragraph>
          قد ينتقل الدولار من سيناريو
          إلى آخر خلال العام إذا تغير
          مسار التضخم أو أصبحت قرارات
          الفيدرالي مختلفة عن التوقعات
          التي كانت سائدة في بداية 2027.
        </Paragraph>

        <Paragraph>
          ومن المهم التفريق بين ضعف
          الدولار على المدى القصير
          بسبب إعادة تسعير مؤقتة،
          وضعفه المستمر الناتج عن
          تغير جوهري في فروق الفائدة
          أو التدفقات الاستثمارية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          KEY DOLLAR DRIVERS
      ===================================================== */}

      <ArticleSection
        id="usd-drivers"
        eyebrow="محركات سوق العملات العالمية"
        title="ما أهم العوامل التي ستحدد اتجاه الدولار في 2027؟"
      >

        <Paragraph>
          يمكن تلخيص أبرز العوامل
          المؤثرة على الدولار الأمريكي
          في ثمانية محركات اقتصادية
          ونقدية ومالية رئيسية.
        </Paragraph>

        <DollarDriverCards />

        <SubHeading>
          لماذا تعتبر فروق أسعار الفائدة مهمة؟
        </SubHeading>

        <Paragraph>
          قد تبقى الفائدة الأمريكية
          دون تغيير، ومع ذلك يرتفع
          الدولار إذا خفضت بنوك
          مركزية أخرى أسعار الفائدة
          بصورة تجعل العوائد الأمريكية
          أكثر جاذبية نسبياً.
        </Paragraph>

        <Paragraph>
          والعكس صحيح؛ فقد يتراجع
          الدولار إذا ارتفعت عوائد
          الاقتصادات المنافسة أو تحسنت
          توقعات نموها مقارنة بالولايات
          المتحدة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          CROSS-ASSET IMPACT
      ===================================================== */}

      <ArticleSection
        id="gold-oil-stocks"
        eyebrow="الدولار والأسواق المالية"
        title="كيف تؤثر توقعات الدولار على الذهب والنفط والأسهم؟"
      >

        <Paragraph>
          تمتد أهمية الدولار الأمريكي
          إلى أسواق أخرى، نظراً لدوره
          في تسعير السلع العالمية
          وتأثير السياسة النقدية الأمريكية
          على تكاليف التمويل والاستثمار.
        </Paragraph>

        <CrossAssetImpact />

        <Note title="العلاقة بين الدولار والأصول ليست ثابتة">
          قد يرتفع الدولار والذهب معاً
          خلال بعض فترات عدم اليقين.
          كما قد ترتفع أسعار النفط
          رغم قوة الدولار إذا تعرض
          المعروض العالمي لاضطرابات.
          لذلك لا يكفي اتجاه الدولار
          وحده لتوقع اتجاه بقية الأسواق.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          ARAB CURRENCIES
      ===================================================== */}

      <ArticleSection
        id="arab-currencies"
        eyebrow="الدولار في الأسواق العربية"
        title="توقعات الدولار الأمريكي مقابل العملات العربية 2027"
      >

        <Paragraph>
          تختلف طريقة تأثير تحركات
          الدولار العالمي على العملات
          العربية بحسب نظام سعر الصرف
          الذي تعتمده الدولة.
        </Paragraph>

        <Paragraph>
          ترتبط عدة عملات خليجية وعربية
          بالدولار الأمريكي، بينما تعتمد
          دول أخرى على سلة عملات أو
          نظام صرف أكثر مرونة.
        </Paragraph>

        <ArabCurrencyTable />

        <SubHeading>
          هل يرتفع الدولار مقابل الريال السعودي والدرهم الإماراتي؟
        </SubHeading>

        <Paragraph>
          في ظل استمرار نظام الربط
          النقدي القائم، لا يؤدي ارتفاع
          مؤشر الدولار أو انخفاضه إلى
          تغير مماثل في سعر الدولار
          الرسمي مقابل الريال السعودي
          أو الدرهم الإماراتي.
        </Paragraph>

        <Paragraph>
          لكن قوة الدولار قد تنعكس
          على قيمة هذه العملات مقابل
          اليورو والجنيه الإسترليني
          والعملات الأخرى التي لا
          ترتبط به مباشرة.
        </Paragraph>

        <SubHeading>
          ماذا عن الدولار مقابل الدينار الكويتي والجنيه المصري؟
        </SubHeading>

        <Paragraph>
          يعتمد الدينار الكويتي على
          نظام مرتبط بسلة عملات، ولذلك
          قد يتغير سعر الدولار مقابل
          الدينار وفق تطورات السلة
          وسياسة البنك المركزي الكويتي.
        </Paragraph>

        <Paragraph>
          أما الجنيه المصري، فيتأثر
          إلى جانب العوامل العالمية
          بتدفقات النقد الأجنبي والتضخم
          المحلي والسياسة النقدية
          والظروف المالية في مصر.
        </Paragraph>

        <Paragraph>
          ولهذا لا يمكن استخدام توقعات
          مؤشر DXY وحدها لتحديد سعر
          الدولار مقابل الجنيه المصري
          خلال عام 2027.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          ECONOMIC CALENDAR AND INTEREST RATES
      ===================================================== */}

      <ArticleSection
        id="economic-tools"
        eyebrow="متابعة البيانات الاقتصادية"
        title="كيف تتابع توقعات الدولار طوال عام 2027؟"
      >

        <Paragraph>
          قد تتغير توقعات الدولار
          بعد صدور بيانات اقتصادية
          مهمة، خصوصاً عندما تكون
          النتائج مختلفة بصورة واضحة
          عن توقعات المحللين.
        </Paragraph>

        <EconomicReleaseTable />

        <InflationSurpriseExample />

        <Paragraph>
          يساعد التقويم الاقتصادي على
          مقارنة النتائج الفعلية بالتوقعات
          والقراءات السابقة، بينما تتيح
          صفحات أسعار الفائدة متابعة
          تغير السياسات النقدية وفروق
          الفائدة بين الاقتصادات الرئيسية.
        </Paragraph>

        <EconomicToolsShowcase />

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          SECOND BROKER GROUP
      ===================================================== */}

      <ArticleSection
        id="compare-brokers"
        eyebrow="مقارنة شروط تداول العملات"
        title="مقارنة شركات تداول الدولار والفوركس"
      >

        <Paragraph>
          عند مقارنة شركات تداول
          العملات، ينبغي مراعاة فروق
          أسعار الشراء والبيع والعمولات
          والتكاليف الليلية والرافعة
          المالية وجودة التنفيذ.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="compare"
        />

        <Paragraph>
          وتختلف المخاطر بين المتداولين
          وفق حجم الصفقة والرافعة
          المالية وظروف السوق. ويمكن
          استخدام قسم{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>
          {" "}ومراجعة قسم{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>
          {" "}للتعرف على شروط الحسابات
          والجهات الرقابية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 14
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول توقعات الدولار الأمريكي 2027"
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
          SECTION 15
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="ما الاتجاه المتوقع للدولار الأمريكي في 2027؟"
      >

        <Paragraph>
          تعتمد توقعات الدولار الأمريكي
          لعام 2027 على قدرة الاقتصاد
          الأمريكي على المحافظة على
          جاذبيته النسبية، ومسار التضخم،
          وقرارات الاحتياطي الفيدرالي،
          وتطور السياسات النقدية في
          الاقتصادات الرئيسية الأخرى.
        </Paragraph>

        <Paragraph>
          قد يدعم استمرار الفائدة
          المرتفعة وفروق العوائد قوة
          الدولار، بينما قد يؤدي تراجع
          التضخم وتحسن الاقتصادات
          المنافسة إلى زيادة الضغوط
          عليه خلال العام.
        </Paragraph>

        <Paragraph>
          ولذلك ينبغي تقييم توقعات
          الدولار بصورة دورية باستخدام
          أحدث البيانات الاقتصادية
          والتقارير المالية، وعدم التعامل
          مع التوقعات الصادرة في بداية
          العام باعتبارها نتائج مؤكدة.
        </Paragraph>

        <RelatedArticle
          href={LINKS.opec}
          title="كيف تؤثر قرارات أوبك على أسعار النفط؟"
          description="تعرف على تأثير الإنتاج والعرض والطلب والمخزونات والدولار الأمريكي على أسعار النفط."
        />

        <RelatedArticle
          href={LINKS.usMarketHours}
          title="مواعيد فتح وإغلاق البورصة الأمريكية"
          description="تعرف على ساعات جلسات الأسهم الأمريكية والتداول الممتد ومواعيد السوق بتوقيت الدول العربية."
        />

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-1 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              تنبيه بشأن التوقعات والمخاطر:
            </strong>{" "}

            المعلومات الواردة في هذه
            المقالة تحليلية وتعليمية،
            ولا تمثل توصيات استثمارية
            أو ضمانات لأسعار مستقبلية.
            تتغير أسواق العملات بصورة
            مستمرة، وقد تختلف النتائج
            الفعلية عن السيناريوهات
            والتوقعات. ينطوي التداول
            باستخدام الرافعة المالية
            على مخاطر مرتفعة وقد يؤدي
            إلى خسارة رأس المال.

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 16
          OFFICIAL SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع الاقتصادية والمالية"
        title="مصادر توقعات وتحليل الدولار الأمريكي"
      >

        <Paragraph>
          يمكن الرجوع إلى المصادر التالية
          لمتابعة قرارات السياسة النقدية
          الأمريكية، والتوقعات الاقتصادية،
          وأبحاث أسواق العملات، وبيانات
          التضخم والنمو وعوائد السندات.
        </Paragraph>

        <ArticleSources />

      </ArticleSection>

    </ArticleLayout>
  );
}
