import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  CalendarDays,
  Clock3,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Monitor,
  ExternalLink,
  Scale,
  Star,
  Info,
  Layers3,
  Moon,
  CircleDollarSign,
  Coins,
  Globe2,
  ArrowLeftRight,
  FileCheck,
  BookOpen,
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
   GOLD TRADING IN SAUDI ARABIA
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-in-saudi-arabia";

const HERO_IMAGE =
  "/articles/gold-trading-in-saudi-arabia.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const ARTICLE = {
  title: "تداول الذهب في السعودية – الطرق والتكاليف",

  seoTitle: "تداول الذهب في السعودية: الطرق والتكاليف",

  shortTitle: "تداول الذهب في السعودية",

  titleMain: "تداول الذهب في السعودية",

  titleHighlight: "الطرق والتكاليف",

  description:
    "دليل تداول الذهب في السعودية عبر شركات الوساطة، يشمل كيفية تداول XAU/USD وحساب الأرباح والهامش بالريال السعودي، وتكاليف التداول والحسابات الإسلامية والتحقق من التراخيص.",

  subcategory: CATEGORY,

  articleType: "دليل التداول في السعودية",

  breadcrumb: "تداول الذهب في السعودية",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-16",

  modified: "2026-12-16",

  heroAlt:
    "تداول الذهب في السعودية عبر منصات التداول الإلكترونية وحساب تكاليف الذهب بالريال السعودي",

  heroCaption:
    "يعتمد تداول الذهب عبر شركات الفوركس على حركة سعر الأونصة مقابل الدولار الأمريكي، مع اختلاف تكاليف التداول وشروط الحسابات بين الوسطاء.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestGoldBrokers: "/best-brokers/gold",

  saudiBrokers: "/best-brokers/saudi-arabia",

  licenses: "/licenses",

  marginCalculator: "/tools/margin-calculator",

  marketHours: "/tools/market-hours",

  economicCalendar: "/tools/economic-calendar",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldProfitLoss:
    "/articles/gold-trading-profit-loss-calculation",

  goldTradingHours:
    "/articles/best-time-to-trade-gold",

  saudiForexLegal:
    "/articles/is-forex-trading-legal-in-saudi-arabia",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  swapFees:
    "/articles/forex-swap-fees-calculation",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  treasuryYields:
    "/articles/us-treasury-yields-impact-on-gold",
};

/* =========================================================
   EDUCATIONAL CALCULATION ASSUMPTIONS
========================================================= */

const USD_TO_SAR = 3.75;

const GOLD_CONTRACT_SIZE = 100;

const EXAMPLE_GOLD_PRICE = 4000;

function usd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function sar(value: number) {
  return (value * USD_TO_SAR).toLocaleString(
    "en-US",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  );
}

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",

    nameAr: "إكسنس",

    aliases: ["exness"],

    description:
      "توفر تداول الذهب ضمن أدواتها المالية، مع أنواع حسابات متعددة تختلف من حيث السبريد والعمولات وشروط التمويل.",
  },
  {
    name: "XS",

    nameAr: "إكس إس",

    aliases: ["xs", "xs-com", "xscom"],

    description:
      "تتيح تداول المعادن الثمينة ضمن مجموعة من أدوات التداول، مع اختلاف مواصفات العقود وشروط الحسابات.",
  },
  {
    name: "Equiti",

    nameAr: "إيكويتي",

    aliases: [
      "equiti",
      "equitigroup",
      "equiti-group",
    ],

    description:
      "توفر أدوات تداول تشمل الذهب والمعادن، إلى جانب خيارات حسابات ومنصات تختلف شروطها بحسب الكيان القانوني.",
  },
];

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  displayNameAr: string;
  description: string;
};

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
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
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

/* =========================================================
   FETCH BROKERS FROM SUPABASE
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "Saudi gold article: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.flatMap((item) => {
      const broker = brokers.find((broker) => {
        const slug =
          normalizeName(broker.slug);

        const name =
          normalizeName(broker.name);

        const nameEn =
          normalizeName(broker.name_en);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            name === normalizeName(item.name) ||
            nameEn === normalizeName(item.name)
          )
        );
      });

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,

          displayName: item.name,

          displayNameAr: item.nameAr,

          description: item.description,
        },
      ];
    });
  } catch (error) {
    console.error(
      "Saudi gold article: broker data error",
      error
    );

    return [];
  }
}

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
    "تداول الذهب",
    "السعودية",
    "XAUUSD",
    "شركات التداول",
    "تكاليف تداول الذهب",
    "الحسابات الإسلامية",
  ],

  keywords: [
    "تداول الذهب في السعودية",
    "كيفية تداول الذهب في السعودية",
    "طريقة تداول الذهب في السعودية",
    "منصات تداول الذهب في السعودية",
    "شركات تداول الذهب في السعودية",
    "تداول الذهب بالريال السعودي",
    "تكاليف تداول الذهب",
    "رسوم تداول الذهب",
    "تداول الذهب عبر الإنترنت",
    "تداول الذهب للمبتدئين في السعودية",
    "حساب أرباح الذهب بالريال السعودي",
    "كم أحتاج من المال لتداول الذهب",
    "هل تداول الذهب قانوني في السعودية",
    "أوقات تداول الذهب بتوقيت السعودية",
    "تداول الذهب بدون رسوم تبييت",
    "حساب إسلامي لتداول الذهب",
    "حساب لوت الذهب",
    "سبريد الذهب",
    "هامش تداول الذهب",
    "تداول XAUUSD",
  ],

  about: [
    {
      "@type": "Thing",
      name: "تداول الذهب",
    },
    {
      "@type": "Thing",
      name: "المملكة العربية السعودية",
    },
    {
      "@type": "Thing",
      name: "عقود الفروقات",
    },
    {
      "@type": "Thing",
      name: "الريال السعودي",
    },
    {
      "@type": "Thing",
      name: "تكاليف التداول",
    },
    {
      "@type": "Thing",
      name: "شركات الوساطة المالية",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "gold-trading-saudi",
    label: "ما هو تداول الذهب في السعودية؟",
  },
  {
    id: "gold-trading-methods",
    label: "طرق تداول الذهب عبر شركات الوساطة",
  },
  {
    id: "gold-trading-regulation",
    label: "هل تداول الذهب قانوني في السعودية؟",
  },
  {
    id: "how-to-trade-gold",
    label: "كيفية تداول الذهب XAU/USD",
  },
  {
    id: "gold-trading-capital",
    label: "كم تحتاج من المال لتداول الذهب؟",
  },
  {
    id: "gold-trading-costs",
    label: "تكاليف تداول الذهب في السعودية",
  },
  {
    id: "gold-trading-hours",
    label: "أفضل أوقات تداول الذهب بتوقيت السعودية",
  },
  {
    id: "gold-trading-brokers",
    label: "شركات تداول الذهب والحسابات",
  },
  {
    id: "islamic-accounts-and-risk",
    label: "الحسابات الإسلامية ومخاطر تداول الذهب",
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
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="mt-0.5 shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[11px] leading-5 !text-slate-300 sm:text-[12px] sm:leading-6">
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

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        <span>{title}</span>
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ComparisonRow[];
}) {
  return (
    <>
      <div
        dir="rtl"
        className="hidden overflow-x-auto md:block"
      >
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="break-words border-b border-[#dce6ef] px-3 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="break-words px-3 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {row.label}
                </th>

                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className="break-words px-2 py-3.5 text-center text-[12px] leading-6 text-slate-700"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        dir="rtl"
        className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden"
      >
        {rows.map((row) => (
          <div
            key={row.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
              {row.label}
            </div>

            <div className="divide-y divide-slate-100">
              {row.values.map((value, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-3 py-2.5"
                >
                  <div className="break-words text-[11px] font-bold leading-6 text-slate-500">
                    {headers[i + 1]}
                  </div>

                  <div className="min-w-0 break-words text-left text-[12px] font-bold leading-6 text-[#102747]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* =========================================================
   GOLD QUOTE EXPLANATION
========================================================= */

