import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartCandlestick,
  Monitor,
  Clock3,
  Globe2,
  Calculator,
  CircleDollarSign,
  Wallet,
  Landmark,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  Info,
  ExternalLink,
  Cpu,
  ShieldCheck,
  Percent,
  CalendarDays,
  ClipboardCheck,
  Coins,
  Activity,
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
   NASDAQ 100 TRADING GUIDE
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "nasdaq-100-trading-guide";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/nasdaq-100-trading-guide.webp";

const ARTICLE = {
  title: "تداول مؤشر ناسداك – الطرق والتكاليف",

  seoTitle: "تداول مؤشر ناسداك 100 – الطرق والتكاليف",

  shortTitle: "تداول مؤشر ناسداك",

  description:
    "تعرف على كيفية تداول مؤشر ناسداك 100 عبر شركات الفوركس، ورموزه NAS100 وUS100 وUSTEC، وساعات التداول وقيمة النقطة واللوت والسبريد وتكاليف التداول.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "تداول مؤشر ناسداك 100 عبر منصات الفوركس ورموز NAS100 وUS100 وUSTEC وحساب تكاليف التداول",

  heroCaption:
    "يمثل ناسداك 100 أحد أبرز مؤشرات الأسهم العالمية، وتوفر شركات التداول عقوداً مرتبطة بأدائه وفق مواصفات وأسعار مختلفة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  usMarketHours:
    "/articles/us-stock-market-hours",

  newYorkSession:
    "/articles/new-york-forex-session",

  marketHours:
    "/tools/market-hours",

  spread:
    "/learn-trading/spread",

  spreadTypes:
    "/articles/fixed-vs-variable-spread",

  swapFees:
    "/articles/forex-swap-fees-calculation",

  leverage:
    "/articles/high-leverage-trading-risks",

  balanceMargin:
    "/articles/forex-balance-vs-free-margin",

  usdForecast:
    "/articles/us-dollar-forecast-2027",

  jobsReport:
    "/articles/us-jobs-report-impact-on-gold",

  treasuryYields:
    "/articles/us-treasury-yields-impact-on-gold",

  economicCalendar:
    "/tools/economic-calendar",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  compare:
    "/compare",

  licenses:
    "/licenses",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  nasdaq: {
    title: "Nasdaq – Nasdaq-100 Index",
    url:
      "https://indexes.nasdaq.com/Index/Overview/NDX",
  },

  composite: {
    title: "Nasdaq – Composite vs Nasdaq-100",
    url:
      "https://www.nasdaq.com/newsroom/nasdaq-composite-vs-nasdaq-100-what-investors-should-know",
  },

  tradingHours: {
    title: "Nasdaq – Official Trading Hours",
    url:
      "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule",
  },

  futures: {
    title: "CME Group – E-mini Nasdaq-100",
    url:
      "https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100",
  },

  microFutures: {
    title: "CME Group – Micro E-mini Nasdaq-100",
    url:
      "https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100/specs",
  },

  etf: {
    title: "Invesco – QQQ ETF",
    url:
      "https://www.invesco.com/qqq-etf/en/about.html",
  },

  metatrader: {
    title: "MetaTrader 5 – Symbol Specifications",
    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },

  exness: {
    title: "Exness – Indices Specifications",
    url:
      "https://get.exness.help/hc/en-us/articles/17854383867548-Indices",
  },

  xs: {
    title: "XS – Indices Contract Specifications",
    url:
      "https://www.xs.com/en/markets/indices/",
  },

  equiti: {
    title: "Equiti – Index CFDs",
    url:
      "https://www.equiti.com/jo-en/products/indices/",
  },

  ultima: {
    title: "Ultima Markets – Indices",
    url:
      "https://www.ultimamarkets.com/indices/",
  },

  tickmill: {
    title: "Tickmill – USTEC",
    url:
      "https://www.tickmill.com/eu/instruments/ustec/",
  },

  icmarkets: {
    title: "IC Markets – Indices Specifications",
    url:
      "https://cdn.icmarkets.com/uploads/FSA/Indices-Product-Specification-Sheet-FSA.pdf",
  },

  pepperstone: {
    title: "Pepperstone – Trading Hours and Symbols",
    url:
      "https://pepperstone.com/en-gb/about-us/trading-hours",
  },
};

