import type { ReactNode } from "react";
import Link from "next/link";

import {
  Activity,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Globe2,
  Scale,
  Landmark,
  Droplets,
  CalendarDays,
  Bitcoin,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  Layers3,
  Target,
  Clock3,
  ChartCandlestick,
  Percent,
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

const SLUG = "global-markets-performance-2026";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "الأسواق المالية في 2026: الرابحون والخاسرون",

  seoTitle: "الأسواق المالية في 2026: الرابحون والخاسرون",

  shortTitle: "حصاد الأسواق المالية 2026",

  description:
    "تقرير شامل عن أداء الأسواق المالية في 2026، وأبرز الأصول الرابحة والخاسرة، ومقارنة أداء الذهب والنفط والدولار والأسهم والعملات الرقمية، وأهم الأحداث الاقتصادية خلال العام.",

  subcategory: CATEGORY,

  articleType: "التقرير السنوي للأسواق المالية",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "حصاد الأسواق المالية العالمية في عام 2026 ومقارنة أداء الذهب والنفط والدولار والأسهم والسندات والعملات الرقمية",

  heroCaption:
    "شهدت الأسواق المالية خلال 2026 تفاوتاً في أداء الأصول، وسط تغيرات السياسة النقدية واضطرابات أسعار الطاقة وتقلبات أسهم التكنولوجيا.",
};

/* =========================================================
   DATA STATUS

   Fixed historical reference dates for the 2026 market review.
========================================================= */