function GoldQuoteIllustration() {
  return (
    <Panel
      title="كيف يتم تسعير الذهب على منصات التداول؟"
      subtitle="مثال افتراضي لتسعير أونصة الذهب مقابل الدولار الأمريكي"
      icon={<Coins size={25} />}
      footer={
        <>
          السعر الموضح افتراضي وليس سعراً
          لحظياً للذهب. سعر التحويل المستخدم
          في الأمثلة هو 3.75 ريال لكل دولار.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        <div className="rounded-xl bg-gradient-to-l from-[#102747] to-[#173b60] p-4 text-center sm:p-6">
          <div className="flex items-center justify-center gap-3">
            <Coins
              size={31}
              className="text-[#e8bd64]"
            />

            <div
              dir="ltr"
              className="text-[24px] font-black !text-white sm:text-[34px]"
            >
              XAU/USD
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://flagcdn.com/w80/us.png"
              alt="علم الولايات المتحدة"
              width={38}
              height={25}
              loading="lazy"
              className="!m-0 h-[25px] w-[38px] object-contain"
            />
          </div>

          <div className="mt-2 text-[11px] !text-slate-300 sm:text-[13px]">
            سعر أونصة الذهب بالدولار الأمريكي
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[35px] font-black text-[#e8bd64] sm:text-[48px]"
          >
            {usd(EXAMPLE_GOLD_PRICE)}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 items-stretch gap-2.5 sm:gap-4">
          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://flagcdn.com/w80/us.png"
              alt="علم الولايات المتحدة"
              width={42}
              height={28}
              loading="lazy"
              className="!m-0 h-[28px] w-[42px] object-contain"
            />

            <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[13px]">
              بالدولار الأمريكي
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[19px] font-black text-[#102747] sm:text-[28px]"
            >
              $4,000
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://flagcdn.com/w80/sa.png"
              alt="علم السعودية"
              width={42}
              height={28}
              loading="lazy"
              className="!m-0 h-[28px] w-[42px] object-contain"
            />

            <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[13px]">
              بالريال السعودي
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[19px] font-black text-[#14876b] sm:text-[28px]"
            >
              15,000 SAR
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD BUY AND SELL POSITIONS
========================================================= */

function BuySellGold() {
  const positions = [
    {
      title: "صفقة شراء الذهب",

      action: "BUY",

      icon: TrendingUp,

      entry: "$4,000",

      exit: "$4,010",

      profit: "+$100",

      sarProfit: "+375 SAR",

      description:
        "يحقق مركز الشراء ربحاً عند ارتفاع السعر، ويخسر عند انخفاضه.",

      background:
        "border-emerald-200 bg-emerald-50",

      color: "text-[#14876b]",
    },
    {
      title: "صفقة بيع الذهب",

      action: "SELL",

      icon: TrendingDown,

      entry: "$4,000",

      exit: "$3,990",

      profit: "+$100",

      sarProfit: "+375 SAR",

      description:
        "يحقق مركز البيع ربحاً عند انخفاض السعر، ويخسر عند ارتفاعه.",

      background:
        "border-blue-200 bg-blue-50",

      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="الفرق بين شراء وبيع الذهب عبر عقود الفروقات"
      subtitle="مثال افتراضي لصفقتين بحجم 0.10 لوت"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          حجم العقد المفترض 100 أونصة
          لكل لوت، وبالتالي يعادل 0.10
          لوت تعرضاً سعرياً لعشر أونصات.
          النتائج قبل خصم تكاليف التداول.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {positions.map((position) => {
          const Icon = position.icon;

          return (
            <div
              key={position.action}
              className={`flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 ${position.background}`}
            >
              <div className="flex min-h-[48px] items-center gap-2">
                <Icon
                  size={26}
                  className={`shrink-0 ${position.color}`}
                />

                <div className="min-w-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {position.title}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-2 text-center text-[23px] font-black sm:text-[32px] ${position.color}`}
              >
                {position.action}
              </div>

              <div className="mt-3 divide-y divide-slate-200 rounded-lg border border-white bg-white/80 px-2.5">
                <div className="py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    سعر الدخول
                  </div>

                  <div
                    dir="ltr"
                    className="font-black text-[#102747]"
                  >
                    {position.entry}
                  </div>
                </div>

                <div className="py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    سعر الخروج
                  </div>

                  <div
                    dir="ltr"
                    className="font-black text-[#102747]"
                  >
                    {position.exit}
                  </div>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[24px] font-black text-[#14876b] sm:text-[32px]"
              >
                {position.profit}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-center text-[13px] font-black text-[#14876b] sm:text-[16px]"
              >
                {position.sarProfit}
              </div>

              <div className="mt-auto pt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {position.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   REGULATORY VERIFICATION
========================================================= */

function LicenseChecklist() {
  const items = [
    {
      icon: Landmark,

      title: "الترخيص المحلي",

      description:
        "تحقق من السجلات الرسمية للجهات التنظيمية السعودية ونطاق الأنشطة المسموح بها.",
    },
    {
      icon: FileCheck,

      title: "الكيان القانوني",

      description:
        "اعرف الاسم القانوني للشركة التي ستتعاقد معها، وليس الاسم التجاري فقط.",
    },
    {
      icon: Globe2,

      title: "الترخيص الدولي",

      description:
        "تحقق من رقم الترخيص وحالته لدى الجهة الرقابية الأجنبية.",
    },
    {
      icon: ShieldCheck,

      title: "حقوق العميل",

      description:
        "راجع حماية أموال العملاء وآلية الشكاوى والجهة المسؤولة عن النزاعات.",
    },
  ];

  return (
    <Panel
      title="أربع خطوات للتحقق من شركة تداول الذهب"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                  {item.title}
                </div>
              </div>

              <div className="mt-2.5 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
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
   GOLD LOT SIZES
========================================================= */

function GoldLotSizeTable() {
  const sizes = [0.01, 0.10, 0.50, 1.00];

  return (
    <Panel
      title="أحجام عقود الذهب وقيمتها بالريال السعودي"
      subtitle="مثال لعقد قياسي يعادل 100 أونصة لكل لوت"
      icon={<Layers3 size={25} />}
      footer={
        <>
          القيمة الاسمية ليست مبلغ الإيداع
          المطلوب لفتح الصفقة. وقد تختلف
          مواصفات عقد الذهب بين الوسطاء
          وأنواع الحسابات.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "حجم اللوت",
          "عدد الأونصات",
          "القيمة بالدولار",
          "القيمة بالريال",
        ]}
        rows={sizes.map((lots) => {
          const ounces =
            lots * GOLD_CONTRACT_SIZE;

          const value =
            ounces * EXAMPLE_GOLD_PRICE;

          return {
            label: `${lots.toFixed(2)} Lot`,

            values: [
              <span key="ounces" dir="ltr">
                {ounces}
              </span>,

              <span
                key="usd"
                dir="ltr"
                className="font-bold"
              >
                {usd(value)}
              </span>,

              <span
                key="sar"
                dir="ltr"
                className="font-black text-[#176ac8]"
              >
                {sar(value)} SAR
              </span>,
            ],
          };
        })}
      />
    </Panel>
  );
}

/* =========================================================
   GOLD PROFIT AND LOSS CHART
========================================================= */

function GoldProfitLossChart() {
  const lots = [0.01, 0.10, 0.50, 1.00];

  const priceMovement = 10;

  const maxValue =
    GOLD_CONTRACT_SIZE *
    priceMovement *
    USD_TO_SAR;

  return (
    <Panel
      title="حساب أرباح وخسائر تداول الذهب بالريال السعودي"
      subtitle="تأثير تحرك سعر الأونصة بمقدار 10 دولارات"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          القيم تمثل مقدار الربح أو الخسارة
          بحسب اتجاه حركة السوق والصفقة.
          لا تشمل تكاليف السبريد والعمولات
          أو رسوم التبييت.
        </>
      }
    >
      <div className="mx-3 mt-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-5 sm:mt-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          الربح أو الخسارة = فرق السعر
          × عدد الأونصات
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[23px] font-black text-[#e8bd64] sm:text-[32px]"
        >
          $10 × 10 oz = $100
        </div>

        <div
          dir="ltr"
          className="mt-1 text-[22px] font-black !text-white sm:text-[30px]"
        >
          $100 × 3.75 = 375 SAR
        </div>
      </div>

      <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-5">
        {lots.map((lot) => {
          const profit =
            lot *
            GOLD_CONTRACT_SIZE *
            priceMovement;

          const sarValue =
            profit * USD_TO_SAR;

          return (
            <div key={lot}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div
                  dir="ltr"
                  className="text-[12px] font-black text-[#102747] sm:text-[14px]"
                >
                  {lot.toFixed(2)} Lot
                </div>

                <div className="text-left">
                  <div
                    dir="ltr"
                    className="text-[15px] font-black text-[#102747] sm:text-[18px]"
                  >
                    {sar(profit)} SAR
                  </div>

                  <div
                    dir="ltr"
                    className="text-[10px] font-bold text-slate-500 sm:text-[12px]"
                  >
                    {usd(profit)}
                  </div>
                </div>
              </div>

              <div className="h-4 overflow-hidden rounded-md bg-[#edf3f9] sm:h-5">
                <div
                  className="h-full min-w-[3px] rounded-md bg-gradient-to-l from-[#c38f2c] to-[#e8bd64]"
                  style={{
                    width: `${
                      sarValue / maxValue * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN REQUIREMENTS
========================================================= */

function GoldMarginComparison() {
  const lots = 0.10;

  const ounces =
    lots * GOLD_CONTRACT_SIZE;

  const positionValue =
    ounces * EXAMPLE_GOLD_PRICE;

  const leverage = [20, 50, 100, 200];

  return (
    <Panel
      title="كم يبلغ الهامش المطلوب لفتح صفقة ذهب؟"
      subtitle="صفقة 0.10 لوت بسعر افتراضي يبلغ 4,000 دولار للأونصة"
      icon={<Calculator size={25} />}
      footer={
        <>
          نسب الرافعة المالية افتراضية
          لأغراض الشرح ولا تمثل عرضاً
          من وسيط معين. قد تختلف قواعد
          الهامش وتطبق الشركات متطلبات
          إضافية حسب ظروف السوق.
        </>
      }
    >
      <div className="mx-3 mt-3 rounded-xl bg-[#edf3f9] p-4 text-center sm:mx-4 sm:mt-4">
        <div className="text-[12px] font-black text-slate-600 sm:text-[14px]">
          القيمة الاسمية للصفقة
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[30px] font-black text-[#102747] sm:text-[38px]"
        >
          {usd(positionValue)}
        </div>

        <div
          dir="ltr"
          className="mt-1 text-[14px] font-bold text-[#176ac8] sm:text-[17px]"
        >
          {sar(positionValue)} SAR
        </div>
      </div>

      <div className="py-3">
        <ComparisonTable
          headers={[
            "الرافعة الافتراضية",
            "الهامش بالدولار",
            "الهامش بالريال",
          ]}
          rows={leverage.map((ratio) => ({
            label: `1:${ratio}`,

            values: [
              <span key="usd" dir="ltr">
                {usd(positionValue / ratio)}
              </span>,

              <span
                key="sar"
                dir="ltr"
                className="font-black text-[#176ac8]"
              >
                {sar(positionValue / ratio)} SAR
              </span>,
            ],
          }))}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   CAPITAL VS MARGIN
========================================================= */

function CapitalAndMarginExample() {
  return (
    <Panel
      title="الفرق بين رأس المال والهامش والمخاطرة"
      subtitle="مثال تعليمي لحساب رصيده 1,000 دولار"
      icon={<Wallet size={25} />}
      footer={
        <>
          المثال لا يمثل توصية بحجم حساب
          أو رافعة مالية أو صفقة معينة.
          قد تختلف الخسارة الفعلية عن
          التقدير بسبب الانزلاق السعري
          أو الفجوات وتكاليف التنفيذ.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {[
          {
            title: "رصيد الحساب",
            value: "$1,000",
            sar: "3,750 SAR",
            color: "text-[#102747]",
          },
          {
            title: "الهامش المطلوب",
            value: "$400",
            sar: "1,500 SAR",
            color: "text-[#176ac8]",
          },
          {
            title: "الهامش الحر الأولي",
            value: "$600",
            sar: "2,250 SAR",
            color: "text-[#102747]",
          },
          {
            title: "خسارة عند حركة 10 دولارات",
            value: "$100",
            sar: "375 SAR",
            color: "text-[#c34b45]",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
          >
            <div className="flex min-h-[40px] items-center justify-center text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[25px] font-black sm:text-[34px] ${item.color}`}
            >
              {item.value}
            </div>

            <div
              dir="ltr"
              className="mt-auto pt-2 text-[12px] font-bold text-slate-500 sm:text-[14px]"
            >
              {item.sar}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl border border-red-200 bg-red-50 p-3.5 sm:mx-4 sm:mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle
            size={22}
            className="shrink-0 text-[#c34b45]"
          />

          <div className="text-[13px] font-black text-[#c34b45]">
            خسارة تعادل 10% من رصيد الحساب
          </div>
        </div>

        <div
          dir="ltr"
          className="mt-3 h-4 overflow-hidden rounded-lg bg-red-100"
        >
          <div className="h-full w-[10%] rounded-lg bg-[#c34b45]" />
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
          صفقة بحجم 0.10 لوت ورافعة
          افتراضية 1:100، قبل احتساب
          رسوم التداول.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING COSTS
========================================================= */

function GoldCostBreakdown() {
  const costs = [
    {
      icon: ArrowLeftRight,

      title: "السبريد",

      english: "Spread",

      description:
        "الفرق بين سعر شراء الذهب وسعر بيعه على المنصة.",
    },
    {
      icon: CircleDollarSign,

      title: "العمولة",

      english: "Commission",

      description:
        "رسوم منفصلة قد تحتسب لكل لوت عند فتح الصفقة وإغلاقها.",
    },
    {
      icon: Moon,

      title: "رسوم التبييت",

      english: "Swap",

      description:
        "تكلفة أو تعديل تمويلي عند الاحتفاظ بالصفقة بعد موعد الترحيل.",
    },
    {
      icon: Wallet,

      title: "تحويل العملات",

      english: "Currency Conversion",

      description:
        "تكاليف محتملة عند تحويل الريال السعودي إلى عملة الحساب.",
    },
  ];

  return (
    <Panel
      title="التكاليف الرئيسية لتداول الذهب في السعودية"
      icon={<Coins size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {costs.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.english}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 break-words text-right text-[9px] font-bold text-slate-500 sm:text-[11px]"
                  >
                    {item.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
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
   GOLD SPREAD EXAMPLE
========================================================= */

function GoldSpreadExample() {
  return (
    <Panel
      title="كيفية حساب تكلفة سبريد الذهب"
      subtitle="مثال افتراضي على صفقة بحجم 0.10 لوت"
      icon={<Calculator size={25} />}
      footer={
        <>
          يفترض المثال ثبات فرق السعر
          عند التنفيذ. قد يتسع السبريد
          في أوقات الأخبار أو ضعف السيولة،
          وقد تختلف أسعار التنفيذ الفعلية.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#c34b45] sm:text-[14px]">
            سعر البيع — Bid
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[21px] font-black text-[#102747] sm:text-[32px]"
          >
            $4,000.00
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#14876b] sm:text-[14px]">
            سعر الشراء — Ask
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[21px] font-black text-[#102747] sm:text-[32px]"
          >
            $4,000.30
          </div>
        </div>
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold !text-white sm:text-[15px]">
          تكلفة السبريد = فرق السعر
          × عدد الأونصات
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[24px] font-black text-[#e8bd64] sm:text-[34px]"
        >
          $0.30 × 10 = $3
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[25px] font-black !text-white sm:text-[34px]"
        >
          11.25 SAR
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TOTAL TRADING COST EXAMPLE
========================================================= */

function TotalGoldCostExample() {
  const grossProfit = 100;

  const spread = 3;

  const commission = 0.70;

  const swap = 4;

  const totalCost =
    spread + commission + swap;

  const netProfit =
    grossProfit - totalCost;

  return (
    <Panel
      title="كم تبلغ التكلفة الفعلية لصفقة الذهب؟"
      subtitle="مثال افتراضي يشمل السبريد والعمولة والتبييت"
      icon={<Wallet size={25} />}
      footer={
        <>
          الربح الإجمالي في المثال محسوب
          قبل السبريد. لا تخصم السبريد مرة
          أخرى إذا كان الربح محسوباً من
          أسعار التنفيذ الفعلية. الأرقام
          لا تخص أي وسيط مدرج في المقالة.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "عنصر التكلفة",
          "بالدولار",
          "بالريال السعودي",
        ]}
        rows={[
          {
            label: "السبريد",
            values: [
              <span key="usd" dir="ltr">
                {usd(spread)}
              </span>,
              <span key="sar" dir="ltr">
                {sar(spread)} SAR
              </span>,
            ],
          },
          {
            label: "عمولة فتح وإغلاق الصفقة",
            values: [
              <span key="usd" dir="ltr">
                {usd(commission)}
              </span>,
              <span key="sar" dir="ltr">
                {sar(commission)} SAR
              </span>,
            ],
          },
          {
            label: "رسوم التبييت المفترضة",
            values: [
              <span key="usd" dir="ltr">
                {usd(swap)}
              </span>,
              <span key="sar" dir="ltr">
                {sar(swap)} SAR
              </span>,
            ],
          },
          {
            label: "إجمالي التكلفة",
            values: [
              <span
                key="usd"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                {usd(totalCost)}
              </span>,
              <span
                key="sar"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                {sar(totalCost)} SAR
              </span>,
            ],
          },
        ]}
      />

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 text-center sm:p-5">
          <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
            الربح الإجمالي
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[27px] font-black text-[#102747] sm:text-[36px]"
          >
            {usd(grossProfit)}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-bold text-slate-500 sm:text-[15px]"
          >
            {sar(grossProfit)} SAR
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
          <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
            الربح الصافي
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[27px] font-black text-[#14876b] sm:text-[36px]"
          >
            {usd(netProfit)}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-bold text-[#14876b] sm:text-[15px]"
          >
            {sar(netProfit)} SAR
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING HOURS IN SAUDI ARABIA
========================================================= */

function SaudiGoldTradingHours() {
  const sessions = [
    {
      name: "جلسة طوكيو",
      flag: "jp",
      winter: "03:00 – 12:00",
      summer: "03:00 – 12:00",
      description: "الجلسة الآسيوية",
    },
    {
      name: "جلسة لندن",
      flag: "gb",
      winter: "11:00 – 20:00",
      summer: "10:00 – 19:00",
      description: "الجلسة الأوروبية",
    },
    {
      name: "جلسة نيويورك",
      flag: "us",
      winter: "16:00 – 01:00",
      summer: "15:00 – 00:00",
      description: "الجلسة الأمريكية",
    },
  ];

  return (
    <Panel
      title="جلسات الأسواق العالمية بتوقيت السعودية"
      subtitle="توقيت الرياض UTC+3"
      icon={<Clock3 size={25} />}
      footer={
        <>
          تمثل الأوقات الجلسات الرئيسية
          لأسواق العملات والسيولة العالمية،
          وليست بالضرورة ساعات فتح وإغلاق
          عقد الذهب لدى الوسيط. نهاية جلسة
          نيويورك عند 01:00 أو 00:00 تكون
          في اليوم التالي. قد تختلف فترات
          التداخل خلال أسابيع تغيير التوقيت
          الصيفي في أمريكا وأوروبا.
        </>
      }
    >
      <div className="space-y-3 p-3 sm:p-4">
        {sessions.map((session) => (
          <div
            key={session.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef]"
          >
            <div className="flex items-center gap-3 bg-[#edf3f9] px-3 py-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://flagcdn.com/w80/${session.flag}.png`}
                alt={session.name}
                width={42}
                height={28}
                loading="lazy"
                className="!m-0 h-[28px] w-[42px] shrink-0 object-contain"
              />

              <div className="min-w-0">
                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {session.name}
                </div>

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  {session.description}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 bg-white">
              <div className="p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
                  التوقيت الشتوي
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-[15px] font-black text-[#102747] sm:text-[21px]"
                >
                  {session.winter}
                </div>
              </div>

              <div className="p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
                  التوقيت الصيفي
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-[15px] font-black text-[#176ac8] sm:text-[21px]"
                >
                  {session.summer}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <Clock3
              size={22}
              className="shrink-0 text-amber-700"
            />

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              فترة تداخل لندن ونيويورك
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="text-center">
              <div className="text-[11px] font-bold text-amber-800">
                شتاءً
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[18px] font-black text-amber-900 sm:text-[25px]"
              >
                16:00 – 20:00
              </div>
            </div>

            <div className="text-center">
              <div className="text-[11px] font-bold text-amber-800">
                صيفاً
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[18px] font-black text-amber-900 sm:text-[25px]"
              >
                15:00 – 19:00
              </div>
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            عادة ما تكون هذه الفترة نشطة
            من حيث السيولة والحركة السعرية،
            لكن ارتفاع النشاط لا يعني
            انخفاض المخاطر أو ضمان الأرباح.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SELECTED BROKER LOGOS
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[90px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[105px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          decoding="async"
          className="!m-0 block h-full w-full max-w-[235px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[20px] font-black text-[#102747]"
        >
          {broker.displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   FIRST COMMERCIAL PLACEMENT
   EXNESS — XS — EQUITI
========================================================= */

function FeaturedGoldBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="شركات عالمية توفر تداول الذهب XAU/USD"
      subtitle="شركات مختارة من دليل بروكر العرب"
      icon={<Coins size={26} />}
    >
      <div className="border-b border-amber-200 bg-amber-50 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={19}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            عرض هذه الشركات لا يعني حصولها
            على ترخيص سعودي أو تأكيد أهليتها
            لخدمة المقيمين في المملكة.
            تحقق من الترخيص المحلي ونطاق
            النشاط والكيان المتعاقد معه
            قبل استخدام روابط التسجيل.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 lg:grid-cols-3 lg:gap-3 sm:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-3 lg:flex-col lg:gap-2">
              <div className="w-[53%] min-w-0 shrink-0 lg:w-full">
                <BrokerLogo
                  broker={broker}
                />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div
                  dir="ltr"
                  className="break-words text-[17px] font-black leading-6 text-[#102747] sm:text-[19px]"
                >
                  {broker.displayName}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <Star
                    size={21}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[29px] font-black leading-none text-[#102747] sm:text-[32px]"
                  >
                    {formatRating(
                      broker.rating
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-center text-[11px] font-black leading-5 text-amber-800 sm:text-[12px]">
              <Coins
                size={17}
                className="shrink-0"
              />

              تداول الذهب والمعادن
            </div>

            <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {broker.description}
            </div>

            <div className="mt-auto pt-4">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[45px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2.5 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={15}
                    className="shrink-0"
                  />
                </Link>

                {hasValidReferral(broker) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`فتح حساب مع ${broker.displayNameAr} بعد التحقق من الأهلية والترخيص`}
                    className="!flex min-h-[45px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2.5 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#10735b]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[45px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    الرابط غير متاح
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={17}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            إفصاح تجاري: قد يحصل بروكر العرب
            على مقابل من روابط الإحالة.
            الشركات المعروضة مختارة لأغراض
            العرض التجاري وليست ترتيباً
            لأقل شركات تداول الذهب تكلفة.
            التقييمات المعروضة هي التقييمات
            العامة للشركات. تختلف شروط
            التداول والأهلية والتراخيص
            حسب الدولة والكيان القانوني.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
========================================================= */

function GoldBrokersCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
          <Coins
            size={31}
            className="text-[#e8bd64] sm:h-10 sm:w-10"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-black leading-7 !text-white sm:text-[22px] sm:leading-9">
            قارن شركات تداول الذهب
            قبل اختيار حسابك
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            استكشف تقييمات الوسطاء
            والحسابات وشروط التداول
            والتراخيص، وتعرف على الفروق
            بين شركات الوساطة العالمية.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.bestGoldBrokers}
          className="!flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <Coins size={18} className="shrink-0" />

          أفضل منصات تداول الذهب

          <ArrowLeft size={16} className="shrink-0" />
        </Link>

        <Link
          href={LINKS.saudiBrokers}
          className="!flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://flagcdn.com/w80/sa.png"
            alt="علم السعودية"
            width={24}
            height={16}
            loading="lazy"
            className="!m-0 h-[16px] w-[24px] shrink-0 object-contain"
          />

          شركات التداول في السعودية

          <ArrowLeft size={16} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ISLAMIC GOLD TRADING ACCOUNTS
========================================================= */

function IslamicGoldAccountComparison() {
  return (
    <Panel
      title="تداول الذهب بحساب تقليدي أو حساب إسلامي"
      icon={<Scale size={25} />}
      footer={
        <>
          الحساب الإسلامي لا يضمن وحده
          التوافق الشرعي لطبيعة عقد الذهب
          أو طريقة التداول. تختلف شروط
          الإعفاء بين الشركات والكيانات
          القانونية والأدوات المالية.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "عنصر المقارنة",
          "الحساب التقليدي",
          "الحساب الإسلامي",
        ]}
        rows={[
          {
            label: "رسوم تبييت الذهب",
            values: [
              "قد تطبق",
              "إعفاء للصفقات المؤهلة وفق الشروط",
            ],
          },
          {
            label: "السبريد",
            values: [
              "حسب نوع الحساب",
              "حسب نوع الحساب",
            ],
          },
          {
            label: "العمولة",
            values: [
              "قد تطبق",
              "قد تطبق",
            ],
          },
          {
            label: "الرسوم الإدارية",
            values: [
              "حسب سياسة الشركة",
              "قد تطبق بدلاً من السواب",
            ],
          },
          {
            label: "مدة الإعفاء",
            values: [
              "لا يوجد إعفاء بالضرورة",
              "قد تكون محددة أو ممتدة",
            ],
          },
          {
            label: "الأهلية",
            values: [
              "شروط التسجيل المعتادة",
              "حسب الدولة وشروط الوسيط",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING RISK CHECKLIST
========================================================= */

function GoldRiskChecklist() {
  const items = [
    {
      icon: Layers3,

      title: "حجم الصفقة",

      description:
        "تأكد من قيمة اللوت وعدد الأونصات والمبلغ المعرض للخسارة.",
    },
    {
      icon: AlertTriangle,

      title: "الرافعة المالية",

      description:
        "قد تؤدي المراكز الكبيرة مقارنة برصيد الحساب إلى خسائر سريعة.",
    },
    {
      icon: CalendarDays,

      title: "الأخبار الاقتصادية",

      description:
        "قد ترتفع تقلبات الذهب والسبريد أثناء صدور البيانات المهمة.",
    },
    {
      icon: ShieldCheck,

      title: "مخاطر التنفيذ",

      description:
        "أوامر وقف الخسارة لا تضمن دائماً التنفيذ عند السعر المحدد.",
    },
  ];

  return (
    <Panel
      title="أهم مخاطر تداول الذهب التي يجب فهمها"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   RELATED ARTICLES AND TOOLS
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "كيفية تداول الذهب للمبتدئين",

      href: LINKS.goldBeginners,

      icon: BookOpen,
    },
    {
      title: "كيفية حساب أرباح وخسائر الذهب",

      href: LINKS.goldProfitLoss,

      icon: Calculator,
    },
    {
      title: "توقعات أسعار الذهب 2027",

      href: LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title: "تأثير عوائد السندات الأمريكية على الذهب",

      href: LINKS.treasuryYields,

      icon: Landmark,
    },
    {
      title: "أفضل أوقات تداول الذهب",

      href: LINKS.goldTradingHours,

      icon: Clock3,
    },
    {
      title: "مقارنة حسابات التداول",

      href: LINKS.compareAccounts,

      icon: Scale,
    },
  ];

  return (
    <Panel
      title="أدلة وأدوات إضافية لتداول الذهب"
      icon={<Layers3 size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={22} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </span>

              <ArrowLeft
                size={16}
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
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name: "هيئة السوق المالية السعودية",

      description:
        "السجل الرسمي لمؤسسات السوق المالية المرخص لها في المملكة العربية السعودية.",

      url:
        "https://cma.org.sa/Market/AuthorisedPersons/Pages/default.aspx",
    },
    {
      name: "البنك المركزي السعودي",

      description:
        "أسعار الصرف الرسمية للريال السعودي مقابل العملات الأجنبية.",

      url:
        "https://www.sama.gov.sa/ar-sa/Currency/FinExc/Pages/Currency.aspx",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="shrink-0 text-[#176ac8]"
        />

        المصادر الرسمية
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "كيف يمكن تداول الذهب في السعودية عبر الإنترنت؟",

    answer:
      "يعتمد تداول الذهب عبر منصات الوساطة عادة على عقود الفروقات المرتبطة بسعر XAU/USD. وقبل فتح الحساب يجب التحقق من الترخيص ونطاق النشاط المسموح به داخل السعودية، ثم مراجعة مواصفات عقد الذهب والسبريد والعمولات والهامش المطلوب ومخاطر التداول.",
  },
  {
    question:
      "كم أقل مبلغ لتداول الذهب في السعودية؟",

    answer:
      "لا يوجد مبلغ موحد لجميع شركات التداول. يختلف الحد الأدنى للإيداع والهامش المطلوب حسب الوسيط وحجم العقد والرافعة المالية. وقد يكون الهامش المطلوب منخفضاً، لكن ذلك لا يعني أن رصيداً صغيراً يكفي لتحمل تقلبات الذهب أو تكاليف الصفقة.",
  },
  {
    question:
      "كم يساوي 0.01 لوت من الذهب؟",

    answer:
      "إذا كان عقد الذهب القياسي يعادل 100 أونصة لكل لوت، فإن 0.01 لوت يعادل تعرضاً سعرياً لأونصة واحدة. وفي هذه الحالة يؤدي تحرك سعر الذهب بمقدار دولار واحد إلى ربح أو خسارة دولار واحد، أي نحو 3.75 ريال سعودي قبل التكاليف. يجب التحقق من حجم العقد الفعلي لدى الوسيط.",
  },
  {
    question:
      "هل تداول الذهب عبر شركات الفوركس قانوني في السعودية؟",

    answer:
      "يجب التمييز بين تداول الذهب عبر عقود الفروقات وبين شراء الذهب الفعلي، والتحقق من الترخيص السعودي ونطاق النشاط المسموح به للجهة المقدمة للخدمة. لا يكفي حصول الشركة على ترخيص دولي لإثبات صلاحيتها لتقديم خدمات الوساطة داخل المملكة.",
  },
  {
    question:
      "ما أفضل وقت لتداول الذهب بتوقيت السعودية؟",

    answer:
      "غالباً تزداد سيولة الذهب خلال الجلستين الأوروبية والأمريكية، خصوصاً فترة تداخلهما من نحو الرابعة إلى الثامنة مساءً بتوقيت السعودية خلال الشتاء، ومن الثالثة إلى السابعة مساءً خلال الصيف عند تزامن التوقيت الصيفي في أوروبا وأمريكا. ارتفاع السيولة لا يضمن الربح، وقد تختلف ساعات التداول الفعلية حسب الوسيط.",
  },
  {
    question:
      "هل يمكن تداول الذهب دون رسوم تبييت في السعودية؟",

    answer:
      "توفر بعض شركات الوساطة حسابات إسلامية أو خيارات للإعفاء من السواب للعملاء المؤهلين. لكن يجب التأكد من شمول الذهب ضمن الإعفاء ومدته وأي رسوم إدارية بديلة. كما أن الإعفاء من رسوم التبييت لا يعني بالضرورة أن جميع معاملات الحساب متوافقة مع الأحكام الشرعية.",
  },
  {
    question:
      "كيف أحسب أرباح تداول الذهب بالريال السعودي؟",

    answer:
      "في عقد الفروقات المسعر بالدولار، يحسب الربح الإجمالي أو الخسارة من فرق سعر الدخول والخروج مضروباً في عدد الأونصات، مع مراعاة اتجاه الصفقة. ثم تخصم التكاليف غير المحتسبة مسبقاً ويحول الناتج إلى الريال السعودي وفق سعر الصرف المعتمد. ويمكن استخدام 3.75 ريال لكل دولار في الأمثلة التقريبية.",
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
        __html: JSON.stringify(
          schema
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function GoldTradingSaudiPage() {
  const brokers =
    await getSelectedBrokers();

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
            يحظى الذهب باهتمام واسع لدى
            المتداولين في السعودية، سواء
            بسبب ارتباطه بالأسواق العالمية
            أو تأثر أسعاره بقرارات الفائدة
            الأمريكية والتضخم وتحركات الدولار.
            وتوفر منصات الفوركس وعقود الفروقات
            إمكانية المضاربة على حركة سعره
            دون امتلاك المعدن الفعلي.
          </Paragraph>

          <Paragraph>
            لكن فهم طريقة تداول الذهب
            لا يقتصر على توقع ارتفاع السعر
            أو انخفاضه، بل يتطلب معرفة
            حجم العقد والهامش والرافعة
            المالية والسبريد والعمولات
            ورسوم الاحتفاظ بالصفقات.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نستعرض{" "}
            <Strong>
              كيفية تداول الذهب في السعودية
              عبر شركات الوساطة
            </Strong>
            ، مع أمثلة حسابية بالدولار
            والريال السعودي، وشرح تكاليف
            التداول والتراخيص والحسابات
            الإسلامية، وكيفية مقارنة
            شروط الشركات المختلفة.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="gold-trading-saudi"
        eyebrow="أساسيات تداول الذهب"
        title="ما هو تداول الذهب في السعودية عبر شركات الوساطة؟"
      >
        <Paragraph>
          يشير تداول الذهب عبر منصات
          الفوركس إلى المضاربة على
          حركة سعر المعدن النفيس،
          وغالباً ما تكون الأداة
          المستخدمة عقد فروقات
          يحمل الرمز XAU/USD.
        </Paragraph>

        <Paragraph>
          يرمز XAU إلى الذهب، بينما
          يشير USD إلى الدولار الأمريكي.
          ويعبر السعر المعروض عن قيمة
          أونصة الذهب بالدولار، وفق
          مواصفات الأداة المالية لدى
          الوسيط.
        </Paragraph>

        <GoldQuoteIllustration />

        <Paragraph>
          عند تداول الذهب عبر عقود
          الفروقات، لا يشتري المتداول
          سبيكة ذهبية ولا تنتقل إليه
          ملكية المعدن. بل يتغير ربحه
          أو خسارته بحسب فرق السعر
          وحجم المركز المالي، بعد
          احتساب تكاليف التداول.
        </Paragraph>

        <Paragraph>
          وللمبتدئين الذين يرغبون في
          فهم خصائص هذه السوق، يمكن
          الرجوع إلى دليل{" "}
          <InternalLink href={LINKS.goldBeginners}>
            كيفية تداول الذهب للمبتدئين
          </InternalLink>
          .
        </Paragraph>

        <Note title="الفرق بين تداول الذهب وامتلاك الذهب">
          تداول عقود الفروقات لا يمنحك
          ملكية الذهب الفعلي، ويختلف
          عن شراء المعدن والاحتفاظ به.
          يركز هذا الدليل حصراً على
          تداول الذهب عبر شركات الوساطة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="gold-trading-methods"
        eyebrow="طرق تداول الذهب"
        title="طرق تداول الذهب عبر شركات الفوركس"
      >
        <Paragraph>
          يستطيع المتداول من خلال
          منصات عقود الفروقات فتح
          مركز شراء عند توقع ارتفاع
          الذهب، أو مركز بيع عند
          توقع انخفاضه، ضمن شروط
          الأداة المالية المتاحة.
        </Paragraph>

        <BuySellGold />

        <SubHeading>
          التداول اليومي على الذهب
        </SubHeading>

        <Paragraph>
          يعتمد التداول اليومي على
          فتح الصفقات وإغلاقها خلال
          فترات قصيرة، وقد لا تترتب
          عليه رسوم تبييت تقليدية
          إذا أغلقت الصفقة قبل موعد
          الترحيل. وفي المقابل، قد
          تؤثر كثرة الصفقات وتكاليف
          التنفيذ على النتيجة الإجمالية.
        </Paragraph>

        <SubHeading>
          تداول الذهب على المدى المتوسط
        </SubHeading>

        <Paragraph>
          يحتفظ بعض المتداولين بصفقات
          الذهب لعدة أيام أو أسابيع،
          ولذلك تصبح رسوم التبييت
          والتغيرات في الهامش ومخاطر
          تحركات الأسعار خارج أوقات
          السيولة المرتفعة أكثر أهمية.
        </Paragraph>

        <SubHeading>
          منصات تداول الذهب
        </SubHeading>

        <Paragraph>
          توفر شركات الوساطة منصات
          مثل MetaTrader 4 وMetaTrader 5
          ومنصات خاصة بها. ويمكن من
          خلالها متابعة أسعار الذهب،
          والاطلاع على مواصفات العقد
          وإدارة الصفقات وأوامر التداول.
        </Paragraph>

        <Paragraph>
          ويمكن استخدام الحساب التجريبي
          لفهم آلية المنصة وحجم العقد،
          مع الانتباه إلى أن نتائج
          التداول التجريبي قد تختلف
          عن التنفيذ في الحساب الحقيقي.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="gold-trading-regulation"
        eyebrow="التراخيص والتنظيم المالي"
        title="هل تداول الذهب عبر شركات الفوركس قانوني في السعودية؟"
      >
        <Paragraph>
          يخضع تقديم الخدمات المالية
          وأعمال الأوراق المالية داخل
          السعودية للأنظمة الرقابية
          المعمول بها، وتتيح هيئة
          السوق المالية سجلاً رسمياً
          للتحقق من المؤسسات المرخص
          لها ونطاق أنشطتها.
        </Paragraph>

        <Paragraph>
          كما تحذر الجهات السعودية
          المختصة من التعامل مع الجهات
          التي تقدم خدمات الفوركس
          والأوراق المالية دون الترخيص
          المطلوب.
        </Paragraph>

        <Paragraph>
          وقد تحمل شركة وساطة عالمية
          تراخيص من جهات رقابية أجنبية،
          لكن الترخيص الدولي لا يمنحها
          تلقائياً الحق في تقديم
          خدمات مالية داخل المملكة.
        </Paragraph>

        <LicenseChecklist />

        <Paragraph>
          قبل التسجيل لدى أي شركة،
          ينبغي معرفة الكيان القانوني
          الذي سيصدر اتفاقية الحساب،
          والتحقق من الترخيص ونطاق
          الأنشطة والحقوق المتاحة
          للعملاء المقيمين في السعودية.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على التفاصيل
          التنظيمية من خلال مقالتي{" "}
          <InternalLink href={LINKS.saudiForexLegal}>
            هل تداول الفوركس قانوني في السعودية؟
          </InternalLink>{" "}
          و{" "}
          <InternalLink href={LINKS.verifyLicense}>
            كيفية التحقق من ترخيص شركة تداول
          </InternalLink>
          .
        </Paragraph>

        <WarningBox title="الترخيص الدولي لا يعادل الترخيص السعودي">
          لا يعتبر توفر موقع إلكتروني
          باللغة العربية، أو قبول التسجيل
          من السعودية، أو وجود حساب إسلامي،
          دليلاً كافياً على الترخيص المحلي.
          يجب التحقق من الجهات الرسمية
          قبل التعامل مع أي وسيط.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="how-to-trade-gold"
        eyebrow="حساب عقود الذهب"
        title="كيفية تداول الذهب XAU/USD وحساب حجم الصفقة"
      >
        <Paragraph>
          يتم تحديد حجم صفقة الذهب
          باستخدام اللوت Lot، وهو وحدة
          قياس لحجم المركز المالي.
          وفي كثير من عقود الذهب،
          يعادل اللوت القياسي الواحد
          100 أونصة، لكن هذا الحجم
          ليس موحداً لدى جميع الوسطاء.
        </Paragraph>

        <GoldLotSizeTable />

        <SubHeading>
          كيفية معرفة حجم عقد الذهب
        </SubHeading>

        <Paragraph>
          على منصة MT5 أو MT4، يمكن
          فتح مواصفات رمز الذهب من
          نافذة Market Watch ثم
          Specification، والاطلاع على
          خانة Contract Size إلى جانب
          الحد الأدنى لحجم الصفقة
          وقيمة النقطة.
        </Paragraph>

        <SubHeading>
          حساب أرباح وخسائر الذهب بالريال السعودي
        </SubHeading>

        <Paragraph>
          إذا كان حجم الصفقة 0.10 لوت
          وفق عقد قياسي يعادل 100 أونصة،
          فإن الصفقة تمثل تعرضاً سعرياً
          لعشر أونصات. وعند تحرك السعر
          بمقدار عشرة دولارات للأونصة،
          يصبح مقدار الربح أو الخسارة
          100 دولار، أي نحو 375 ريالاً
          سعودياً قبل التكاليف.
        </Paragraph>

        <GoldProfitLossChart />

        <Paragraph>
          نشرح المزيد من الأمثلة
          وطريقة حساب اللوت وقيمة
          النقطة ووقف الخسارة في
          دليل{" "}
          <InternalLink href={LINKS.goldProfitLoss}>
            كيفية حساب أرباح وخسائر تداول الذهب
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="gold-trading-capital"
        eyebrow="رأس المال والهامش"
        title="كم تحتاج من المال لتداول الذهب في السعودية؟"
      >
        <Paragraph>
          يختلف المبلغ اللازم لفتح
          حساب تداول عن المبلغ المطلوب
          لفتح صفقة ذهب، كما يختلف
          كلاهما عن رأس المال اللازم
          لتحمل المخاطر والتقلبات.
        </Paragraph>

        <Paragraph>
          تسمح الرافعة المالية بفتح
          مراكز تتجاوز قيمتها الاسمية
          رصيد الحساب، ويطلق على
          المبلغ المحجوز مقابل المركز
          اسم الهامش.
        </Paragraph>

        <GoldMarginComparison />

        <Paragraph>
          يوضح المثال أن فتح صفقة
          بقيمة اسمية تبلغ 40 ألف
          دولار قد يتطلب هامشاً
          قدره 400 دولار عند استخدام
          رافعة افتراضية 1:100.
          لكن هذا لا يعني أن الخسارة
          المحتملة محدودة بمبلغ الهامش.
        </Paragraph>

        <CapitalAndMarginExample />

        <Paragraph>
          يمكن استخدام{" "}
          <InternalLink href={LINKS.marginCalculator}>
            حاسبة الهامش في الفوركس والذهب
          </InternalLink>{" "}
          لتقدير متطلبات الهامش، بعد
          التأكد من مواصفات العقد
          والرافعة المطبقة على الحساب.
        </Paragraph>

        <Note title="الحد الأدنى للإيداع ليس رأس المال المناسب للتداول">
          قد تسمح شركة بفتح حساب بمبلغ
          منخفض، لكن تقلبات الذهب قد
          تجعل هذا المبلغ غير كافٍ
          لتحمل تغيرات الأسعار.
          لا يوجد حد موحد لرأس المال
          يضمن سلامة الحساب أو نجاح
          التداول.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="gold-trading-costs"
        eyebrow="رسوم وتكاليف التداول"
        title="ما هي تكاليف تداول الذهب في السعودية؟"
      >
        <Paragraph>
          تختلف تكاليف تداول الذهب
          بحسب الشركة ونوع الحساب
          وحجم الصفقة ومدة الاحتفاظ
          بها. ولا ينبغي تقييم التكلفة
          اعتماداً على السبريد وحده.
        </Paragraph>

        <GoldCostBreakdown />

        <SubHeading>
          أولاً: سبريد الذهب
        </SubHeading>

        <Paragraph>
          يمثل السبريد الفرق بين سعر
          الشراء وسعر البيع، وتتحدد
          تكلفته الفعلية بضرب فرق
          السعر في عدد الأونصات
          التي يمثلها المركز المالي.
        </Paragraph>

        <GoldSpreadExample />

        <SubHeading>
          ثانياً: عمولات التداول
        </SubHeading>

        <Paragraph>
          قد توفر بعض الحسابات سبريداً
          دون عمولة منفصلة، بينما
          توفر حسابات أخرى فروقات
          سعرية أقل مقابل عمولة
          تحتسب حسب حجم الصفقة.
          ومن المهم معرفة ما إذا
          كانت العمولة لكل جانب
          أم تشمل فتح الصفقة وإغلاقها.
        </Paragraph>

        <SubHeading>
          ثالثاً: رسوم تبييت الذهب
        </SubHeading>

        <Paragraph>
          قد تطبق رسوم تمويل عند
          الاحتفاظ بصفقات الذهب بعد
          موعد الترحيل اليومي لدى
          الوسيط. وقد تتضمن بعض الأيام
          مضاعفات للتمويل وفق جدول
          الأداة المالية.
        </Paragraph>

        <Paragraph>
          لمعرفة آلية احتساب هذه الرسوم،
          راجع دليل{" "}
          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>
          ، مع الانتباه إلى أن
          مواصفات حساب السواب على
          الذهب قد تختلف عن أزواج
          العملات.
        </Paragraph>

        <SubHeading>
          رابعاً: تحويل الريال السعودي
        </SubHeading>

        <Paragraph>
          عندما يكون حساب التداول
          مقوماً بالدولار الأمريكي،
          قد يحتاج العميل إلى تحويل
          مبالغ الإيداع والسحب بين
          الدولار والريال السعودي.
          وقد تضاف رسوم مصرفية أو
          تكاليف تحويل بحسب وسيلة الدفع.
        </Paragraph>

        <TotalGoldCostExample />

        <Paragraph>
          ويمكن استخدام صفحة{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>{" "}
          للتعرف على الفروق بين
          الحسابات المدرجة، مع مراجعة
          مواصفات الذهب الفعلية
          لدى الشركة قبل اتخاذ القرار.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-trading-hours"
        eyebrow="جلسات الأسواق العالمية"
        title="أفضل أوقات تداول الذهب بتوقيت السعودية"
      >
        <Paragraph>
          يتداول الذهب عبر كثير من
          شركات عقود الفروقات خلال
          معظم ساعات أيام العمل
          الأسبوعية، مع فترات توقف
          يومية أو أسبوعية تختلف
          حسب مواصفات العقد.
        </Paragraph>

        <Paragraph>
          وبالنسبة للمتداول في السعودية،
          تزداد أهمية متابعة الجلستين
          الأوروبية والأمريكية،
          خصوصاً خلال فترات التداخل
          وصدور البيانات الاقتصادية.
        </Paragraph>

        <SaudiGoldTradingHours />

        <Paragraph>
          يمكن متابعة{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات تداول الأسواق العالمية
          </InternalLink>{" "}
          وفق توقيت السعودية، والاطلاع
          على الدراسة التفصيلية حول{" "}
          <InternalLink href={LINKS.goldTradingHours}>
            أفضل أوقات تداول الذهب خلال اليوم
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          ما الأخبار التي تؤثر على الذهب؟
        </SubHeading>

        <Paragraph>
          يتأثر الذهب بعدة عوامل،
          من أهمها قرارات الاحتياطي
          الفيدرالي الأمريكي وبيانات
          التضخم والوظائف وحركة الدولار
          وعوائد السندات الأمريكية.
          وقد تؤدي المفاجآت الاقتصادية
          إلى تغيرات سريعة في الأسعار.
        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href={LINKS.economicCalendar}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:bg-blue-50"
          >
            <CalendarDays
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black text-[#102747]">
                التقويم الاقتصادي
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                متابعة مواعيد الأخبار المؤثرة على الذهب
              </div>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>

          <Link
            href={LINKS.treasuryYields}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:bg-blue-50"
          >
            <Landmark
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747]">
                عوائد السندات الأمريكية والذهب
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                فهم العلاقة بين العوائد وأسعار الذهب
              </div>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <Paragraph>
          وقد تكون فترات النشاط المرتفع
          مناسبة لبعض الاستراتيجيات
          وغير مناسبة لاستراتيجيات أخرى.
          لذلك لا يوجد وقت واحد يضمن
          تحقيق نتائج أفضل لجميع
          المتداولين.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="شركات ومنصات تداول الذهب"
        title="كيفية مقارنة شركات تداول الذهب والحسابات"
      >
        <Paragraph>
          عند مقارنة شركات تداول الذهب،
          من المهم النظر إلى مواصفات
          عقد XAU/USD بشكل مستقل،
          لأن شروط تداول الذهب قد
          تختلف عن شروط تداول أزواج
          العملات لدى الشركة نفسها.
        </Paragraph>

        <Paragraph>
          ومن بين العناصر المهمة
          في المقارنة الترخيص ونطاق
          النشاط، والحد الأدنى للصفقة،
          والسبريد والعمولات ورسوم
          التبييت ومتطلبات الهامش
          وجودة تنفيذ الأوامر.
        </Paragraph>

        <FeaturedGoldBrokers
          brokers={brokers}
        />

        <SubHeading>
          ما الذي يجب التحقق منه قبل فتح الحساب؟
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            "الترخيص المحلي ونطاق النشاط المسموح به.",
            "الكيان القانوني الذي سيصدر اتفاقية الحساب.",
            "حجم عقد الذهب والحد الأدنى للوت.",
            "تكلفة السبريد والعمولة ورسوم الاحتفاظ.",
            "الرافعة والهامش المطبقان على الذهب.",
            "شروط الإعفاء من السواب على الذهب تحديداً.",
            "تكاليف الإيداع والسحب وتحويل العملات.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                {item}
              </span>
            </div>
          ))}
        </div>

        <GoldBrokersCTA />

        <Paragraph>
          لا ينبغي الاعتماد على شهرة
          الشركة أو حجم الرافعة المالية
          المتاحة بوصفهما معيارين
          كافيين للاختيار. كما يمكن
          أن يكون أحد الحسابات أقل
          تكلفة للصفقات اليومية،
          بينما تختلف النتيجة عند
          الاحتفاظ بالصفقات لفترات طويلة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="islamic-accounts-and-risk"
        eyebrow="الحسابات الإسلامية وإدارة المخاطر"
        title="تداول الذهب بالحساب الإسلامي ومخاطر الرافعة المالية"
      >
        <Paragraph>
          تقدم بعض شركات الفوركس
          خيارات حسابات إسلامية
          للمتداولين المؤهلين في
          السعودية وغيرها من الدول
          العربية، بهدف الإعفاء
          من رسوم التبييت التقليدية
          على الصفقات المشمولة.
        </Paragraph>

        <IslamicGoldAccountComparison />

        <Paragraph>
          من المهم عدم افتراض أن
          الإعفاء من السواب على أزواج
          العملات يشمل الذهب تلقائياً.
          فقد تختلف الأدوات المشمولة
          ومدة الإعفاء والرسوم الإدارية
          البديلة بحسب نوع الحساب.
        </Paragraph>

        <Paragraph>
          كذلك فإن تسمية الحساب
          بالإسلامي لا تحسم وحدها
          مسألة التوافق الشرعي،
          لأن طبيعة العقد وآلية
          الملكية والتسوية وغيرها
          من الشروط قد تكون ذات
          أهمية شرعية أيضاً.
        </Paragraph>

        <SubHeading>
          مخاطر تداول الذهب باستخدام الرافعة
        </SubHeading>

        <Paragraph>
          قد يتحرك الذهب بصورة حادة
          خلال فترة زمنية قصيرة.
          وعند استخدام حجم مركز
          كبير مقارنة برصيد الحساب،
          يمكن أن تؤدي حركة سعرية
          محدودة إلى خسارة نسبة
          كبيرة من رأس المال.
        </Paragraph>

        <GoldRiskChecklist />

        <Paragraph>
          توضح مقالة{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>{" "}
          كيفية تأثير حجم المركز
          والهامش على مستوى المخاطرة
          واحتمال الإغلاق الإجباري
          للصفقات.
        </Paragraph>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          يتطلب تداول الذهب في السعودية
          عبر شركات الوساطة فهماً
          واضحاً لطبيعة الأداة المالية
          والتراخيص وتكاليف التنفيذ
          والتمويل وحجم المخاطر.
          ولا يكفي البحث عن أقل سبريد
          أو أعلى رافعة مالية للحكم
          على ملاءمة الحساب.
        </Paragraph>

        <Paragraph>
          ويمكن الاستفادة من أدوات
          بروكر العرب ومراجعات الشركات
          والأدلة التعليمية لفهم
          هذه الفروق، مع متابعة
          العوامل الاقتصادية المؤثرة
          على الذهب وعدم اعتبار{" "}
          <InternalLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب
          </InternalLink>{" "}
          ضماناً لاتجاه السوق مستقبلاً.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول تداول الذهب في السعودية"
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

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>تنويه المخاطر:</strong>{" "}

            جميع الأمثلة الحسابية الواردة
            في المقالة افتراضية ولأغراض
            تعليمية، ولا تمثل أسعاراً
            لحظية أو عروضاً فعلية من
            شركات التداول. ينطوي تداول
            الذهب عبر عقود الفروقات
            والرافعة المالية على مخاطر
            مرتفعة، وقد يؤدي إلى خسارة
            رأس المال أو أكثر منه بحسب
            شروط الحساب والحماية المطبقة.
            لا يقدم بروكر العرب خدمات
            وساطة مالية مباشرة، ولا يمثل
            عرض الشركات تأكيداً لترخيصها
            المحلي أو توصية بفتح حساب.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */