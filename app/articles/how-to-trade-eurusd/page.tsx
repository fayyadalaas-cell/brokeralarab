import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Landmark,
  Activity,
  Clock3,
  Calculator,
  DollarSign,
  Scale,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Globe2,
  BookOpen,
  ExternalLink,
  BarChart3,
  Target,
  ListChecks,
  CalendarDays,
  Wallet,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import EURUSDBrokers, {
  getEURUSDBrokers,
} from "@/app/components/editorial/EURUSDBrokers";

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

const SLUG = "how-to-trade-eurusd";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "كيفية تداول زوج اليورو مقابل الدولار (EUR/USD)",

  shortTitle: "تداول اليورو مقابل الدولار",

  seoTitle: "كيفية تداول زوج اليورو مقابل الدولار EUR/USD",

  description:
    "تعرف على كيفية تداول زوج اليورو مقابل الدولار EUR/USD، وأهم العوامل المؤثرة على سعره، وأفضل أوقات التداول، وقيمة النقطة وأحجام العقود والتكاليف والاستراتيجيات مع أمثلة عملية.",

  subcategory: CATEGORY,

  articleType: "دليل تداول أزواج العملات",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "تداول زوج اليورو مقابل الدولار الأمريكي EUR/USD وتحليل حركة أسعار العملات في سوق الفوركس",

  heroCaption:
    "يعكس زوج EUR/USD العلاقة بين قيمة اليورو والدولار الأمريكي ويتأثر بالسياسات النقدية والبيانات الاقتصادية في الولايات المتحدة ومنطقة اليورو.",
};

const SOURCES = [
  {
    title:
      "بنك التسويات الدولية BIS – المسح العالمي لسوق العملات الأجنبية 2025",
    url: "https://www.bis.org/publications/202509-commentary-otc-derivatives",
  },
  {
    title:
      "البنك المركزي الأوروبي ECB – الدور الدولي لليورو",
    url: "https://www.ecb.europa.eu/press/other-publications/ire/html/ecb.ire202606.en.html",
  },
];