const sources = Object.values(RESEARCH);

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

  tags: [
    "مؤشر ناسداك",
    "ناسداك 100",
    "تداول المؤشرات",
    "عقود الفروقات",
    "NAS100",
    "US100",
    "USTEC",
    "الأسواق الأمريكية",
  ],

  keywords: [
    "تداول مؤشر ناسداك",
    "كيفية تداول ناسداك",
    "تداول ناسداك 100",
    "رمز مؤشر ناسداك في التداول",
    "رمز الناسداك في MT4",
    "رمز الناسداك في MT5",
    "رمز الناسداك في اكسنس",
    "رمز ناسداك في شركات الفوركس",
    "الفرق بين US100 وNAS100",
    "الفرق بين USTEC وNAS100",
    "الفرق بين USTEC وUSTEC_x100",
    "قيمة نقطة الناسداك",
    "حساب اللوت في الناسداك",
    "حساب أرباح ناسداك",
    "تكاليف تداول ناسداك",
    "سبريد الناسداك",
    "ساعات تداول الناسداك",
    "مواعيد ناسداك بتوقيت السعودية",
    "تداول مؤشر ناسداك في السعودية",
    "Nasdaq 100 Trading",
    "NAS100 Trading",
    "USTEC Trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Nasdaq-100 Index",
      url:
        "https://indexes.nasdaq.com/Index/Overview/NDX",
    },
    {
      "@type": "Thing",
      name: "Nasdaq Composite Index",
    },
    {
      "@type": "Thing",
      name: "Index CFDs",
    },
    {
      "@type": "Thing",
      name: "Equity Index Futures",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "USTEC",
    },
    {
      "@type": "Thing",
      name: "NAS100",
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
    id: "what-is-nasdaq",
    label: "ما هو مؤشر ناسداك 100؟",
  },
  {
    id: "nasdaq-index-differences",
    label: "الفرق بين ناسداك 100 وناسداك المركب",
  },
  {
    id: "nasdaq-trading-symbols",
    label: "رمز ناسداك في منصات التداول",
  },
  {
    id: "nasdaq-trading-methods",
    label: "طرق تداول مؤشر ناسداك",
  },
  {
    id: "how-to-trade-nasdaq",
    label: "كيفية تداول ناسداك على MT4 وMT5",
  },
  {
    id: "nasdaq-trading-hours",
    label: "ساعات تداول مؤشر ناسداك",
  },
  {
    id: "nasdaq-point-value",
    label: "كيفية حساب قيمة النقطة واللوت",
  },
  {
    id: "nasdaq-trading-costs",
    label: "تكاليف تداول مؤشر ناسداك",
  },
  {
    id: "nasdaq-price-factors",
    label: "العوامل المؤثرة على أسعار ناسداك",
  },
  {
    id: "nasdaq-trading-brokers",
    label: "شركات توفر تداول مؤشر ناسداك",
  },
  {
    id: "nasdaq-trading-risks",
    label: "مخاطر تداول مؤشر ناسداك",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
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
      className="inline-flex items-center justify-center gap-1 text-[10px] font-bold !text-[#176ac8] !no-underline transition hover:underline sm:text-[12px]"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />

    </a>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`علم ${name}`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[19px] !w-[28px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

/* =========================================================
   NASDAQ QUICK OVERVIEW
========================================================= */

function NasdaqOverview() {
  const items = [
    {
      title: "المؤشر المرجعي",
      value: "NDX",
      description: "رمز مؤشر ناسداك 100 الرسمي.",
      icon: <BarChart3 size={23} />,
    },
    {
      title: "عدد الشركات",
      value: "100",
      description: "من أكبر الشركات غير المالية.",
      icon: <Landmark size={23} />,
    },
    {
      title: "العملة",
      value: "USD",
      description: "الدولار الأمريكي.",
      icon: <CircleDollarSign size={23} />,
    },
    {
      title: "طريقة التداول الشائعة",
      value: "CFDs",
      description: "عقود مرتبطة بأداء المؤشر.",
      icon: <ChartCandlestick size={23} />,
    },
  ];

  return (
    <Panel
      title="مؤشر ناسداك 100 في لمحة"
      icon={<Activity size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-[13px]">
                {item.title}
              </div>

            </div>

            <div
              dir="ltr"
              className="mt-2 text-center text-[22px] font-black text-[#176ac8] sm:text-[30px]"
            >
              {item.value}
            </div>

            <div className="mt-1 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ COMPANY EXAMPLES
========================================================= */

const nasdaqCompanies = [
  {
    name: "NVIDIA",
    symbol: "NVDA",
    sector: "أشباه الموصلات",
    color: "#76b900",
  },
  {
    name: "Apple",
    symbol: "AAPL",
    sector: "الأجهزة والخدمات",
    color: "#111827",
  },
  {
    name: "Microsoft",
    symbol: "MSFT",
    sector: "البرمجيات والسحابة",
    color: "#0078d4",
  },
  {
    name: "Amazon",
    symbol: "AMZN",
    sector: "التجارة والحوسبة السحابية",
    color: "#d97706",
  },
  {
    name: "Alphabet",
    symbol: "GOOGL",
    sector: "البحث والإعلانات",
    color: "#4285f4",
  },
  {
    name: "Meta",
    symbol: "META",
    sector: "الخدمات الرقمية",
    color: "#0866ff",
  },
];

function NasdaqCompanies() {
  return (
    <Panel
      title="أمثلة على الشركات المعروفة ضمن ناسداك 100"
      icon={<Cpu size={22} />}
    >

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">

        {nasdaqCompanies.map((company) => (

          <div
            key={company.symbol}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="flex min-h-[35px] items-center justify-center text-[13px] font-black sm:min-h-[42px] sm:text-[18px]"
              style={{
                color: company.color,
              }}
            >
              {company.name}
            </div>

            <div
              dir="ltr"
              className="mt-1 rounded-md bg-[#f0f5fa] px-1 py-1.5 text-[10px] font-black text-[#102747] sm:text-[13px]"
            >
              {company.symbol}
            </div>

            <div className="mt-2 text-[9px] leading-4 text-slate-500 sm:text-[11px] sm:leading-5">
              {company.sector}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        <span>
          القائمة للتوضيح وليست ترتيباً لأكبر مكونات
          المؤشر أو أوزانها الحالية.
        </span>

        <SourceLink href={RESEARCH.nasdaq.url}>
          المؤشر الرسمي
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ INDEX COMPARISON
========================================================= */

function NasdaqIndexComparison() {
  return (
    <Panel
      title="مقارنة ناسداك 100 وناسداك المركب"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:p-5">

          <div className="flex items-center gap-2">

            <BarChart3
              size={21}
              className="shrink-0 text-[#176ac8]"
            />

            <div
              dir="ltr"
              className="text-[13px] font-black text-[#176ac8] sm:text-[20px]"
            >
              Nasdaq-100
            </div>

          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-white py-2 text-center text-[22px] font-black text-[#102747] sm:text-[30px]"
          >
            NDX
          </div>

          <div className="mt-3 text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
            100 شركة غير مالية
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">

            يتابع أداء مجموعة من أكبر الشركات
            غير المالية المدرجة في ناسداك.

            وهو المؤشر الذي تستند إليه غالبية
            أدوات NAS100 وUS100 المعروفة.

          </div>

        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">

          <div className="flex items-center gap-2">

            <Layers3
              size={21}
              className="shrink-0 text-slate-600"
            />

            <div
              dir="ltr"
              className="text-[13px] font-black text-[#102747] sm:text-[20px]"
            >
              Nasdaq Composite
            </div>

          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-[#f0f5fa] py-2 text-center text-[22px] font-black text-[#102747] sm:text-[30px]"
          >
            COMP
          </div>

          <div className="mt-3 text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
            آلاف الأوراق المالية
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">

            مؤشر أوسع يشمل الأوراق المالية
            المؤهلة المدرجة في بورصة ناسداك
            عبر قطاعات وأحجام شركات مختلفة.

          </div>

        </div>

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.composite.url}>
          المقارنة الرسمية من ناسداك
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER DATA
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerSymbols = [
  {
    slug: "exness",
    name: "Exness",
    symbol: "USTEC",
    source: RESEARCH.exness.url,
  },
  {
    slug: "xs",
    name: "XS",
    symbol: "US100",
    source: RESEARCH.xs.url,
  },
  {
    slug: "equiti",
    name: "Equiti",
    symbol: "UT100 Roll",
    source: RESEARCH.equiti.url,
  },
  {
    slug: "ultima-markets",
    name: "Ultima Markets",
    symbol: "NAS100",
    source: RESEARCH.ultima.url,
  },
  {
    slug: "tickmill",
    name: "Tickmill",
    symbol: "USTEC",
    source: RESEARCH.tickmill.url,
  },
  {
    slug: "icmarkets",
    name: "IC Markets",
    symbol: "USTEC",
    source: RESEARCH.icmarkets.url,
  },
  {
    slug: "pepperstone",
    name: "Pepperstone",
    symbol: "NAS100",
    source: RESEARCH.pepperstone.url,
  },
];

const BROKER_SLUGS =
  brokerSymbols.map((item) => item.slug);

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Nasdaq trading brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as ArticleBroker[];

  } catch (error) {
    console.error(
      "Nasdaq broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;

  } catch {
    return null;
  }
}

function getFeaturedBrokers(
  brokers: ArticleBroker[]
) {
  const featured: ArticleBroker[] = [];

  const findBroker = (slug: string) =>
    brokers.find(
      (broker) => broker.slug === slug
    );

  for (const slug of ["exness", "equiti"]) {
    const broker = findBroker(slug);

    if (broker) {
      featured.push(broker);
    }
  }

  const ultima = findBroker("ultima-markets");
  const xs = findBroker("xs");

  if (
    ultima &&
    getSafeAccountUrl(ultima.real_account_url)
  ) {
    featured.push(ultima);

  } else if (xs) {
    featured.push(xs);

  } else if (ultima) {
    featured.push(ultima);
  }

  return featured;
}

/* =========================================================
   BROKER SYMBOL TABLE
========================================================= */

function BrokerSymbolsTable({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  return (
    <Panel
      title="رمز مؤشر ناسداك لدى شركات التداول"
      icon={<Monitor size={22} />}
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="rtl"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[40%] px-2 py-3 text-right text-[10px] font-black sm:px-5 sm:text-[13px]">
                شركة التداول
              </th>

              <th className="w-[32%] px-1 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                رمز ناسداك
              </th>

              <th className="w-[28%] px-1 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                مواصفات العقد
              </th>

            </tr>

          </thead>

          <tbody>

            {brokerSymbols.map((item, index) => {

              const broker =
                brokers.find(
                  (entry) =>
                    entry.slug === item.slug
                );

              return (

                <tr
                  key={item.slug}
                  className={`border-t border-slate-100 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f7f9fc]"
                  }`}
                >

                  <td className="px-2 py-2 sm:px-5 sm:py-2.5">

                    <Link
                      href={`/brokers/${item.slug}`}
                      className="flex min-w-0 items-center gap-2 !no-underline sm:gap-4"
                      aria-label={`تقييم شركة ${item.name}`}
                    >

                      {broker?.logo && (

                        <div className="flex h-[34px] w-[79px] shrink-0 items-center justify-center overflow-hidden sm:h-[43px] sm:w-[115px]">

                          <img
                            src={broker.logo}
                            alt={`شعار ${item.name}`}
                            loading="lazy"
                            className="!m-0 !h-full !w-full !max-w-full !rounded-none object-contain"
                            style={{
  transform:
    broker.slug === "exness"
      ? "scale(0.95)"
      : ["ultimamarkets", "ultima-markets"].includes(broker.slug)
        ? "scale(0.8)"
        : "scale(1.15)",
  transformOrigin: "center",
}}
                          />

                        </div>

                      )}

                      <span
                        dir="ltr"
                        className={`text-[10px] font-black leading-5 text-[#102747] sm:text-[13px] ${
                          broker?.logo
                            ? "hidden sm:block"
                            : ""
                        }`}
                      >
                        {item.name}
                      </span>

                    </Link>

                  </td>

                  <td className="px-1 py-2 text-center sm:px-4">

                    <span
                      dir="ltr"
                      className="inline-flex min-w-[65px] items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] px-1.5 py-1.5 text-[11px] font-black text-[#176ac8] sm:min-w-[110px] sm:px-3 sm:text-[15px]"
                    >
                      {item.symbol}
                    </span>

                  </td>

                  <td className="px-1 py-2 text-center sm:px-4">

                    <SourceLink href={item.source}>
                      رسمي
                    </SourceLink>

                  </td>

                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        تم التحقق من الرموز وفق وثائق شركات
        التداول المتاحة بتاريخ إعداد المقالة.
        قد تختلف أسماء الأدوات والملحقات المضافة
        إلى الرموز بحسب المنصة والحساب والكيان
        القانوني. راجع المواصفات الحالية داخل
        منصة التداول.

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ TRADING METHODS
========================================================= */

const tradingMethods = [
  {
    title: "عقود الفروقات",

    symbol: "CFDs",

    description:
      "عقود مرتبطة بأداء المؤشر، تتيح التعرض لارتفاعه أو انخفاضه دون امتلاك الأسهم المكونة له.",

    cost:
      "السبريد والعمولات والتمويل المحتمل.",

    icon: <ChartCandlestick size={24} />,

    color:
      "border-blue-200 bg-blue-50 text-[#176ac8]",
  },
  {
    title: "العقود الآجلة",

    symbol: "Futures",

    description:
      "عقود معيارية مدرجة في البورصة، لها مواصفات وقيم نقاط وتواريخ انتهاء محددة.",

    cost:
      "العمولات ورسوم البورصة وفروق الأسعار.",

    icon: <CalendarDays size={24} />,

    color:
      "border-amber-200 bg-amber-50 text-amber-700",
  },
  {
    title: "صناديق المؤشرات",

    symbol: "ETFs",

    description:
      "صناديق متداولة تتبع أداء المؤشر، ويمكن شراء وحداتها عبر حسابات الوساطة المناسبة.",

    cost:
      "مصاريف الصندوق وتكاليف تنفيذ الصفقات.",

    icon: <Layers3 size={24} />,

    color:
      "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
];

function TradingMethods() {
  return (
    <Panel
      title="الطرق الرئيسية للتعرض لأداء ناسداك 100"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {tradingMethods.map((method) => (

          <div
            key={method.symbol}
            className={`flex flex-col rounded-xl border p-3 sm:p-4 ${method.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {method.icon}
              </div>

              <div>

                <div className="text-[13px] font-black sm:text-[16px]">
                  {method.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[10px] font-bold sm:text-[12px]"
                >
                  {method.symbol}
                </div>

              </div>

            </div>

            <div className="mt-2 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {method.description}
            </div>

            <div className="mt-3 rounded-lg bg-white p-2 text-[10px] font-bold leading-5 text-slate-700 sm:text-[11px]">
              {method.cost}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function FuturesComparison() {
  const items = [
    {
      title: "E-mini Nasdaq-100",
      symbol: "NQ",
      pointValue: "$20",
      tickValue: "$5.00",
      source: RESEARCH.futures.url,
    },
    {
      title: "Micro E-mini Nasdaq-100",
      symbol: "MNQ",
      pointValue: "$2",
      tickValue: "$0.50",
      source: RESEARCH.microFutures.url,
    },
  ];

  return (
    <Panel
      title="مواصفات عقود ناسداك الآجلة في CME"
      icon={<Landmark size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {items.map((item) => (

          <div
            key={item.symbol}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-5"
          >

            <div
              dir="ltr"
              className="flex min-h-[34px] items-center justify-center text-[10px] font-black text-[#102747] sm:text-[15px]"
            >
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg bg-blue-50 p-2 text-[23px] font-black text-[#176ac8] sm:text-[30px]"
            >
              {item.symbol}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">

              <div className="rounded-lg bg-[#f5f8fc] p-1.5 sm:p-3">

                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  قيمة النقطة
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#102747] sm:text-[24px]"
                >
                  {item.pointValue}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-1.5 sm:p-3">

                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  قيمة 0.25 نقطة
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#102747] sm:text-[24px]"
                >
                  {item.tickValue}
                </div>

              </div>

            </div>

            <div className="mt-3">

              <SourceLink href={item.source}>
                مواصفات CME
              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        هذه قيم العقود الآجلة المدرجة في CME،
        وليست قيم اللوت المستخدمة بالضرورة
        لدى شركات تداول عقود الفروقات.

      </div>

    </Panel>
  );
}

/* =========================================================
   METATRADER TRADING STEPS
========================================================= */

function MetaTraderSteps() {
  const steps = [
    {
      title: "عرض الأدوات المالية",

      english: "Market Watch",

      description:
        "فتح نافذة مراقبة السوق في منصة التداول.",
    },
    {
      title: "البحث عن الرمز",

      english: "Symbols",

      description:
        "البحث عن NAS100 أو USTEC أو رمز الوسيط المعتمد.",
    },
    {
      title: "مواصفات العقد",

      english: "Specification",

      description:
        "مراجعة حجم العقد والهامش وحجم التداول ورسوم الاحتفاظ.",
    },
    {
      title: "نافذة الأوامر",

      english: "New Order",

      description:
        "عرض سعر الشراء والبيع وحجم الصفقة قبل تنفيذ أي أمر.",
    },
  ];

  return (
    <Panel
      title="العثور على مؤشر ناسداك في منصة ميتاتريدر"
      icon={<Monitor size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {steps.map((step, index) => (

          <div
            key={step.english}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[12px] font-black text-white sm:h-9 sm:w-9">
                {index + 1}
              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-md bg-[#edf4fc] px-1.5 py-1.5 text-center text-[10px] font-black text-[#176ac8] sm:text-[12px]"
            >
              {step.english}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.metatrader.url}>
          دليل المنصة الرسمي
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   BUY AND SELL EXAMPLES
========================================================= */

function TradeDirectionCards() {
  return (
    <Panel
      title="آلية صفقات الشراء والبيع على ناسداك"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <TrendingUp
              size={25}
              className="shrink-0 text-emerald-700"
            />

            <div>

              <div className="text-[14px] font-black text-emerald-800 sm:text-[18px]">
                صفقة شراء
              </div>

              <div className="text-[10px] font-bold text-emerald-700 sm:text-[12px]">
                Buy / Long
              </div>

            </div>

          </div>

          <div className="mt-3 space-y-2 text-[10px] leading-5 text-slate-700 sm:text-[12px]">

            <div className="rounded-lg bg-white p-2">
              ارتفاع السعر قد ينتج عنه ربح.
            </div>

            <div className="rounded-lg bg-white p-2">
              انخفاض السعر قد ينتج عنه خسارة.
            </div>

          </div>

        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <TrendingDown
              size={25}
              className="shrink-0 text-rose-700"
            />

            <div>

              <div className="text-[14px] font-black text-rose-800 sm:text-[18px]">
                صفقة بيع
              </div>

              <div className="text-[10px] font-bold text-rose-700 sm:text-[12px]">
                Sell / Short
              </div>

            </div>

          </div>

          <div className="mt-3 space-y-2 text-[10px] leading-5 text-slate-700 sm:text-[12px]">

            <div className="rounded-lg bg-white p-2">
              انخفاض السعر قد ينتج عنه ربح.
            </div>

            <div className="rounded-lg bg-white p-2">
              ارتفاع السعر قد ينتج عنه خسارة.
            </div>

          </div>

        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        النتائج قبل خصم تكاليف التداول، وتتأثر
        بفروق الأسعار والتنفيذ والعمولات إن وجدت.

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ TRADING HOURS
========================================================= */

const countryHours = [
  {
    name: "السعودية",
    country: "sa",
    summer: ["16:30", "23:00"],
    winter: ["17:30", "00:00*"],
  },
  {
    name: "الإمارات",
    country: "ae",
    summer: ["17:30", "00:00*"],
    winter: ["18:30", "01:00*"],
  },
  {
    name: "الكويت",
    country: "kw",
    summer: ["16:30", "23:00"],
    winter: ["17:30", "00:00*"],
  },
  {
    name: "قطر",
    country: "qa",
    summer: ["16:30", "23:00"],
    winter: ["17:30", "00:00*"],
  },
  {
    name: "البحرين",
    country: "bh",
    summer: ["16:30", "23:00"],
    winter: ["17:30", "00:00*"],
  },
  {
    name: "سلطنة عمان",
    country: "om",
    summer: ["17:30", "00:00*"],
    winter: ["18:30", "01:00*"],
  },
];

function TimeRange({
  times,
  season,
}: {
  times: string[];
  season: "summer" | "winter";
}) {
  const color =
    season === "summer"
      ? "bg-amber-50 text-amber-800"
      : "bg-blue-50 text-[#176ac8]";

  return (
    <div
      dir="rtl"
      className={`flex items-center justify-center rounded-md px-1 py-1.5 sm:px-3 sm:py-2 ${color}`}
    >

      <div className="min-w-0 flex-1 text-center">

        <div className="text-[8px] font-medium opacity-75 sm:text-[11px]">
          الافتتاح
        </div>

        <bdi
          dir="ltr"
          className="text-[10px] font-black tabular-nums sm:text-[15px]"
        >
          {times[0]}
        </bdi>

      </div>

      <div className="h-6 w-px shrink-0 bg-current opacity-15" />

      <div className="min-w-0 flex-1 text-center">

        <div className="text-[8px] font-medium opacity-75 sm:text-[11px]">
          الإغلاق
        </div>

        <bdi
          dir="ltr"
          className="text-[10px] font-black tabular-nums sm:text-[15px]"
        >
          {times[1]}
        </bdi>

      </div>

    </div>
  );
}

function NasdaqHours() {
  return (
    <Panel
      title="ساعات الجلسة الرئيسية لناسداك"
      icon={<Clock3 size={22} />}
    >

      <div className="mb-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4">

        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-2">

            <CountryFlag
              country="us"
              name="الولايات المتحدة"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              توقيت نيويورك
            </div>

          </div>

          <span className="text-[10px] text-slate-500 sm:text-[12px]">
            الجلسة الاعتيادية
          </span>

        </div>

        <div
          dir="rtl"
          className="mt-3 grid grid-cols-2 gap-2 sm:gap-3"
        >

          <div className="rounded-lg bg-emerald-50 p-2.5 text-center text-emerald-700">

            <div className="text-[11px] font-bold">
              الافتتاح
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[23px] font-black tabular-nums sm:text-[30px]"
            >
              09:30
            </div>

          </div>

          <div className="rounded-lg bg-blue-50 p-2.5 text-center text-[#176ac8]">

            <div className="text-[11px] font-bold">
              الإغلاق
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[23px] font-black tabular-nums sm:text-[30px]"
            >
              16:00
            </div>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="rtl"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[28%] px-2 py-3 text-right text-[10px] font-black sm:px-5 sm:text-[13px]">
                الدولة
              </th>

              <th className="w-[36%] px-1 py-3 text-center text-[10px] font-black text-amber-800 sm:px-4 sm:text-[13px]">
                صيف نيويورك
              </th>

              <th className="w-[36%] px-1 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                شتاء نيويورك
              </th>

            </tr>

          </thead>

          <tbody>

            {countryHours.map((item, index) => (

              <tr
                key={item.country}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fc]"
                }`}
              >

                <td className="px-1.5 py-2 sm:px-5 sm:py-3">

                  <div className="flex items-center gap-1 sm:gap-2">

                    <CountryFlag
                      country={item.country}
                      name={item.name}
                    />

                    <span className="text-[9px] font-black leading-4 text-[#102747] sm:text-[13px]">
                      {item.name}
                    </span>

                  </div>

                </td>

                <td className="px-1 py-2 sm:px-3">

                  <TimeRange
                    times={item.summer}
                    season="summer"
                  />

                </td>

                <td className="px-1 py-2 sm:px-3">

                  <TimeRange
                    times={item.winter}
                    season="winter"
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">

        <span className="text-[10px] leading-5 text-slate-500 sm:text-[11px]">

          (*) الإغلاق عند منتصف الليل أو بعده
          يقع في اليوم المحلي التالي. المواعيد
          للجلسة الرئيسية دون التداول الممتد
          أو عطلات البورصة.

        </span>

        <SourceLink href={RESEARCH.tradingHours.url}>
          ساعات ناسداك الرسمية
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   POSITION POINT VALUE
========================================================= */

function PointValueFormula() {
  return (
    <Panel
      title="معادلة حساب قيمة النقطة في عقود المؤشرات"
      icon={<Calculator size={22} />}
    >

      <div className="rounded-xl border border-blue-100 bg-white p-3 sm:p-5">

        <div className="text-center text-[11px] font-bold text-slate-500 sm:text-[13px]">
          عند استخدام عقد يحدد قيمة الحركة بمضاعف ثابت
        </div>

        <div
          dir="rtl"
          className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >

          <span className="rounded-lg bg-[#176ac8] px-3 py-2 text-[12px] font-black text-white sm:text-[17px]">
            قيمة نقطة المؤشر
          </span>

          <span className="text-[18px] font-black text-slate-500">
            =
          </span>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-[12px] font-black text-[#102747] sm:text-[17px]">
            حجم اللوت
          </span>

          <span className="text-[18px] font-black text-slate-500">
            ×
          </span>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-[12px] font-black text-[#102747] sm:text-[17px]">
            مضاعف العقد
          </span>

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-[#dce6ef] bg-white p-3">

        <div className="text-center text-[11px] font-black text-[#102747] sm:text-[13px]">
          الربح أو الخسارة الإجمالية قبل الرسوم
        </div>

        <div
          dir="rtl"
          className="mt-2 text-center text-[12px] font-black leading-7 text-[#176ac8] sm:text-[17px]"
        >
          عدد نقاط الحركة × قيمة نقطة المؤشر
        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

function NasdaqProfitExample() {
  const lots = [
    {
      lot: "0.10",
      pointValue: "$0.10",
      profit: "$10",
      loss: "-$10",
    },
    {
      lot: "0.50",
      pointValue: "$0.50",
      profit: "$50",
      loss: "-$50",
    },
    {
      lot: "1.00",
      pointValue: "$1.00",
      profit: "$100",
      loss: "-$100",
    },
  ];

  return (
    <Panel
      title="مثال على حساب الأرباح والخسائر في ناسداك"
      icon={<Calculator size={22} />}
    >

      <div className="mb-3 grid grid-cols-3 gap-2 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4">

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            سعر الدخول
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-[#102747] sm:text-[25px]"
          >
            25,000
          </div>

        </div>

        <div className="border-x border-slate-100 text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            سعر الإغلاق
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-emerald-700 sm:text-[25px]"
          >
            25,100
          </div>

        </div>

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            حركة المؤشر
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-[#176ac8] sm:text-[25px]"
          >
            +100
          </div>

        </div>

      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">

        {lots.map((item) => (

          <div
            key={item.lot}
            className="rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="rounded-md bg-[#edf4fc] py-2 text-[14px] font-black text-[#176ac8] sm:text-[20px]"
            >
              {item.lot} Lot
            </div>

            <div className="mt-2 text-[9px] text-slate-500 sm:text-[12px]">
              قيمة النقطة
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[13px] font-black text-[#102747] sm:text-[19px]"
            >
              {item.pointValue}
            </div>

            <div className="mt-2 rounded-lg bg-emerald-50 p-2 text-emerald-700 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[11px]">
                ربح الشراء
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[20px] font-black sm:text-[28px]"
              >
                {item.profit}
              </div>

            </div>

            <div className="mt-1.5 rounded-lg bg-rose-50 p-2 text-rose-700 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[11px]">
                خسارة البيع
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[17px] font-black sm:text-[23px]"
              >
                {item.loss}
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        مثال افتراضي يفترض عقد فروقات مقوماً بالدولار
        بقيمة دولار واحد لكل نقطة مؤشر عند حجم لوت
        كامل. النتائج قبل خصم التكاليف، وقد تختلف
        قيمة النقطة بحسب مواصفات العقد الفعلية.

      </div>

    </Panel>
  );
}

/* =========================================================
   EXNESS CONTRACT COMPARISON
========================================================= */

function ExnessContractComparison() {
  const contracts = [
    {
      symbol: "USTEC",
      subtitle: "العقد العادي",
      contractSize: "1",
      minVolume: "0.05",
      pointValue: "$0.10",
      movementValue: "$10",
      color:
        "border-blue-200 bg-blue-50/80 text-[#176ac8]",
    },
    {
      symbol: "USTEC_x100",
      subtitle: "العقد المضاعف",
      contractSize: "100",
      minVolume: "0.01",
      pointValue: "$10",
      movementValue: "$1,000",
      color:
        "border-amber-200 bg-amber-50/80 text-amber-800",
    },
  ];

  return (
    <Panel
      title="الفرق بين USTEC وUSTEC_x100 لدى إكسنس"
      icon={<AlertTriangle size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {contracts.map((item) => (

          <div
            key={item.symbol}
            className={`rounded-xl border p-2.5 sm:p-5 ${item.color}`}
          >

            <div className="text-center text-[11px] font-bold sm:text-[13px]">
              {item.subtitle}
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg bg-white p-2 text-center text-[15px] font-black sm:text-[23px]"
            >
              {item.symbol}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:gap-2">

              <div className="rounded-lg bg-white p-2 text-center">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  حجم العقد
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[19px] font-black sm:text-[28px]"
                >
                  {item.contractSize}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  أقل لوت
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[19px] font-black sm:text-[28px]"
                >
                  {item.minVolume}
                </div>

              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold sm:text-[12px]">
                قيمة النقطة عند 0.10 لوت
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[19px] font-black sm:text-[25px]"
              >
                {item.pointValue}
              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold sm:text-[12px]">
                قيمة حركة 100 نقطة
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[23px] font-black sm:text-[32px]"
              >
                {item.movementValue}
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 sm:p-3">

        <AlertTriangle
          size={18}
          className="mt-0.5 shrink-0 text-amber-700"
        />

        <div className="text-[11px] font-bold leading-6 text-amber-800 sm:text-[12px]">

          عند استخدام حجم اللوت نفسه، يمكن أن
          تكون الأرباح أو الخسائر في العقد
          المضاعف أكبر بمئة مرة مقارنة بالعقد
          العادي قبل الرسوم.

          يتعلق هذا الفرق بحجم العقد وليس
          بتغير المؤشر نفسه.

        </div>

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.exness.url}>
          مواصفات العقود الرسمية
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   MARGIN EXAMPLE
========================================================= */

function MarginExample() {
  const items = [
    {
      title: "قيمة المؤشر",
      value: "25,000",
      color: "text-[#102747]",
    },
    {
      title: "حجم الصفقة",
      value: "0.10 Lot",
      color: "text-[#102747]",
    },
    {
      title: "القيمة الاسمية",
      value: "$2,500",
      color: "text-[#176ac8]",
    },
    {
      title: "الهامش المطلوب",
      value: "$125",
      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="مثال افتراضي لحساب هامش صفقة ناسداك"
      icon={<Wallet size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[10px] text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[20px] font-black tabular-nums sm:text-[26px] ${item.color}`}
            >
              {item.value}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">

        <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
          بافتراض مضاعف عقد يساوي 1 وهامش بنسبة 5%
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[15px] font-black text-[#176ac8] sm:text-[21px]"
        >
          $2,500 × 5% = $125
        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        الهامش مبلغ يستخدم لدعم المركز المفتوح،
        وليس سقف خسارة الصفقة. قد تتغير
        متطلبات الهامش بحسب الشركة والوقت
        وظروف السوق ونوع العقد.

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

function TradingCostCards() {
  const items = [
    {
      title: "السبريد",

      description:
        "الفرق بين سعر الشراء والبيع، وقد يتسع عند الأخبار وضعف السيولة.",

      icon: <ArrowLeftRight size={22} />,
    },
    {
      title: "عمولة التنفيذ",

      description:
        "قد تُحتسب على كل جانب من الصفقة أو ضمن نموذج مختلف للتسعير.",

      icon: <CircleDollarSign size={22} />,
    },
    {
      title: "رسوم التبييت",

      description:
        "تكاليف تمويل محتملة عند إبقاء العقود النقدية مفتوحة بعد موعد التبييت.",

      icon: <Clock3 size={22} />,
    },
    {
      title: "توزيعات الأرباح",

      description:
        "تسويات نقدية محتملة تعكس توزيعات الشركات الداخلة في المؤشر.",

      icon: <Coins size={22} />,
    },
  ];

  return (
    <Panel
      title="أهم التكاليف والتسويات عند تداول ناسداك"
      icon={<CircleDollarSign size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">

                {item.icon}

              </span>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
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

function SpreadExample() {
  return (
    <Panel
      title="مثال على حساب سبريد ناسداك"
      icon={<Calculator size={22} />}
    >

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-slate-600 sm:text-[13px]">
            سعر البيع
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[16px] font-black tabular-nums text-rose-700 sm:text-[26px]"
          >
            25,000.0
          </div>

          <div className="text-[10px] text-slate-500">
            BID
          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-slate-600 sm:text-[13px]">
            سعر الشراء
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[16px] font-black tabular-nums text-emerald-700 sm:text-[26px]"
          >
            25,001.5
          </div>

          <div className="text-[10px] text-slate-500">
            ASK
          </div>

        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-[#176ac8] sm:text-[13px]">
            السبريد
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[17px] font-black text-[#176ac8] sm:text-[27px]"
          >
            1.5
          </div>

          <div className="text-[10px] text-[#176ac8]">
            نقطة مؤشر
          </div>

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">

        <div className="text-[11px] text-slate-500 sm:text-[12px]">
          عند قيمة دولار واحد لكل نقطة
        </div>

        <div
          dir="ltr"
          className="mt-1 text-[16px] font-black text-[#176ac8] sm:text-[23px]"
        >
          1.5 × $1 = $1.50
        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        الأسعار افتراضية. بعض المنصات تعرض
        السبريد بوحدات سعرية أصغر من نقطة
        المؤشر الكاملة، ولذلك يجب التحقق من
        حجم النقطة والتغير السعري الأدنى.

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

const marketDrivers = [
  {
    title: "قرارات الفيدرالي",

    icon: <Landmark size={23} />,

    description:
      "تؤثر توقعات الفائدة على تكلفة التمويل وتقييم شركات النمو والتكنولوجيا.",
  },
  {
    title: "نتائج الشركات",

    icon: <BarChart3 size={23} />,

    description:
      "قد تؤثر نتائج الشركات الكبرى وتوقعات أرباحها على حركة المؤشر بصورة ملحوظة.",
  },
  {
    title: "التضخم الأمريكي",

    icon: <Percent size={23} />,

    description:
      "تؤثر مفاجآت التضخم على توقعات السياسة النقدية وتقييمات الأسهم.",
  },
  {
    title: "عوائد السندات",

    icon: <Activity size={23} />,

    description:
      "قد تؤثر تغيرات العوائد على جاذبية الأسهم والقيمة الحالية للأرباح المستقبلية.",
  },
  {
    title: "الذكاء الاصطناعي",

    icon: <Cpu size={23} />,

    description:
      "يؤثر الإنفاق على الرقائق والبنية التحتية الرقمية في توقعات قطاع التكنولوجيا.",
  },
  {
    title: "الوظائف والنمو",

    icon: <CalendarDays size={23} />,

    description:
      "تؤثر بيانات الاقتصاد الأمريكي على توقعات الطلب والأرباح والفائدة.",
  },
];

function MarketDrivers() {
  return (
    <Panel
      title="أهم محركات أسعار مؤشر ناسداك"
      icon={<TrendingUp size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">

        {marketDrivers.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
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

function EconomicCalendarCTA() {
  return (
    <div className="!my-5 flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">

          <CalendarDays size={25} />

        </div>

        <div>

          <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
            تابع أهم البيانات الاقتصادية الأمريكية
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">

            مواعيد قرارات الفائدة والتضخم
            والوظائف والبيانات المؤثرة على
            الأسواق المالية.

          </div>

        </div>

      </div>

      <Link
        href={LINKS.economicCalendar}
        className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-2.5 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >

        التقويم الاقتصادي

        <ArrowLeft size={17} />

      </Link>

    </div>
  );
}

/* =========================================================
   FEATURED BROKERS
========================================================= */

const brokerDescriptions: Record<string, string> = {
  exness:
    "توفر تداول ناسداك عبر USTEC والعقد المضاعف USTEC_x100، مع اختلاف مواصفات الحسابات وأحجام العقود.",

  equiti:
    "توفر تداول مؤشر التكنولوجيا الأمريكي ضمن عقود المؤشرات المتجددة، وفق شروط الكيان ونوع الحساب.",

  "ultima-markets":
    "توفر تداول مؤشر ناسداك تحت رمز NAS100، إلى جانب مجموعة من عقود المؤشرات العالمية.",

  xs:
    "توفر تداول ناسداك عبر رمز US100 ضمن مجموعة المؤشرات العالمية وعقود الفروقات.",
};

function NasdaqBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <ChartCandlestick
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            شركات توفر تداول مؤشر ناسداك
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          قارن مواصفات عقود ناسداك والسبريد
          وشروط التداول لدى شركات الفوركس.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          const instrument =
            brokerSymbols.find(
              (item) =>
                item.slug === broker.slug
            );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[120px]"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
  transform:
    broker.slug === "exness"
      ? "scale(0.95)"
      : ["ultimamarkets", "ultima-markets"].includes(broker.slug)
        ? "scale(0.8)"
        : "scale(1.4)",
  transformOrigin: "center",
}}
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[19px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[46px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >

                    {broker.rating !== null
                      ? Number(
                          broker.rating
                        ).toFixed(2)
                      : "—"}

                  </span>

                  <span
                    dir="ltr"
                    className="text-[10px] text-slate-500"
                  >
                    / 5
                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              {instrument && (

                <div className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#f5f8fc] px-2 py-2">

                  <span className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    رمز ناسداك
                  </span>

                  <bdi
                    dir="ltr"
                    className="text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                  >
                    {instrument.symbol}
                  </bdi>

                </div>

              )}

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">

                {brokerDescriptions[broker.slug]}

              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    فتح حساب
                  </a>

                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  تقييم الشركة
                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        الشركات المعروضة جزء من دليل بروكر العرب،
        وليست ترتيباً لأفضل شركات تداول ناسداك.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        تختلف مواصفات العقود والرسوم والحماية
        التنظيمية بحسب الدولة والكيان القانوني.

      </div>

    </aside>
  );
}

/* =========================================================
   BROKER CHECKLIST
========================================================= */

function BrokerChecklist() {
  const items = [
    "التحقق من ترخيص الشركة والكيان القانوني.",
    "معرفة رمز ناسداك ونوع العقد المتاح.",
    "مراجعة قيمة النقطة وحجم العقد.",
    "الاطلاع على السبريد خلال فترات التداول.",
    "مراجعة رسوم التبييت والعمولات.",
    "التحقق من متطلبات الهامش وحدود التداول.",
  ];

  return (
    <Panel
      title="معايير مقارنة شركات تداول ناسداك"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {items.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white px-3 py-2.5 sm:py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <span className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING RISK CARDS
========================================================= */

function TradingRiskCards() {
  const risks = [
    {
      title: "تقلبات الأسعار",

      description:
        "قد يتحرك المؤشر بصورة حادة عند الأخبار ونتائج الشركات.",

      icon: <Activity size={22} />,
    },
    {
      title: "الرافعة المالية",

      description:
        "يزداد تأثير حركة المؤشر على الحساب عند ارتفاع حجم التعرض للسوق.",

      icon: <TrendingUp size={22} />,
    },
    {
      title: "اتساع السبريد",

      description:
        "قد ترتفع تكلفة التنفيذ عند التقلبات أو انخفاض السيولة.",

      icon: <ArrowLeftRight size={22} />,
    },
    {
      title: "الفجوات والانزلاق",

      description:
        "قد يختلف سعر التنفيذ عن السعر المطلوب، خصوصاً خلال التحركات السريعة.",

      icon: <AlertTriangle size={22} />,
    },
  ];

  return (
    <Panel
      title="أبرز مخاطر تداول مؤشر ناسداك"
      icon={<AlertTriangle size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {risks.map((risk) => (

          <div
            key={risk.title}
            className="rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-10 sm:w-10">
                {risk.icon}
              </span>

              <div className="text-[11px] font-black text-amber-800 sm:text-[14px]">
                {risk.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {risk.description}
            </div>

          </div>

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
      "ما هو رمز مؤشر ناسداك في منصات التداول؟",

    answer:
      "يختلف الرمز حسب شركة التداول، ومن أشهر الرموز NAS100 وUS100 وUSTEC، بينما يستخدم الرمز NDX للإشارة إلى مؤشر ناسداك 100 المرجعي. يجب التحقق من وصف الأداة ومواصفات العقد لدى الوسيط.",
  },
  {
    question:
      "ما هو رمز الناسداك في شركة إكسنس؟",

    answer:
      "تستخدم إكسنس الرمز USTEC لعقد ناسداك 100 العادي، كما توفر عقد USTEC_x100 بمضاعف عقد أكبر بمئة مرة. يجب التحقق من توافر العقد ومواصفاته بحسب الحساب والمنصة.",
  },
  {
    question:
      "هل NAS100 وUS100 هما المؤشر نفسه؟",

    answer:
      "نعم، يشير الرمزان عادة إلى عقود مرتبطة بأداء مؤشر ناسداك 100، لكن مواصفات التسعير وقيمة النقطة وحجم العقد والرسوم تختلف بحسب شركة التداول ونوع الأداة.",
  },
  {
    question:
      "كم تساوي نقطة الناسداك بالدولار؟",

    answer:
      "تختلف القيمة حسب حجم اللوت ومضاعف العقد. إذا كان العقد مقوماً بالدولار وقيمة نقطة المؤشر عند لوت واحد تساوي دولاراً واحداً، فإن النقطة عند 0.10 لوت تساوي 0.10 دولار. وقد تختلف القيمة بصورة كبيرة في العقود ذات المضاعفات الأخرى.",
  },
  {
    question:
      "متى يفتح مؤشر ناسداك بتوقيت السعودية؟",

    answer:
      "تبدأ الجلسة الأمريكية الرئيسية عند الساعة 16:30 بتوقيت السعودية خلال التوقيت الصيفي الأمريكي، وعند الساعة 17:30 خلال التوقيت الشتوي. وقد تتوفر عقود ناسداك والتداول الممتد خلال ساعات إضافية بحسب الوسيط والسوق.",
  },
  {
    question:
      "هل يمكن تداول ناسداك على MT4 وMT5؟",

    answer:
      "توفر العديد من شركات الفوركس عقوداً مرتبطة بمؤشر ناسداك 100 عبر منصات MT4 وMT5. يعتمد توافرها والرمز المستخدم على الوسيط ونوع الحساب.",
  },
  {
    question:
      "هل تداول ناسداك يحتاج إلى رأس مال كبير؟",

    answer:
      "تختلف متطلبات رأس المال والهامش حسب حجم العقد والحد الأدنى للوت والرافعة المالية والكيان القانوني. انخفاض الهامش المطلوب لا يعني انخفاض المخاطر أو أن المبلغ كافٍ لتحمل تقلبات السوق.",
  },
  {
    question:
      "ما الفرق بين تداول ناسداك وتداول أسهم التكنولوجيا؟",

    answer:
      "تداول ناسداك 100 يوفر تعرضاً لأداء مجموعة من الشركات الداخلة في المؤشر، بينما يرتبط تداول سهم منفرد بأداء شركة محددة. ومع ذلك، لا يمتلك متداول عقود فروقات ناسداك الأسهم المكونة للمؤشر.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function NasdaqTradingGuidePage() {

  const brokers = await getArticleBrokers();

  const featuredBrokers =
    getFeaturedBrokers(brokers);

  return (
    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="دليل تداول المؤشرات"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>

          <Paragraph>

            يعد مؤشر ناسداك 100 من أبرز مؤشرات
            الأسهم التي يتابعها المتداولون في
            الأسواق المالية العالمية، نظراً
            لارتباطه بأداء مجموعة من أكبر
            الشركات العاملة في التكنولوجيا
            والذكاء الاصطناعي والخدمات الرقمية
            وقطاعات اقتصادية أخرى.

          </Paragraph>

          <Paragraph>

            وتتيح العديد من شركات الفوركس
            تداول عقود مرتبطة بمؤشر ناسداك
            عبر منصات MT4 وMT5 وغيرها،
            باستخدام رموز مثل{" "}

            <Strong>NAS100 وUS100 وUSTEC</Strong>

            .

            لكن تشابه المؤشر المرجعي لا يعني
            بالضرورة تشابه قيمة النقطة أو حجم
            العقد أو تكاليف التداول لدى الشركات.

          </Paragraph>

          <Paragraph>

            يقدم هذا الدليل من بروكر العرب
            شرحاً عملياً لتداول مؤشر ناسداك،
            بداية من معرفة الرمز الصحيح ومواعيد
            التداول، ووصولاً إلى حساب الأرباح
            والخسائر والهامش والرسوم، مع مقارنة
            مواصفات العقود لدى عدد من شركات
            التداول العالمية.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS NASDAQ 100?
      ==================================================== */}

      <ArticleSection
        id="what-is-nasdaq"
        eyebrow="مؤشرات الأسهم العالمية"
        title="ما هو مؤشر ناسداك 100؟"
      >

        <Paragraph>

          مؤشر ناسداك 100، المعروف باسم{" "}

          <Strong>Nasdaq-100</Strong>

          {" "}والرمز المرجعي NDX، هو مؤشر
          للأسهم يقيس أداء مجموعة من أكبر
          100 شركة غير مالية مدرجة في
          بورصة ناسداك.

          ويعتمد المؤشر على منهجية ترجيح
          القيمة السوقية المعدلة، بحيث تختلف
          مساهمة الشركات في حركة المؤشر
          بحسب أوزانها.

        </Paragraph>

        <NasdaqOverview />

        <Paragraph>

          ورغم ارتباط ناسداك بصورة كبيرة
          بقطاع التكنولوجيا، فإنه لا يقتصر
          على شركات التكنولوجيا وحدها،
          بل يتضمن شركات من قطاعات مختلفة،
          منها التجارة الإلكترونية والرعاية
          الصحية والاتصالات والخدمات
          الاستهلاكية.

        </Paragraph>

        <NasdaqCompanies />

        <Paragraph>

          وقد تؤثر نتائج شركة كبيرة داخل
          المؤشر بصورة أكبر من نتائج شركة
          ذات وزن منخفض، ولذلك يتابع
          المتداولون أخبار وأرباح الشركات
          المؤثرة إلى جانب حركة الاقتصاد
          الأمريكي والسياسة النقدية.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. NASDAQ INDEX DIFFERENCES
      ==================================================== */}

      <ArticleSection
        id="nasdaq-index-differences"
        eyebrow="أنواع مؤشرات ناسداك"
        title="الفرق بين ناسداك 100 وناسداك المركب"
      >

        <Paragraph>

          يستخدم مصطلح ناسداك أحياناً للإشارة
          إلى بورصة ناسداك نفسها، وأحياناً
          إلى أحد مؤشرات الأسهم المرتبطة بها.

          ومن أكثر الأخطاء شيوعاً الاعتقاد
          بأن مؤشر ناسداك المركب ومؤشر
          ناسداك 100 يمثلان الأداة نفسها.

        </Paragraph>

        <NasdaqIndexComparison />

        <Paragraph>

          عندما تعرض شركة تداول أداة باسم
          NAS100 أو US100 أو USTEC،
          فإنها تشير عادة إلى عقد مرتبط
          بمؤشر ناسداك 100، وليس إلى
          مؤشر ناسداك المركب الذي يغطي
          نطاقاً أوسع من الأوراق المالية.

        </Paragraph>

        <SubHeading>
          ما الفرق بين ناسداك وS&P 500؟
        </SubHeading>

        <Paragraph>

          يركز ناسداك 100 على كبرى الشركات
          غير المالية المدرجة في بورصة ناسداك،
          بينما يغطي مؤشر S&P 500 مجموعة
          أوسع من الشركات الأمريكية الكبرى
          عبر قطاعات اقتصادية متعددة.

          ولذلك قد تختلف درجة تأثر المؤشرين
          بأخبار التكنولوجيا وتوقعات أسعار
          الفائدة والتطورات الاقتصادية.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. NASDAQ TRADING SYMBOLS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-symbols"
        eyebrow="رموز منصات التداول"
        title="ما هو رمز الناسداك في منصات التداول؟"
      >

        <Paragraph>

          لا يوجد رمز موحد لمؤشر ناسداك
          لدى جميع شركات الفوركس.

          وتستخدم شركات التداول أسماء
          ورموزاً مختلفة لعقودها المالية،
          رغم ارتباطها بأداء المؤشر المرجعي
          نفسه في كثير من الحالات.

        </Paragraph>

        <BrokerSymbolsTable brokers={brokers} />

        <SubHeading>
          هل NAS100 وUS100 وUSTEC نفس الأداة؟
        </SubHeading>

        <Paragraph>

          تشير هذه الرموز عادة إلى أدوات
          مرتبطة بمؤشر ناسداك 100،
          لكن قد تختلف طبيعة العقد ومصدر
          التسعير ومضاعف العقد وساعات
          التداول والسبريد ورسوم الاحتفاظ.

          كما قد توفر الشركة نفسها عدة
          عقود مرتبطة بالمؤشر، منها عقود
          نقدية وعقود تستند إلى الأسعار
          الآجلة، أو عقود ذات مضاعفات
          مختلفة.

        </Paragraph>

        <Note title="تحقق من مواصفات العقد وليس الرمز فقط">

          قد تعرض شركتان الرمز نفسه،
          لكن قيمة حركة نقطة واحدة عند
          حجم لوت كامل قد تختلف بينهما.

          ولذلك لا ينبغي نقل حجم صفقة
          من حساب أو وسيط إلى آخر دون
          فهم مواصفات الأداة الجديدة.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. NASDAQ TRADING METHODS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-methods"
        eyebrow="الأدوات المالية"
        title="طرق تداول مؤشر ناسداك 100"
      >

        <Paragraph>

          لا يتم شراء المؤشر المرجعي نفسه
          باعتباره سهماً منفرداً.

          ويتم الحصول على تعرض لحركته
          من خلال أدوات مالية مرتبطة
          بأدائه، من بينها عقود الفروقات
          والعقود الآجلة وصناديق المؤشرات
          المتداولة في البورصة.

        </Paragraph>

        <TradingMethods />

        <SubHeading>
          تداول ناسداك عبر عقود الفروقات
        </SubHeading>

        <Paragraph>

          توفر العديد من شركات الفوركس
          عقود فروقات على مؤشر ناسداك 100،
          تسمح بالتعرض لحركته السعرية
          صعوداً أو هبوطاً دون امتلاك
          الأسهم الداخلة في المؤشر.

          وقد تستخدم هذه العقود الرافعة
          المالية، وتخضع لفروق الأسعار
          والعمولات ورسوم التمويل المحتملة.

        </Paragraph>

        <SubHeading>
          تداول العقود الآجلة لناسداك
        </SubHeading>

        <Paragraph>

          توفر بورصة CME عقوداً آجلة
          معيارية مرتبطة بمؤشر ناسداك 100،
          ومن أبرزها عقد E-mini المعروف
          بالرمز NQ، وعقد Micro E-mini
          المعروف بالرمز MNQ.

          وتختلف قيمة الحركة السعرية بينهما
          رغم ارتباطهما بالمؤشر ذاته.

        </Paragraph>

        <FuturesComparison />

        <SubHeading>
          صناديق المؤشرات المتداولة
        </SubHeading>

        <Paragraph>

          تشمل الصناديق التي تتبع
          أداء ناسداك 100 صندوقي QQQ
          وQQQM من Invesco.

          ويختلف شراء وحدة من صندوق متداول
          عن فتح عقد فروقات، من حيث
          الملكية وطبيعة الرسوم والرافعة
          المالية ومخاطر الاستثمار.

        </Paragraph>

        <Paragraph>

          تركز بقية هذه المقالة على تداول
          عقود الفروقات على ناسداك عبر
          شركات الفوركس، مع مراعاة اختلاف
          مواصفات كل عقد.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. HOW TO TRADE NASDAQ
      ==================================================== */}

      <ArticleSection
        id="how-to-trade-nasdaq"
        eyebrow="منصات التداول"
        title="كيفية تداول مؤشر ناسداك على MT4 وMT5"
      >

        <Paragraph>

          يظهر مؤشر ناسداك في بعض منصات
          التداول ضمن مجموعة المؤشرات
          أو عقود الفروقات، وقد لا يظهر
          مباشرة في نافذة مراقبة السوق
          عند تسجيل الدخول لأول مرة.

          ويمكن العثور عليه من خلال قائمة
          الرموز المتاحة لدى الوسيط.

        </Paragraph>

        <MetaTraderSteps />

        <Paragraph>

          توفر نافذة مواصفات الأداة معلومات
          مهمة، مثل حجم العقد والحد الأدنى
          لحجم التداول وقيمة التغير السعري
          ومتطلبات الهامش وشروط التبييت
          وساعات التداول.

          وقد تختلف طريقة عرض بعض هذه
          المعلومات بين MT4 وMT5 وتطبيقات
          الشركات الخاصة.

        </Paragraph>

        <TradeDirectionCards />

        <Paragraph>

          عند فتح عقد شراء على ناسداك،
          يرتبط الأداء المالي للصفقة
          بارتفاع السعر أو انخفاضه.
          أما عقد البيع فيعكس هذه العلاقة.

          ويتم احتساب النتيجة وفق فرق
          سعر الدخول والإغلاق وحجم
          الصفقة ومواصفات العقد،
          بعد مراعاة تكاليف التنفيذ.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. NASDAQ TRADING HOURS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-hours"
        eyebrow="مواعيد الأسواق المالية"
        title="ساعات تداول مؤشر ناسداك بتوقيت الدول العربية"
      >

        <Paragraph>

          تبدأ جلسة تداول الأسهم الأمريكية
          الرئيسية في ناسداك عند الساعة
          التاسعة والنصف صباحاً وتنتهي
          عند الرابعة مساءً بتوقيت نيويورك.

          وتتغير هذه المواعيد بالنسبة لبعض
          الدول العربية عند انتقال الولايات
          المتحدة بين التوقيت الصيفي والشتوي.

        </Paragraph>

        <NasdaqHours />

        <SubHeading>
          هل يمكن تداول ناسداك خارج الجلسة الرئيسية؟
        </SubHeading>

        <Paragraph>

          نعم، توجد فترات تداول ممتدة في
          السوق الأمريكي، كما توضح بورصة
          ناسداك في جدول ساعاتها أن
          الجلسات الرئيسية والعالمية تتيح
          التداول لمدة تصل إلى 23 ساعة
          يومياً خلال أيام التداول.

          ولا يعني ذلك أن جميع الأسهم
          والحسابات وشركات الوساطة تقدم
          الوصول إلى هذه الفترات بالطريقة نفسها.

        </Paragraph>

        <Paragraph>

          أما عقود الفروقات على ناسداك،
          فقد توفرها شركات التداول وفق
          ساعات مختلفة ترتبط بمصادر
          الأسعار وشروط الأداة وفترات
          الصيانة والعطلات الرسمية.

        </Paragraph>

        <Note title="ساعات تداول عقود الفروقات تختلف عن البورصة">

          لا تعتمد على مواعيد افتتاح بورصة
          ناسداك وحدها لمعرفة متى يمكن
          فتح أو إغلاق عقد NAS100 أو USTEC.

          راجع ساعات الأداة المالية داخل
          منصة التداول، خصوصاً قبل العطلات
          وخلال فترات تغيير التوقيت.

        </Note>

        <Paragraph>

          للاطلاع على مواعيد الأسواق
          الأمريكية بصورة أوسع، يمكنك
          قراءة دليل{" "}

          <InternalLink href={LINKS.usMarketHours}>
            مواعيد فتح وإغلاق البورصة الأمريكية
          </InternalLink>

          {" "}أو استخدام{" "}

          <InternalLink href={LINKS.marketHours}>
            أداة ساعات تداول الأسواق العالمية
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. POINT VALUE AND LOT SIZE
      ==================================================== */}

      <ArticleSection
        id="nasdaq-point-value"
        eyebrow="حساب الأرباح والخسائر"
        title="كيفية حساب قيمة النقطة واللوت في ناسداك"
      >

        <Paragraph>

          تعتمد نتيجة صفقة ناسداك على عدد
          نقاط الحركة السعرية وقيمة كل نقطة،
          وليس على حركة المؤشر وحدها.

          وتحدد قيمة النقطة من خلال
          مواصفات العقد وحجم الصفقة
          وعملة التسوية المستخدمة.

        </Paragraph>

        <PointValueFormula />

        <SubHeading>
          كم يساوي 0.10 لوت في ناسداك؟
        </SubHeading>

        <Paragraph>

          لنفترض أن قيمة نقطة المؤشر
          عند تداول لوت كامل تساوي
          دولاراً واحداً، وأن الصفقة
          المفتوحة على ناسداك تحركت
          بمقدار 100 نقطة.

          في هذه الحالة تختلف قيمة
          الربح أو الخسارة باختلاف
          حجم اللوت المستخدم.

        </Paragraph>

        <NasdaqProfitExample />

        <SubHeading>
          الفرق بين USTEC وUSTEC_x100 في إكسنس
        </SubHeading>

        <Paragraph>

          توضح مواصفات إكسنس الرسمية
          توفر عقد ناسداك العادي تحت
          رمز USTEC بحجم عقد يساوي 1،
          إضافة إلى عقد USTEC_x100
          بمضاعف عقد يساوي 100.

          ويمثل هذا الاختلاف مثالاً عملياً
          على أهمية مراجعة مواصفات العقد،
          حتى عند تداول المؤشر نفسه
          لدى الشركة ذاتها.

        </Paragraph>

        <ExnessContractComparison />

        <SubHeading>
          كيفية حساب الهامش المطلوب لتداول ناسداك
        </SubHeading>

        <Paragraph>

          في نموذج عقد فروقات تقليدي
          يعتمد على القيمة الاسمية للمركز،
          يمكن حسابها بضرب سعر المؤشر
          في حجم اللوت ومضاعف العقد.

          ثم تحسب قيمة الهامش بناءً على
          نسبة الهامش التي يطبقها الوسيط،
          وقد تختلف آلية الحساب الفعلية
          بين أنواع العقود.

        </Paragraph>

        <MarginExample />

        <Paragraph>

          لمعرفة تأثير الهامش المستخدم
          والأرباح والخسائر على رصيد حساب
          التداول، يمكنك الرجوع إلى مقالة{" "}

          <InternalLink href={LINKS.balanceMargin}>
            الفرق بين الرصيد والهامش المتاح في الفوركس
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. NASDAQ TRADING COSTS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-costs"
        eyebrow="رسوم وعمولات التداول"
        title="ما هي تكاليف تداول مؤشر ناسداك؟"
      >

        <Paragraph>

          تختلف تكاليف تداول مؤشر ناسداك
          بين شركات الفوركس وحسابات
          التداول، وقد تشمل فروق الأسعار
          وعمولات التنفيذ ورسوم التمويل
          وتسويات توزيعات الأرباح.

          لذلك يجب النظر إلى التكلفة
          الإجمالية للصفقة وليس إلى
          أقل سبريد معلن فقط.

        </Paragraph>

        <TradingCostCards />

        <SubHeading>
          كيفية حساب سبريد مؤشر ناسداك
        </SubHeading>

        <Paragraph>

          يمثل السبريد الفرق بين سعر
          شراء عقد ناسداك وسعر بيعه.

          وتتحدد التكلفة المالية لهذا
          الفرق بناء على عدد نقاط المؤشر
          وقيمة النقطة بالنسبة لحجم الصفقة.

        </Paragraph>

        <SpreadExample />

        <Paragraph>

          قد تختلف فروق الأسعار حسب
          أوقات التداول والسيولة
          والتقلبات المرتبطة بالأخبار
          ونتائج أرباح الشركات.

          ويمكن التعرف على هذه الآلية
          من خلال دليلنا حول{" "}

          <InternalLink href={LINKS.spread}>
            السبريد في التداول
          </InternalLink>

          {" "}والفرق بين{" "}

          <InternalLink href={LINKS.spreadTypes}>
            السبريد الثابت والمتغير
          </InternalLink>

          .

        </Paragraph>

        <SubHeading>
          رسوم تبييت صفقات ناسداك
        </SubHeading>

        <Paragraph>

          قد تخضع عقود الفروقات النقدية
          على المؤشر لرسوم تمويل عند
          الاحتفاظ بالصفقة بعد موعد
          التبييت اليومي.

          أما العقود المستندة إلى العقود
          الآجلة فقد تستخدم نموذج تسعير
          مختلفاً، حيث قد تنعكس تكاليف
          التمويل في السعر وتطبق آليات
          انتهاء أو ترحيل خاصة.

        </Paragraph>

        <Paragraph>

          راجع دليل{" "}

          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس
          </InternalLink>

          {" "}لفهم مفهوم السواب، مع
          الانتباه إلى أن المؤشرات قد
          تستخدم آليات تمويل تختلف
          عن أزواج العملات.

        </Paragraph>

        <SubHeading>
          تسويات توزيعات أرباح المؤشر
        </SubHeading>

        <Paragraph>

          عند تداول بعض عقود المؤشرات
          النقدية، قد يجري الوسيط تسويات
          مالية تعكس أثر توزيعات أرباح
          الشركات الداخلة في المؤشر.

          وقد تضاف تسوية إلى مركز شراء
          أو تخصم من مركز بيع، وفق
          مواصفات العقد والأحداث
          المطبقة وسياسة الوسيط.

          ولا تعني هذه التسويات امتلاك
          الأسهم الفعلية المكونة للمؤشر.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. MARKET DRIVERS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-price-factors"
        eyebrow="تحليل الأسواق المالية"
        title="ما العوامل المؤثرة على مؤشر ناسداك؟"
      >

        <Paragraph>

          يتأثر مؤشر ناسداك بمجموعة من
          العوامل الاقتصادية والمالية،
          ومن أبرزها توقعات أرباح
          الشركات ومسار أسعار الفائدة
          ومستويات عوائد السندات.

          ونظراً إلى الحضور الكبير لشركات
          التكنولوجيا والنمو داخل ناسداك 100،
          فقد تكون توقعات الأرباح المستقبلية
          عاملاً مهماً في تحركاته.

        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          تأثير أسعار الفائدة الأمريكية على ناسداك
        </SubHeading>

        <Paragraph>

          قد تؤثر أسعار الفائدة المرتفعة
          على تقييم شركات النمو من خلال
          زيادة تكلفة التمويل ورفع
          معدلات الخصم المستخدمة في
          تقييم الأرباح المستقبلية.

          وفي المقابل، قد تدعم توقعات
          انخفاض الفائدة بعض أسهم النمو،
          لكن رد فعل السوق يعتمد أيضاً
          على أسباب تغير الفائدة وتوقعات
          الأرباح والظروف الاقتصادية.

        </Paragraph>

        <SubHeading>
          العلاقة بين ناسداك والدولار الأمريكي
        </SubHeading>

        <Paragraph>

          قد تؤثر قوة الدولار الأمريكي
          في بعض الشركات التي تحقق جزءاً
          من إيراداتها خارج الولايات المتحدة،
          كما قد تعكس تحركات الدولار تغيرات
          في توقعات النمو والفائدة والسيولة.

          لكن العلاقة بين مؤشر ناسداك
          والدولار ليست ثابتة أو عكسية
          في جميع الظروف.

          اقرأ أيضاً{" "}

          <InternalLink href={LINKS.usdForecast}>
            توقعات الدولار الأمريكي لعام 2027
          </InternalLink>

          .

        </Paragraph>

        <EconomicCalendarCTA />

      </ArticleSection>

      {/* ===================================================
          10. NASDAQ BROKERS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-brokers"
        eyebrow="شركات تداول المؤشرات"
        title="شركات التداول التي توفر مؤشر ناسداك"
      >

        <Paragraph>

          توفر العديد من شركات الفوركس
          عقوداً مرتبطة بمؤشر ناسداك 100،
          سواء عبر منصات ميتاتريدر أو
          منصات التداول الخاصة بها.

          وتختلف تجربة التداول وفق
          مواصفات العقود والسبريد
          والرافعة المالية وساعات
          التداول وسياسة التنفيذ.

        </Paragraph>

        <NasdaqBrokerShowcase
          brokers={featuredBrokers}
        />

        <SubHeading>
          كيف تقارن بين شركات تداول ناسداك؟
        </SubHeading>

        <Paragraph>

          قد تعرض شركة سبريداً أقل من
          شركة أخرى، لكن ذلك لا يكفي
          وحده لتحديد إجمالي تكلفة
          التداول أو خصائص الحساب.

          ومن المهم مقارنة قيمة النقطة
          والحد الأدنى لحجم الصفقة
          والعمولات ورسوم الاحتفاظ
          ومتطلبات الهامش.

        </Paragraph>

        <BrokerChecklist />

        <Paragraph>

          يمكنك استخدام{" "}

          <InternalLink href={LINKS.compare}>
            أداة مقارنة شركات التداول
          </InternalLink>

          {" "}في بروكر العرب، والاطلاع
          على دليل{" "}

          <InternalLink href={LINKS.chooseBroker}>
            كيفية اختيار وسيط فوركس
          </InternalLink>

          {" "}لفهم عوامل المقارنة الأخرى،
          بما في ذلك التراخيص والكيانات
          القانونية وشروط الحسابات.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          11. NASDAQ TRADING RISKS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-risks"
        eyebrow="إدارة المخاطر"
        title="ما مخاطر تداول مؤشر ناسداك؟"
      >

        <Paragraph>

          رغم أن مؤشر ناسداك يتابع أداء
          مجموعة من الشركات بدلاً من
          سهم منفرد، فإن عقود التداول
          المرتبطة به قد تتعرض لتحركات
          سعرية كبيرة خلال فترات قصيرة.

          وتزداد حساسية حساب التداول
          لهذه التحركات عند استخدام أحجام
          عقود كبيرة أو رافعة مالية عالية.

        </Paragraph>

        <TradingRiskCards />

        <Paragraph>

          قد تؤدي المفاجآت المتعلقة
          بقرارات الفائدة أو بيانات
          التضخم أو أرباح الشركات الكبرى
          إلى تغيرات سريعة في الأسعار،
          وهو ما قد يؤثر في تنفيذ الأوامر
          ومتطلبات الهامش.

        </Paragraph>

        <Paragraph>

          كما قد يؤدي الاعتماد على قيمة
          لوت موحدة دون الانتباه إلى
          مضاعف العقد إلى فتح مركز أكبر
          من الحجم المتوقع بصورة كبيرة.

        </Paragraph>

        <Note title="الهامش المطلوب ليس الحد الأقصى للخسارة">

          قد تكون قيمة التعرض الفعلي لمؤشر
          ناسداك أكبر بكثير من الهامش
          المحجوز لفتح الصفقة.

          ولا يضمن أمر وقف الخسارة
          التنفيذ عند سعر محدد في جميع
          ظروف السوق.

          للمزيد، راجع دليل{" "}

          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>

          .

        </Note>

      </ArticleSection>

      {/* ===================================================
          12. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول تداول مؤشر ناسداك"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <div className="!mt-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <Globe2
              size={19}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              المصادر المرجعية الرئيسية
            </div>

          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.nasdaq.url}>
                مؤشر ناسداك 100 الرسمي
              </SourceLink>

            </div>

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.tradingHours.url}>
                ساعات تداول بورصة ناسداك
              </SourceLink>

            </div>

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.futures.url}>
                مواصفات العقود الآجلة CME
              </SourceLink>

            </div>

          </div>

        </div>

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
              تنبيه المخاطر
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              يقدم بروكر العرب معلومات تعليمية
              ومقارنات لشركات التداول ولا يقدم
              توصيات استثمارية شخصية.
              الأمثلة الحسابية الواردة افتراضية،
              وقد تختلف مواصفات العقود والأسعار
              والرسوم بحسب شركة التداول والكيان
              القانوني وظروف السوق.

              ينطوي تداول المؤشرات وعقود
              الفروقات باستخدام الرافعة المالية
              على مخاطر مرتفعة وقد يؤدي
              إلى خسارة رأس المال.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}