const REPORT = {
  year: 2026,

  dataDate: "30 ديسمبر 2026",

  gulfDataDate: "4 ديسمبر 2026",

};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/articles/gold-price-forecast-2027",

  dowForecast:
    "/articles/dow-jones-forecast-2027",

  eurusdForecast:
    "/articles/eur-usd-forecast-2027",

  oilDollar:
    "/articles/oil-prices-us-dollar-relationship",

  oilInventories:
    "/articles/us-oil-inventories-impact-on-prices",

  naturalGas:
    "/articles/factors-affecting-natural-gas-prices",

  vix:
    "/articles/vix-volatility-index",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  goldSilver:
    "/articles/gold-silver-ratio",

  us30:
    "/articles/how-to-trade-us30",

  fundamentalAnalysis:
    "/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/articles/what-is-technical-analysis",

  riskManagement:
    "/articles/forex-risk-money-management",

  calendar:
    "/tools/economic-calendar",

  articles:
    "/articles",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    id: "reuters-markets",

    title:
      "Reuters – المراجعة السنوية للأسواق المالية العالمية في 2026",

    url:
      "https://www.investing.com/news/economy-news/markets-in-2026-bombs-bonds-and-bots-5107292",
  },
  {
    id: "reuters-oil",

    title:
      "Reuters / Euronext – تسويات خام برنت وغرب تكساس في 30 ديسمبر 2026",

    url:
      "https://live.euronext.com/en/financial-news/oil-down-3-us-inventories-rise-prices-still-sharply-year",
  },
  {
    id: "reuters-fx",

    title:
      "Reuters – أداء الدولار والعملات الرئيسية في 30 ديسمبر 2026",

    url:
      "https://www.reuters.com/world/africa/dollar-perched-near-22-month-high-ahead-fed-minutes-2026-12-30/",
  },
  {
    id: "ap",

    title:
      "Associated Press – إغلاقات مؤشرات الأسهم الأمريكية في 30 ديسمبر 2026",

    url:
      "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12302026-139269383",
  },
  {
    id: "spglobal",

    title:
      "S&P Dow Jones Indices – بيانات المؤشرات والعوائد",

    url:
      "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  },
  {
    id: "fed",

    title:
      "Federal Reserve – السجل التاريخي لأسعار الفائدة الأمريكية",

    url:
      "https://www.federalreserve.gov/monetarypolicy/openmarket.htm",
  },
  {
    id: "ecb",

    title:
      "European Central Bank – قرارات السياسة النقدية في ديسمبر 2026",

    url:
      "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
  },
  {
    id: "ecb-2025",

    title:
      "European Central Bank – قرار السياسة النقدية في ديسمبر 2025",

    url:
      "https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.mp251218~58b0e415a6.en.html",
  },
  {
    id: "gcc",

    title:
      "Coast Investment & Development – تقرير أداء الأسواق الخليجية حتى 4 ديسمبر 2026",

    url:
      "https://www.coast.com.kw/wp-content/uploads/2026/12/Coast-Global-Markets-Performance-YTD-04-Dec-2026.pdf",
  },
  {
    id: "bitcoin",

    title:
      "Bitcoin Magazine – بيانات سعر البيتكوين في 30 ديسمبر 2026",

    url:
      "https://bitcoinmagazine.com/markets/bitcoin-price-holds-near-48600",
  },
  {
    id: "ethereum",

    title:
      "CoinGecko – البيانات التاريخية للإيثيريوم",

    url:
      "https://www.coingecko.com/en/coins/ethereum/historical_data",
  },
  {
    id: "eia",

    title:
      "US Energy Information Administration – أسعار الطاقة اليومية",

    url:
      "https://www.eia.gov/Todayinenergy/prices.php",
  },
  {
    id: "natural-gas",

    title:
      "Business Recorder – أسعار عقود الغاز الطبيعي الأمريكية في نهاية ديسمبر",

    url:
      "https://www.brecorder.com/news/40455903/us-natgas-prices-lower-on-mild-weather-outlook",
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
    "حصاد الأسواق المالية 2026",
    "الاقتصاد العالمي",
    "أسعار الذهب",
    "أسعار النفط",
    "الدولار الأمريكي",
    "الأسهم الأمريكية",
    "أسواق الخليج",
    "البيتكوين",
    "أسعار الفائدة",
    "توقعات الأسواق 2027",
  ],

  keywords: [
    "الأسواق المالية في 2026",
    "الرابحون والخاسرون في الأسواق المالية 2026",
    "أداء الأسواق العالمية 2026",
    "حصاد الأسواق المالية 2026",
    "أداء الذهب في 2026",
    "أداء النفط في 2026",
    "أداء الدولار الأمريكي 2026",
    "أداء الأسهم الأمريكية 2026",
    "أداء مؤشر داو جونز 2026",
    "أداء مؤشر ناسداك 2026",
    "أداء أسواق الأسهم الخليجية 2026",
    "أداء البيتكوين في 2026",
    "أداء الفضة في 2026",
    "أفضل الأصول أداء في 2026",
    "أسوأ الأصول أداء في 2026",
    "أهم الأحداث الاقتصادية في 2026",
    "أسعار الفائدة في 2026",
    "الأسواق المالية 2027",
    "Global Markets Performance 2026",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Global Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Stock Market Performance",
    },
    {
      "@type": "Thing",
      name: "Gold Prices",
    },
    {
      "@type": "Thing",
      name: "Crude Oil Prices",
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
      name: "Bitcoin",
    },
    {
      "@type": "Thing",
      name: "Gulf Financial Markets",
    },
  ],

  sources: SOURCES.filter((source) => source.id === "reuters-markets" || source.title.includes("S&P Dow Jones Indices")).map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "market-overview",
    label: "حصاد الأسواق المالية بالأرقام",
  },
  {
    id: "winners-losers",
    label: "الأصول الرابحة والخاسرة",
  },
  {
    id: "precious-metals",
    label: "أداء الذهب والفضة",
  },
  {
    id: "energy-markets",
    label: "أداء النفط والغاز الطبيعي",
  },
  {
    id: "currency-markets",
    label: "الدولار والعملات الرئيسية",
  },
  {
    id: "us-stock-markets",
    label: "الأسهم والمؤشرات الأمريكية",
  },
  {
    id: "international-stock-markets",
    label: "الأسواق الأوروبية والآسيوية",
  },
  {
    id: "gcc-stock-markets",
    label: "أسواق الأسهم الخليجية",
  },
  {
    id: "crypto-markets",
    label: "البيتكوين والعملات الرقمية",
  },
  {
    id: "central-banks",
    label: "البنوك المركزية وأسعار الفائدة",
  },
  {
    id: "bond-markets",
    label: "أداء السندات الأمريكية",
  },
  {
    id: "annual-timeline",
    label: "أبرز الأحداث خلال 2026",
  },
  {
    id: "market-drivers",
    label: "لماذا اختلف أداء الأسواق؟",
  },
  {
    id: "market-lessons",
    label: "الدروس المستفادة من 2026",
  },
  {
    id: "outlook-2027",
    label: "ماذا تترقب الأسواق في 2027؟",
  },
  {
    id: "methodology",
    label: "منهجية احتساب الأداء",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   MAIN PERFORMANCE DATA

   Values are YTD price changes, not total returns.
   Approximate values are explicitly marked.
========================================================= */

type MarketAsset = {
  id: string;
  name: string;
  symbol: string;
  category: string;
  change: number;
  approximate?: boolean;
  latest: string;
  basis: string;
  source: string;
};

const MARKET_DATA: MarketAsset[] = [
  {
    id: "brent",
    name: "خام برنت",
    symbol: "Brent",
    category: "الطاقة",
    change: 43,
    approximate: true,
    latest: "$87.03",
    basis: "تسوية العقود الآجلة",
    source: "reuters-oil",
  },
  {
    id: "wti",
    name: "خام غرب تكساس",
    symbol: "WTI",
    category: "الطاقة",
    change: 33,
    approximate: true,
    latest: "$76.36",
    basis: "تسوية العقود الآجلة",
    source: "reuters-oil",
  },
  {
    id: "stoxx",
    name: "ستوكس أوروبا 600",
    symbol: "STOXX 600",
    category: "الأسهم",
    change: 12,
    approximate: true,
    latest: "—",
    basis: "مؤشر الأسهم",
    source: "reuters-markets",
  },
  {
    id: "dxy",
    name: "مؤشر الدولار الأمريكي",
    symbol: "DXY",
    category: "العملات",
    change: 9,
    approximate: true,
    latest: "106.92",
    basis: "قراءة خلال الجلسة",
    source: "reuters-fx",
  },
  {
    id: "sp500",
    name: "ستاندرد آند بورز 500",
    symbol: "S&P 500",
    category: "الأسهم",
    change: 7.1,
    latest: "7,331.44",
    basis: "إغلاق المؤشر السعري",
    source: "ap",
  },
  {
    id: "world-stocks",
    name: "مؤشر الأسهم العالمية",
    symbol: "MSCI ACWI",
    category: "الأسهم",
    change: 7,
    approximate: true,
    latest: "—",
    basis: "مؤشر عالمي",
    source: "reuters-markets",
  },
  {
    id: "russell",
    name: "راسل 2000",
    symbol: "Russell 2000",
    category: "الأسهم",
    change: 6.6,
    latest: "2,645.17",
    basis: "إغلاق المؤشر السعري",
    source: "ap",
  },
  {
    id: "nasdaq",
    name: "ناسداك المركب",
    symbol: "NASDAQ Composite",
    category: "الأسهم",
    change: 6.4,
    latest: "24,729.82",
    basis: "إغلاق المؤشر السعري",
    source: "ap",
  },
  {
    id: "dow",
    name: "داو جونز الصناعي",
    symbol: "DJIA",
    category: "الأسهم",
    change: 4,
    latest: "49,962.51",
    basis: "إغلاق المؤشر السعري",
    source: "ap",
  },
  {
    id: "eurusd",
    name: "اليورو مقابل الدولار",
    symbol: "EUR/USD",
    category: "العملات",
    change: -9.5,
    approximate: true,
    latest: "1.0604",
    basis: "قراءة خلال الجلسة",
    source: "reuters-fx",
  },
  {
    id: "china",
    name: "مؤشر الأسهم الصينية",
    symbol: "CSI 300",
    category: "الأسهم",
    change: -17,
    approximate: true,
    latest: "—",
    basis: "مؤشر الأسهم",
    source: "reuters-markets",
  },
  {
    id: "gold",
    name: "الذهب",
    symbol: "XAU/USD",
    category: "المعادن",
    change: -18,
    approximate: true,
    latest: "$3,580",
    basis: "قراءة تقريبية للسعر",
    source: "reuters-markets",
  },
  {
    id: "silver",
    name: "الفضة",
    symbol: "XAG/USD",
    category: "المعادن",
    change: -40,
    approximate: true,
    latest: "—",
    basis: "تغير سعري تقريبي",
    source: "reuters-markets",
  },
  {
    id: "bitcoin",
    name: "البيتكوين",
    symbol: "BTC/USD",
    category: "العملات الرقمية",
    change: -44.5,
    latest: "$48,576",
    basis: "قراءة Coinbase الفورية",
    source: "bitcoin",
  },
];

/* =========================================================
   US STOCK INDICES
========================================================= */

const US_INDICES = [
  {
    name: "ستاندرد آند بورز 500",
    symbol: "S&P 500",
    previousClose: 6845.5,
    latestClose: 7331.44,
  },
  {
    name: "داو جونز الصناعي",
    symbol: "DJIA",
    previousClose: 48063.29,
    latestClose: 49962.51,
  },
  {
    name: "ناسداك المركب",
    symbol: "NASDAQ Composite",
    previousClose: 23241.99,
    latestClose: 24729.82,
  },
  {
    name: "راسل 2000",
    symbol: "Russell 2000",
    previousClose: 2481.9,
    latestClose: 2645.17,
  },
];

/* =========================================================
   GCC MARKET DATA

   Separate observation date: December 4, 2026.
========================================================= */

const GCC_MARKETS = [
  {
    country: "سلطنة عمان",
    symbol: "MSX",
    change: 24.4,
    drawdown: -15.7,
  },
  {
    country: "دبي",
    symbol: "DFM",
    change: 11.8,
    drawdown: -21.9,
  },
  {
    country: "أبوظبي",
    symbol: "ADX",
    change: 1.4,
    drawdown: -12.7,
  },
  {
    country: "السعودية",
    symbol: "TASI",
    change: -2.8,
    drawdown: -18.6,
  },
  {
    country: "الكويت",
    symbol: "All Share",
    change: -3.8,
    drawdown: -7.5,
  },
  {
    country: "قطر",
    symbol: "DSM",
    change: -4.2,
    drawdown: -25.3,
  },
  {
    country: "البحرين",
    symbol: "BSE",
    change: -13.2,
    drawdown: -13.6,
  },
];

/* =========================================================
   CENTRAL BANK DATA
========================================================= */

const CENTRAL_BANKS = [
  {
    name: "الاحتياطي الفيدرالي الأمريكي",
    shortName: "Federal Reserve",
    before: "3.50% – 3.75%",
    after: "4.00% – 4.25%",
    change: 50,
    type: "نطاق الفائدة المستهدف",
  },
  {
    name: "البنك المركزي الأوروبي",
    shortName: "ECB",
    before: "2.00%",
    after: "2.75%",
    change: 75,
    type: "فائدة تسهيلات الإيداع",
  },
];

/* =========================================================
   HELPERS
========================================================= */

function formatNumber(
  value: number,
  decimals = 2
) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function calculateReturn(
  previous: number,
  current: number
) {
  return (
    ((current - previous) / previous) * 100
  );
}

function formatChange(value: number) {
  return `${value > 0 ? "+" : ""}${Number(
    value.toFixed(2)
  )}%`;
}

function getMarketAsset(id: string) {
  return MARKET_DATA.find(
    (item) => item.id === id
  );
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
      className="font-bold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function SourceLink({
  children,
}: {
  id: string;
  children?: ReactNode;
}) {
  return <>{children ?? null}</>;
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
    <div
      dir="rtl"
      className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black leading-7 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div
      dir="rtl"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table
        className="!m-0 w-full border-collapse"
        style={
          minWidth
            ? { minWidth }
            : undefined
        }
      >
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, index) => (
              <th
                key={index}
                scope="col"
                className={`px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  index === 0
                    ? "!text-right"
                    : "!text-center"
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
              className="border-t border-slate-200 even:bg-slate-50"
            >
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={`px-2.5 py-3.5 align-middle !text-[12px] leading-6 !text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    index === 0
                      ? "!text-right font-bold"
                      : "!text-center"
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

function ChangeValue({
  value,
  approximate = false,
}: {
  value: number;
  approximate?: boolean;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${
        value > 0
          ? "text-emerald-700"
          : value < 0
            ? "text-red-600"
            : "text-slate-600"
      }`}
    >
      {approximate ? "≈ " : ""}
      {formatChange(value)}
    </span>
  );
}

function MarketName({
  name,
  symbol,
}: {
  name: string;
  symbol: string;
}) {
  return (
    <div>
      <div className="font-bold text-[#102747]">
        {name}
      </div>

      <div
        dir="ltr"
        className="mt-0.5 text-right text-[10px] font-semibold text-slate-500 sm:text-xs"
      >
        {symbol}
      </div>
    </div>
  );
}

/* =========================================================
   REPORT DATE
========================================================= */

function ReportStatus() {
  return (
    <div className="my-5 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3.5 sm:p-5">
      <Clock3
        size={21}
        className="mt-0.5 shrink-0 text-blue-700"
      />

      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-black text-blue-900 sm:text-[15px]">
          الفترة المرجعية للتقرير
        </div>

        <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
          يستعرض التقرير أداء الأسواق المالية خلال عام 2026،
          استناداً إلى البيانات المتاحة حتى {REPORT.dataDate}،
          مع اعتماد بيانات أسواق الخليج حتى {REPORT.gulfDataDate}.
          وتعكس نسب الأداء التغيرات السعرية وفق التواريخ
          والمنهجيات والمصادر الموضحة لكل أصل،
          ولا تمثل بالضرورة إغلاقات آخر جلسة من العام.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   KEY PERFORMANCE CARDS
========================================================= */

function MarketSummaryCards() {
  const cards = [
    {
      asset: getMarketAsset("brent"),
      icon: <Droplets size={23} />,
    },
    {
      asset: getMarketAsset("dxy"),
      icon: <DollarSign size={23} />,
    },
    {
      asset: getMarketAsset("sp500"),
      icon: <BarChart3 size={23} />,
    },
    {
      asset: getMarketAsset("gold"),
      icon: <Layers3 size={23} />,
    },
    {
      asset: getMarketAsset("silver"),
      icon: <Activity size={23} />,
    },
    {
      asset: getMarketAsset("bitcoin"),
      icon: <Bitcoin size={23} />,
    },
  ];

  return (
    <Panel
      title="أداء أبرز الأصول المالية في 2026"
      icon={<Activity size={22} />}
      footnote={`التغير السعري منذ بداية العام وفق البيانات المتاحة حتى ${REPORT.dataDate}.`}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
        {cards.map(({ asset, icon }) => {
          if (!asset) return null;

          return (
            <div
              key={asset.id}
              className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  {icon}
                </div>

                {asset.change > 0 ? (
                  <TrendingUp
                    size={19}
                    className="shrink-0 text-emerald-600"
                  />
                ) : (
                  <TrendingDown
                    size={19}
                    className="shrink-0 text-red-600"
                  />
                )}
              </div>

              <div className="mt-3 text-[13px] font-bold text-[#102747] sm:text-[16px]">
                {asset.name}
              </div>

              <div className="mt-2 text-xl sm:text-3xl">
                <ChangeValue
                  value={asset.change}
                  approximate={asset.approximate}
                />
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
                منذ بداية 2026
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PERFORMANCE RANKING CHART
========================================================= */

function MarketPerformanceChart() {
  const data = [...MARKET_DATA].sort(
    (a, b) => b.change - a.change
  );

  const maxValue = Math.max(
    50,
    ...data.map((item) =>
      Math.abs(item.change)
    )
  );

  return (
    <Panel
      title="ترتيب الأصول والمؤشرات حسب الأداء في 2026"
      icon={<BarChart3 size={22} />}
      footnote="مقارنة التغيرات السعرية لمجموعة مختارة من الأسواق. ليست مقارنة للعوائد الاستثمارية الإجمالية، وتختلف أوقات رصد بعض الأسعار المرجعية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-4 border-b border-slate-100 pb-3 text-[11px] font-bold text-slate-600 sm:text-xs">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-emerald-600" />
            ارتفاع
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-red-500" />
            انخفاض
          </span>
        </div>

        <div className="space-y-3.5">
          {data.map((item) => {
            const positive = item.change >= 0;

            const width =
              (Math.abs(item.change) / maxValue) *
              50;

            return (
              <div key={item.id}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="text-[12px] font-bold text-[#102747] sm:text-[14px]">
                    {item.name}
                  </div>

                  <div className="text-[12px] sm:text-[14px]">
                    <ChangeValue
                      value={item.change}
                      approximate={item.approximate}
                    />
                  </div>
                </div>

                <div
                  dir="ltr"
                  className="relative h-5 overflow-hidden rounded-md bg-slate-100 sm:h-6"
                >
                  <div className="absolute inset-y-0 left-1/2 z-10 w-px bg-slate-400" />

                  <div
                    className={`absolute inset-y-0 rounded-sm ${
                      positive
                        ? "bg-emerald-600"
                        : "bg-red-500"
                    }`}
                    style={
                      positive
                        ? {
                            left: "50%",
                            width: `${width}%`,
                          }
                        : {
                            right: "50%",
                            width: `${width}%`,
                          }
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div
          dir="ltr"
          className="mt-4 grid grid-cols-3 text-[10px] font-semibold tabular-nums text-slate-500 sm:text-xs"
        >
          <div className="text-left">
            -{maxValue}%
          </div>

          <div className="text-center">
            0%
          </div>

          <div className="text-right">
            +{maxValue}%
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WINNERS AND LOSERS
========================================================= */

function WinnersLosers() {
  const winners = MARKET_DATA
    .filter((item) => item.change > 0)
    .sort((a, b) => b.change - a.change)
    .slice(0, 3);

  const losers = MARKET_DATA
    .filter((item) => item.change < 0)
    .sort((a, b) => a.change - b.change)
    .slice(0, 3);

  return (
    <div className="my-6 grid gap-3 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/60">
        <div className="flex items-center gap-2 bg-emerald-700 px-4 py-3.5 text-white">
          <TrendingUp
            size={22}
            className="shrink-0"
          />

          <h3 className="!m-0 !text-[15px] font-black !text-white sm:!text-[17px]">
            أبرز الأصول الرابحة
          </h3>
        </div>

        <div className="space-y-2.5 p-3 sm:p-4">
          {winners.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-3.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 font-black text-emerald-700">
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <MarketName
                  name={item.name}
                  symbol={item.symbol}
                />
              </div>

              <div className="text-base sm:text-lg">
                <ChangeValue
                  value={item.change}
                  approximate={item.approximate}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50/60">
        <div className="flex items-center gap-2 bg-red-700 px-4 py-3.5 text-white">
          <TrendingDown
            size={22}
            className="shrink-0"
          />

          <h3 className="!m-0 !text-[15px] font-black !text-white sm:!text-[17px]">
            أبرز الأصول الخاسرة
          </h3>
        </div>

        <div className="space-y-2.5 p-3 sm:p-4">
          {losers.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-red-100 bg-white p-3.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 font-black text-red-700">
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <MarketName
                  name={item.name}
                  symbol={item.symbol}
                />
              </div>

              <div className="text-base sm:text-lg">
                <ChangeValue
                  value={item.change}
                  approximate={item.approximate}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FULL PERFORMANCE TABLE
========================================================= */

function FullPerformanceTable() {
  const data = [...MARKET_DATA].sort(
    (a, b) => b.change - a.change
  );

  return (
    <Panel
      title="جدول أداء الأسواق المالية العالمية في 2026"
      icon={<Scale size={22} />}
      footnote="الشرطة تعني عدم إدراج قراءة سعرية موثقة على الأساس نفسه. رمز ≈ يشير إلى نسبة تقريبية."
    >
      <DataTable
        minWidth={460}
        headers={[
          "الأصل أو المؤشر",
          "السوق",
          "آخر قراءة",
          "أداء 2026",
        ]}
        rows={data.map((item) => [
          <MarketName
            name={item.name}
            symbol={item.symbol}
          />,

          item.category,

          <span dir="ltr">
            {item.latest}
          </span>,

          <ChangeValue
            value={item.change}
            approximate={item.approximate}
          />,

        ])}
      />
    </Panel>
  );
}

/* =========================================================
   US INDICES TABLE
========================================================= */

function USIndicesTable() {
  return (
    <Panel
      title="مقارنة مؤشرات الأسهم الأمريكية في بداية ونهاية فترة التقرير"
      icon={<BarChart3 size={22} />}
      footnote={
        <>
          مستويات إغلاق 2025 محسوبة بطرح التغير
          السنوي بالنقاط من إغلاق 30 ديسمبر 2026
          المنشور في تقرير{" "}
          <SourceLink id="ap">
            Associated Press
          </SourceLink>.
          الأداء سعري ولا يشمل توزيعات الأرباح.
        </>
      }
    >
      <DataTable
        minWidth={480}
        headers={[
          "المؤشر",
          "إغلاق 2025",
          "30 ديسمبر 2026",
          "التغير",
        ]}
        rows={US_INDICES.map((item) => [
          <MarketName
            name={item.name}
            symbol={item.symbol}
          />,

          <span dir="ltr">
            {formatNumber(item.previousClose)}
          </span>,

          <span dir="ltr">
            {formatNumber(item.latestClose)}
          </span>,

          <ChangeValue
            value={calculateReturn(
              item.previousClose,
              item.latestClose
            )}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   GCC MARKET TABLE
========================================================= */

function GCCPerformanceTable() {
  return (
    <Panel
      title="أداء مؤشرات الأسهم الخليجية خلال 2026"
      icon={<Globe2 size={22} />}
      footnote={
        <>
          المصدر:{" "}
          <SourceLink id="gcc">
            Coast Investment & Development
          </SourceLink>.
          البيانات حتى {REPORT.gulfDataDate}،
          بالعملة المحلية ودون توزيعات الأرباح،
          وتمثل الأداء المسجل حتى التاريخ المرجعي المحدد، وليس بالضرورة أداء السنة التقويمية الكاملة.
        </>
      }
    >
      <DataTable
        headers={[
          "السوق",
          "المؤشر",
          "الأداء",
          "أقصى تراجع",
        ]}
        rows={GCC_MARKETS.map((item) => [
          item.country,

          <span
            dir="ltr"
            className="font-semibold text-[#176ac8]"
          >
            {item.symbol}
          </span>,

          <ChangeValue
            value={item.change}
          />,

          <ChangeValue
            value={item.drawdown}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   FED INTEREST RATE TIMELINE
========================================================= */

function FederalReserveRates() {
  const steps = [
    {
      date: "بداية 2026",
      rate: "3.50% – 3.75%",
      change: "مستوى بداية العام",
    },
    {
      date: "17 سبتمبر 2026",
      rate: "3.75% – 4.00%",
      change: "رفع 25 نقطة أساس",
    },
    {
      date: "10 ديسمبر 2026",
      rate: "4.00% – 4.25%",
      change: "رفع 25 نقطة أساس",
    },
  ];

  return (
    <Panel
      title="مسار أسعار الفائدة الأمريكية خلال 2026"
      icon={<Landmark size={22} />}
      footnote={
        <>
          تواريخ سريان التغييرات وفق السجل الرسمي
          للاحتياطي الفيدرالي.{" "}
          <SourceLink id="fed" />
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((item, index) => (
          <div
            key={item.date}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5"
          >
            <div className="text-[12px] font-bold text-slate-500 sm:text-[13px]">
              {item.date}
            </div>

            <div
              dir="ltr"
              className="my-3 whitespace-nowrap text-lg font-black text-[#102747] sm:text-xl"
            >
              {item.rate}
            </div>

            <div
              className={`rounded-lg px-2.5 py-2 text-[11px] font-bold leading-6 sm:text-xs ${
                index === 0
                  ? "bg-slate-100 text-slate-600"
                  : "bg-amber-50 text-amber-800"
              }`}
            >
              {item.change}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
        <div
          dir="ltr"
          className="text-3xl font-black text-[#176ac8]"
        >
          +50
        </div>

        <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-[14px]">
          نقطة أساس: إجمالي الرفع خلال العام
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CENTRAL BANKS COMPARISON
========================================================= */

function CentralBanksTable() {
  return (
    <Panel
      title="مقارنة أسعار الفائدة الأمريكية والأوروبية"
      icon={<Landmark size={22} />}
      footnote="المقارنة بين نطاق الفائدة الفيدرالية المستهدف وسعر تسهيلات الإيداع لدى المركزي الأوروبي، وهما معدلان من أدوات نقدية مختلفة."
    >
      <DataTable
        minWidth={460}
        headers={[
          "البنك المركزي",
          "بداية العام",
          "ديسمبر 2026",
          "صافي التغير",
        ]}
        rows={CENTRAL_BANKS.map((item) => [
          <div>
            <div>{item.name}</div>

            <div className="mt-1 text-[10px] font-normal text-slate-500 sm:text-xs">
              {item.type}
            </div>
          </div>,

          <span
            dir="ltr"
            className="inline-block whitespace-nowrap"
          >
            {item.before}
          </span>,

          <span
            dir="ltr"
            className="inline-block whitespace-nowrap"
          >
            {item.after}
          </span>,

          <span className="font-bold text-amber-700">
            {item.change} نقطة أساس
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   ANNUAL TIMELINE
========================================================= */

function AnnualTimeline() {
  const events = [
    {
      quarter: "الربع الأول",

      period: "يناير – مارس",

      title: "اضطرابات الطاقة وارتفاع المعادن",

      text:
        "شهدت بداية العام ارتفاعات قوية في الذهب، بالتزامن مع تزايد المخاطر الجيوسياسية. ثم تصاعدت اضطرابات إمدادات الطاقة، وبدأت آثارها بالظهور في أسعار النفط وتوقعات التضخم.",

      icon: <Droplets size={23} />,
    },
    {
      quarter: "الربع الثاني",

      period: "أبريل – يونيو",

      title: "استمرار صدمة الطاقة وتفاوت أداء الأسهم",

      text:
        "استمرت مخاوف الإمدادات وارتفاع تكاليف الطاقة، بينما استفادت أجزاء من أسواق الأسهم الآسيوية من الطلب على أشباه الموصلات والاستثمار في البنية التحتية للذكاء الاصطناعي.",

      icon: <BarChart3 size={23} />,
    },
    {
      quarter: "الربع الثالث",

      period: "يوليو – سبتمبر",

      title: "عودة تشديد السياسة النقدية",

      text:
        "رفع الاحتياطي الفيدرالي أسعار الفائدة في سبتمبر بمقدار 25 نقطة أساس، مما أعاد تسليط الضوء على مخاطر التضخم وتكاليف التمويل وآثارها على تقييم الأصول.",

      icon: <Landmark size={23} />,
    },
    {
      quarter: "الربع الرابع",

      period: "أكتوبر – ديسمبر",

      title: "تراجع المعادن والعملات الرقمية",

      text:
        "تزايدت التقلبات في قطاعات التكنولوجيا والأصول الرقمية، وواصلت المعادن النفيسة التراجع عن قممها السابقة. كما رفع الفيدرالي والمركزي الأوروبي أسعار الفائدة في ديسمبر.",

      icon: <Activity size={23} />,
    },
  ];

  return (
    <Panel
      title="الخط الزمني للأسواق المالية في 2026"
      icon={<CalendarDays size={22} />}
      footnote="ملخص تحليلي لأهم الموضوعات الاقتصادية خلال أرباع العام، وليس حصراً لجميع أحداث الأسواق."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {events.map((item) => (
          <div
            key={item.quarter}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[#e1b95c]">
                {item.icon}
              </div>

              <div>
                <div className="text-[15px] font-black text-[#102747]">
                  {item.quarter}
                </div>

                <div className="text-xs text-slate-500">
                  {item.period}
                </div>
              </div>
            </div>

            <h4 className="!mb-2 !mt-4 !text-[14px] font-black !text-[#176ac8] sm:!text-base">
              {item.title}
            </h4>

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const items = [
    {
      icon: <Droplets size={23} />,
      title: "اضطرابات إمدادات الطاقة",
      description:
        "ارتفاع مخاطر الإنتاج والنقل والتصدير دعم أسعار النفط وأعاد الضغوط التضخمية إلى المشهد.",
    },
    {
      icon: <Landmark size={23} />,
      title: "تشديد السياسة النقدية",
      description:
        "ارتفاع أسعار الفائدة وعوائد السندات غيّر جاذبية الأصول المالية وتكاليف تمويل الشركات.",
    },
    {
      icon: <DollarSign size={23} />,
      title: "قوة الدولار الأمريكي",
      description:
        "عزز ارتفاع الدولار الضغوط على بعض السلع والعملات الأجنبية وزاد أهمية مخاطر أسعار الصرف.",
    },
    {
      icon: <BarChart3 size={23} />,
      title: "الذكاء الاصطناعي",
      description:
        "تفاوت أثر الاستثمارات في التكنولوجيا بين نمو الطلب على البنية التحتية ومخاوف تقييمات الشركات.",
    },
    {
      icon: <Globe2 size={23} />,
      title: "المخاطر الجيوسياسية",
      description:
        "ساهمت التطورات الدولية في ارتفاع درجة عدم اليقين وتغير التدفقات المالية بين الأسواق.",
    },
    {
      icon: <Activity size={23} />,
      title: "إعادة تقييم المخاطر",
      description:
        "شهدت بعض الأسواق تراجعاً حاداً عن قممها رغم احتفاظ مؤشرات أخرى بمكاسب سنوية.",
    },
  ];

  return (
    <Panel
      title="العوامل الرئيسية المحركة للأسواق في 2026"
      icon={<Target size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.description}
            </p>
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
      href: LINKS.goldForecast,
      title: "توقعات أسعار الذهب 2027",
      description:
        "أهم العوامل المؤثرة في مستقبل أسعار الذهب.",
    },
    {
      href: LINKS.dowForecast,
      title: "توقعات مؤشر داو جونز 2027",
      description:
        "تحليل مستقبل الأسهم الأمريكية ومؤشر داو جونز.",
    },
    {
      href: LINKS.eurusdForecast,
      title: "توقعات اليورو مقابل الدولار 2027",
      description:
        "السياسة النقدية ومحركات سعر صرف العملتين.",
    },
    {
      href: LINKS.oilDollar,
      title: "العلاقة بين أسعار النفط والدولار الأمريكي",
      description:
        "دراسة التفاعل بين أسعار الطاقة وأسواق العملات.",
    },
    {
      href: LINKS.naturalGas,
      title: "العوامل المؤثرة على أسعار الغاز الطبيعي",
      description:
        "فهم أبرز محركات العرض والطلب في أسواق الغاز.",
    },
    {
      href: LINKS.vix,
      title: "مؤشر الخوف وعلاقته بأسواق الأسهم",
      description:
        "فهم تقلبات الأسواق وتغير توقعات المستثمرين.",
    },
  ];

  return (
    <Panel
      title="تحليلات الأسواق المالية وتوقعات 2027"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="مصادر ومراجع مختارة"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.filter((source) => source.id === "reuters-markets" || source.title.includes("S&P Dow Jones Indices")).map((source) => (
          <a
            key={source.id}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={16}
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
    question:
      "ما أفضل الأصول المالية أداءً في 2026؟",

    answer:
      "من بين الأصول الرئيسية التي يغطيها التقرير، جاء النفط ضمن أبرز الرابحين، حيث سجل خام برنت ارتفاعاً يقارب 43% وخام غرب تكساس نحو 33% وفق تسويات 30 ديسمبر 2026. وتعكس هذه الأرقام الأداء المسجل حتى التاريخ المرجعي للتقرير.",
  },
  {
    question:
      "كم بلغت خسائر الذهب خلال 2026؟",

    answer:
      "تراجع الذهب بنحو 18% منذ بداية العام وفق البيانات المرجعية المتاحة في 30 ديسمبر، بعد أن سجل مستويات قياسية مرتفعة في بداية العام. وقد تختلف النسبة النهائية بحسب توقيت الإغلاق والمرجع السعري.",
  },
  {
    question:
      "هل ارتفع الدولار الأمريكي في 2026؟",

    answer:
      "نعم، سجل مؤشر الدولار الأمريكي ارتفاعاً يقارب 9% حتى 30 ديسمبر، مدعوماً بتغير توقعات السياسة النقدية الأمريكية وارتفاع بعض عوائد السندات والطلب على الدولار خلال فترات عدم اليقين.",
  },
  {
    question:
      "كيف كان أداء الأسهم الأمريكية في 2026؟",

    answer:
      "حتى إغلاق 30 ديسمبر 2026، ارتفع مؤشر S&P 500 بنحو 7.1%، وناسداك المركب بنحو 6.4%، وداو جونز الصناعي بنحو 4%. وتمثل هذه النسب الأداء السعري للمؤشرات دون توزيعات الأرباح.",
  },
  {
    question:
      "كم بلغت أسعار الفائدة الأمريكية في نهاية 2026؟",

    answer:
      "رفع الاحتياطي الفيدرالي نطاق الفائدة المستهدف إلى 4.00%–4.25% في ديسمبر 2026، مقارنة بنطاق 3.50%–3.75% في بداية العام، بزيادة إجمالية قدرها 50 نقطة أساس.",
  },
  {
    question:
      "هل ارتفعت أسعار النفط والذهب معاً في 2026؟",

    answer:
      "رغم ارتفاع الأصلين خلال بعض الفترات، اختلف أداؤهما منذ بداية العام حتى التاريخ المرجعي للبيانات في 30 ديسمبر 2026. فقد احتفظ النفط بمكاسب كبيرة، بينما تراجع الذهب تحت تأثير مجموعة من العوامل، ومنها ارتفاع الفائدة وقوة الدولار.",
  },
  {
    question:
      "ما أداء البيتكوين خلال عام 2026؟",

    answer:
      "سجل البيتكوين تراجعاً بلغ نحو 44.5% وفق قراءة فورية منشورة في صباح 30 ديسمبر، عندما كان سعره قريباً من 48,576 دولاراً. وتمثل هذه القراءة قيمة البيتكوين عند وقت الرصد المحدد، وليس سعره عند نهاية السنة التقويمية.",
  },
  {
    question:
      "ما الفرق بين الأداء السنوي وأقصى تراجع؟",

    answer:
      "يقيس الأداء السنوي التغير بين قيمة الأصل في بداية الفترة ونهايتها، بينما يقيس أقصى تراجع أكبر انخفاض من قمة إلى قاع لاحق خلال الفترة. ويمكن للأصل تسجيل مكاسب سنوية رغم تعرضه لانخفاضات حادة أثناء العام.",
  },
  {
    question:
      "ما أهم العوامل التي تترقبها الأسواق في 2027؟",

    answer:
      "تشمل أبرز العوامل مسار الفائدة الأمريكية والأوروبية، وتطور التضخم، وأسعار النفط وإمدادات الطاقة، والنمو العالمي، وتقييمات قطاع التكنولوجيا، وتغيرات المخاطر الجيوسياسية والمالية.",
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
   MAIN ARTICLE
========================================================= */

export default function GlobalMarkets2026ArabicPage() {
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
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            شهدت{" "}
            <Strong>
              الأسواق المالية العالمية في 2026
            </Strong>{" "}
            عاماً اتسم بتباين كبير في أداء الأصول،
            بعدما ساهمت اضطرابات أسواق الطاقة
            وعودة تشديد السياسة النقدية وتقلبات
            قطاع التكنولوجيا في إعادة تشكيل
            اتجاهات الاستثمار العالمية.
          </Paragraph>

          <Paragraph>
            وبينما احتفظ النفط والدولار الأمريكي
            بمكاسب ملحوظة مع اقتراب نهاية العام،
            تعرضت المعادن النفيسة والعملات الرقمية
            لضغوط كبيرة، في حين تفاوت أداء مؤشرات
            الأسهم بحسب الأسواق والقطاعات المكونة لها.
          </Paragraph>

          <Paragraph>
            ومن أبرز ملامح 2026 أن أداء الأصول
            لم يتبع دائماً العلاقات الاقتصادية
            التقليدية. فقد اجتمع ارتفاع النفط
            مع قوة الدولار، بينما لم تمنع
            المخاطر الجيوسياسية الذهب من
            التراجع عن قممه السابقة.
          </Paragraph>

          <Paragraph>
            يقدم بروكر العرب في هذا التقرير
            مراجعة لأداء الأسواق المالية خلال
            العام، تشمل نسب التغير السعري،
            ومقارنة الأصول الرابحة والخاسرة،
            وأهم التحولات الاقتصادية التي
            شكلت حركة الأسواق قبيل دخول 2027.
          </Paragraph>

          <ReportStatus />

          <MarketSummaryCards />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="market-overview"
        eyebrow="التقرير السنوي للأسواق"
        title="حصاد الأسواق المالية العالمية في 2026 بالأرقام"
      >
        <Paragraph>
          اتسم عام 2026 بتغير الظروف
          الاقتصادية التي أثرت في تسعير
          الأصول المالية على مستوى العالم.
          وأصبحت العلاقة بين التضخم والفائدة
          والطاقة من أبرز الموضوعات التي
          تابعتها الأسواق خلال العام.
        </Paragraph>

        <Paragraph>
          ووفق البيانات المتاحة حتى 30 ديسمبر،
          احتفظت مؤشرات الأسهم العالمية
          بمكاسب تقارب 7%، بينما ارتفع
          مؤشر الدولار الأمريكي بنحو 9%.
          وسجل النفط مكاسب أكبر، في مقابل
          تراجع واضح في الذهب والفضة
          والبيتكوين.
        </Paragraph>

        <FullPerformanceTable />

        <Paragraph>
          وتعكس هذه الأرقام التغيرات
          السعرية للأصول والمؤشرات المختارة،
          وليس بالضرورة العائد الفعلي
          لجميع المستثمرين، إذ تختلف
          النتائج بحسب العملة المستخدمة
          وتوزيعات الأرباح وتكاليف التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="winners-losers"
        eyebrow="مقارنة أداء الأصول"
        title="من هم الرابحون والخاسرون في الأسواق المالية خلال 2026؟"
      >
        <Paragraph>
          جاء النفط ضمن أبرز الأصول
          الرابحة في المجموعة التي يغطيها
          التقرير، مدعوماً بارتفاع المخاوف
          بشأن الإمدادات العالمية.
        </Paragraph>

        <Paragraph>
          وفي المقابل، شهد البيتكوين
          والفضة تراجعات نسبية كبيرة،
          بينما أنهى الذهب معظم العام
          على مسار هابط مقارنة بالمستويات
          القياسية التي بلغها في بدايته.
        </Paragraph>

        <WinnersLosers />

        <MarketPerformanceChart />

        <Note
          title="الأصول الرابحة لا تعني بالضرورة الأقل مخاطرة"
          tone="blue"
        >
          يقيس الترتيب أداء مجموعة محددة
          من الأصول والمؤشرات، وليس جميع
          الاستثمارات الموجودة عالمياً.
          ويمكن لأصل أن يسجل ارتفاعاً
          كبيراً خلال العام، رغم تعرضه
          لتقلبات وتراجعات حادة أثناء الفترة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="precious-metals"
        eyebrow="أسواق المعادن النفيسة"
        title="أداء الذهب والفضة في 2026: من القمم القياسية إلى الخسائر"
      >
        <Paragraph>
          شهد الذهب خلال 2026 تحولات
          حادة في اتجاهه السعري، بعدما
          بلغ مستويات تجاوزت 5,500
          دولار للأونصة في بداية العام،
          قبل أن يتراجع بصورة ملحوظة
          خلال الأشهر التالية.
        </Paragraph>

        <Paragraph>
          ومع اقتراب نهاية ديسمبر،
          كان الذهب يتداول قرب 3,580
          دولاراً للأونصة وفق القراءة
          الواردة في مراجعة رويترز،
          مسجلاً انخفاضاً يقارب 18%
          منذ بداية العام.
        </Paragraph>

        <Panel
          title="أداء المعادن النفيسة خلال 2026"
          icon={<Layers3 size={22} />}
          footnote={
            <>
              نسب تقريبية وفق تقرير{" "}
              <SourceLink id="reuters-markets">
                رويترز
              </SourceLink>{" "}
              بتاريخ 30 ديسمبر.
            </>
          }
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                name: "الذهب",
                symbol: "XAU/USD",
                value: -18,
                style: "border-amber-200 bg-amber-50",
              },
              {
                name: "الفضة",
                symbol: "XAG/USD",
                value: -40,
                style: "border-slate-200 bg-white",
              },
            ].map((item) => (
              <div
                key={item.name}
                className={`rounded-xl border p-4 text-center sm:p-6 ${item.style}`}
              >
                <div className="text-[15px] font-black text-[#102747] sm:text-lg">
                  {item.name}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-xs text-slate-500"
                >
                  {item.symbol}
                </div>

                <div className="mt-4 text-2xl sm:text-4xl">
                  <ChangeValue
                    value={item.value}
                    approximate
                  />
                </div>

                <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
                  التغير منذ بداية العام
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          لماذا تراجع الذهب رغم استمرار المخاطر العالمية؟
        </SubHeading>

        <Paragraph>
          لا يعتمد سعر الذهب على
          المخاطر الجيوسياسية وحدها،
          إذ يتأثر أيضاً بأسعار الفائدة
          الحقيقية وقوة الدولار وتدفقات
          الاستثمار وتغير توقعات التضخم.
        </Paragraph>

        <Paragraph>
          وخلال 2026 ساهم ارتفاع عوائد
          بعض الأصول المدرة للدخل في
          زيادة تكلفة الفرصة البديلة
          للاحتفاظ بالذهب، الذي لا يوفر
          عائداً دورياً لحامله.
        </Paragraph>

        <Paragraph>
          كما شهدت الأسعار تغيرات
          في المراكز الاستثمارية عقب
          الارتفاعات الكبيرة التي سجلتها
          المعادن في بداية العام.
        </Paragraph>

        <SubHeading>
          لماذا كانت خسائر الفضة أكبر؟
        </SubHeading>

        <Paragraph>
          تجمع الفضة بين خصائص المعدن
          النفيس والسلعة الصناعية،
          مما يجعلها تتأثر بعوامل
          الاستثمار والنشاط الصناعي
          وتوقعات الطلب على المعادن.
        </Paragraph>

        <Paragraph>
          ويمكن أن يؤدي اختلاف السيولة
          وحجم السوق والمراكز الاستثمارية
          إلى زيادة حدة تحركاتها مقارنة
          بالذهب، وهو ما يساعد على فهم
          أهمية متابعة{" "}
          <ArticleLink href={LINKS.goldSilver}>
            نسبة الذهب إلى الفضة
          </ArticleLink>{" "}
          عند دراسة أداء المعدنين.
        </Paragraph>

        <Paragraph>
          ولمزيد من التفاصيل حول العوامل
          التي يمكن أن تؤثر في المعدن
          الأصفر خلال العام المقبل،
          يمكن الاطلاع على تقرير{" "}
          <ArticleLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب 2027
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="energy-markets"
        eyebrow="أسواق الطاقة العالمية"
        title="أداء النفط والغاز الطبيعي خلال 2026"
      >
        <Paragraph>
          كان النفط من أبرز السلع
          التي سجلت مكاسب كبيرة
          خلال العام، بعدما ساهمت
          اضطرابات الإمدادات والمخاوف
          المتعلقة بأمن الطاقة في
          رفع الأسعار بصورة ملحوظة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لم تستمر الأسعار
          قرب قممها طوال العام،
          إذ ساهمت عودة بعض الإمدادات
          وتغير توقعات العرض والطلب
          وارتفاع المخزونات في تقليص
          جزء من المكاسب.
        </Paragraph>

        <Panel
          title="أداء خام برنت وغرب تكساس في 2026"
          icon={<Droplets size={22} />}
          footnote={
            <>
              أسعار تسوية العقود الآجلة في
              30 ديسمبر 2026 وفق{" "}
              <SourceLink id="reuters-oil">
                رويترز
              </SourceLink>.
            </>
          }
        >
          <div className="grid grid-cols-2 gap-3">
            {["brent", "wti"].map((id) => {
              const item = getMarketAsset(id);

              if (!item) return null;

              return (
                <div
                  key={id}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6"
                >
                  <div className="text-[14px] font-black text-[#102747] sm:text-lg">
                    {item.name}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-xs text-slate-500"
                  >
                    {item.symbol}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-4 text-2xl font-black text-[#102747] sm:text-4xl"
                  >
                    {item.latest}
                  </div>

                  <div className="mt-2 text-lg sm:text-2xl">
                    <ChangeValue
                      value={item.change}
                      approximate
                    />
                  </div>

                  <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
                    الأداء منذ بداية العام
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <SubHeading>
          تأثير مخزونات النفط قرب نهاية العام
        </SubHeading>

        <Paragraph>
          ومن الأمثلة على تغير اتجاه
          السوق خلال العام، تراجع أسعار
          النفط في جلسة 30 ديسمبر عقب
          صدور بيانات أظهرت ارتفاع
          المخزونات التجارية الأمريكية
          بخمسة ملايين برميل، خلافاً
          لتوقعات بانخفاضها.
        </Paragraph>

        <Paragraph>
          وتوضح هذه الحركة أن التطورات
          الجيوسياسية ليست المحرك الوحيد
          لأسعار الطاقة. ويمكن التعرف
          على آلية قراءة هذه البيانات
          من خلال مقالة{" "}
          <ArticleLink href={LINKS.oilInventories}>
            تأثير مخزونات النفط الأمريكية على أسعار النفط
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          الغاز الطبيعي وأسواق الطاقة الإقليمية
        </SubHeading>

        <Paragraph>
          اختلفت ظروف الغاز الطبيعي
          عن سوق النفط، نتيجة تباين
          أنظمة التخزين والبنية التحتية
          والطلب على التدفئة والتبريد
          بين الأسواق.
        </Paragraph>

        <Paragraph>
          وفي 29 ديسمبر، تراجع عقد
          يناير للغاز الطبيعي الأمريكي
          إلى نحو 2.94 دولار لكل
          مليون وحدة حرارية بريطانية،
          مع تأثير توقعات درجات الحرارة
          المعتدلة في الطلب على التدفئة.
          وهذه قراءة لعقد محدد قبل
          انتهاء تداوله، وليست عائداً
          سنوياً للغاز الطبيعي.
        </Paragraph>

        <Paragraph>
          وتناولنا بالتفصيل اختلاف
          محركات أسعار الطاقة في مقالة{" "}
          <ArticleLink href={LINKS.naturalGas}>
            العوامل المؤثرة على أسعار الغاز الطبيعي
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="currency-markets"
        eyebrow="سوق الفوركس"
        title="أداء الدولار الأمريكي والعملات الرئيسية في 2026"
      >
        <Paragraph>
          استعاد الدولار الأمريكي جانباً
          من قوته خلال 2026، مع تغير
          توقعات الأسواق بشأن أسعار
          الفائدة وارتفاع عوائد السندات
          الأمريكية خلال أجزاء من العام.
        </Paragraph>

        <Paragraph>
          واقترب مؤشر الدولار الأمريكي
          DXY من مستوى 107 نقطة مع
          اقتراب إغلاق العام، محققاً
          مكاسب تقارب 9%.
        </Paragraph>

        <Panel
          title="أداء الدولار واليورو والكرونة السويدية"
          icon={<DollarSign size={22} />}
          footnote="نسب تقريبية حتى 30 ديسمبر، وتمثل اتجاه قيمة العملة أمام الدولار باستثناء DXY الذي يقيس سلة عملات."
        >
          <DataTable
            headers={[
              "العملة أو المؤشر",
              "أساس المقارنة",
              "الأداء",
            ]}
            rows={[
              [
                "مؤشر الدولار DXY",
                "مقابل سلة العملات",
                <ChangeValue
                  value={9}
                  approximate
                />,
              ],
              [
                "اليورو",
                "مقابل الدولار الأمريكي",
                <ChangeValue
                  value={-9.5}
                  approximate
                />,
              ],
              [
                "الكرونة السويدية",
                "مقابل الدولار الأمريكي",
                <ChangeValue
                  value={-13}
                  approximate
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          هل تغيرت العلاقة بين النفط والدولار؟
        </SubHeading>

        <Paragraph>
          من أبرز ملامح 2026 ارتفاع
          النفط والدولار الأمريكي في
          الوقت نفسه خلال أجزاء مهمة
          من العام.
        </Paragraph>

        <Paragraph>
          وتعكس هذه الحالة أن الارتباط
          العكسي التقليدي بين الأصلين
          ليس قاعدة ثابتة، إذ يمكن
          لاضطرابات إمدادات النفط أن
          ترفع سعره بالتزامن مع دعم
          السياسة النقدية لقيمة الدولار.
        </Paragraph>

        <Paragraph>
          وقد شرحنا هذه العلاقة
          وآليات تأثيرها بالتفصيل في مقالة{" "}
          <ArticleLink href={LINKS.oilDollar}>
            العلاقة بين أسعار النفط والدولار الأمريكي
          </ArticleLink>.
        </Paragraph>

        <Paragraph>
          كما يمكن متابعة السيناريوهات
          المحتملة للعملة الأوروبية
          خلال العام المقبل من خلال{" "}
          <ArticleLink href={LINKS.eurusdForecast}>
            توقعات اليورو مقابل الدولار 2027
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="us-stock-markets"
        eyebrow="وول ستريت"
        title="أداء الأسهم الأمريكية وداو جونز وناسداك في 2026"
      >
        <Paragraph>
          احتفظت المؤشرات الأمريكية
          الرئيسية بمكاسب منذ بداية
          2026 وحتى جلسة 30 ديسمبر،
          رغم التقلبات التي شهدتها
          أسهم التكنولوجيا والتغيرات
          في توقعات أسعار الفائدة.
        </Paragraph>

        <USIndicesTable />

        <SubHeading>
          مؤشر ستاندرد آند بورز 500
        </SubHeading>

        <Paragraph>
          بلغ مؤشر S&P 500 مستوى
          7,331.44 نقطة عند إغلاق
          30 ديسمبر، مسجلاً مكاسب
          سعرية تقارب 7.1% منذ
          نهاية العام السابق.
        </Paragraph>

        <Paragraph>
          ويعكس أداء المؤشر المحصلة
          المرجحة لمجموعة واسعة من
          الشركات الأمريكية الكبرى،
          مع تأثير أكبر للشركات ذات
          القيمة السوقية المرتفعة.
        </Paragraph>

        <SubHeading>
          مؤشر داو جونز الصناعي
        </SubHeading>

        <Paragraph>
          سجل داو جونز مكاسب سعرية
          بلغت نحو 4%، ووصل إلى
          49,962.51 نقطة في جلسة
          30 ديسمبر.
        </Paragraph>

        <Paragraph>
          ويختلف أسلوب حساب داو جونز
          عن مؤشر S&P 500 بسبب
          اعتماده على أوزان أسعار
          الأسهم بدلاً من القيمة
          السوقية للشركات.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على تقرير{" "}
          <ArticleLink href={LINKS.dowForecast}>
            توقعات مؤشر داو جونز 2027
          </ArticleLink>{" "}
          للتعرف على أبرز العوامل
          المتوقع أن تؤثر فيه خلال
          العام الجديد.
        </Paragraph>

        <SubHeading>
          ناسداك المركب وقطاع التكنولوجيا
        </SubHeading>

        <Paragraph>
          ارتفع ناسداك المركب بنحو
          6.4% حتى جلسة 30 ديسمبر،
          رغم التراجعات التي تعرضت
          لها أجزاء من قطاع التكنولوجيا
          في المراحل الأخيرة من العام.
        </Paragraph>

        <Note
          title="ناسداك المركب يختلف عن ناسداك 100"
          tone="blue"
        >
          تشير الأرقام الواردة في هذا
          القسم إلى Nasdaq Composite،
          وليس مؤشر Nasdaq 100
          الذي تتبعه العديد من منتجات
          التداول المعروفة باسم US100
          أو NAS100.
        </Note>

        <SubHeading>
          هل استفادت جميع أسهم التكنولوجيا من الذكاء الاصطناعي؟
        </SubHeading>

        <Paragraph>
          لم يكن تأثير الذكاء الاصطناعي
          متجانساً على جميع الشركات.
          فقد استفادت بعض الشركات من
          الاستثمار في أشباه الموصلات
          ومراكز البيانات، بينما واجهت
          شركات أخرى تساؤلات حول
          التقييمات المرتفعة والإنفاق
          الرأسمالي والعائد المتوقع
          من هذه الاستثمارات.
        </Paragraph>

        <Paragraph>
          ولهذا قد تختلف حركة مؤشر
          الأسهم عن أداء عدد كبير
          من الشركات الموجودة داخله،
          كما قد تتغير مساهمة
          القطاعات المختلفة في عائد
          السوق من فترة إلى أخرى.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="international-stock-markets"
        eyebrow="الأسواق الدولية"
        title="أداء الأسهم الأوروبية والآسيوية في 2026"
      >
        <Paragraph>
          لم تكن الأسواق الأمريكية
          وحدها محور الاهتمام خلال
          2026، فقد شهدت أسواق
          أوروبا وآسيا تفاوتاً ملحوظاً
          في الأداء نتيجة اختلاف
          الظروف الاقتصادية وهيكل
          القطاعات الرئيسية.
        </Paragraph>

        <Panel
          title="مقارنة مختارة لأداء مؤشرات الأسهم الدولية"
          icon={<Globe2 size={22} />}
          footnote={
            <>
              بيانات تقريبية حتى 30 ديسمبر
              وفق مراجعة{" "}
              <SourceLink id="reuters-markets">
                رويترز
              </SourceLink>.
            </>
          }
        >
          <DataTable
            headers={[
              "المؤشر",
              "السوق",
              "التغير",
            ]}
            rows={[
              [
                "STOXX Europe 600",
                "أوروبا",
                <ChangeValue
                  value={12}
                  approximate
                />,
              ],
              [
                "MSCI ACWI",
                "الأسهم العالمية",
                <ChangeValue
                  value={7}
                  approximate
                />,
              ],
              [
                "CSI 300",
                "الصين",
                <ChangeValue
                  value={-17}
                  approximate
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الأسهم الأوروبية
        </SubHeading>

        <Paragraph>
          سجل مؤشر ستوكس أوروبا 600
          مكاسب تقارب 12%، مستفيداً
          من أداء قطاعات من بينها
          الطاقة والخدمات المالية.
        </Paragraph>

        <Paragraph>
          وتوضح هذه النتيجة أن ارتفاع
          أسعار الفائدة لا يؤدي إلى
          التأثير نفسه في جميع القطاعات،
          إذ تختلف استجابة البنوك
          والشركات الصناعية وشركات
          التكنولوجيا لارتفاع تكاليف
          التمويل والعوائد.
        </Paragraph>

        <SubHeading>
          الأسهم اليابانية والكورية
        </SubHeading>

        <Paragraph>
          برزت اليابان ضمن أقوى
          أسواق الأسهم الرئيسية،
          بينما شهدت كوريا الجنوبية
          ارتفاعات كبيرة خلال النصف
          الأول من العام قبل تراجع
          جزء ملحوظ من تلك المكاسب.
        </Paragraph>

        <Paragraph>
          ويعكس هذا التفاوت أهمية
          قطاعات أشباه الموصلات
          والتكنولوجيا في تكوين عدد
          من مؤشرات الأسهم الآسيوية.
        </Paragraph>

        <SubHeading>
          الأسهم الصينية
        </SubHeading>

        <Paragraph>
          في المقابل، سجل مؤشر CSI 300
          الصيني خسائر تقارب 17%
          في الفترة التي يغطيها التقرير.
        </Paragraph>

        <Paragraph>
          وتبرز هذه النتيجة أهمية
          دراسة الاقتصادات والأسواق
          بصورة منفصلة، بدلاً من
          التعامل مع جميع أسواق
          الأسهم العالمية باعتبارها
          فئة تتحرك في اتجاه واحد.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gcc-stock-markets"
        eyebrow="الأسواق العربية والخليجية"
        title="أداء أسواق الأسهم الخليجية خلال 2026"
      >
        <Paragraph>
          تأثرت أسواق مجلس التعاون
          الخليجي بتغير أسعار الطاقة
          والسياسة النقدية والتطورات
          الإقليمية، إلا أن مستوى
          الأداء اختلف بين الأسواق
          بحسب هيكل الاقتصاد والقطاعات
          المكونة لكل مؤشر.
        </Paragraph>

        <Paragraph>
          وتوضح البيانات المتاحة حتى
          4 ديسمبر 2026 وجود تفاوت
          كبير بين مؤشرات سلطنة عمان
          ودبي من جهة، وبعض المؤشرات
          الخليجية التي ظلت تحت الضغط
          من جهة أخرى.
        </Paragraph>

        <GCCPerformanceTable />

        <SubHeading>
          ما الذي تكشفه أرقام التراجع خلال العام؟
        </SubHeading>

        <Paragraph>
          من الجوانب المهمة في دراسة
          أداء الأسواق الخليجية أن
          المكاسب منذ بداية العام
          لم تعن غياب التقلبات.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، سجل سوق
          دبي مكاسب قدرها 11.8%
          وفق تاريخ الرصد الموضح،
          رغم تعرضه لأقصى تراجع
          بلغ 21.9% خلال الفترة نفسها.
        </Paragraph>

        <Paragraph>
          وتوضح هذه المقارنة أن
          الأداء النهائي للمؤشر لا
          يكشف بمفرده حجم المخاطر
          التي تعرض لها المستثمر
          أثناء الاحتفاظ بالأصل.
        </Paragraph>

        <Note
          title="بيانات الأسواق الخليجية ليست إغلاقات سنوية"
          tone="amber"
        >
          يعتمد الجدول على تقرير مؤرخ
          في 4 ديسمبر 2026. ولهذا
          لا يمكن استخدامه لتحديد
          الترتيب النهائي للأسواق
          الخليجية في نهاية العام
          قبل استكمال البيانات السنوية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="crypto-markets"
        eyebrow="الأصول الرقمية"
        title="أداء البيتكوين والإيثيريوم والعملات الرقمية في 2026"
      >
        <Paragraph>
          واجهت العملات الرقمية
          عاماً صعباً، مع تراجع
          البيتكوين بصورة كبيرة مقارنة
          بمستوياته في بداية 2026.
        </Paragraph>

        <Paragraph>
          وتزامنت هذه التراجعات مع
          ارتفاع أسعار الفائدة وإعادة
          تقييم المخاطر المرتبطة
          بالسيولة والأصول الرقمية
          والتكنولوجيا المستخدمة
          في البنية التحتية لهذه الأسواق.
        </Paragraph>

        <Panel
          title="البيتكوين في 2026 بالأرقام"
          icon={<Bitcoin size={22} />}
          footnote={
            <>
              بيانات Coinbase الواردة في تقرير{" "}
              <SourceLink id="bitcoin">
                Bitcoin Magazine
              </SourceLink>{" "}
              في صباح 30 ديسمبر،
              وليست إغلاقاً سنوياً نهائياً.
            </>
          }
        >
          <DataTable
            headers={[
              "البيانات",
              "القيمة بالدولار",
            ]}
            rows={[
              [
                "سعر بداية العام",
                <span dir="ltr">
                  $87,497.95
                </span>,
              ],
              [
                "أعلى سعر مرصود خلال العام",
                <span
                  dir="ltr"
                  className="font-bold text-emerald-700"
                >
                  $97,963.62
                </span>,
              ],
              [
                "أدنى سعر مرصود خلال العام",
                <span
                  dir="ltr"
                  className="font-bold text-red-600"
                >
                  $40,787.96
                </span>,
              ],
              [
                "قراءة 30 ديسمبر",
                <span
                  dir="ltr"
                  className="font-black text-[#102747]"
                >
                  $48,576.34
                </span>,
              ],
              [
                "الأداء منذ بداية 2026",
                <ChangeValue
                  value={-44.5}
                />,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          أما الإيثيريوم، فقد كان
          يتداول قرب 1,600 دولار
          مع نهاية ديسمبر، وفق
          البيانات المتاحة من CoinGecko.
          ولا ندرج نسبة عائد سنوية
          له قبل توحيد سعر البداية
          والنهاية على أساس زمني
          ومرجعي ثابت.
        </Paragraph>

        <SubHeading>
          لماذا تختلف طريقة حساب أداء العملات الرقمية؟
        </SubHeading>

        <Paragraph>
          تعمل أسواق العملات الرقمية
          على مدار الساعة وطوال
          أيام الأسبوع، بخلاف معظم
          أسواق الأسهم والعقود الآجلة
          التي ترتبط بجلسات تداول
          ومواعيد تسوية محددة.
        </Paragraph>

        <Paragraph>
          كما تختلف الأسعار بصورة
          محدودة بين منصات التداول،
          ولذلك ينبغي تحديد المنصة
          والتوقيت والمنطقة الزمنية
          عند مقارنة أداء العملة
          بين بداية العام ونهايته.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="central-banks"
        eyebrow="السياسة النقدية العالمية"
        title="أسعار الفائدة وقرارات البنوك المركزية في 2026"
      >
        <Paragraph>
          شكلت عودة تشديد السياسة
          النقدية أحد أبرز التحولات
          التي أثرت في الأسواق
          خلال 2026، بعدما عادت
          مخاوف التضخم وتكاليف الطاقة
          إلى التأثير في قرارات
          البنوك المركزية.
        </Paragraph>

        <SubHeading>
          الاحتياطي الفيدرالي الأمريكي
        </SubHeading>

        <Paragraph>
          بدأ الاحتياطي الفيدرالي
          العام عند نطاق فائدة
          مستهدف يتراوح بين
          3.50% و3.75%.
        </Paragraph>

        <Paragraph>
          ووفق السجل الرسمي لأسعار
          الفائدة، رفع البنك النطاق
          مرتين خلال 2026، بواقع
          25 نقطة أساس في كل مرة،
          ليصل إلى 4.00%–4.25%
          في ديسمبر.
        </Paragraph>

        <FederalReserveRates />

        <SubHeading>
          البنك المركزي الأوروبي
        </SubHeading>

        <Paragraph>
          رفع البنك المركزي الأوروبي
          أسعار الفائدة الرئيسية
          في اجتماع 17 ديسمبر
          بمقدار 25 نقطة أساس،
          ليصل سعر تسهيلات الإيداع
          إلى 2.75% اعتباراً من
          23 ديسمبر 2026.
        </Paragraph>

        <Paragraph>
          وأوضح البنك أن استمرار
          صدمة أسعار الطاقة شكل
          أحد العوامل المؤثرة في
          توقعات التضخم وقرارات
          السياسة النقدية.
        </Paragraph>

        <CentralBanksTable />

        <Paragraph>
          وتشير توقعات خبراء المركزي
          الأوروبي المنشورة في ديسمبر
          إلى نمو اقتصاد منطقة اليورو
          بنسبة 1.1% في 2026،
          ومتوسط تضخم يبلغ 3.1%.
          وتمثل هذه الأرقام توقعات
          رسمية وليست نتائج سنوية
          نهائية بعد المراجعات.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة اجتماعات
          البنوك المركزية والبيانات
          الاقتصادية خلال العام
          الجديد باستخدام{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          في بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="bond-markets"
        eyebrow="أسواق الدخل الثابت"
        title="أداء السندات الأمريكية وعوائد الخزانة في 2026"
      >
        <Paragraph>
          شهدت عوائد السندات الأمريكية
          طويلة الأجل ارتفاعاً
          خلال 2026، مع تغير
          توقعات التضخم والسياسة
          النقدية والتمويل الحكومي.
        </Paragraph>

        <Paragraph>
          ووفق مراجعة رويترز،
          ارتفع عائد سندات الخزانة
          الأمريكية لأجل عشر سنوات
          بنحو 95 نقطة أساس
          ليقترب من مستوى 5%
          مع نهاية ديسمبر.
        </Paragraph>

        <Panel
          title="عائد سندات الخزانة الأمريكية لأجل 10 سنوات"
          icon={<Landmark size={22} />}
          footnote="القيم تقريبية وفق التقرير المنشور في 30 ديسمبر 2026."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                title: "بداية الفترة",
                value: "≈ 4.05%",
                color: "text-[#102747]",
              },
              {
                title: "آخر قراءة",
                value: "≈ 5.00%",
                color: "text-[#176ac8]",
              },
              {
                title: "التغير",
                value: "+95",
                color: "text-amber-700",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
              >
                <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className={`mt-3 whitespace-nowrap text-lg font-black sm:text-2xl ${item.color}`}
                >
                  {item.value}
                </div>

                {item.title === "التغير" && (
                  <div className="mt-1 text-[10px] text-slate-500">
                    نقطة أساس
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          هل ارتفاع عائد السندات يعني ارتفاع أسعارها؟
        </SubHeading>

        <Paragraph>
          لا، هناك علاقة عكسية بين
          سعر السند التقليدي ذي
          العائد الثابت وعائده السوقي.
        </Paragraph>

        <Paragraph>
          فعندما ترتفع العوائد
          المطلوبة على السندات
          الجديدة، تصبح بعض السندات
          القديمة ذات الكوبونات
          المنخفضة أقل جاذبية عند
          أسعارها السابقة، مما قد
          يؤدي إلى انخفاض أسعارها.
        </Paragraph>

        <Paragraph>
          ويختلف العائد الإجمالي
          الذي يحققه حامل السند
          عن مجرد تغير العائد
          السوقي، لأنه قد يشمل
          دخل الفوائد والتغير في
          القيمة السعرية للسند.
        </Paragraph>

        <Note
          title="العائد على السند ليس نسبة أداء سعرية"
          tone="blue"
        >
          لهذا السبب لم نضع ارتفاع
          عائد سندات الخزانة في
          الرسم البياني نفسه الذي
          يقارن نسب أداء الذهب
          والنفط والأسهم والبيتكوين.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="annual-timeline"
        eyebrow="أحداث العام"
        title="أبرز الأحداث الاقتصادية التي حركت الأسواق في 2026"
      >
        <Paragraph>
          لم يكن أداء الأسواق نتيجة
          عامل واحد طوال العام،
          بل شهد كل ربع تغيرات
          في طبيعة المحركات الاقتصادية
          وفي توقعات المستثمرين
          تجاه التضخم والنمو والطاقة.
        </Paragraph>

        <AnnualTimeline />

        <Paragraph>
          وكان الانتقال التدريجي
          من التركيز على ارتفاع
          أسعار السلع والطاقة إلى
          دراسة أثرها في التضخم
          والسياسة النقدية من
          أبرز التغيرات في المشهد
          الاقتصادي خلال العام.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="التحليل الاقتصادي"
        title="لماذا اختلف أداء الأصول المالية خلال 2026؟"
      >
        <Paragraph>
          أظهر أداء الأسواق في
          2026 أن الأصول المالية
          لا تستجيب للمتغيرات
          الاقتصادية بالطريقة نفسها.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          المفارقة الأولى: ارتفاع النفط والدولار معاً
        </SubHeading>

        <Paragraph>
          استفاد النفط من اضطرابات
          العرض، في حين دعمت
          توقعات الفائدة المرتفعة
          الدولار الأمريكي. وسمح
          اختلاف المحركات الأساسية
          بارتفاع الأصلين رغم
          العلاقة العكسية التاريخية
          خلال بعض الفترات.
        </Paragraph>

        <SubHeading>
          المفارقة الثانية: تراجع الذهب رغم عدم اليقين
        </SubHeading>

        <Paragraph>
          ظلت المخاطر الاقتصادية
          والجيوسياسية مؤثرة في الأسواق،
          لكنها لم تكن العامل الوحيد
          المحدد لحركة الذهب.
        </Paragraph>

        <Paragraph>
          وأصبحت تكلفة الفرصة البديلة
          وقوة الدولار وتغير المراكز
          الاستثمارية عوامل ذات أهمية
          في تفسير تراجع المعدن
          عن قممه السابقة.
        </Paragraph>

        <SubHeading>
          المفارقة الثالثة: صعود مؤشرات الأسهم رغم تراجع قطاعات مهمة
        </SubHeading>

        <Paragraph>
          لا يتطلب ارتفاع مؤشر
          الأسهم صعود جميع الشركات
          المكونة له، إذ يعتمد أداؤه
          على الأوزان المختلفة
          للشركات والقطاعات.
        </Paragraph>

        <Paragraph>
          وتبرز أهمية{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            التحليل الأساسي
          </ArticleLink>{" "}
          في فهم هذه الاختلافات،
          بدلاً من تفسير حركة
          جميع الأسواق باستخدام
          عامل اقتصادي واحد.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="market-lessons"
        eyebrow="الدروس الاقتصادية"
        title="أهم الدروس المستفادة من الأسواق المالية في 2026"
      >
        <SubHeading>
          1. العلاقات بين الأصول المالية قابلة للتغير
        </SubHeading>

        <Paragraph>
          الارتباطات التاريخية لا
          تعني أن الأصول ستتحرك
          بالطريقة نفسها في كل
          ظرف اقتصادي، وقد تتغير
          نتيجة تطورات العرض والطلب
          والسياسة النقدية.
        </Paragraph>

        <SubHeading>
          2. الأداء السنوي لا يكشف حجم المخاطر
        </SubHeading>

        <Paragraph>
          قد يسجل أصل مالي مكاسب
          سنوية بينما يتعرض لتراجعات
          حادة خلال الفترة، كما
          توضح بيانات بعض مؤشرات
          الأسهم الخليجية.
        </Paragraph>

        <SubHeading>
          3. الملاذ الآمن لا يعني غياب الخسائر
        </SubHeading>

        <Paragraph>
          يصف مفهوم الملاذ الآمن
          خصائص استثمارية قد تظهر
          في ظروف محددة، لكنه
          لا يضمن ارتفاع سعر الأصل
          خلال جميع الأزمات.
        </Paragraph>

        <SubHeading>
          4. ارتفاع السوق لا يعني ارتفاع جميع مكوناته
        </SubHeading>

        <Paragraph>
          تختلف نتائج المؤشرات
          بحسب طريقة احتساب الأوزان،
          وقد تخفي مكاسب المؤشر
          العام تفاوتاً كبيراً بين
          الشركات والقطاعات.
        </Paragraph>

        <SubHeading>
          5. التوقعات الاقتصادية ليست نتائج مضمونة
        </SubHeading>

        <Paragraph>
          أظهرت تغيرات الأسواق خلال
          2026 أن التوقعات قد
          تحتاج إلى مراجعة مستمرة
          عند صدور بيانات جديدة
          أو تغير الظروف الاقتصادية.
        </Paragraph>

        <Paragraph>
          ولهذا تظل دراسة التقلبات
          وفهم مبادئ{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          جزءاً مهماً من المعرفة
          المالية، بصرف النظر عن
          اتجاه السوق المتوقع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="outlook-2027"
        eyebrow="العام الجديد"
        title="ماذا تترقب الأسواق المالية في 2027؟"
      >
        <Paragraph>
          تدخل الأسواق المالية
          العام الجديد في ظل عدد
          من الملفات الاقتصادية
          المفتوحة، التي قد تؤثر
          في أداء العملات والسلع
          والمؤشرات والسندات خلال
          الأشهر المقبلة.
        </Paragraph>

        <Panel
          title="أهم الملفات الاقتصادية التي تترقبها الأسواق في 2027"
          icon={<Target size={22} />}
        >
          <DataTable
            headers={[
              "الملف الاقتصادي",
              "ما الذي تترقبه الأسواق؟",
            ]}
            rows={[
              [
                "السياسة النقدية",
                "مسار الفائدة الأمريكية والأوروبية ومدى استمرار التشديد.",
              ],
              [
                "التضخم العالمي",
                "قدرة الاقتصادات على احتواء ارتفاع الأسعار وتكاليف الطاقة.",
              ],
              [
                "أسواق النفط",
                "تطور الإمدادات العالمية والمخزونات والطلب وقرارات المنتجين.",
              ],
              [
                "الذهب والمعادن",
                "تغير العوائد الحقيقية والدولار وتدفقات الاستثمار.",
              ],
              [
                "الأسهم والتكنولوجيا",
                "ربحية الشركات واستدامة الإنفاق والاستثمار في الذكاء الاصطناعي.",
              ],
              [
                "أسواق السندات",
                "مسار العوائد طويلة الأجل وتكاليف الاقتراض.",
              ],
              [
                "العملات الرقمية",
                "التطورات التنظيمية والسيولة والثقة في البنية التحتية الرقمية.",
              ],
              [
                "المخاطر الجيوسياسية",
                "تأثير التطورات الدولية في الطاقة والتجارة والنشاط الاقتصادي.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ولا تمثل هذه الملفات
          توقعات مؤكدة لاتجاه الأسعار،
          وإنما مجموعة من المتغيرات
          التي قد تؤثر في السيناريوهات
          الاقتصادية المختلفة خلال
          العام الجديد.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="جودة البيانات والمصداقية"
        title="كيف تم احتساب أداء الأسواق المالية في هذا التقرير؟"
      >
        <Paragraph>
          يعتمد التقرير على بيانات
          الأسعار والمؤشرات المتاحة
          من المصادر المشار إليها
          في الجداول والمراجع، مع
          الفصل بين تغير الأسعار
          والعوائد الإجمالية والعوائد
          السوقية للسندات.
        </Paragraph>

        <Panel
          title="معادلة احتساب التغير السعري"
          icon={<Percent size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
            <div className="text-[13px] font-black leading-8 text-[#102747] sm:text-lg">
              التغير السعري (%) =
            </div>

            <div
              dir="ltr"
              className="mx-auto my-4 flex max-w-2xl items-center justify-center gap-2.5 text-[13px] font-bold sm:text-lg"
            >
              <div className="flex flex-col text-[#102747]">
                <div
                  dir="rtl"
                  className="border-b-2 border-[#102747] px-2 pb-2"
                >
                  سعر نهاية الفترة − سعر البداية
                </div>

                <div
                  dir="rtl"
                  className="pt-2"
                >
                  سعر بداية الفترة
                </div>
              </div>

              <div className="shrink-0">
                × 100
              </div>
            </div>
          </div>
        </Panel>

        <SubHeading>
          ضوابط المقارنة المستخدمة
        </SubHeading>

        <Panel
          title="الفرق بين مقاييس الأداء الواردة في التقرير"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "المقياس",
              "طريقة تفسيره",
            ]}
            rows={[
              [
                "الأداء السعري",
                "نسبة تغير سعر الأصل أو مستوى المؤشر خلال الفترة.",
              ],
              [
                "العائد الإجمالي",
                "العائد الذي قد يشمل توزيعات الأرباح أو دخل الاستثمار إلى جانب تغير الأسعار.",
              ],
              [
                "أقصى تراجع",
                "أكبر انخفاض من قمة إلى قاع لاحق خلال فترة الرصد.",
              ],
              [
                "عائد السندات",
                "العائد السوقي للسند وليس نسبة ارتفاع سعره أو انخفاضه.",
              ],
              [
                "أسعار العقود الآجلة",
                "الأسعار المرتبطة بعقود تسليم محددة وقد تتأثر بانتقال العقود.",
              ],
              [
                "الأرقام التقريبية",
                "قراءات مدورة حسب البيانات المرجعية وتوقيت نشرها.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتختلف الإغلاقات المرجعية
          بين الأسواق المالية بسبب
          اختلاف توقيت الجلسات وأنظمة
          التسوية ومواعيد نشر البيانات،
          ولهذا تم توضيح التواريخ
          الخاصة بكل مجموعة من الأرقام.
        </Paragraph>

        <Paragraph>
          وقد يؤدي احتساب نتائج
          الاستثمار بعملة محلية
          مختلفة عن عملة تسعير
          الأصل إلى تغير العائد،
          نتيجة أثر أسعار الصرف
          وتكاليف تحويل العملات.
        </Paragraph>

        <Note
          title="حدود المقارنة"
          tone="blue"
        >
          لا يمثل ترتيب الأصول
          الوارد في التقرير مقارنة
          للعوائد المعدلة بحسب
          المخاطر، ولا يأخذ في
          الاعتبار جميع تكاليف
          الاستثمار أو الضرائب أو
          توزيعات الأرباح. كما
          لا تمثل البيانات المتاحة
          قبل اكتمال جلسات العام
          إغلاقات سنوية نهائية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة حول أداء الأسواق"
        title="الأسئلة الشائعة حول الأسواق المالية في 2026"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <SourcesPanel />

        <Panel
          title="خلاصة الأسواق المالية في 2026"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-6 sm:text-[15px]">
            <p className="!m-0">
              شهدت الأسواق المالية
              العالمية في 2026 تفاوتاً
              كبيراً في أداء الأصول،
              بعدما أصبحت أسعار الطاقة
              وتغيرات السياسة النقدية
              وتقلبات التكنولوجيا من
              أبرز العوامل المؤثرة
              في حركة الأسواق.
            </p>

            <p className="!m-0">
              وجاء النفط والدولار ضمن
              أبرز الرابحين في المجموعة
              التي يغطيها التقرير،
              بينما سجلت المعادن النفيسة
              والعملات الرقمية خسائر
              ملحوظة وفق البيانات
              المتاحة قبيل الإغلاق
              السنوي.
            </p>

            <p className="!m-0">
              كما احتفظت مؤشرات رئيسية
              للأسهم الأمريكية والأوروبية
              بمكاسب، رغم اختلاف أداء
              الشركات والقطاعات وارتفاع
              التقلبات خلال أجزاء من
              العام.
            </p>

            <p className="!m-0">
              ومع بداية 2027، تظل
              مسارات الفائدة والتضخم
              وأسعار الطاقة والنمو
              الاقتصادي من أهم المتغيرات
              التي تستحق المتابعة
              لفهم تطورات الأسواق
              المالية خلال العام الجديد.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن البيانات ومخاطر الاستثمار"
          tone="amber"
        >
          يقدم بروكر العرب هذا التقرير
          لأغراض معلوماتية وتعليمية،
          ولا يمثل توصية استثمارية
          شخصية أو دعوة لشراء أو بيع
          أي أصل مالي.

          تعتمد الأرقام على البيانات
          المتاحة حتى التواريخ المحددة
          في التقرير، وقد تخضع للتحديث
          أو المراجعة.

          لا يضمن الأداء التاريخي
          تحقيق نتائج مستقبلية مماثلة،
          وينطوي تداول الأدوات المالية،
          خصوصاً المنتجات ذات الرافعة
          المالية، على مخاطر قد تؤدي
          إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}