const LINKS = {
  brokers: "/brokers",
  compare: "/compare",
  economicCalendar: "/tools/economic-calendar",
  interestRates: "/interest-rates",
  marketHours: "/tools/market-hours",
  riskCalculator: "/tools/risk-calculator",
  technicalSnapshot: "/technical-analysis",
  technical: "/articles/what-is-technical-analysis",
  fundamental: "/articles/what-is-fundamental-analysis",
  risk: "/articles/forex-risk-money-management",
  eurusdForecast: "/articles/eur-usd-forecast-2027",
  dollarForecast: "/articles/us-dollar-forecast-2027",
  dxy: "/articles/us-dollar-index-dxy",
  london: "/articles/london-forex-session",
  newYork: "/articles/new-york-forex-session",
  forexHours: "/articles/forex-market-hours",
  spread: "/learn-trading/spread",
  spreadTypes: "/articles/fixed-vs-variable-spread",
  rawSpread: "/articles/standard-vs-raw-spread",
  commission: "/articles/trading-commissions",
  swap: "/articles/forex-swap-fees-calculation",
  slippage: "/articles/forex-slippage",
  priceGaps: "/articles/price-gaps-trading",
  leverage: "/articles/high-leverage-trading-risks",
  platforms: "/articles/mt4-vs-mt5",
  scalping: "/strategies/scalping",
  supplyDemand: "/strategies/supply-and-demand",
  education: "/learn-trading",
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
    "اليورو مقابل الدولار",
    "EUR/USD",
    "تداول العملات",
    "الفوركس",
    "أزواج العملات الرئيسية",
    "الدولار الأمريكي",
    "اليورو",
  ],

  keywords: [
    "كيفية تداول زوج اليورو مقابل الدولار",
    "تداول اليورو دولار",
    "تداول EUR/USD",
    "أفضل وقت لتداول اليورو دولار",
    "زوج اليورو مقابل الدولار",
    "قيمة النقطة في اليورو دولار",
    "استراتيجية تداول اليورو دولار",
    "تحليل اليورو مقابل الدولار",
    "العوامل المؤثرة على اليورو دولار",
    "ساعات تداول اليورو دولار",
    "EURUSD Trading",
    "EUR USD Forex",
  ],

  about: [
    {
      "@type": "Thing",
      name: "EUR/USD",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Euro",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-eurusd",
    label: "ما هو زوج اليورو مقابل الدولار؟",
  },
  {
    id: "why-eurusd",
    label: "لماذا يحظى EUR/USD بشعبية كبيرة؟",
  },
  {
    id: "price-drivers",
    label: "العوامل المؤثرة على سعر اليورو دولار",
  },
  {
    id: "economic-data",
    label: "أهم الأخبار والبيانات الاقتصادية",
  },
  {
    id: "interest-rates",
    label: "تأثير أسعار الفائدة على الزوج",
  },
  {
    id: "trading-hours",
    label: "أفضل أوقات تداول اليورو دولار",
  },
  {
    id: "pip-value",
    label: "قيمة النقطة وأحجام العقود",
  },
  {
    id: "trading-costs",
    label: "تكاليف تداول EUR/USD",
  },
  {
    id: "eurusd-brokers",
    label: "أفضل شركات تداول اليورو دولار",
  },
  {
    id: "how-to-trade",
    label: "كيفية تداول اليورو دولار خطوة بخطوة",
  },
  {
    id: "profit-loss",
    label: "حساب الأرباح والخسائر",
  },
  {
    id: "strategies",
    label: "استراتيجيات تداول اليورو دولار",
  },
  {
    id: "risk-management",
    label: "إدارة المخاطر ورأس المال",
  },
  {
    id: "advantages-risks",
    label: "مزايا ومخاطر تداول الزوج",
  },
  {
    id: "common-mistakes",
    label: "الأخطاء الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   REUSABLE ARTICLE COMPONENTS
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
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </span>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-sm font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">{children}</div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-600 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth = 460,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table
        dir="rtl"
        style={{ minWidth }}
        className="!m-0 w-full border-collapse text-[13px] leading-6 sm:text-sm"
      >
        <thead>
          <tr className="bg-[#e8eef6]">
            {headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
                scope="col"
                className={`border-b border-slate-200 px-3 py-3.5 font-black text-[#102747] sm:px-5 sm:py-4 ${
                  index === 0 ? "text-right" : "text-center"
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
                rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"
              }
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                    cellIndex === 0
                      ? "text-right font-semibold text-[#102747]"
                      : "text-center"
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
  );
}

function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="!my-4 !list-none space-y-3 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   EUR/USD QUICK OVERVIEW
========================================================= */

function EURUSDOverview() {
  const stats = [
    {
      value: "EUR/USD",
      label: "رمز التداول",
    },
    {
      value: "Major Pair",
      label: "زوج عملات رئيسي",
    },
    {
      value: "0.0001",
      label: "حجم النقطة الواحدة",
    },
    {
      value: "100,000 EUR",
      label: "حجم اللوت القياسي المعتاد",
    },
    {
      value: "$10",
      label: "قيمة النقطة للوت القياسي",
    },
    {
      value: "24 / 5",
      label: "ساعات التداول المعتادة",
    },
  ];

  return (
    <Panel
      title="زوج اليورو مقابل الدولار في سطور"
      icon={<Activity size={22} />}
      footnote="تعتمد أحجام العقود الفعلية وساعات التداول على مواصفات الأداة المالية لدى الوسيط."
    >
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 sm:gap-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white px-2 py-4 text-center sm:px-4 sm:py-5"
          >
            <div
              dir="ltr"
              className="text-[17px] font-black tracking-tight text-[#102747] sm:text-[23px]"
            >
              {item.value}
            </div>

            <div className="mt-2 text-xs font-semibold leading-5 text-slate-500 sm:text-sm">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIR MECHANISM
========================================================= */

function CurrencyPairMechanism() {
  return (
    <Panel
      title="كيف تقرأ سعر زوج EUR/USD؟"
      icon={<DollarSign size={22} />}
      footnote="السعر المعروض افتراضي لأغراض الشرح وليس سعر السوق الحالي."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-6">
        <div
          dir="ltr"
          className="text-3xl font-black text-[#102747] sm:text-4xl"
        >
          EUR/USD
        </div>

        <div
          dir="ltr"
          className="mt-3 text-3xl font-black tabular-nums text-[#176ac8] sm:text-[42px]"
        >
          1.0850
        </div>

        <div className="mt-3 text-sm leading-7 text-slate-600">
          اليورو الواحد يعادل 1.0850 دولار أمريكي
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
          <div className="text-3xl">🇪🇺</div>

          <div className="mt-2 text-lg font-black text-[#102747]">
            EUR
          </div>

          <div className="mt-1 text-sm font-bold">
            العملة الأساسية
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Base Currency
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
          <div className="text-3xl">🇺🇸</div>

          <div className="mt-2 text-lg font-black text-[#102747]">
            USD
          </div>

          <div className="mt-1 text-sm font-bold">
            عملة التسعير
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Quote Currency
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 font-black text-emerald-800">
            <TrendingUp size={20} />
            ارتفاع الزوج
          </div>

          <div
            dir="ltr"
            className="mt-3 text-center text-lg font-black text-emerald-700"
          >
            1.0850 → 1.0900
          </div>

          <div className="mt-2 text-sm leading-6 text-emerald-900">
            ارتفاع قيمة اليورو مقابل الدولار الأمريكي.
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-2 font-black text-red-800">
            <TrendingDown size={20} />
            انخفاض الزوج
          </div>

          <div
            dir="ltr"
            className="mt-3 text-center text-lg font-black text-red-700"
          >
            1.0850 → 1.0800
          </div>

          <div className="mt-2 text-sm leading-6 text-red-900">
            انخفاض قيمة اليورو مقابل الدولار الأمريكي.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GLOBAL FOREX MARKET STATISTICS
========================================================= */

function CurrencyMarketShare() {
  const currencies = [
    {
      name: "الدولار الأمريكي",
      symbol: "USD",
      share: 89.2,
      color: "#176ac8",
    },
    {
      name: "اليورو",
      symbol: "EUR",
      share: 28.9,
      color: "#d4ad50",
    },
    {
      name: "الين الياباني",
      symbol: "JPY",
      share: 16.8,
      color: "#8094b0",
    },
    {
      name: "الجنيه الإسترليني",
      symbol: "GBP",
      share: 10.2,
      color: "#8094b0",
    },
    {
      name: "اليوان الصيني",
      symbol: "CNY",
      share: 8.5,
      color: "#8094b0",
    },
  ];

  return (
    <Panel
      title="العملات الرئيسية في سوق الفوركس العالمي"
      icon={<BarChart3 size={22} />}
      footnote="المصدر: المسح الثلاثي لبنك التسويات الدولية BIS، أبريل 2025. تمثل النسب مشاركة العملة في أحد طرفي معاملات الصرف، ولذلك يبلغ مجموع حصص جميع العملات 200% وليس 100%."
    >
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-3.5 sm:space-y-5 sm:p-6">
        {currencies.map((item) => (
          <div key={item.symbol}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#102747]">
                {item.name}

                <span
                  dir="ltr"
                  className="mr-2 text-xs text-slate-500"
                >
                  {item.symbol}
                </span>
              </div>

              <NumberValue>{item.share}%</NumberValue>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${item.share}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC DRIVERS TABLE
========================================================= */

function PriceDriversTable() {
  return (
    <Panel
      title="كيف تتأثر حركة EUR/USD بالعوامل الاقتصادية؟"
      icon={<Landmark size={22} />}
      footnote="الاتجاهات الموضحة احتمالات عامة بافتراض ثبات العوامل الأخرى، ولا تمثل إشارات تداول مؤكدة."
    >
      <DataTable
        headers={[
          "العامل الاقتصادي",
          "التأثير المحتمل",
          "اتجاه الزوج",
        ]}
        minWidth={530}
        rows={[
          [
            "تشدد البنك المركزي الأوروبي",
            "دعم اليورو",
            <span
              key="up"
              className="font-bold text-emerald-700"
            >
              صعود محتمل ↑
            </span>,
          ],
          [
            "تشدد الاحتياطي الفيدرالي",
            "دعم الدولار",
            <span
              key="down"
              className="font-bold text-red-600"
            >
              هبوط محتمل ↓
            </span>,
          ],
          [
            "تحسن اقتصاد منطقة اليورو",
            "ارتفاع جاذبية اليورو",
            "صعود محتمل",
          ],
          [
            "قوة الاقتصاد الأمريكي",
            "دعم الدولار",
            "هبوط محتمل",
          ],
          [
            "ارتفاع أسعار الطاقة",
            "قد يضغط على اقتصاد أوروبا",
            "هبوط محتمل",
          ],
          [
            "ارتفاع النفور من المخاطر",
            "قد يدعم الطلب على الدولار",
            "متغير حسب الظروف",
          ],
          [
            "تغير توقعات النمو والتضخم",
            "إعادة تسعير السياسة النقدية",
            "متغير",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   KEY ECONOMIC EVENTS
========================================================= */

function EconomicEventsTable() {
  return (
    <Panel
      title="أهم البيانات الاقتصادية لمتداولي اليورو دولار"
      icon={<CalendarDays size={22} />}
    >
      <DataTable
        headers={[
          "المؤشر الاقتصادي",
          "المنطقة",
          "سبب الأهمية",
        ]}
        minWidth={540}
        rows={[
          [
            "قرار الفائدة FOMC",
            "🇺🇸 الولايات المتحدة",
            "اتجاه السياسة النقدية الأمريكية",
          ],
          [
            "قرار الفائدة ECB",
            "🇪🇺 منطقة اليورو",
            "اتجاه السياسة النقدية الأوروبية",
          ],
          [
            "الوظائف غير الزراعية NFP",
            "🇺🇸 الولايات المتحدة",
            "قوة سوق العمل",
          ],
          [
            "التضخم CPI وPCE",
            "🇺🇸 الولايات المتحدة",
            "ضغوط الأسعار وتوقعات الفائدة",
          ],
          [
            "التضخم HICP",
            "🇪🇺 منطقة اليورو",
            "تقييم التضخم الأوروبي",
          ],
          [
            "الناتج المحلي GDP",
            "🇪🇺 أوروبا / 🇺🇸 أمريكا",
            "قياس النمو الاقتصادي",
          ],
          [
            "مؤشرات PMI وISM",
            "🇪🇺 أوروبا / 🇺🇸 أمريكا",
            "النشاط الصناعي والخدمي",
          ],
          [
            "مبيعات التجزئة",
            "🇪🇺 أوروبا / 🇺🇸 أمريكا",
            "قوة إنفاق المستهلكين",
          ],
        ]}
      />

      <Link
        href={LINKS.economicCalendar}
        className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3.5 !text-[#176ac8] !no-underline transition hover:bg-blue-100"
      >
        <span className="flex items-center gap-2 text-sm font-black">
          <CalendarDays size={20} />
          متابعة التقويم الاقتصادي
        </span>

        <ArrowLeft size={18} className="shrink-0" />
      </Link>
    </Panel>
  );
}

/* =========================================================
   INTEREST RATE SCENARIOS
========================================================= */

function InterestRateScenarios() {
  return (
    <Panel
      title="سيناريوهات تأثير السياسة النقدية"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-black text-emerald-700">
            <TrendingUp size={22} />
            سيناريو داعم لليورو
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-slate-50 p-3 text-sm leading-6">
              🇪🇺 توقع استمرار الفائدة الأوروبية المرتفعة
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-sm leading-6">
              🇺🇸 ارتفاع توقعات خفض الفائدة الأمريكية
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-center font-black text-emerald-800">
            دعم محتمل لـ EUR/USD
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-black text-red-700">
            <TrendingDown size={22} />
            سيناريو داعم للدولار
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-slate-50 p-3 text-sm leading-6">
              🇪🇺 ارتفاع توقعات خفض الفائدة الأوروبية
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-sm leading-6">
              🇺🇸 توقع استمرار الفائدة الأمريكية المرتفعة
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-red-50 p-3 text-center font-black text-red-800">
            ضغط محتمل على EUR/USD
          </div>
        </div>
      </div>

      <Link
        href={LINKS.interestRates}
        className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#102747] px-4 py-3.5 !text-white !no-underline hover:bg-[#176ac8]"
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          <Landmark size={19} className="text-[#e1b95c]" />
          متابعة أسعار الفائدة العالمية
        </span>

        <ArrowLeft size={18} />
      </Link>
    </Panel>
  );
}

/* =========================================================
   TRADING SESSION VISUALIZATION
========================================================= */

/* =========================================================
   TRADING TIME RANGE
========================================================= */

function SessionTimeRange({
  start,
  end,
  startLabel = "الافتتاح",
  endLabel = "الإغلاق",
}: {
  start: string;
  end: string;
  startLabel?: string;
  endLabel?: string;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[170px] flex-col gap-1.5">

      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
        <span className="text-[11px] font-medium text-slate-600 sm:text-xs">
          {startLabel}
        </span>

        <bdi
          dir="ltr"
          className="whitespace-nowrap text-[13px] font-black tabular-nums text-[#102747] sm:text-sm"
        >
          {start}
        </bdi>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
        <span className="text-[11px] font-medium text-slate-600 sm:text-xs">
          {endLabel}
        </span>

        <bdi
          dir="ltr"
          className="whitespace-nowrap text-[13px] font-black tabular-nums text-[#102747] sm:text-sm"
        >
          {end}
        </bdi>
      </div>

    </div>
  );
}

/* =========================================================
   TRADING SESSION CHART
========================================================= */

function TradingSessionChart() {
  const sessions = [
    {
      name: "جلسة لندن",
      start: 8,
      end: 17,
      color: "#176ac8",
      overlap: false,
    },
    {
      name: "جلسة نيويورك",
      start: 13,
      end: 22,
      color: "#102747",
      overlap: false,
    },
    {
      name: "تداخل لندن ونيويورك",
      start: 13,
      end: 17,
      color: "#d4ad50",
      overlap: true,
    },
  ];

  return (
    <Panel
      title="تداخل جلسة لندن ونيويورك"
      icon={<Clock3 size={22} />}
      footnote="يعرض الرسم ساعات الجلسات المرجعية بالتوقيت العالمي UTC خلال الشتاء في بريطانيا والولايات المتحدة."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">

        <div
          dir="ltr"
          className="relative mb-5 h-5"
        >
          {[
            { label: "00:00", position: 0 },
            { label: "06:00", position: 25 },
            { label: "12:00", position: 50 },
            { label: "18:00", position: 75 },
            { label: "24:00", position: 100 },
          ].map((time) => (
            <span
              key={time.label}
              className={
                "absolute top-0 whitespace-nowrap text-[10px] font-bold text-slate-500 sm:text-xs " +
                (
                  time.position === 0
                    ? ""
                    : time.position === 100
                      ? "-translate-x-full"
                      : "-translate-x-1/2"
                )
              }
              style={{ left: time.position + "%" }}
            >
              {time.label}
            </span>
          ))}
        </div>

        <div className="space-y-5">

          {sessions.map((session) => (
            <div key={session.name}>

              <div className="mb-2 text-sm font-black text-[#102747]">
                {session.name}
              </div>

              <div
                dir="ltr"
                className="relative h-7 overflow-hidden rounded-lg bg-[#e8eef6] sm:h-9"
              >
                <div
                  className="absolute top-0 h-full rounded-md"
                  style={{
                    left: (session.start / 24) * 100 + "%",
                    width:
                      ((session.end - session.start) / 24) *
                        100 +
                      "%",
                    backgroundColor: session.color,
                  }}
                />
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 sm:text-sm">
                  <span>
                    {session.overlap
                      ? "بداية التداخل:"
                      : "الافتتاح:"}
                  </span>

                  <bdi
                    dir="ltr"
                    className="font-black tabular-nums text-[#102747]"
                  >
                    {String(session.start).padStart(2, "0")}:00
                  </bdi>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-1.5 text-xs text-slate-600 sm:text-sm">
                  <span>
                    {session.overlap
                      ? "نهاية التداخل:"
                      : "الإغلاق:"}
                  </span>

                  <bdi
                    dir="ltr"
                    className="font-black tabular-nums text-[#102747]"
                  >
                    {String(session.end).padStart(2, "0")}:00
                  </bdi>
                </div>

              </div>
            </div>
          ))}

        </div>

        <div className="mt-5 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-6 text-amber-900 sm:text-sm">
          <Activity
            size={19}
            className="mt-0.5 shrink-0"
          />

          فترة التداخل هي الفترة التي تنشط فيها
          الأسواق الأوروبية والأمريكية في الوقت نفسه،
          وليست موعد افتتاح وإغلاق سوق الفوركس بأكمله.
        </div>

      </div>
    </Panel>
  );
}

/* =========================================================
   REGIONAL TRADING HOURS
========================================================= */

function TradingHoursTable() {
  const hours = [
    {
      country: "التوقيت العالمي",
      code: "UTC",
      winterStart: "13:00",
      winterEnd: "17:00",
      summerStart: "12:00",
      summerEnd: "16:00",
    },
    {
      country: "السعودية",
      code: "SA",
      winterStart: "16:00",
      winterEnd: "20:00",
      summerStart: "15:00",
      summerEnd: "19:00",
    },
    {
      country: "الكويت",
      code: "KW",
      winterStart: "16:00",
      winterEnd: "20:00",
      summerStart: "15:00",
      summerEnd: "19:00",
    },
    {
      country: "قطر",
      code: "QA",
      winterStart: "16:00",
      winterEnd: "20:00",
      summerStart: "15:00",
      summerEnd: "19:00",
    },
    {
      country: "البحرين",
      code: "BH",
      winterStart: "16:00",
      winterEnd: "20:00",
      summerStart: "15:00",
      summerEnd: "19:00",
    },
    {
      country: "الإمارات",
      code: "AE",
      winterStart: "17:00",
      winterEnd: "21:00",
      summerStart: "16:00",
      summerEnd: "20:00",
    },
    {
      country: "سلطنة عمان",
      code: "OM",
      winterStart: "17:00",
      winterEnd: "21:00",
      summerStart: "16:00",
      summerEnd: "20:00",
    },
  ];

  return (
    <Panel
      title="ساعات تداخل لندن ونيويورك بتوقيت الدول العربية"
      icon={<Globe2 size={22} />}
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <table
          dir="rtl"
          style={{
            width: "100%",
            minWidth: 0,
            tableLayout: "fixed",
          }}
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[12px] sm:text-sm"
        >
          <colgroup>
            <col style={{ width: "34%" }} />
            <col style={{ width: "33%" }} />
            <col style={{ width: "33%" }} />
          </colgroup>

          <thead>
            <tr className="bg-[#e8eef6]">

              <th
                scope="col"
                className="border-b border-slate-200 px-2 py-3 text-right text-[12px] font-black text-[#102747] sm:px-4 sm:text-sm"
              >
                الدولة أو التوقيت
              </th>

              <th
                scope="col"
                className="border-b border-slate-200 px-1 py-3 text-center text-[12px] font-black text-[#102747] sm:px-3 sm:text-sm"
              >
                التوقيت الشتوي
              </th>

              <th
                scope="col"
                className="border-b border-slate-200 px-1 py-3 text-center text-[12px] font-black text-[#102747] sm:px-3 sm:text-sm"
              >
                التوقيت الصيفي
              </th>

            </tr>
          </thead>

          <tbody>
            {hours.map((item, index) => (
              <tr
                key={item.code}
                className={
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }
              >

                <td className="border-b border-slate-200 px-2 py-3 text-right align-middle sm:px-4 sm:py-4">
                  <div className="font-bold leading-5 text-[#102747] sm:text-sm">
                    {item.country}
                  </div>

                  <bdi
                    dir="ltr"
                    className="mt-1 block text-[10px] font-semibold text-slate-500 sm:text-xs"
                  >
                    {item.code}
                  </bdi>
                </td>

                <td className="border-b border-slate-200 px-1 py-3 text-center align-middle sm:px-3 sm:py-4">

                  <SessionTimeRange
                    start={item.winterStart}
                    end={item.winterEnd}
                    startLabel="بداية"
                    endLabel="نهاية"
                  />

                </td>

                <td className="border-b border-slate-200 px-1 py-3 text-center align-middle sm:px-3 sm:py-4">

                  <SessionTimeRange
                    start={item.summerStart}
                    end={item.summerEnd}
                    startLabel="بداية"
                    endLabel="نهاية"
                  />

                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-6 text-slate-600 sm:p-4 sm:text-sm">

        <div>
          <span className="font-black text-[#102747]">
            جلسة لندن:
          </span>{" "}
          تفتح الساعة{" "}
          <bdi dir="ltr" className="font-bold text-[#102747]">
            08:00
          </bdi>{" "}
          وتغلق الساعة{" "}
          <bdi dir="ltr" className="font-bold text-[#102747]">
            17:00
          </bdi>{" "}
          بتوقيت لندن المحلي.
        </div>

        <div>
          <span className="font-black text-[#102747]">
            جلسة نيويورك:
          </span>{" "}
          تفتح الساعة{" "}
          <bdi dir="ltr" className="font-bold text-[#102747]">
            08:00
          </bdi>{" "}
          وتغلق الساعة{" "}
          <bdi dir="ltr" className="font-bold text-[#102747]">
            17:00
          </bdi>{" "}
          بتوقيت نيويورك المحلي.
        </div>

        <div className="border-t border-slate-200 pt-3">
          جميع مواعيد الجدول تمثل بداية ونهاية
          فترة تداخل الجلستين بالتوقيت المحلي
          للدولة المذكورة، وقد تختلف خلال
          الأسابيع الانتقالية للتوقيت الصيفي.
        </div>

      </div>
    </Panel>
  );
}

/* =========================================================
   PIP VALUE AND LOT SIZE
========================================================= */

function PipValueTable() {
  return (
    <Panel
      title="قيمة النقطة في زوج اليورو دولار"
      icon={<Calculator size={22} />}
      footnote="الحساب يفترض أن اللوت القياسي يساوي 100,000 يورو، وحجم النقطة 0.0001 دولار لكل يورو، وأن النتيجة محسوبة بالدولار الأمريكي."
    >
      <DataTable
        headers={[
          "حجم اللوت",
          "وحدات اليورو",
          "قيمة النقطة",
          "حركة 50 نقطة",
        ]}
        minWidth={440}
        rows={[
          [
            <NumberValue key="s1">0.01</NumberValue>,
            <NumberValue key="n1">1,000</NumberValue>,
            <NumberValue key="p1">$0.10</NumberValue>,
            <NumberValue key="r1">$5</NumberValue>,
          ],
          [
            <NumberValue key="s2">0.05</NumberValue>,
            <NumberValue key="n2">5,000</NumberValue>,
            <NumberValue key="p2">$0.50</NumberValue>,
            <NumberValue key="r2">$25</NumberValue>,
          ],
          [
            <NumberValue key="s3">0.10</NumberValue>,
            <NumberValue key="n3">10,000</NumberValue>,
            <NumberValue key="p3">$1</NumberValue>,
            <NumberValue key="r3">$50</NumberValue>,
          ],
          [
            <NumberValue key="s4">0.50</NumberValue>,
            <NumberValue key="n4">50,000</NumberValue>,
            <NumberValue key="p4">$5</NumberValue>,
            <NumberValue key="r4">$250</NumberValue>,
          ],
          [
            <NumberValue key="s5">1.00</NumberValue>,
            <NumberValue key="n5">100,000</NumberValue>,
            <NumberValue key="p5">$10</NumberValue>,
            <NumberValue key="r5">$500</NumberValue>,
          ],
          [
            <NumberValue key="s6">2.00</NumberValue>,
            <NumberValue key="n6">200,000</NumberValue>,
            <NumberValue key="p6">$20</NumberValue>,
            <NumberValue key="r6">$1,000</NumberValue>,
          ],
        ]}
      />

      <div className="mt-4 rounded-xl bg-[#102747] p-4 text-center sm:p-5">
        <div className="text-sm font-bold text-[#e1b95c]">
          معادلة حساب قيمة النقطة
        </div>

        <div className="mt-3 text-sm font-black leading-7 text-white sm:text-base">
          عدد وحدات العملة الأساسية × حجم النقطة
        </div>

        <div
          dir="ltr"
          className="mt-3 text-lg font-black text-white sm:text-2xl"
        >
          100,000 × 0.0001 = $10
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   BID AND ASK EXAMPLE
========================================================= */

function SpreadExample() {
  return (
    <Panel
      title="مثال على أسعار البيع والشراء والسبريد"
      icon={<Scale size={22} />}
      footnote="مثال افتراضي ولا يعبر عن الأسعار أو فروق الأسعار الحالية لدى أي وسيط."
    >
      <div dir="ltr" className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-center sm:p-5">
          <div className="text-xs font-black text-red-700 sm:text-sm">
            SELL / BID
          </div>

          <div className="mt-3 text-[22px] font-black tabular-nums text-red-700 sm:text-3xl">
            1.08492
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-5">
          <div className="text-xs font-black text-[#176ac8] sm:text-sm">
            BUY / ASK
          </div>

          <div className="mt-3 text-[22px] font-black tabular-nums text-[#176ac8] sm:text-3xl">
            1.08500
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-center">
        <div className="text-sm font-bold text-slate-600">
          الفرق بين السعرين
        </div>

        <div
          dir="ltr"
          className="mt-2 text-2xl font-black text-[#102747]"
        >
          0.8 Pip
        </div>

        <div className="mt-3 text-sm leading-6 text-slate-600">
          التكلفة النظرية لفارق السعر عند لوت قياسي واحد:
        </div>

        <div
          dir="ltr"
          className="mt-2 text-xl font-black text-[#176ac8]"
        >
          0.8 × $10 = $8
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING COST COMPARISON
========================================================= */

function TradingCostsComparison() {
  return (
    <Panel
      title="مثال على مقارنة تكلفة حسابات التداول"
      icon={<Wallet size={22} />}
      footnote="الأرقام افتراضية، وتمثل التكلفة التقديرية لفتح وإغلاق صفقة بحجم لوت قياسي واحد مع افتراض ثبات السبريد وعدم تغير السعر المرجعي."
    >
      <DataTable
        headers={[
          "عنصر المقارنة",
          "Standard",
          "Raw Spread",
        ]}
        minWidth={400}
        rows={[
          [
            "حجم الصفقة",
            <NumberValue key="l1">1.00 Lot</NumberValue>,
            <NumberValue key="l2">1.00 Lot</NumberValue>,
          ],
          [
            "السبريد",
            <NumberValue key="s1">1.2 Pip</NumberValue>,
            <NumberValue key="s2">0.2 Pip</NumberValue>,
          ],
          [
            "تكلفة السبريد",
            <NumberValue key="p1">$12</NumberValue>,
            <NumberValue key="p2">$2</NumberValue>,
          ],
          [
            "عمولة فتح وإغلاق الصفقة",
            <NumberValue key="c1">$0</NumberValue>,
            <NumberValue key="c2">$7</NumberValue>,
          ],
          [
            "التكلفة الإجمالية",
            <NumberValue key="t1">$12</NumberValue>,
            <NumberValue key="t2">$9</NumberValue>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   TRADE EXECUTION STEPS
========================================================= */

function TradingSteps() {
  const steps = [
    {
      title: "اختيار وسيط تداول مناسب",
      description:
        "مراجعة الترخيص والكيان القانوني وشروط الحساب والرسوم وسياسة تنفيذ الأوامر.",
    },
    {
      title: "التعرف على مواصفات EUR/USD",
      description:
        "البحث عن الزوج داخل المنصة ومراجعة حجم العقد والحد الأدنى للصفقات والسبريد.",
    },
    {
      title: "تحليل السوق",
      description:
        "دراسة الاتجاه العام والمستويات الفنية والأخبار الاقتصادية المنتظرة.",
    },
    {
      title: "تحديد سيناريو الصفقة",
      description:
        "تحديد اتجاه الصفقة ونوع الأمر وسعر الدخول ومستوى إبطال السيناريو.",
    },
    {
      title: "حساب حجم الصفقة",
      description:
        "احتساب قيمة النقطة والخسارة المحتملة والهامش المطلوب بالنسبة لرصيد الحساب.",
    },
    {
      title: "تنفيذ الأمر ومتابعته",
      description:
        "مراجعة تفاصيل التنفيذ الفعلية وإدارة المركز وفق خطة التداول المحددة مسبقاً.",
    },
  ];

  return (
    <Panel
      title="خطوات تنفيذ صفقة EUR/USD"
      icon={<ListChecks size={22} />}
    >
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:gap-4 sm:p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-sm font-black text-[#e1b95c] sm:h-11 sm:w-11 sm:text-base">
              {index + 1}
            </div>

            <div>
              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
                {step.title}
              </div>

              <div className="mt-1 text-[13px] leading-7 text-slate-600 sm:text-sm">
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
   PROFIT AND LOSS EXAMPLES
========================================================= */

function ProfitLossExamples() {
  return (
    <Panel
      title="أمثلة على حساب الأرباح والخسائر"
      icon={<Calculator size={22} />}
      footnote="جميع الأسعار وحركات السوق افتراضية. الأمثلة قبل العمولات ورسوم التبييت، وتفترض تنفيذ الأوامر بالأسعار المحددة."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white">
          <div className="flex items-center gap-2 bg-emerald-50 p-4 font-black text-emerald-800">
            <TrendingUp size={22} />
            مثال صفقة شراء
          </div>

          <div className="space-y-3 p-4">
            {[
              ["نوع الصفقة", "BUY"],
              ["حجم الصفقة", "0.10 Lot"],
              ["سعر الدخول", "1.0800"],
              ["سعر الإغلاق", "1.0850"],
              ["الحركة لصالح الصفقة", "50 Pips"],
              ["قيمة النقطة", "$1"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 text-sm"
              >
                <span className="text-slate-600">{label}</span>

                <NumberValue>{value}</NumberValue>
              </div>
            ))}

            <div className="rounded-xl bg-emerald-50 p-4 text-center">
              <div className="text-sm font-bold text-emerald-800">
                الربح الإجمالي
              </div>

              <div
                dir="ltr"
                className="mt-2 text-3xl font-black text-emerald-700"
              >
                +$50
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-red-200 bg-white">
          <div className="flex items-center gap-2 bg-red-50 p-4 font-black text-red-800">
            <TrendingDown size={22} />
            مثال صفقة بيع
          </div>

          <div className="space-y-3 p-4">
            {[
              ["نوع الصفقة", "SELL"],
              ["حجم الصفقة", "0.10 Lot"],
              ["سعر الدخول", "1.0800"],
              ["سعر الإغلاق", "1.0830"],
              ["الحركة ضد الصفقة", "30 Pips"],
              ["قيمة النقطة", "$1"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 text-sm"
              >
                <span className="text-slate-600">{label}</span>

                <NumberValue>{value}</NumberValue>
              </div>
            ))}

            <div className="rounded-xl bg-red-50 p-4 text-center">
              <div className="text-sm font-bold text-red-800">
                الخسارة الإجمالية
              </div>

              <div
                dir="ltr"
                className="mt-2 text-3xl font-black text-red-700"
              >
                -$30
              </div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGIES
========================================================= */

function StrategiesOverview() {
  const strategies = [
    {
      icon: <TrendingUp size={23} />,
      title: "التداول مع الاتجاه",
      english: "Trend Following",
      description:
        "دراسة الاتجاهات الصاعدة والهابطة باستخدام القمم والقيعان والمتوسطات المتحركة.",
      tools: "Moving Averages / Market Structure",
      risk: "الإشارات المتأخرة والانعكاسات المفاجئة.",
    },
    {
      icon: <Scale size={23} />,
      title: "التداول داخل النطاق",
      english: "Range Trading",
      description:
        "دراسة تحركات السعر بين مناطق الدعم والمقاومة عندما لا يوجد اتجاه واضح.",
      tools: "Support & Resistance / RSI",
      risk: "اختراق حدود النطاق واستمرار السعر في اتجاه جديد.",
    },
    {
      icon: <Target size={23} />,
      title: "تداول الاختراقات",
      english: "Breakout Trading",
      description:
        "متابعة خروج السعر من نطاق تماسك أو تجاوز مستوى فني مهم.",
      tools: "Price Action / ATR",
      risk: "الاختراقات الكاذبة والانزلاق السعري.",
    },
    {
      icon: <CalendarDays size={23} />,
      title: "تداول الأخبار",
      english: "News Trading",
      description:
        "دراسة استجابة السوق للبيانات الاقتصادية ومفاجآت السياسة النقدية.",
      tools: "Economic Calendar / Expectations",
      risk: "التقلبات الحادة واتساع السبريد وصعوبة التنفيذ.",
    },
  ];

  return (
    <Panel
      title="أبرز أساليب تداول اليورو مقابل الدولار"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {strategies.map((strategy) => (
          <div
            key={strategy.english}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8eef6] text-[#176ac8] sm:h-11 sm:w-11">
                {strategy.icon}
              </div>

              <div className="min-w-0">

                <div className="text-[15px] font-black leading-6 text-[#102747] sm:text-base">
                  {strategy.title}
                </div>
                
                <div
                  dir="ltr"
                  className="mt-0.5 text-right text-xs font-semibold leading-5 text-[#176ac8]"
                >
                  {strategy.english}
                </div>

              </div>

            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-xs font-semibold text-[#176ac8]"
            >
              {strategy.english}
            </div>

            <div className="mt-3 text-sm leading-7 text-slate-600">
              {strategy.description}
            </div>

            <div className="mt-3 rounded-lg bg-slate-50 p-3">
              <div className="text-xs font-bold text-slate-500">
                الأدوات المستخدمة
              </div>

              <div
                dir="ltr"
                className="mt-2 text-right text-xs font-black leading-6 text-[#102747]"
              >
                {strategy.tools}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs leading-6 text-amber-800 sm:text-[13px]">
              <AlertTriangle
                size={16}
                className="mt-1 shrink-0"
              />

              {strategy.risk}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT EXAMPLE
========================================================= */

function RiskManagementExample() {
  return (
    <Panel
      title="مثال حساب حجم الصفقة وفق المخاطرة"
      icon={<ShieldCheck size={22} />}
      footnote="مثال حسابي تعليمي وليس توصية بنسبة مخاطرة محددة أو بحجم صفقة معين. قد تتجاوز الخسارة المبلغ المحسوب بسبب الانزلاق والتكاليف والفجوات السعرية."
    >
      <div className="grid grid-cols-2 gap-3">
        {[
          ["رصيد الحساب", "$2,000"],
          ["نسبة المخاطرة المفترضة", "1%"],
          ["المخاطرة النقدية", "$20"],
          ["مسافة وقف الخسارة", "50 Pips"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >
            <div
              dir="ltr"
              className="text-lg font-black text-[#102747] sm:text-2xl"
            >
              {value}
            </div>

            <div className="mt-2 text-xs font-semibold leading-5 text-slate-500 sm:text-sm">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="text-sm font-bold text-[#102747]">
          قيمة النقطة المطلوبة
        </div>

        <div
          dir="ltr"
          className="mt-3 text-center text-lg font-black text-[#176ac8] sm:text-2xl"
        >
          $20 ÷ 50 = $0.40
        </div>

        <div className="mt-4 border-t border-slate-200 pt-4">
          <div className="text-sm font-bold text-[#102747]">
            حجم العقد النظري
          </div>

          <div
            dir="ltr"
            className="mt-3 text-center text-lg font-black text-[#176ac8] sm:text-2xl"
          >
            $0.40 ÷ $10 = 0.04 Lot
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-[#102747] p-4 text-center sm:p-6">
        <div className="text-sm font-bold text-[#e1b95c]">
          حجم الصفقة الناتج من المثال
        </div>

        <div
          dir="ltr"
          className="mt-2 text-3xl font-black text-white"
        >
          0.04 Lot
        </div>

        <div className="mt-2 text-xs leading-6 text-slate-300">
          بافتراض مواصفات العقد المعتادة والتنفيذ عند سعر وقف الخسارة المحدد وقبل احتساب الرسوم.
        </div>
      </div>

      <Link
        href={LINKS.riskCalculator}
        className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#176ac8] px-4 py-3.5 !text-white !no-underline hover:bg-[#102747]"
      >
        <span className="flex items-center gap-2 text-sm font-black">
          <Calculator size={20} />
          حاسبة إدارة المخاطر
        </span>

        <ArrowLeft size={18} />
      </Link>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND RISKS
========================================================= */

function AdvantagesRisks() {
  const advantages = [
    "مستويات سيولة مرتفعة عادةً خلال الجلسات النشطة.",
    "فروق أسعار تنافسية في الظروف الطبيعية.",
    "توفر الأخبار والبيانات الاقتصادية بصورة مستمرة.",
    "إمكانية دراسة الزوج باستخدام أدوات التحليل المختلفة.",
    "توفر الزوج لدى عدد كبير من وسطاء الفوركس.",
    "سهولة حساب قيمة النقطة بالدولار الأمريكي.",
  ];

  const risks = [
    "التقلبات المفاجئة أثناء الأخبار الاقتصادية.",
    "اتساع السبريد خلال انخفاض السيولة.",
    "الانزلاق السعري والفجوات السعرية.",
    "تضخم الخسائر عند استخدام الرافعة المالية.",
    "احتمال تغير الاتجاهات بصورة غير متوقعة.",
    "تراكم تكاليف التداول ورسوم التمويل.",
  ];

  return (
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white">
        <div className="flex items-center gap-2 bg-emerald-50 p-4 font-black text-emerald-800">
          <CheckCircle2 size={21} />
          مزايا تداول EUR/USD
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {advantages.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-sm leading-7 text-slate-700"
            >
              <CheckCircle2
                size={17}
                className="mt-1.5 shrink-0 text-emerald-600"
              />

              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-amber-200 bg-white">
        <div className="flex items-center gap-2 bg-amber-50 p-4 font-black text-amber-900">
          <AlertTriangle size={21} />
          مخاطر تداول EUR/USD
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {risks.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-sm leading-7 text-slate-700"
            >
              <AlertTriangle
                size={17}
                className="mt-1.5 shrink-0 text-amber-600"
              />

              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES AND TOOLS
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "توقعات اليورو مقابل الدولار 2027",
      href: LINKS.eurusdForecast,
    },
    {
      title: "توقعات الدولار الأمريكي 2027",
      href: LINKS.dollarForecast,
    },
    {
      title: "مؤشر الدولار الأمريكي DXY",
      href: LINKS.dxy,
    },
    {
      title: "جلسة لندن في الفوركس",
      href: LINKS.london,
    },
    {
      title: "جلسة نيويورك في الفوركس",
      href: LINKS.newYork,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      href: LINKS.risk,
    },
    {
      title: "التقويم الاقتصادي",
      href: LINKS.economicCalendar,
    },
    {
      title: "التحليل الفني للأسواق",
      href: LINKS.technicalSnapshot,
    },
  ];

  return (
    <Panel
      title="مقالات وأدوات مرتبطة بتداول اليورو دولار"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
          >
            {item.title}

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2.5">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[13px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-sm"
          >
            {source.title}

            <ExternalLink
              size={15}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question: "ما هو زوج EUR/USD في الفوركس؟",
    answer:
      "هو زوج العملات الذي يعبر عن قيمة اليورو مقابل الدولار الأمريكي. ويحدد السعر عدد الدولارات الأمريكية اللازمة لشراء يورو واحد.",
  },
  {
    question: "ما أفضل وقت لتداول اليورو مقابل الدولار؟",
    answer:
      "تعد فترة تداخل جلسة لندن ونيويورك من أكثر الفترات نشاطاً عادةً بسبب مشاركة المؤسسات الأوروبية والأمريكية في السوق. لكن زيادة النشاط لا تعني بالضرورة أن التداول خلالها يناسب جميع الاستراتيجيات.",
  },
  {
    question: "كم تبلغ قيمة النقطة في زوج اليورو دولار؟",
    answer:
      "تبلغ قيمة النقطة 10 دولارات للوت القياسي الذي يساوي 100,000 يورو، ودولاراً واحداً لحجم 0.10 لوت، و0.10 دولار لحجم 0.01 لوت، وفق مواصفات العقود المعتادة.",
  },
  {
    question: "ما الذي يؤدي إلى ارتفاع زوج EUR/USD؟",
    answer:
      "قد يرتفع الزوج نتيجة قوة اليورو أو ضعف الدولار أو تغير توقعات أسعار الفائدة والنمو الاقتصادي بين الولايات المتحدة ومنطقة اليورو، لكن حركة السعر تعتمد على مجموعة متداخلة من العوامل.",
  },
  {
    question: "هل اليورو دولار مناسب للمتداولين المبتدئين؟",
    answer:
      "تساعد السيولة المرتفعة وتوفر المعلومات وسهولة حساب قيمة النقطة على دراسة الزوج وفهمه، لكن تداول العملات باستخدام الرافعة المالية يبقى عالي المخاطر ولا يضمن تحقيق الأرباح.",
  },
  {
    question: "هل يمكن تداول EUR/USD على مدار 24 ساعة؟",
    answer:
      "يتاح تداول الزوج عادةً على مدار 24 ساعة خلال أيام العمل في سوق الفوركس، مع توقف التداول خلال عطلة نهاية الأسبوع واحتمال وجود فترات صيانة أو توقف قصيرة تختلف بحسب الوسيط.",
  },
  {
    question: "ما العلاقة بين اليورو دولار ومؤشر الدولار DXY؟",
    answer:
      "يميل الزوج ومؤشر الدولار إلى التحرك في اتجاهين متعاكسين بسبب الوزن الكبير لليورو في تكوين مؤشر DXY. ومع ذلك، لا تمثل حركة المؤشر إشارة تداول مستقلة أو مضمونة.",
  },
  {
    question: "هل يمكن بيع اليورو دولار دون امتلاك اليورو؟",
    answer:
      "تتيح المشتقات المالية مثل عقود الفروقات فتح مراكز بيع على الزوج دون امتلاك العملة فعلياً، بحسب المنتجات والقيود التنظيمية لدى وسيط التداول.",
  },
  {
    question: "ما الفرق بين EUR/USD وUSD/EUR؟",
    answer:
      "يعبر EUR/USD عن عدد الدولارات اللازمة لشراء يورو واحد، بينما يعبر USD/EUR عن عدد اليوروهات اللازمة لشراء دولار واحد. ويعد EUR/USD صيغة التسعير المتعارف عليها لهذا الزوج في سوق الفوركس.",
  },
  {
    question: "هل انخفاض السبريد يعني أن تداول اليورو دولار آمن؟",
    answer:
      "لا. انخفاض السبريد قد يقلل أحد عناصر تكلفة التداول، لكنه لا يلغي مخاطر تغير الأسعار والرافعة المالية والانزلاق السعري واحتمال خسارة رأس المال.",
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
   MAIN ARTICLE PAGE
========================================================= */

export default async function EURUSDTradingArabicPage() {
  const eurusdBrokers = await getEURUSDBrokers();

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
      contents={
        contents.filter(
          (item) =>
            item.id !== "eurusd-brokers" ||
            eurusdBrokers.length > 0
        )
      }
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
            يعد زوج{" "}
            <Strong>اليورو مقابل الدولار EUR/USD</Strong>{" "}
            أحد أهم أزواج العملات في سوق الفوركس وأكثرها
            تداولاً، إذ يجمع بين عملتي اثنين من أكبر
            الاقتصادات في العالم، وهما اقتصاد الولايات المتحدة
            واقتصاد منطقة اليورو.
          </Paragraph>

          <Paragraph>
            ويحظى الزوج باهتمام البنوك والمؤسسات المالية
            وصناديق الاستثمار والمتداولين الأفراد، نتيجة
            السيولة المرتفعة نسبياً وتوفر البيانات الاقتصادية
            المتعلقة بالعملتين وإمكانية تداوله عبر مختلف
            منصات الفوركس.
          </Paragraph>

          <Paragraph>
            لكن فهم طريقة تداول اليورو دولار يتطلب أكثر
            من مجرد توقع صعود السعر أو هبوطه، إذ تؤثر
            قرارات أسعار الفائدة وتوقعات الأسواق وتكاليف
            التداول وحجم الصفقة على نتائج التداول بصورة مباشرة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نتعرف على
            كيفية تداول زوج اليورو مقابل الدولار، وأهم
            العوامل التي تحرك سعره، وأوقات نشاطه، وكيفية
            حساب قيمة النقطة والأرباح والخسائر وإدارة
            المخاطر باستخدام أمثلة عملية.
          </Paragraph>

          <EURUSDOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-eurusd"
        eyebrow="أساسيات تداول العملات"
        title="ما هو زوج اليورو مقابل الدولار EUR/USD؟"
      >
        <Paragraph>
          يمثل EUR/USD سعر صرف اليورو مقابل الدولار
          الأمريكي، وهو أحد أزواج العملات الرئيسية
          المعروفة باسم Major Currency Pairs.
        </Paragraph>

        <Paragraph>
          في هذا الزوج، يمثل اليورو العملة الأساسية
          Base Currency، بينما يمثل الدولار الأمريكي
          عملة التسعير Quote Currency.
        </Paragraph>

        <Paragraph>
          فإذا كان سعر الزوج يبلغ{" "}
          <NumberValue>1.0850</NumberValue>،
          فإن ذلك يعني أن اليورو الواحد يعادل
          1.0850 دولار أمريكي.
        </Paragraph>

        <CurrencyPairMechanism />

        <SubHeading>
          ماذا يعني شراء أو بيع اليورو مقابل الدولار؟
        </SubHeading>

        <Paragraph>
          يرتبط شراء الزوج بتوقع ارتفاع قيمة اليورو
          بالنسبة إلى الدولار، بينما يرتبط بيع الزوج
          بتوقع انخفاض قيمته أمام الدولار.
        </Paragraph>

        <Paragraph>
          وفي حسابات الفوركس التي تعتمد على عقود الفروقات
          أو المنتجات المشتقة، لا يعني فتح صفقة شراء
          بالضرورة امتلاك اليورو فعلياً، وإنما التعرض
          لتغير سعر الصرف وفق شروط العقد.
        </Paragraph>

        <Note title="فهم حركة العملتين" tone="blue">
          قد يرتفع EUR/USD نتيجة قوة اليورو أو ضعف
          الدولار، أو نتيجة حدوث الأمرين معاً. لذلك
          فإن تحليل العملة الأوروبية وحدها لا يكفي لفهم
          حركة الزوج.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-eurusd"
        eyebrow="السيولة وحجم التداول"
        title="لماذا يحظى زوج اليورو دولار بشعبية كبيرة؟"
      >
        <Paragraph>
          ترتبط أهمية اليورو دولار بالمكانة الدولية
          للعملتين واستخدامهما الواسع في التجارة
          والاحتياطيات الدولية والتمويل والاستثمار.
        </Paragraph>

        <Paragraph>
          وبحسب المسح الثلاثي لبنك التسويات الدولية
          BIS في أبريل 2025، ظهر الدولار الأمريكي
          في أحد طرفي نحو 89.2% من معاملات سوق الصرف
          الأجنبي، بينما بلغت حصة اليورو نحو 28.9%
          في نتائج المسح المشار إليها.
        </Paragraph>

        <CurrencyMarketShare />

        <Paragraph>
          وتنعكس أهمية العملتين على نشاط التداول في
          هذا الزوج، الذي يحظى بمشاركة واسعة من
          المؤسسات المالية والمتداولين حول العالم.
        </Paragraph>

        <BulletList
          items={[
            <>
              <Strong>السيولة:</Strong>{" "}
              توفر أطراف متعددة لعمليات البيع والشراء،
              خصوصاً خلال الجلسات الأوروبية والأمريكية.
            </>,
            <>
              <Strong>السبريد:</Strong>{" "}
              تميل فروق الأسعار إلى أن تكون تنافسية
              نسبياً في ظروف السوق الطبيعية.
            </>,
            <>
              <Strong>توفر المعلومات:</Strong>{" "}
              تنشر الجهات الاقتصادية والبنوك المركزية
              بيانات دورية عن العملتين.
            </>,
            <>
              <Strong>تنوع أساليب التداول:</Strong>{" "}
              يمكن دراسة حركة الزوج على الأطر الزمنية
              القصيرة والطويلة.
            </>,
          ]}
        />

        <Paragraph>
          ومع ذلك، فإن ارتفاع السيولة لا يمنع حدوث
          تحركات سعرية حادة أو اتساع فروق الأسعار
          في فترات الأخبار أو انخفاض نشاط السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="price-drivers"
        eyebrow="محركات الأسعار"
        title="ما العوامل المؤثرة على سعر اليورو مقابل الدولار؟"
      >
        <Paragraph>
          يتحرك زوج EUR/USD نتيجة تغير التقييم
          النسبي للعملتين. وقد تكون بعض التحركات
          مرتبطة بتطورات الاقتصاد الأمريكي، بينما
          تنتج تحركات أخرى عن ظروف منطقة اليورو
          أو تغير اتجاه شهية المخاطرة العالمية.
        </Paragraph>

        <PriceDriversTable />

        <SubHeading>
          1. السياسة النقدية وأسعار الفائدة
        </SubHeading>

        <Paragraph>
          تعد السياسة النقدية للاحتياطي الفيدرالي
          الأمريكي والبنك المركزي الأوروبي من أهم
          العوامل التي تتابعها أسواق العملات.
        </Paragraph>

        <Paragraph>
          وقد يؤدي ارتفاع العائد المتوقع على الأصول
          المقومة بإحدى العملتين إلى زيادة جاذبيتها،
          لكن هذه العلاقة تعتمد أيضاً على توقعات
          التضخم والنمو والمخاطر.
        </Paragraph>

        <SubHeading>
          2. اختلاف الأداء الاقتصادي
        </SubHeading>

        <Paragraph>
          عندما يتغير تقييم المستثمرين لقوة الاقتصاد
          الأمريكي مقارنة باقتصاد منطقة اليورو، قد
          تنعكس هذه التغيرات على سعر الصرف وتوقعات
          السياسة النقدية المستقبلية.
        </Paragraph>

        <SubHeading>
          3. أسعار الطاقة والتجارة الخارجية
        </SubHeading>

        <Paragraph>
          تتأثر اقتصادات منطقة اليورو بتكاليف استيراد
          الطاقة والظروف التجارية الدولية. وقد يضغط
          ارتفاع أسعار الطاقة على النمو والحساب
          الجاري، في حين يمكن أن يرفع التضخم ويغير
          توقعات الفائدة.
        </Paragraph>

        <SubHeading>
          4. المخاطر السياسية والاقتصادية
        </SubHeading>

        <Paragraph>
          يمكن أن تؤثر الانتخابات والأزمات السياسية
          والتوترات التجارية والجيوسياسية على الطلب
          على العملات، وقد يستفيد الدولار في بعض
          فترات النفور من المخاطر نتيجة دوره في
          النظام المالي العالمي.
        </Paragraph>

        <SubHeading>
          5. مؤشر الدولار الأمريكي DXY
        </SubHeading>

        <Paragraph>
          يمثل اليورو المكون الأكبر في{" "}
          <ArticleLink href={LINKS.dxy}>
            مؤشر الدولار الأمريكي DXY
          </ArticleLink>{" "}
          ، ولذلك توجد علاقة عكسية قوية عادةً بين
          حركة المؤشر وزوج اليورو دولار.
        </Paragraph>

        <Paragraph>
          لكن هذه العلاقة ناتجة جزئياً عن طريقة
          احتساب المؤشر نفسه، ولذلك لا يمكن اعتبارها
          تأكيداً مستقلاً لاتجاه الصفقة.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على هذه العوامل بصورة أوسع
          من خلال دليل{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي في الأسواق المالية
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="economic-data"
        eyebrow="الأخبار الاقتصادية"
        title="أهم البيانات الاقتصادية التي تحرك اليورو دولار"
      >
        <Paragraph>
          يتأثر تداول اليورو مقابل الدولار بالأخبار
          الاقتصادية الصادرة من الولايات المتحدة
          ومنطقة اليورو، خصوصاً البيانات التي
          تغير توقعات المستثمرين لأسعار الفائدة.
        </Paragraph>

        <EconomicEventsTable />

        <SubHeading>
          لماذا يتحرك السعر بعكس نتيجة الخبر أحياناً؟
        </SubHeading>

        <Paragraph>
          لا تتفاعل الأسواق بالضرورة مع كون البيانات
          الاقتصادية إيجابية أو سلبية فقط، بل تتابع
          الفرق بين القراءة الفعلية وتوقعات السوق.
        </Paragraph>

        <Panel
          title="مثال افتراضي على قراءة بيانات التضخم الأمريكي"
          icon={<Activity size={22} />}
        >
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              ["القراءة السابقة", "3.0%"],
              ["توقعات السوق", "3.2%"],
              ["القراءة الفعلية", "3.1%"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
              >
                <div
                  dir="ltr"
                  className="text-xl font-black text-[#102747] sm:text-3xl"
                >
                  {value}
                </div>

                <div className="mt-2 text-[11px] font-bold leading-5 text-slate-500 sm:text-sm">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-xl bg-[#e8eef6] p-4 text-sm leading-7 text-[#102747]">
            رغم ارتفاع التضخم مقارنة بالقراءة السابقة،
            جاءت النتيجة أقل من توقعات السوق، وهو ما
            قد يؤدي إلى تراجع توقعات التشدد النقدي
            والضغط على الدولار في بعض الظروف.
          </div>
        </Panel>

        <Paragraph>
          لهذا السبب، يجب التمييز بين نتيجة الخبر
          وتفسير السوق لها، مع مراعاة المراجعات
          والتفاصيل المصاحبة والتوقعات المسعرة مسبقاً.
        </Paragraph>

        <Note title="مخاطر التداول أثناء الأخبار" tone="amber">
          قد تؤدي الأخبار الاقتصادية إلى اتساع السبريد
          وارتفاع سرعة تغير الأسعار وحدوث انزلاق سعري،
          مما يجعل سعر التنفيذ مختلفاً عن السعر المتوقع،
          حتى عند استخدام أوامر وقف الخسارة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="interest-rates"
        eyebrow="الفيدرالي والمركزي الأوروبي"
        title="كيف تؤثر أسعار الفائدة على زوج EUR/USD؟"
      >
        <Paragraph>
          يراقب المشاركون في سوق الفوركس الاختلاف
          بين السياسة النقدية الأمريكية والأوروبية،
          ليس فقط من خلال أسعار الفائدة الحالية،
          وإنما أيضاً من خلال توقعات القرارات القادمة.
        </Paragraph>

        <Paragraph>
          وقد تبدأ الأسواق في إعادة تسعير العملات
          قبل حدوث التغيير الفعلي في أسعار الفائدة،
          عندما تتغير توقعات المستثمرين لمسار السياسة
          النقدية في الاجتماعات المقبلة.
        </Paragraph>

        <InterestRateScenarios />

        <Paragraph>
          ومن المهم التمييز بين سعر الفائدة على
          تسهيلات الإيداع لدى البنك المركزي الأوروبي
          والنطاق المستهدف لسعر الفائدة الفيدرالية في
          الولايات المتحدة، إذ يستخدم كل بنك أدوات
          وتعريفات خاصة بسياسته النقدية.
        </Paragraph>

        <Paragraph>
          وللاطلاع على السيناريوهات الاقتصادية الحالية
          والتوقعات المنشورة، يمكنك مراجعة{" "}
          <ArticleLink href={LINKS.eurusdForecast}>
            توقعات اليورو مقابل الدولار 2027
          </ArticleLink>{" "}
          التي نستعرض فيها العوامل المحتملة المؤثرة
          على اتجاه الزوج خلال العام.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="ساعات السوق والسيولة"
        title="ما أفضل أوقات تداول اليورو مقابل الدولار؟"
      >
        <Paragraph>
          يتاح تداول اليورو دولار عادةً على مدار
          24 ساعة خلال أيام العمل في سوق الفوركس.
          لكن مستويات السيولة والتقلبات لا تبقى ثابتة
          طوال اليوم.
        </Paragraph>

        <SubHeading>
          جلسة لندن
        </SubHeading>

        <Paragraph>
          تعد{" "}
          <ArticleLink href={LINKS.london}>
            جلسة لندن للفوركس
          </ArticleLink>{" "}
          من الفترات المهمة لتداول اليورو دولار،
          إذ تتزامن مع نشاط الأسواق والمؤسسات
          المالية الأوروبية وصدور العديد من
          البيانات الاقتصادية.
        </Paragraph>

        <SubHeading>
          جلسة نيويورك
        </SubHeading>

        <Paragraph>
          تزداد أهمية{" "}
          <ArticleLink href={LINKS.newYork}>
            جلسة نيويورك
          </ArticleLink>{" "}
          بالنسبة إلى الزوج نتيجة نشاط أسواق الولايات
          المتحدة وإعلانات البيانات الاقتصادية
          المتعلقة بالدولار الأمريكي.
        </Paragraph>

        <SubHeading>
          تداخل جلسة لندن ونيويورك
        </SubHeading>

        <Paragraph>
          تعد فترة التداخل بين الجلستين من أكثر
          فترات اليوم نشاطاً عادةً، حيث تعمل المراكز
          المالية الأوروبية والأمريكية في الوقت نفسه.
        </Paragraph>

        <TradingSessionChart />

        <TradingHoursTable />

        <Note title="اختلاف مواعيد التوقيت الصيفي" tone="blue">
          لا تغير الولايات المتحدة وبريطانيا ساعاتها
          في التاريخ نفسه دائماً. وقد تتغير فترة
          التداخل خلال الأسابيع الانتقالية، لذلك
          يفضل التحقق من التوقيت الفعلي باستخدام{" "}
          <ArticleLink href={LINKS.marketHours}>
            أداة ساعات تداول الأسواق
          </ArticleLink>
          .
        </Note>

        <Paragraph>
          لا توجد ساعة تداول مثالية لجميع المتداولين.
          فقد تتناسب الفترات النشطة مع بعض أساليب
          التداول، بينما تتطلب أساليب أخرى ظروفاً
          أقل تقلباً.
        </Paragraph>

        <Paragraph>
          ولمعرفة مواعيد افتتاح السوق وإغلاقه خلال
          الأسبوع، راجع دليل{" "}
          <ArticleLink href={LINKS.forexHours}>
            ساعات تداول الفوركس العالمية
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="pip-value"
        eyebrow="النقاط وأحجام التداول"
        title="كيف تحسب قيمة النقطة في زوج اليورو دولار؟"
      >
        <Paragraph>
          تمثل النقطة Pip وحدة قياس التغير في سعر
          زوج العملات. وفي زوج EUR/USD تساوي النقطة
          الواحدة عادةً{" "}
          <NumberValue>0.0001</NumberValue>{" "}
          من سعر الصرف.
        </Paragraph>

        <Paragraph>
          فإذا ارتفع السعر من{" "}
          <NumberValue>1.0800</NumberValue>{" "}
          إلى{" "}
          <NumberValue>1.0850</NumberValue>،
          فإن الزوج يكون قد ارتفع بمقدار 50 نقطة.
        </Paragraph>

        <Paragraph>
          وتعتمد القيمة النقدية لهذه الحركة على حجم
          العقد المستخدم. وكلما زاد حجم العقد،
          ارتفعت قيمة النقطة والأرباح أو الخسائر
          الناتجة عن حركة السعر نفسها.
        </Paragraph>

        <PipValueTable />

        <SubHeading>
          الفرق بين Pip والرقم العشري الخامس
        </SubHeading>

        <Paragraph>
          تعرض كثير من منصات التداول سعر EUR/USD
          باستخدام خمسة أرقام عشرية. ويمثل الرقم
          الخامس جزءاً من عشرة أجزاء من النقطة
          القياسية، ويسمى أحياناً Pipette.
        </Paragraph>

        <Paragraph>
          لذلك فإن حركة السعر من{" "}
          <NumberValue>1.08500</NumberValue>{" "}
          إلى{" "}
          <NumberValue>1.08510</NumberValue>{" "}
          تعادل نقطة واحدة، وليس عشر نقاط قياسية.
        </Paragraph>

        <Note title="مواصفات العقد وعملة الحساب" tone="blue">
          تفترض الأمثلة أن اللوت القياسي يساوي
          100,000 يورو. وقد تختلف مواصفات العقود لدى
          بعض الوسطاء، كما تحتاج نتيجة الصفقة إلى
          التحويل إذا كانت عملة حساب التداول غير
          الدولار الأمريكي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="السبريد والعمولات"
        title="ما تكاليف تداول زوج اليورو دولار؟"
      >
        <Paragraph>
          لا تعتمد تكلفة تداول EUR/USD على السبريد
          وحده، وإنما تشمل مجموعة من الرسوم والعوامل
          التي تختلف بحسب شركة التداول والحساب
          وظروف التنفيذ.
        </Paragraph>

        <SubHeading>السبريد Spread</SubHeading>

        <Paragraph>
          يمثل{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد
          </ArticleLink>{" "}
          الفرق بين سعر الشراء Ask وسعر البيع Bid.
          وقد يتغير هذا الفرق بحسب السيولة والتقلبات
          ونوع حساب التداول.
        </Paragraph>

        <SpreadExample />

        <SubHeading>عمولات التداول</SubHeading>

        <Paragraph>
          تفرض بعض الحسابات{" "}
          <ArticleLink href={LINKS.commission}>
            عمولات تداول
          </ArticleLink>{" "}
          منفصلة، غالباً مقابل تقديم فروق أسعار
          أقل. وقد تحتسب العمولة عند فتح الصفقة
          وإغلاقها أو وفق آلية تسعير الوسيط.
        </Paragraph>

        <TradingCostsComparison />

        <Paragraph>
          يوضح المثال أن الحساب صاحب السبريد الأقل
          ليس بالضرورة الحساب الأقل تكلفة في جميع
          الظروف، إذ يجب النظر إلى العمولة والتسعير
          الفعلي معاً.
        </Paragraph>

        <Paragraph>
          اقرأ أيضاً{" "}
          <ArticleLink href={LINKS.rawSpread}>
            الفرق بين حساب Standard وحساب Raw Spread
          </ArticleLink>{" "}
          ، و{" "}
          <ArticleLink href={LINKS.spreadTypes}>
            الفرق بين السبريد الثابت والمتغير
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>رسوم التبييت Swap</SubHeading>

        <Paragraph>
          قد يترتب على الاحتفاظ بصفقة مفتوحة بعد
          موعد التبييت اليومي رسوم تمويل أو عائد
          بحسب اتجاه المركز وشروط الوسيط.
        </Paragraph>

        <Paragraph>
          يمكن التعرف على آلية احتسابها من خلال دليل{" "}
          <ArticleLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          الانزلاق السعري Slippage
        </SubHeading>

        <Paragraph>
          لا يعد الانزلاق السعري عمولة ثابتة،
          لكنه قد يؤثر إيجاباً أو سلباً على التكلفة
          والنتيجة المالية عندما يختلف سعر التنفيذ
          عن السعر المتوقع.
        </Paragraph>

        <Paragraph>
          وتزداد أهمية فهم{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس
          </ArticleLink>{" "}
          عند تداول اليورو دولار بالتزامن مع الأخبار
          الاقتصادية والتحركات السريعة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}


      {/* =====================================================
          EUR/USD BROKER COMPARISON
      ===================================================== */}

      {eurusdBrokers.length > 0 && (
        <ArticleSection
          id="eurusd-brokers"
          eyebrow="مقارنة شركات الفوركس"
          title="أفضل شركات تداول اليورو دولار"
        >
          <Paragraph>
            فيما يلي مجموعة مختارة من شركات الفوركس التي توفر تداول زوج EUR/USD. ويمكن مقارنة أنواع الحسابات والسبريد والعمولات وشروط التنفيذ لدى كل شركة. لا يمثل ترتيب العرض تصنيفاً للأفضلية.
          </Paragraph>

          <EURUSDBrokers
            brokers={eurusdBrokers}
            language="ar"
          />
        </ArticleSection>
      )}

      <ArticleSection
        id="how-to-trade"
        eyebrow="التطبيق العملي"
        title="كيفية تداول زوج اليورو مقابل الدولار خطوة بخطوة"
      >
        <Paragraph>
          يتوفر زوج EUR/USD لدى عدد كبير من شركات
          الفوركس، ويمكن الوصول إليه عبر منصات
          تداول متعددة مثل MetaTrader 4 وMetaTrader 5
          وcTrader، بحسب الخدمات التي يوفرها الوسيط.
        </Paragraph>

        <TradingSteps />

        <Paragraph>
          يمكنك الاطلاع على{" "}
          <ArticleLink href={LINKS.brokers}>
            تقييمات شركات التداول
          </ArticleLink>{" "}
          على بروكر العرب، أو استخدام{" "}
          <ArticleLink href={LINKS.compare}>
            أداة مقارنة شركات التداول
          </ArticleLink>{" "}
          لدراسة الاختلافات بين الوسطاء والحسابات.
        </Paragraph>

        <Paragraph>
          كما يوضح دليل{" "}
          <ArticleLink href={LINKS.platforms}>
            الفرق بين MT4 وMT5
          </ArticleLink>{" "}
          خصائص المنصتين وأدوات التحليل وتنفيذ الأوامر.
        </Paragraph>

        <SubHeading>
          أنواع أوامر التداول المستخدمة مع EUR/USD
        </SubHeading>

        <Panel
          title="أوامر الدخول والخروج من السوق"
          icon={<ListChecks size={22} />}
        >
          <DataTable
            headers={[
              "نوع الأمر",
              "الاستخدام",
            ]}
            minWidth={320}
            rows={[
              [
                "Market Order",
                "التنفيذ بسعر السوق المتاح",
              ],
              [
                "Buy Limit",
                "أمر شراء عند سعر أقل من السعر الحالي",
              ],
              [
                "Sell Limit",
                "أمر بيع عند سعر أعلى من السعر الحالي",
              ],
              [
                "Buy Stop",
                "تفعيل أمر شراء فوق السعر الحالي",
              ],
              [
                "Sell Stop",
                "تفعيل أمر بيع تحت السعر الحالي",
              ],
              [
                "Stop Loss",
                "تحديد مستوى للخروج عند تحرك السعر ضد الصفقة",
              ],
              [
                "Take Profit",
                "تحديد مستوى مستهدف لإغلاق الصفقة",
              ],
            ]}
          />
        </Panel>

        <Note title="التنفيذ الفعلي للأوامر" tone="amber">
          لا تضمن أوامر السوق أو أوامر الوقف العادية
          التنفيذ بالسعر المعروض أو المحدد دائماً،
          خصوصاً عند وجود فجوات سعرية أو تغيرات
          حادة في السيولة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="أمثلة حسابية"
        title="كيفية حساب الأرباح والخسائر عند تداول EUR/USD"
      >
        <Paragraph>
          يمكن حساب النتيجة الإجمالية لصفقة اليورو
          دولار بالدولار الأمريكي من خلال عدد
          النقاط التي تحركها السعر وقيمة النقطة
          المرتبطة بحجم العقد.
        </Paragraph>

        <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 text-center sm:p-6">
          <div className="text-sm font-bold text-[#176ac8]">
            المعادلة الأساسية
          </div>

          <div className="mt-3 text-base font-black leading-8 text-[#102747] sm:text-xl">
            الربح أو الخسارة = عدد النقاط × قيمة النقطة
          </div>
        </div>

        <ProfitLossExamples />

        <Paragraph>
          في المثال الأول ارتفع السعر لصالح صفقة
          الشراء، بينما تحرك السعر ضد صفقة البيع
          في المثال الثاني، مما أدى إلى تسجيل خسارة.
        </Paragraph>

        <Paragraph>
          وعند الاعتماد على أسعار التنفيذ الفعلية
          للدخول والخروج، يكون أثر فرق السعر
          متضمناً في النتيجة الحسابية، ولذلك لا
          ينبغي خصم السبريد مرتين.
        </Paragraph>

        <Paragraph>
          أما العمولات ورسوم التمويل وتحويل العملة
          فتؤخذ في الاعتبار للوصول إلى النتيجة
          الصافية بحسب طريقة تسجيل الوسيط لهذه
          التكاليف.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="strategies"
        eyebrow="أساليب التحليل والتداول"
        title="أبرز استراتيجيات تداول اليورو مقابل الدولار"
      >
        <Paragraph>
          تختلف أساليب تداول EUR/USD بحسب الإطار
          الزمني وظروف السوق وطريقة تحليل المتداول
          للأسعار. ولا توجد استراتيجية تضمن النجاح
          في جميع الفترات.
        </Paragraph>

        <StrategiesOverview />

        <SubHeading>
          التداول قصير الأجل والسكالبينج
        </SubHeading>

        <Paragraph>
          يدرس بعض المتداولين الحركات السعرية القصيرة
          باستخدام أسلوب{" "}
          <ArticleLink href={LINKS.scalping}>
            السكالبينج Scalping
          </ArticleLink>
          ، الذي يعتمد على كثرة العمليات أو قصر
          مدة الاحتفاظ بالمراكز.
        </Paragraph>

        <Paragraph>
          وتؤثر تكاليف التنفيذ والسبريد والعمولات
          بصورة ملحوظة في هذا النوع من التداول،
          خصوصاً عندما تكون الحركة السعرية المستهدفة
          صغيرة.
        </Paragraph>

        <SubHeading>
          التداول متوسط الأجل Swing Trading
        </SubHeading>

        <Paragraph>
          يعتمد التداول المتأرجح على دراسة الحركات
          التي قد تستمر عدة أيام أو أسابيع، مع
          الاهتمام بالاتجاهات الرئيسية والمستويات
          الفنية والسياسات النقدية.
        </Paragraph>

        <Paragraph>
          ويختلف هذا الأسلوب عن التداول اليومي
          في تعرض المراكز المفتوحة لرسوم التبييت
          والأخبار خارج ساعات متابعة المتداول
          واحتمال حدوث فجوات سعرية.
        </Paragraph>

        <Paragraph>
          ويمكن الاستفادة من دراسة{" "}
          <ArticleLink href={LINKS.supplyDemand}>
            مناطق العرض والطلب
          </ArticleLink>{" "}
          إلى جانب أدوات{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني
          </ArticleLink>{" "}
          لفهم حركة السعر والمستويات التي قد تؤثر
          في سلوك السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="حماية رأس المال"
        title="إدارة المخاطر ورأس المال عند تداول اليورو دولار"
      >
        <Paragraph>
          تمثل إدارة المخاطر عنصراً أساسياً في
          تداول العملات، لأن تحليل اتجاه السوق
          لا يمنع حدوث خسائر أو يضمن تنفيذ الأوامر
          دائماً عند الأسعار المتوقعة.
        </Paragraph>

        <Paragraph>
          ويرتبط مقدار الخسارة المحتملة بحجم
          الصفقة وقيمة النقطة ومسافة وقف الخسارة
          وظروف التنفيذ، وليس بالرافعة المالية
          المتاحة وحدها.
        </Paragraph>

        <RiskManagementExample />

        <SubHeading>
          العلاقة بين الرافعة المالية وحجم الصفقة
        </SubHeading>

        <Paragraph>
          عند تداول لوت قياسي واحد من EUR/USD
          بسعر افتراضي يبلغ{" "}
          <NumberValue>1.0800</NumberValue>،
          فإن القيمة الاسمية للمركز تبلغ نحو
          108,000 دولار.
        </Paragraph>

        <Panel
          title="تأثير الرافعة المالية على الهامش المطلوب"
          icon={<Scale size={22} />}
          footnote="مثال افتراضي بافتراض هامش ثابت وعدم وجود متطلبات هامش إضافية أو متغيرة."
        >
          <DataTable
            headers={[
              "الرافعة",
              "قيمة المركز",
              "الهامش المطلوب",
              "قيمة النقطة",
            ]}
            minWidth={460}
            rows={[
              [
                <NumberValue key="a1">1:30</NumberValue>,
                <NumberValue key="n1">$108,000</NumberValue>,
                <NumberValue key="m1">$3,600</NumberValue>,
                <NumberValue key="p1">$10</NumberValue>,
              ],
              [
                <NumberValue key="a2">1:100</NumberValue>,
                <NumberValue key="n2">$108,000</NumberValue>,
                <NumberValue key="m2">$1,080</NumberValue>,
                <NumberValue key="p2">$10</NumberValue>,
              ],
              [
                <NumberValue key="a3">1:200</NumberValue>,
                <NumberValue key="n3">$108,000</NumberValue>,
                <NumberValue key="m3">$540</NumberValue>,
                <NumberValue key="p3">$10</NumberValue>,
              ],
              [
                <NumberValue key="a4">1:500</NumberValue>,
                <NumberValue key="n4">$108,000</NumberValue>,
                <NumberValue key="m4">$216</NumberValue>,
                <NumberValue key="p4">$10</NumberValue>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يوضح الجدول أن ارتفاع الرافعة المتاحة
          يقلل الهامش المطلوب عند ثبات حجم المركز،
          لكنه لا يقلل قيمة النقطة أو الخسارة
          الناتجة عن تحرك السعر ضد الصفقة.
        </Paragraph>

        <Paragraph>
          وتزداد المخاطر عندما تستخدم الرافعة
          المالية لفتح مراكز كبيرة مقارنة برصيد
          الحساب، كما يوضح دليل{" "}
          <ArticleLink href={LINKS.leverage}>
            مخاطر الرافعة المالية المرتفعة
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          مخاطر الارتباط بين أزواج العملات
        </SubHeading>

        <Paragraph>
          قد يؤدي فتح صفقات متعددة على أزواج
          تحتوي على الدولار الأمريكي إلى تراكم
          التعرض للحركة نفسها.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، يمثل شراء EUR/USD
          وشراء GBP/USD في الوقت نفسه تعرضاً
          لضعف الدولار أمام عملتين مختلفتين.
          وقد تتعرض الصفقتان للخسارة إذا ارتفع
          الدولار أمامهما معاً.
        </Paragraph>

        <Paragraph>
          لذلك لا يقتصر تقييم المخاطر على
          كل صفقة بمفردها، بل يشمل مجموع
          المراكز المفتوحة ومدى ارتباطها.
          تعرف على المزيد في دليل{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال في الفوركس
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="advantages-risks"
        eyebrow="تقييم خصائص الزوج"
        title="مزايا ومخاطر تداول اليورو مقابل الدولار"
      >
        <Paragraph>
          يتمتع زوج اليورو دولار بمجموعة من
          الخصائص التي تسهل دراسته ومتابعته،
          إلا أن هذه الخصائص لا تلغي المخاطر
          المرتبطة بتداول العملات الأجنبية.
        </Paragraph>

        <AdvantagesRisks />

        <Paragraph>
          وقد تختلف سرعة التنفيذ والتكاليف
          المتاحة والحماية التنظيمية من وسيط
          إلى آخر، كما تختلف المنتجات المتاحة
          للعملاء وفق دولة الإقامة والكيان
          القانوني لشركة التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء المتداولين"
        title="الأخطاء الشائعة عند تداول زوج EUR/USD"
      >
        <BulletList
          items={[
            <>
              <Strong>الاعتماد على خبر اقتصادي واحد:</Strong>{" "}
              دون النظر إلى توقعات السوق والبيانات
              الأخرى والتغيرات في السياسة النقدية.
            </>,
            <>
              <Strong>الخلط بين حجم العقد والهامش:</Strong>{" "}
              إذ إن انخفاض الهامش لا يعني انخفاض
              التعرض المالي أو حجم الخسائر المحتملة.
            </>,
            <>
              <Strong>تجاهل السبريد والعمولات:</Strong>{" "}
              خاصةً في الصفقات قصيرة الأجل.
            </>,
            <>
              <Strong>زيادة حجم الصفقة بعد الخسارة:</Strong>{" "}
              لمحاولة تعويض النتائج السابقة دون
              تقييم المخاطر الجديدة.
            </>,
            <>
              <Strong>الخلط بين سعر الفائدة وتوقعاته:</Strong>{" "}
              فقد يتغير سعر الصرف قبل صدور
              القرار الرسمي للبنك المركزي.
            </>,
            <>
              <Strong>اعتبار السيولة ضماناً للتنفيذ:</Strong>{" "}
              إذ تظل احتمالات الانزلاق و{" "}
              <ArticleLink href={LINKS.priceGaps}>
                الفجوات السعرية
              </ArticleLink>{" "}
              قائمة في ظروف السوق المختلفة.
            </>,
            <>
              <Strong>التعامل مع مؤشر DXY كإشارة مؤكدة:</Strong>{" "}
              دون مراعاة أن اليورو نفسه يمثل جزءاً
              أساسياً من تكوين المؤشر.
            </>,
          ]}
        />

        <Note title="السيولة لا تعني سهولة تحقيق الأرباح" tone="amber">
          رغم أن اليورو دولار من أكثر أزواج العملات
          نشاطاً، فإنه لا يختلف عن الأدوات المالية
          الأخرى من حيث احتمال الخسارة وعدم القدرة
          على التنبؤ المؤكد بالأسعار المستقبلية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="ماذا يجب أن تعرف قبل تداول اليورو دولار؟"
      >
        <Paragraph>
          يمثل زوج EUR/USD أحد أهم أسواق العملات
          العالمية، وتتأثر حركته بالسياسات النقدية
          والبيانات الاقتصادية والاختلافات بين
          أداء الاقتصاد الأمريكي واقتصاد منطقة اليورو.
        </Paragraph>

        <Paragraph>
          ولا يقتصر فهم تداول الزوج على متابعة
          اتجاه السعر، بل يشمل التعرف على أوقات
          السيولة وقيمة النقطة وحجم العقد وطريقة
          تنفيذ الأوامر والتكلفة الإجمالية للتداول.
        </Paragraph>

        <Paragraph>
          وتساعد أدوات التحليل الأساسي والفني
          وإدارة رأس المال على تقييم سيناريوهات
          السوق بصورة أكثر تنظيماً، لكنها لا تلغي
          عدم اليقين أو مخاطر الخسائر.
        </Paragraph>

        <RelatedResources />
      </ArticleSection>

      {/* =====================================================
          SOURCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول تداول اليورو مقابل الدولار"
      >
        <div className="space-y-3">
          {FAQS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
            >
              {item.answer}
            </FAQItem>
          ))}
        </div>

        <Note title="تنبيه بشأن مخاطر التداول" tone="amber">
          يقدم هذا المقال معلومات تعليمية عامة،
          ولا يتضمن توصيات بشراء أو بيع العملات.
          جميع الأسعار والصفقات والأمثلة الحسابية
          الواردة لأغراض الشرح فقط. ينطوي تداول
          الفوركس وعقود الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة، وقد يؤدي إلى
          خسارة جزء من رأس المال أو كامل رأس
          المال المستثمر، وقد تتجاوزه في بعض
          الحالات بحسب الحماية التنظيمية وشروط
          الحساب.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}