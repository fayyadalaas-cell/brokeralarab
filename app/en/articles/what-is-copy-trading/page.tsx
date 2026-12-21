import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Users,
  UserRound,
  ArrowDown,
  ArrowLeftRight,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  CircleDollarSign,
  Wallet,
  Copy,
  Layers,
  Settings,
  Clock3,
  CheckCircle2,
  XCircle,
  ExternalLink,
  BookOpen,
  Activity,
  Target,
  PauseCircle,
  Percent,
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
   BROKER ALARAB
   TRADING GUIDES
   COPY TRADING EXPLAINED — ENGLISH
========================================================= */

const SLUG = "what-is-copy-trading";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/what-is-copy-trading.webp";

const ARTICLE = {
  title: "What Is Copy Trading and How Does It Work?",

  seoTitle: "What Is Copy Trading? How It Works, Fees and Risks",

  shortTitle: "Copy Trading Explained",

  description:
    "Learn how forex copy trading works, how to evaluate strategy providers, calculate performance fees, understand drawdown and compare copy trading platforms and brokers.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  leverage:
    "/en/learn-trading/leverage",

  leverageRisks:
    "/en/articles/high-leverage-trading-risks",

  spread:
    "/en/learn-trading/spread",

  commissions:
    "/en/articles/trading-commissions",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  margin:
    "/en/articles/forex-balance-vs-free-margin",

  clientFunds:
    "/en/articles/how-forex-brokers-protect-client-funds",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  leverageCalculator:
    "/en/tools/leverage-calculator",

  brokers:
    "/en/brokers",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "Financial Conduct Authority (FCA) – Copy Trading",

    url:
      "https://www.fca.org.uk/firms/copy-trading",

    description:
      "Regulatory treatment of copy trading and portfolio management services.",
  },
  {
    title:
      "European Securities and Markets Authority (ESMA)",

    url:
      "https://www.esma.europa.eu/press-news/esma-news/esma-provides-guidance-supervision-copy-trading-services",

    description:
      "Supervisory guidance on copy trading services and investor protection.",
  },
  {
    title:
      "cTrader Copy – Official Documentation",

    url:
      "https://help.ctrader.com/ctrader-copy/faq/",

    description:
      "Copying models, position sizing, fees and account settings.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: CATEGORY,

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "Forex copy trading, automated trade replication, strategy provider performance and investment risk management",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Copy Trading",
    "Forex Copy Trading",
    "Social Trading",
    "Trading Strategies",
    "Risk Management",
    "Performance Fees",
    "Forex Brokers",
  ],

  keywords: [
    "what is copy trading",
    "how does copy trading work",
    "forex copy trading",
    "copy trading for beginners",
    "is copy trading profitable",
    "copy trading risks",
    "copy trading fees",
    "copy trading platforms",
    "copy trading forex brokers",
    "how to choose a trader to copy",
    "copy trading drawdown",
    "copy trading performance fees",
    "copy trading vs social trading",
    "copy trading vs PAMM",
    "copy trading UK",
    "copy trading Australia",
    "copy trading Indonesia",
    "copy trading Malaysia",
    "copy trading Thailand",
    "copy trading Philippines",
    "copy trading Vietnam",
    "copy trading Singapore",
    "copy trading South Africa",
    "copy trading Kenya",
    "copy trading Nigeria",
    "copy trading Ghana",
    "maximum drawdown",
    "high water mark copy trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Copy Trading",
    },
    {
      "@type": "Thing",
      name: "Social Trading",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Investment Risk Management",
    },
    {
      "@type": "Thing",
      name: "Performance Fee",
    },
    {
      "@type": "Thing",
      name: "Maximum Drawdown",
    },
    {
      "@type": "Organization",
      name: "Financial Conduct Authority",
      url: "https://www.fca.org.uk/",
    },
    {
      "@type": "Organization",
      name: "European Securities and Markets Authority",
      url: "https://www.esma.europa.eu/",
    },
  ],

  sources: sources.map(({ title, url }) => ({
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
    id: "what-is-copy-trading",
    label: "What Is Copy Trading?",
  },
  {
    id: "how-copy-trading-works",
    label: "How Does Copy Trading Work?",
  },
  {
    id: "copy-trading-types",
    label: "Types of Copy Trading",
  },
  {
    id: "copy-trading-comparison",
    label: "Copy Trading vs Other Trading Methods",
  },
  {
    id: "choosing-a-trader",
    label: "How to Evaluate Traders to Copy",
  },
  {
    id: "copy-trading-profitability",
    label: "Is Copy Trading Profitable?",
  },
  {
    id: "copy-trading-fees",
    label: "Copy Trading Fees and Costs",
  },
  {
    id: "advantages-disadvantages",
    label: "Advantages and Disadvantages",
  },
  {
    id: "copy-trading-risks",
    label: "Copy Trading Risks and Common Mistakes",
  },
  {
    id: "copy-trading-brokers",
    label: "Forex Brokers Offering Copy Trading",
  },
  {
    id: "getting-started",
    label: "How to Start and Stop Copy Trading",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const faqs = [
  {
    question: "What is copy trading in forex?",

    answer:
      "Forex copy trading is a system that replicates another trader's positions in your trading account according to your allocated funds, copying settings and platform rules. Differences in fees, execution and account conditions can cause your results to differ from those of the strategy provider.",
  },
  {
    question: "Is copy trading profitable for beginners?",

    answer:
      "Copy trading does not guarantee profits for beginners or experienced investors. Results depend on the strategy provider's performance, trading costs, market conditions and risk exposure. You may lose the entire amount allocated to copying a strategy.",
  },
  {
    question: "How much money do I need to start copy trading?",

    answer:
      "There is no universal minimum investment for copy trading. Requirements depend on the broker, platform, strategy provider and minimum trade size. Meeting the minimum investment requirement does not necessarily mean the account can withstand the strategy's potential losses.",
  },
  {
    question: "Can I copy more than one trader at the same time?",

    answer:
      "Some platforms allow investors to allocate funds across multiple strategies. However, copying traders who use similar strategies or trade the same instruments can increase correlated risk rather than provide meaningful diversification.",
  },
  {
    question: "Does my computer need to stay online for copy trading?",

    answer:
      "Server-based copy trading systems may continue operating while your device is offline. Other copying tools or locally hosted trading signals may require an active connection, a running trading terminal or a virtual private server.",
  },
  {
    question: "Can I stop copy trading at any time?",

    answer:
      "Many platforms allow investors to stop copying or unsubscribe from a strategy. Depending on the service, existing positions may be closed automatically or remain open for manual management. Check the platform's exit rules before allocating funds.",
  },
  {
    question: "Is copy trading free?",

    answer:
      "Some strategies do not charge additional copying fees, while others apply performance, subscription, management or volume-based fees. Standard trading costs, including spreads, commissions and overnight financing, may still apply.",
  },
  {
    question: "Why are my copy trading results different from the provider's?",

    answer:
      "Differences in execution prices, trade sizes, leverage, available margin, fees and the time you started copying can affect your results. Some trades may not be replicated when your account does not meet the relevant margin or instrument requirements.",
  },
  {
    question: "Is copy trading legal and regulated?",

    answer:
      "The regulatory treatment of copy trading depends on the jurisdiction, the service structure and the legal entity providing it. Fully automated copying can constitute portfolio management in certain jurisdictions. Investors should verify the provider's regulatory permissions and local eligibility requirements.",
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
      className="font-bold !text-[#176ac8] transition hover:underline"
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] hover:underline"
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
  caption,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="!my-6 min-w-0 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white sm:!my-8"
    >
      <div className="flex items-center gap-2 bg-[#102747] px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>
      </div>

      <div className="min-w-0 bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

      {caption && (
        <div className="border-t border-[#dce6ef] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {caption}
        </div>
      )}
    </div>
  );
}

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
    >
      {children}
    </bdi>
  );
}

function InfoCard({
  title,
  english,
  description,
  icon,
  tone = "blue",
}: {
  title: string;
  english?: string;
  description: string;
  icon: ReactNode;
  tone?: "blue" | "green" | "amber" | "red";
}) {
  const tones = {
    blue:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",

    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",

    amber:
      "border-amber-100 bg-amber-50 text-amber-700",

    red:
      "border-red-100 bg-red-50 text-red-700",
  };

  return (
    <div
      className={`min-w-0 rounded-xl border p-3 sm:p-4 ${tones[tone]}`}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/90 sm:h-11 sm:w-11">
          {icon}
        </span>

        <div className="min-w-0">
          <div className="text-[12px] font-black leading-5 sm:text-[15px]">
            {title}
          </div>

          {english && (
            <div className="mt-0.5 text-[9px] font-bold opacity-80 sm:text-[11px]">
              {english}
            </div>
          )}
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   COPY TRADING PARTICIPANTS
========================================================= */

function CopyTradingParticipants() {
  return (
    <Panel
      title="The Three Main Participants in Copy Trading"
      icon={<Users size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        <InfoCard
          title="Strategy Provider"
          description="The trader who places the original trades and makes their strategy available for copying."
          icon={<UserRound size={21} />}
          tone="blue"
        />

        <InfoCard
          title="Copy Trading Platform"
          description="The technology that replicates trading orders and applies the selected copying settings."
          icon={<Copy size={21} />}
          tone="amber"
        />

        <InfoCard
          title="Follower / Copier"
          description="The account holder who allocates funds to a strategy and bears the financial outcome."
          icon={<Wallet size={21} />}
          tone="green"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING FLOW
========================================================= */

function CopyTradingFlow() {
  const followers = [
    {
      title: "Follower A",
      equity: "$1,000",
      ratio: "10%",
      lot: "0.20 Lot",
    },
    {
      title: "Follower B",
      equity: "$500",
      ratio: "5%",
      lot: "0.10 Lot",
    },
  ];

  return (
    <Panel
      title="How Trades Are Replicated Across Accounts"
      icon={<ArrowLeftRight size={21} />}
      caption="Hypothetical equity-based proportional copying example, assuming compatible account currencies, contract specifications and sufficient margin."
    >
      <div className="mx-auto max-w-[1000px]">
        <div className="rounded-xl bg-[#102747] p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <UserRound
              size={21}
              className="text-[#dfb65a]"
            />

            <div className="text-[13px] font-black text-white sm:text-[16px]">
              Strategy Provider
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/10 p-2.5">
              <div className="text-[10px] text-slate-300 sm:text-[12px]">
                Account Equity
              </div>

              <div className="mt-1 text-[22px] font-black text-white sm:text-[30px]">
                <NumberValue>$10,000</NumberValue>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-300/20 bg-emerald-400/10 p-2.5">
              <div className="text-[10px] text-emerald-200 sm:text-[12px]">
                EUR/USD Buy
              </div>

              <div className="mt-1 text-[22px] font-black text-emerald-300 sm:text-[30px]">
                <NumberValue>2.00 Lot</NumberValue>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <ArrowDown
            size={23}
            className="text-[#176ac8]"
          />
        </div>

        <div className="flex items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#eaf2fc] px-3 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[15px]">
          <Settings
            size={19}
            className="shrink-0"
          />

          Automated Trade Replication
        </div>

        <div className="grid grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="flex justify-center py-2"
            >
              <ArrowDown
                size={22}
                className="text-[#176ac8]"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {followers.map((follower) => (
            <div
              key={follower.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-center gap-1.5">
                <UserRound
                  size={17}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[15px]">
                  {follower.title}
                </div>
              </div>

              <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
                Account Equity
              </div>

              <div className="mt-1 text-[23px] font-black text-[#102747] sm:text-[30px]">
                <NumberValue>
                  {follower.equity}
                </NumberValue>
              </div>

              <div className="mt-2 rounded-md bg-slate-50 py-1.5 text-[10px] text-slate-500 sm:text-[12px]">
                Copy Ratio{" "}

                <NumberValue className="font-black text-[#176ac8]">
                  {follower.ratio}
                </NumberValue>
              </div>

              <div className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-2">
                <div className="text-[10px] text-emerald-700 sm:text-[12px]">
                  Copied Trade Size
                </div>

                <div className="mt-1 text-[19px] font-black text-emerald-700 sm:text-[25px]">
                  <NumberValue>
                    {follower.lot}
                  </NumberValue>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY VOLUME FORMULA
========================================================= */

function CopyVolumeFormula() {
  return (
    <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 sm:p-5">
      <div className="flex items-center gap-2">
        <BarChart3
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          Proportional Copy Trading Formula
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">
        <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[15px]">
          Copied Volume = Follower Equity ÷ Provider
          Equity × Provider Trade Volume
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[17px] font-black tabular-nums text-[#176ac8] sm:text-[23px]"
        >
          (1,000 ÷ 10,000) × 2 = 0.20 Lot
        </div>
      </div>

      <div className="mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
        cTrader Copy uses an equity-to-equity copying
        model. Other platforms may calculate copied
        position sizes using different rules or
        settings.
      </div>
    </div>
  );
}

/* =========================================================
   COPY TRADING METHODS
========================================================= */

function CopyMethods() {
  const methods = [
    {
      title: "Proportional Copying",
      description:
        "Automatically adjusts trade volume according to account equity or the allocation model used by the platform.",
      original: "1.00 Lot",
      copied: "0.10 Lot",
      style:
        "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "Fixed Lot Copying",
      description:
        "Uses a predefined position size for copied trades, subject to the platform's trading requirements.",
      original: "1.00 Lot",
      copied: "0.05 Lot",
      style:
        "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
    {
      title: "Volume Multiplier",
      description:
        "Adjusts copied volume using a selected scaling multiplier, depending on the available copying model.",
      original: "1.00 Lot",
      copied: "0.50 Lot",
      style:
        "border-amber-100 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="Different Ways to Calculate Copied Trade Sizes"
      icon={<Layers size={21} />}
      caption="Independent hypothetical examples. Available copying modes depend on the platform and broker."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {methods.map((method) => (
          <div
            key={method.title}
            className={`min-w-0 rounded-xl border p-3 sm:p-4 ${method.style}`}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                <Copy size={19} />
              </span>

              <div className="text-[13px] font-black leading-5 sm:text-[15px]">
                {method.title}
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:min-h-[76px] sm:text-[12px]">
              {method.description}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/90 px-2 py-2 text-center">
                <div className="text-[10px] text-slate-500">
                  Original Trade
                </div>

                <div className="mt-1 text-[15px] font-black sm:text-[18px]">
                  <NumberValue>
                    {method.original}
                  </NumberValue>
                </div>
              </div>

              <div className="rounded-lg bg-white/90 px-2 py-2 text-center">
                <div className="text-[10px] text-slate-500">
                  Copied Trade
                </div>

                <div className="mt-1 text-[15px] font-black sm:text-[18px]">
                  <NumberValue>
                    {method.copied}
                  </NumberValue>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING METHODS COMPARISON
========================================================= */

const tradingMethods = [
  {
    name: "Copy Trading",
    execution: "Usually automated",
    decision: "Strategy provider",
    description:
      "Replicates another trader's positions within the follower's account.",
  },
  {
    name: "Social Trading",
    execution: "Manual or automated",
    decision: "User or provider",
    description:
      "Shares market ideas and trader activities, with optional copying.",
  },
  {
    name: "Trading Signals",
    execution: "Manual or automated",
    decision: "Signal provider",
    description:
      "Delivers potential entry and exit instructions according to the service model.",
  },
  {
    name: "PAMM Accounts",
    execution: "Manager-operated",
    decision: "Money manager",
    description:
      "Allocates managed trading results according to participation and account rules.",
  },
  {
    name: "Algorithmic Trading",
    execution: "Automated",
    decision: "Trading algorithm",
    description:
      "Executes positions using predefined coded trading rules.",
  },
];

function TradingMethodsComparison() {
  return (
    <Panel
      title="Copy Trading Compared With Other Trading Methods"
      icon={<Layers size={21} />}
    >
      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">
        <table className="!m-0 w-full table-fixed border-collapse text-left">
          <thead className="bg-[#e7f0fa] text-[#102747]">
            <tr>
              <th className="w-[24%] p-3 text-[12px] font-black">
                Trading Method
              </th>

              <th className="w-[17%] p-3 text-center text-[12px] font-black">
                Execution
              </th>

              <th className="w-[23%] p-3 text-center text-[12px] font-black">
                Decision Maker
              </th>

              <th className="w-[36%] p-3 text-[12px] font-black">
                How It Works
              </th>
            </tr>
          </thead>

          <tbody>
            {tradingMethods.map((item, index) => (
              <tr
                key={item.name}
                className={
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f4f8fc]"
                }
              >
                <td className="border-t border-slate-200 p-3">
                  <div className="text-[13px] font-black text-[#102747]">
                    {item.name}
                  </div>
                </td>

                <td className="border-t border-slate-200 p-3 text-center">
                  <span className="inline-block rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-bold text-[#176ac8]">
                    {item.execution}
                  </span>
                </td>

                <td className="border-t border-slate-200 p-3 text-center text-[12px] font-bold text-[#102747]">
                  {item.decision}
                </td>

                <td className="border-t border-slate-200 p-3 text-[12px] leading-6 text-slate-600">
                  {item.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2 sm:hidden">
        {tradingMethods.map((item) => (
          <div
            key={item.name}
            className="rounded-lg border border-[#dce6ef] bg-white p-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[12px] font-black text-[#102747]">
                {item.name}
              </div>

              <span className="max-w-[45%] rounded-md bg-blue-50 px-2 py-1 text-center text-[9px] font-bold text-[#176ac8]">
                {item.execution}
              </span>
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGY PERFORMANCE METRICS
========================================================= */

const metrics = [
  {
    name: "Return on Investment",
    english: "ROI",
    description:
      "The percentage return over a defined reporting period according to the platform's calculation method.",
    icon: TrendingUp,
  },
  {
    name: "Maximum Drawdown",
    english: "Max Drawdown",
    description:
      "The largest measured percentage decline from an account peak to a subsequent low.",
    icon: TrendingDown,
  },
  {
    name: "Winning Trade Ratio",
    english: "Win Rate",
    description:
      "The percentage of closed trades that resulted in a profit.",
    icon: Target,
  },
  {
    name: "Profit Factor",
    english: "Gross Profit / Loss",
    description:
      "Total profitable trade results divided by the absolute value of total losing trade results.",
    icon: BarChart3,
  },
  {
    name: "Strategy Age",
    english: "Trading History",
    description:
      "The length of the available performance record.",
    icon: Clock3,
  },
  {
    name: "Account Equity",
    english: "Equity",
    description:
      "The account value after accounting for unrealised trading results.",
    icon: Wallet,
  },
  {
    name: "Floating Profit and Loss",
    english: "Floating P&L",
    description:
      "The unrealised profits or losses of positions that remain open.",
    icon: Activity,
  },
  {
    name: "Performance Fee",
    english: "Strategy Fees",
    description:
      "A fee based on eligible trading profits under the strategy's conditions.",
    icon: Percent,
  },
];

function PerformanceMetrics() {
  return (
    <Panel
      title="Key Metrics for Evaluating a Strategy Provider"
      icon={<BarChart3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.name}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={18} />
                </span>

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {metric.name}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[10px] font-black text-[#176ac8] sm:text-[12px]"
              >
                {metric.english}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">
                {metric.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STRATEGY COMPARISON
========================================================= */

const strategyExamples = [
  {
    name: "Strategy A",
    returnValue: "+85%",
    drawdown: "65%",
    drawdownClass: "text-red-600",
    age: "3 months",
    fee: "30%",
    description:
      "Higher historical return, substantial drawdown and a shorter trading record.",
    border: "border-amber-200",
    header: "bg-amber-50 text-amber-800",
  },
  {
    name: "Strategy B",
    returnValue: "+24%",
    drawdown: "9%",
    drawdownClass: "text-[#176ac8]",
    age: "18 months",
    fee: "20%",
    description:
      "Lower historical return, lower recorded drawdown and a longer performance history.",
    border: "border-blue-200",
    header: "bg-[#edf5ff] text-[#176ac8]",
  },
];

function StrategyComparison() {
  return (
    <Panel
      title="Why the Highest Return Is Not Enough"
      icon={<Users size={21} />}
      caption="Two hypothetical strategies for educational purposes. Returns cover different periods and do not constitute investment recommendations."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {strategyExamples.map((strategy) => (
          <div
            key={strategy.name}
            className={`min-w-0 overflow-hidden rounded-xl border bg-white ${strategy.border}`}
          >
            <div
              className={`flex items-center justify-center gap-2 p-2.5 font-black sm:p-4 ${strategy.header}`}
            >
              <UserRound
                size={19}
                className="shrink-0"
              />

              <div className="text-[12px] sm:text-[16px]">
                {strategy.name}
              </div>
            </div>

            <div className="p-2.5 sm:p-5">
              <div className="text-center">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Historical Return
                </div>

                <div className="mt-1 text-[27px] font-black text-emerald-700 sm:text-[38px]">
                  <NumberValue>
                    {strategy.returnValue}
                  </NumberValue>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:gap-3">
                <div className="rounded-lg bg-slate-50 p-2 text-center">
                  <div className="text-[9px] text-slate-500 sm:text-[12px]">
                    Max Drawdown
                  </div>

                  <div
                    className={`mt-1 text-[18px] font-black sm:text-[25px] ${strategy.drawdownClass}`}
                  >
                    <NumberValue>
                      {strategy.drawdown}
                    </NumberValue>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 p-2 text-center">
                  <div className="text-[9px] text-slate-500 sm:text-[12px]">
                    Performance Fee
                  </div>

                  <div className="mt-1 text-[18px] font-black text-[#102747] sm:text-[25px]">
                    <NumberValue>
                      {strategy.fee}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-2 sm:px-3">
                <span className="text-[10px] text-slate-500 sm:text-[12px]">
                  Strategy Age
                </span>

                <span className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                  {strategy.age}
                </span>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {strategy.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   WIN RATE EXAMPLE
========================================================= */

function WinRateExample() {
  return (
    <Panel
      title="Does a High Win Rate Guarantee Profitability?"
      icon={<Target size={21} />}
      caption="Hypothetical example excluding additional trading costs."
    >
      <div className="mb-3 rounded-xl border border-[#dce6ef] bg-white p-3 text-center">
        <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
          Winning Trade Ratio
        </div>

        <div className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[34px]">
          <NumberValue>90%</NumberValue>
        </div>

        <div className="mx-auto mt-3 grid max-w-[650px] grid-cols-10 gap-1 sm:gap-2">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className={`flex h-8 items-center justify-center rounded-md sm:h-10 ${
                index < 9
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {index < 9 ? (
                <CheckCircle2 size={15} />
              ) : (
                <XCircle size={15} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-emerald-700 sm:text-[12px]">
            9 Winning Trades
          </div>

          <div className="mt-1 text-[20px] font-black text-emerald-700 sm:text-[29px]">
            <NumberValue>+$90</NumberValue>
          </div>

          <div className="text-[10px] text-slate-500">
            $10 per trade
          </div>
        </div>

        <div className="rounded-lg border border-red-100 bg-red-50 p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-red-700 sm:text-[12px]">
            1 Losing Trade
          </div>

          <div className="mt-1 text-[20px] font-black text-red-600 sm:text-[29px]">
            <NumberValue>−$120</NumberValue>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-center sm:p-4">
          <div className="text-[10px] font-bold text-[#102747] sm:text-[12px]">
            Final Result
          </div>

          <div className="mt-1 text-[20px] font-black text-red-600 sm:text-[29px]">
            <NumberValue>−$30</NumberValue>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DRAWDOWN RECOVERY CHART
========================================================= */

const drawdownData = [
  {
    loss: 10,
    recovery: 11.11,
    balance: "$900",
  },
  {
    loss: 20,
    recovery: 25,
    balance: "$800",
  },
  {
    loss: 30,
    recovery: 42.86,
    balance: "$700",
  },
  {
    loss: 50,
    recovery: 100,
    balance: "$500",
  },
  {
    loss: 75,
    recovery: 300,
    balance: "$250",
  },
];

function DrawdownRecoveryChart() {
  return (
    <Panel
      title="The Return Required to Recover Trading Losses"
      icon={<TrendingDown size={21} />}
      caption="Starting capital of $1,000. Trading costs, deposits and withdrawals are excluded."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
        <div className="grid grid-cols-[65px_72px_1fr] items-center gap-2 bg-[#eaf2fc] px-2.5 py-3 text-[10px] font-black text-[#102747] sm:grid-cols-[125px_150px_1fr] sm:px-4 sm:text-[13px]">
          <div className="text-center">
            Loss
          </div>

          <div className="text-center">
            Remaining
          </div>

          <div>
            Required Recovery
          </div>
        </div>

        {drawdownData.map((item, index) => (
          <div
            key={item.loss}
            className={`grid grid-cols-[65px_72px_1fr] items-center gap-2 border-t border-slate-100 px-2.5 py-3 sm:grid-cols-[125px_150px_1fr] sm:px-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f7f9fc]"
            }`}
          >
            <div className="text-center">
              <span className="inline-block rounded-md bg-red-50 px-2 py-1 text-[12px] font-black text-red-600 sm:text-[16px]">
                <NumberValue>
                  −{item.loss}%
                </NumberValue>
              </span>
            </div>

            <div className="text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
              <NumberValue>
                {item.balance}
              </NumberValue>
            </div>

            <div className="min-w-0">
              <div className="mb-1 flex justify-end text-[12px] font-black text-[#176ac8] sm:text-[15px]">
                <NumberValue>
                  +{item.recovery}%
                </NumberValue>
              </div>

              <div
                dir="ltr"
                className="h-3 overflow-hidden rounded-full bg-[#edf2f7] sm:h-4"
              >
                <div
                  className="h-full rounded-full bg-[#176ac8]"
                  style={{
                    width: `${(item.recovery / 300) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] leading-6 text-amber-900 sm:text-[13px]">
        An account that loses 50% of its value requires
        a 100% return on the remaining capital to
        recover its original value.
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING FEES
========================================================= */

function CopyTradingFees() {
  const fees = [
    {
      title: "Performance Fees",
      description:
        "A percentage of eligible profits under the strategy's fee conditions.",
      icon: Percent,
    },
    {
      title: "Management Fees",
      description:
        "Charges that may apply to the funds allocated to a strategy over a specified period.",
      icon: Wallet,
    },
    {
      title: "Subscription Fees",
      description:
        "Periodic payments for access to a strategy or copy trading service, where applicable.",
      icon: Clock3,
    },
    {
      title: "Volume Fees",
      description:
        "Additional fees that may depend on the volume of copied positions.",
      icon: Layers,
    },
    {
      title: "Spreads and Commissions",
      description:
        "Standard execution costs determined by the trading account and financial instrument.",
      icon: ArrowLeftRight,
    },
    {
      title: "Overnight Swap Fees",
      description:
        "Financing charges or credits that may apply when positions remain open overnight.",
      icon: CircleDollarSign,
    },
  ];

  return (
    <Panel
      title="Potential Copy Trading Fees and Charges"
      icon={<CircleDollarSign size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {fees.map((fee) => {
          const Icon = fee.icon;

          return (
            <div
              key={fee.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={18} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                  {fee.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {fee.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PERFORMANCE FEE EXAMPLE
========================================================= */

function PerformanceFeeExample() {
  const rows = [
    {
      label: "Initial Allocation",
      value: "$1,000",
      color: "text-[#102747]",
    },
    {
      label: "Profit After Trading Costs, Before Performance Fees",
      value: "+$150",
      color: "text-emerald-700",
    },
    {
      label: "Performance Fee at 20%",
      value: "−$30",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="Performance Fee and Net Profit Calculation"
      icon={<CircleDollarSign size={21} />}
      caption="Hypothetical fee rate, assuming all profits are eligible for performance fee calculation and no additional charges apply."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 ${
              index !== 0
                ? "border-t border-slate-100"
                : ""
            }`}
          >
            <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
              {row.label}
            </div>

            <div
              className={`shrink-0 text-[20px] font-black sm:text-[26px] ${row.color}`}
            >
              <NumberValue>
                {row.value}
              </NumberValue>
            </div>
          </div>
        ))}

        <div className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-[#f5f8fc] p-2.5 sm:gap-3 sm:p-4">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center">
            <div className="text-[11px] font-bold text-emerald-700 sm:text-[13px]">
              Net Profit
            </div>

            <div className="mt-1 text-[26px] font-black text-emerald-700 sm:text-[34px]">
              <NumberValue>$120</NumberValue>
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#eaf2fc] p-3 text-center">
            <div className="text-[11px] font-bold text-[#176ac8] sm:text-[13px]">
              Final Account Value
            </div>

            <div className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[34px]">
              <NumberValue>$1,120</NumberValue>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HIGH-WATER MARK
========================================================= */

function HighWaterMarkExample() {
  const stages = [
    {
      name: "Start Copying",
      equity: "$1,000",
      fees: "$0",
      note: "Initial reference level",
      style: "text-[#102747]",
    },
    {
      name: "Trading Loss",
      equity: "$900",
      fees: "$0",
      note: "Below reference level",
      style: "text-red-600",
    },
    {
      name: "Loss Recovery",
      equity: "$1,000",
      fees: "$0",
      note: "No new eligible profit",
      style: "text-[#176ac8]",
    },
    {
      name: "New Profit",
      equity: "$1,050",
      fees: "$10",
      note: "20% of new profit",
      style: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="How the High-Water Mark Model Works"
      icon={<TrendingUp size={21} />}
      caption="Simplified example without deposits, withdrawals or other fees. The final stage shows account equity before performance fee deduction."
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {stages.map((stage) => (
          <div
            key={stage.name}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >
            <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
              {stage.name}
            </div>

            <div
              className={`mt-2 text-[24px] font-black sm:text-[30px] ${stage.style}`}
            >
              <NumberValue>
                {stage.equity}
              </NumberValue>
            </div>

            <div className="mt-2 rounded-md bg-slate-50 px-1 py-2">
              <div className="text-[10px] text-slate-500">
                Performance Fee
              </div>

              <div className="mt-0.5 text-[17px] font-black text-[#102747]">
                <NumberValue>
                  {stage.fees}
                </NumberValue>
              </div>
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
              {stage.note}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3">
        <div className="text-[11px] font-black text-emerald-800 sm:text-[14px]">
          Final Account Value After Fees
        </div>

        <div className="shrink-0 text-[23px] font-black text-emerald-700 sm:text-[29px]">
          <NumberValue>$1,040</NumberValue>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

const advantages = [
  "Automated trade execution according to copying settings.",
  "Access to different trading strategies.",
  "Reduced need to enter every order manually.",
  "Access to historical performance records.",
  "Potential allocation across multiple strategies.",
];

const disadvantages = [
  "Potential loss of allocated capital.",
  "Dependence on another trader's decisions.",
  "Additional fees may reduce investment returns.",
  "Execution may differ from the original account.",
  "Strategy providers may change their risk-taking behaviour.",
];

function ProsAndCons() {
  return (
    <Panel
      title="The Advantages and Disadvantages of Copy Trading"
      icon={<ArrowLeftRight size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="min-w-0 overflow-hidden rounded-xl border border-emerald-200 bg-white">
          <div className="flex items-center gap-2 bg-emerald-50 p-3 sm:p-4">
            <CheckCircle2
              size={20}
              className="shrink-0 text-emerald-700"
            />

            <div className="text-[13px] font-black text-emerald-800 sm:text-[17px]">
              Advantages
            </div>
          </div>

          <div className="space-y-2 p-2.5 sm:p-4">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-600 sm:gap-2 sm:text-[13px] sm:leading-6"
              >
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-red-200 bg-white">
          <div className="flex items-center gap-2 bg-red-50 p-3 sm:p-4">
            <AlertTriangle
              size={20}
              className="shrink-0 text-red-600"
            />

            <div className="text-[13px] font-black text-red-700 sm:text-[17px]">
              Disadvantages
            </div>
          </div>

          <div className="space-y-2 p-2.5 sm:p-4">
            {disadvantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-600 sm:gap-2 sm:text-[13px] sm:leading-6"
              >
                <XCircle
                  size={14}
                  className="mt-0.5 shrink-0 text-red-500"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COPY TRADING RISKS
========================================================= */

function CopyTradingRisks() {
  const risks = [
    {
      title: "High Leverage",
      description:
        "A provider may maintain large trading positions relative to their account equity.",
      icon: Activity,
    },
    {
      title: "Martingale Strategies",
      description:
        "Repeated small profits can conceal substantial exposure to a prolonged adverse market move.",
      icon: Layers,
    },
    {
      title: "Execution Slippage",
      description:
        "Copied positions may be opened or closed at prices different from the provider's account.",
      icon: ArrowLeftRight,
    },
    {
      title: "Insufficient Margin",
      description:
        "Differences in equity and leverage may prevent some trades from being copied.",
      icon: Wallet,
    },
    {
      title: "Concentration Risk",
      description:
        "Multiple strategies can become exposed to the same instruments and market movements.",
      icon: Target,
    },
    {
      title: "Strategy Drift",
      description:
        "A provider may change their trading approach or risk exposure after copying begins.",
      icon: Settings,
    },
  ];

  return (
    <Panel
      title="Six Major Risks Associated With Copy Trading"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <InfoCard
              key={risk.title}
              title={risk.title}
              description={risk.description}
              icon={<Icon size={19} />}
              tone="red"
            />
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CONFIGURATION
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const BROKER_SERVICES = [
  {
    slugs: ["xs"],
    service: "Copy Standard / Copy Pro",
    description:
      "XS offers dedicated MT5 copy trading account types, subject to account conditions, eligibility and regional availability.",
    source:
      "https://www.xs.com/en/accounts/account-types/copy-trading/",
  },
  {
    slugs: ["icmarkets", "ic-markets"],
    service: "cTrader Copy",
    description:
      "IC Markets Global provides access to cTrader Copy, including proportional copying and strategy performance statistics.",
    source:
      "https://www.icmarkets-global.com/en/forex-trading-platform-ctrader/ctrader-copy-trading",
  },
  {
    slugs: ["equiti"],
    service: "Equiti Copy",
    description:
      "Equiti offers copy trading to eligible clients, including settings for copied trade sizes and risk limits.",
    source:
      "https://www.equiti.com/sc-en/accounts/copy-trading/",
  },
];

async function getArticleBrokers(): Promise<
  ArticleBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in(
        "slug",
        BROKER_SERVICES.flatMap(
          (service) => service.slugs
        )
      )
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Copy trading brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SERVICES.map((service) =>
      brokers.find((broker) =>
        service.slugs.includes(broker.slug)
      )
    ).filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
  } catch (error) {
    console.error(
      "Copy trading article broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(
  url: string | null
) {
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

/* =========================================================
   BROKER LOGO SCALE
========================================================= */

function getBrokerLogoScale(slug: string) {
  const normalized =
    slug.toLowerCase().replace(/-/g, "");

  if (normalized === "exness") {
    return "scale(0.95)";
  }

  if (normalized === "ultimamarkets") {
    return "scale(0.8)";
  }

  return "scale(1.4)";
}

/* =========================================================
   COPY TRADING BROKER SHOWCASE
========================================================= */

function CopyTradingBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <Copy
            size={24}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            Forex Brokers Offering Copy Trading
          </h3>
        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          Explore copy trading platforms, dedicated
          account types and service conditions.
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

          const service = BROKER_SERVICES.find(
            (item) =>
              item.slugs.includes(broker.slug)
          );

          const rating =
            broker.rating !== null
              ? Number(broker.rating)
              : null;

          const validRating =
            rating !== null &&
            Number.isFinite(rating);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >
              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[115px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[150px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          getBrokerLogoScale(
                            broker.slug
                          ),

                        transformOrigin: "center",
                      }}
                    />
                  ) : (
                    <span
                      dir="ltr"
                      className="text-center text-[18px] font-black text-[#102747]"
                    >
                      {name}
                    </span>
                  )}
                </Link>

                <div className="flex h-[46px] w-[78px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[52px] sm:w-full">
                  <span className="text-[14px] text-amber-500">
                    ★
                  </span>

                  <NumberValue className="text-[17px] font-black text-[#176ac8] sm:text-[23px]">
                    {validRating
                      ? rating!.toFixed(2)
                      : "—"}
                  </NumberValue>

                  <span className="text-[9px] text-slate-500">
                    / 5
                  </span>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[15px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              <div className="mt-2 rounded-lg bg-[#edf5ff] px-2 py-2 text-center">
                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  Copy Trading Service
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                >
                  {service?.service}
                </div>
              </div>

              <div className="hidden flex-1 py-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                {service?.description}
              </div>

              {service && (
                <div className="my-2 text-center text-[10px] sm:text-[11px]">
                  <SourceLink href={service.source}>
                    Official Service Details
                  </SourceLink>
                </div>
              )}

              <div className="mt-auto grid grid-cols-2 gap-2 sm:grid-cols-1">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    Open Account
                  </a>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  Broker Review
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">
        Featured brokers are selected from the Broker
        Alarab directory and do not represent a ranking
        of the best copy trading brokers. Broker Alarab
        may receive compensation through referral links.
        Service availability depends on the client&apos;s
        country, legal entity, account type and eligibility.
        Check current broker conditions before registering.
      </div>
    </aside>
  );
}

/* =========================================================
   INTERNATIONAL COUNTRY LINKS
========================================================= */

const countries = [
  {
    name: "United Kingdom",
    code: "gb",
    slug: "united-kingdom",
  },
  {
    name: "Australia",
    code: "au",
    slug: "australia",
  },
  {
    name: "Indonesia",
    code: "id",
    slug: "indonesia",
  },
  {
    name: "Malaysia",
    code: "my",
    slug: "malaysia",
  },
  {
    name: "Thailand",
    code: "th",
    slug: "thailand",
  },
  {
    name: "Vietnam",
    code: "vn",
    slug: "vietnam",
  },
  {
    name: "Philippines",
    code: "ph",
    slug: "philippines",
  },
  {
    name: "Singapore",
    code: "sg",
    slug: "singapore",
  },
  {
    name: "South Africa",
    code: "za",
    slug: "south-africa",
  },
  {
    name: "Kenya",
    code: "ke",
    slug: "kenya",
  },
  {
    name: "Nigeria",
    code: "ng",
    slug: "nigeria",
  },
  {
    name: "Ghana",
    code: "gh",
    slug: "ghana",
  },
];

function CountryBrokerLinks() {
  return (
    <div className="!my-5 rounded-xl border border-blue-100 bg-[#f5f9fd] p-3 sm:p-5">
      <div className="flex items-center gap-2">
        <Landmark
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          Forex Broker Guides by Country
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-2 lg:grid-cols-6 lg:gap-3">
        {countries.map((country) => (
          <Link
            key={country.code}
            href={`/en/best-brokers/${country.slug}`}
            className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-white px-1.5 py-2 text-center !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:flex-row sm:justify-start sm:gap-2 sm:p-2.5 lg:p-3"
          >
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`${country.name} flag`}
              loading="lazy"
              className="!m-0 !h-[20px] !w-[30px] shrink-0 rounded-[3px] object-cover sm:!h-[23px] sm:!w-[34px]"
            />

            <span className="min-w-0 text-[10px] font-black leading-4 text-[#102747] sm:text-[12px]">
              {country.name}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-2 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        These country guides cover general forex broker
        availability and conditions. They do not imply
        that every listed broker offers copy trading
        to all residents of that country.
      </div>
    </div>
  );
}

/* =========================================================
   HOW TO START COPY TRADING
========================================================= */

const copySteps = [
  {
    title: "Verify the Broker",
    description:
      "Check regulatory permissions, the legal entity and copy trading conditions.",
  },
  {
    title: "Select the Account Type",
    description:
      "Confirm that the trading account supports the required copying service.",
  },
  {
    title: "Evaluate Providers",
    description:
      "Review performance history, drawdown, fees and strategy characteristics.",
  },
  {
    title: "Determine the Allocation",
    description:
      "Understand minimum investment and the amount of capital exposed to losses.",
  },
  {
    title: "Review Copy Settings",
    description:
      "Check position sizing, loss limits and available stopping conditions.",
  },
  {
    title: "Monitor Performance",
    description:
      "Track execution, costs and changes in the provider's trading behaviour.",
  },
];

function CopyTradingSteps() {
  return (
    <Panel
      title="The Main Steps for Setting Up Copy Trading"
      icon={<Settings size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {copySteps.map((step, index) => (
          <div
            key={step.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[14px] font-black text-white sm:h-10 sm:w-10 sm:text-[17px]">
                {index + 1}
              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   STOP COPYING OPTIONS
========================================================= */

function StopCopyingOptions() {
  return (
    <Panel
      title="What Happens When You Stop Copy Trading?"
      icon={<PauseCircle size={21} />}
      caption="Available exit options depend on the copy trading platform and service conditions."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        <InfoCard
          title="Pause Copying"
          description="Stop replicating new orders while existing positions may remain open."
          icon={<PauseCircle size={20} />}
          tone="amber"
        />

        <InfoCard
          title="Close Positions"
          description="Ending the strategy may close existing copied positions at available market prices."
          icon={<XCircle size={20} />}
          tone="red"
        />

        <InfoCard
          title="Manual Management"
          description="Some platforms allow existing positions to be retained and managed independently."
          icon={<Settings size={20} />}
          tone="blue"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <div className="!my-4 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-3 p-3 !no-underline transition hover:bg-blue-50 sm:p-4 ${
            index > 0
              ? "border-t border-[#dce6ef]"
              : ""
          }`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-11 sm:w-11">
            <BookOpen size={19} />
          </span>

          <div className="min-w-0 flex-1">
            <div
              dir="ltr"
              className="text-left text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
            >
              {source.title}
            </div>

            <div className="mt-0.5 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {source.description}
            </div>
          </div>

          <ExternalLink
            size={15}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function CopyTradingEnglishPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Trading Guide"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }
      heroImageCaption="Understanding forex copy trading, strategy provider performance, trading costs and risk management"
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            <Strong>Copy trading</Strong>

            {" "}allows investors to replicate another
            trader&apos;s positions automatically instead
            of making every buying and selling decision
            independently.
          </Paragraph>

          <Paragraph>
            The service is available through various
            forex brokers and trading platforms. It
            has attracted traders who want to explore
            different strategies or reduce the amount
            of time spent placing orders manually.
          </Paragraph>

          <Paragraph>
            However, copying another trader does not
            guarantee equivalent results or future
            profits. This guide explains how copy
            trading works, how to evaluate strategy
            providers, calculate performance fees
            and understand the risks involved.
          </Paragraph>
        </>
      }
    >
      {/* ===================================================
          01. WHAT IS COPY TRADING?
      ==================================================== */}

      <ArticleSection
        id="what-is-copy-trading"
        eyebrow="Understanding Copy Trading"
        title="What Is Copy Trading in Forex?"
      >
        <Paragraph>
          Copy trading is a system that replicates
          trading activity from one account, operated
          by a strategy provider, into the accounts
          of investors who choose to follow that
          strategy.
        </Paragraph>

        <Paragraph>
          When the provider opens a buy or sell
          position, the copying system attempts to
          place a corresponding trade in the
          follower&apos;s account according to the
          allocated funds, copying settings and
          platform conditions.
        </Paragraph>

        <CopyTradingParticipants />

        <SubHeading>
          Does a Strategy Provider Directly Control Your Money?
        </SubHeading>

        <Paragraph>
          In copying systems that execute trades
          through an account held by the follower,
          the strategy provider does not normally need
          to receive money through a personal bank
          account or obtain the follower&apos;s trading
          password.
        </Paragraph>

        <Paragraph>
          Instead, the platform provides the technical
          connection through which eligible trading
          orders are replicated.
        </Paragraph>

        <Note title="Copy Trading Does Not Guarantee Professional Management">
          A strategy provider may display a positive
          historical record without being a licensed
          investment manager. Historical trading
          performance should not be confused with
          professional qualifications or regulatory
          permissions.
        </Note>
      </ArticleSection>

      {/* ===================================================
          02. HOW COPY TRADING WORKS
      ==================================================== */}

      <ArticleSection
        id="how-copy-trading-works"
        eyebrow="Trade Replication"
        title="How Does Copy Trading Work?"
      >
        <Paragraph>
          Copy trading platforms establish a
          connection between the strategy provider
          and participating follower accounts.
        </Paragraph>

        <Paragraph>
          When the provider opens, modifies or
          closes a trading position, the system
          attempts to apply the corresponding
          action to eligible follower accounts
          under the selected copying rules.
        </Paragraph>

        <Paragraph>
          Followers do not necessarily need to hold
          the same amount of capital as the provider.
          Some platforms use a proportional copying
          model based on the equity of both accounts.
        </Paragraph>

        <CopyTradingFlow />

        <CopyVolumeFormula />

        <SubHeading>
          Are Copied Trades Executed at the Same Price?
        </SubHeading>

        <Paragraph>
          Not necessarily. Execution prices can
          differ due to order transmission time,
          market liquidity, spreads and slippage.
          These differences can affect a follower&apos;s
          final profit or loss.
        </Paragraph>

        <Paragraph>
          A trade may also fail to copy if the
          calculated position size is below the
          minimum permitted volume, the instrument
          is unavailable or the follower lacks
          sufficient margin.
        </Paragraph>

        <Paragraph>
          Our guides to{" "}

          <InternalLink href={LINKS.spread}>
            forex spreads
          </InternalLink>

          {" "}and the{" "}

          <InternalLink href={LINKS.margin}>
            difference between account balance
            and free margin
          </InternalLink>

          {" "}explain these trading conditions in
          greater detail.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          03. COPY TRADING TYPES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-types"
        eyebrow="Copying Models and Settings"
        title="Different Types of Copy Trading"
      >
        <Paragraph>
          Copy trading platforms do not all use
          the same method to calculate the size
          of replicated trades.
        </Paragraph>

        <Paragraph>
          Depending on the service, available
          options may include proportional copying,
          fixed trading volumes or position size
          multipliers.
        </Paragraph>

        <CopyMethods />

        <SubHeading>
          Why Copying Settings Matter
        </SubHeading>

        <Paragraph>
          Copying the provider&apos;s original trade
          size may create much greater relative
          exposure when the follower has a smaller
          account.
        </Paragraph>

        <Paragraph>
          For example, suppose the provider has
          $10,000 in account equity while the
          follower has $1,000. Replicating positions
          at the same original trading volume could
          expose the follower to significantly
          greater risk relative to account equity.
        </Paragraph>

        <Note title="A Copy Ratio Is Not the Same as a Risk Percentage">
          A copying multiplier determines how trade
          volume is adjusted. It does not independently
          determine potential losses, which also
          depend on price movements, leverage,
          stop-loss distance and total market exposure.
        </Note>
      </ArticleSection>

      {/* ===================================================
          04. COPY TRADING COMPARISON
      ==================================================== */}

      <ArticleSection
        id="copy-trading-comparison"
        eyebrow="Automated and Social Trading"
        title="Copy Trading vs Social Trading, PAMM and Trading Signals"
      >
        <Paragraph>
          Forex brokers and trading platforms use
          several terms to describe services that
          share, transmit or automate trading
          decisions.
        </Paragraph>

        <Paragraph>
          Although these services may appear
          similar, they differ in how trading
          decisions are made, how orders are
          executed and how investment capital
          is managed.
        </Paragraph>

        <TradingMethodsComparison />

        <SubHeading>
          Copy Trading vs Social Trading
        </SubHeading>

        <Paragraph>
          Social trading is a broader concept that
          includes following other traders, exchanging
          market ideas and discussing trading activity.
        </Paragraph>

        <Paragraph>
          A social trading platform may also provide
          automatic copying functionality, but not
          every social trading interaction results in
          an executed position.
        </Paragraph>

        <SubHeading>
          Copy Trading vs PAMM Accounts
        </SubHeading>

        <Paragraph>
          Percentage Allocation Management Module
          (PAMM) accounts generally allocate managed
          trading results according to investors&apos;
          participation and the applicable service
          conditions.
        </Paragraph>

        <Paragraph>
          Copy trading commonly involves replicating
          corresponding orders in follower accounts.
          Account control, exit procedures, fees and
          regulatory responsibilities can differ
          considerably between these service models.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          05. CHOOSING A TRADER
      ==================================================== */}

      <ArticleSection
        id="choosing-a-trader"
        eyebrow="Strategy Performance Analysis"
        title="How to Evaluate a Trader Before Copying Their Strategy"
      >
        <Paragraph>
          Copy trading platforms often display
          leaderboards containing multiple traders
          and strategies ranked by returns, popularity,
          trading history or other performance
          indicators.
        </Paragraph>

        <Paragraph>
          However, a high leaderboard position does
          not provide a complete picture of a
          strategy&apos;s underlying risk or future
          performance.
        </Paragraph>

        <PerformanceMetrics />

        <SubHeading>
          Comparing Returns With Historical Drawdown
        </SubHeading>

        <Paragraph>
          A strategy&apos;s historical return is more
          informative when considered alongside its
          maximum drawdown, trading history, fees
          and exposure to different market conditions.
        </Paragraph>

        <StrategyComparison />

        <Paragraph>
          The comparison demonstrates why a higher
          cumulative return does not necessarily
          indicate lower risk or a more suitable
          strategy.
        </Paragraph>

        <Paragraph>
          The two returns also cover different
          reporting periods, making a direct
          comparison of total percentage gains
          insufficient on its own.
        </Paragraph>

        <SubHeading>
          Account Balance vs Account Equity
        </SubHeading>

        <Paragraph>
          A trading record based on closed positions
          may appear stable even when the account
          maintains open positions with substantial
          unrealised losses.
        </Paragraph>

        <Paragraph>
          Reviewing the equity curve alongside the
          balance curve helps reveal exposure that
          may not yet be reflected in the account&apos;s
          realised trading results.
        </Paragraph>

        <Note title="Popularity Is Not a Reliable Risk Indicator">
          A large number of followers can reflect
          recent performance, promotional activity
          or leaderboard visibility. It does not
          guarantee consistent results, future
          profitability or suitable risk exposure.
        </Note>
      </ArticleSection>

      {/* ===================================================
          06. COPY TRADING PROFITABILITY
      ==================================================== */}

      <ArticleSection
        id="copy-trading-profitability"
        eyebrow="Understanding Trading Returns"
        title="Is Copy Trading Profitable?"
      >
        <Paragraph>
          Copy trading can generate positive or
          negative results depending on strategy
          performance, market conditions, trading
          costs and account settings.
        </Paragraph>

        <Paragraph>
          There is no guaranteed monthly return
          that can be applied to all copy trading
          strategies.
        </Paragraph>

        <Paragraph>
          A strategy can also maintain a high
          percentage of winning trades while
          remaining unprofitable if its losing
          positions are considerably larger than
          its profitable positions.
        </Paragraph>

        <WinRateExample />

        <Paragraph>
          In this hypothetical example, nine out
          of ten trades were profitable. Despite
          a 90% win rate, the strategy generated
          an overall loss of $30 before trading
          costs.
        </Paragraph>

        <SubHeading>
          Why Maximum Drawdown Matters
        </SubHeading>

        <Paragraph>
          Drawdown measures the decline in account
          value from a prior peak to a subsequent
          lower level. Depending on the platform,
          the metric can be based on balance or
          equity.
        </Paragraph>

        <Paragraph>
          As a loss becomes larger, the percentage
          return required on the remaining capital
          to recover the original account value
          also increases.
        </Paragraph>

        <DrawdownRecoveryChart />

        <Paragraph>
          Historical maximum drawdown should not
          be treated as a guaranteed limit on
          future losses. A strategy may experience
          a larger decline when market conditions
          change or its trading exposure increases.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          07. COPY TRADING FEES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-fees"
        eyebrow="Trading Costs and Strategy Fees"
        title="Copy Trading Fees and How They Are Calculated"
      >
        <Paragraph>
          Copy trading costs vary between brokers,
          platforms and individual strategy providers.
        </Paragraph>

        <Paragraph>
          Some services charge additional copying
          fees on top of the normal spreads,
          commissions and financing costs associated
          with trading forex and CFDs.
        </Paragraph>

        <CopyTradingFees />

        <SubHeading>
          How Are Copy Trading Performance Fees Calculated?
        </SubHeading>

        <Paragraph>
          A performance fee is a percentage that
          may be charged on eligible profits
          generated through a copied strategy,
          subject to the service&apos;s calculation
          method and billing conditions.
        </Paragraph>

        <PerformanceFeeExample />

        <Paragraph>
          Performance-based charges do not
          necessarily require a provider to share
          the follower&apos;s trading losses.
          Depending on the agreement, a provider
          may receive fees during profitable
          periods without compensating investors
          for losses during other periods.
        </Paragraph>

        <SubHeading>
          What Is a High-Water Mark in Copy Trading?
        </SubHeading>

        <Paragraph>
          Some copy trading platforms use a
          High-Water Mark model to establish a
          reference level for profits that have
          already been included in a performance
          fee calculation.
        </Paragraph>

        <Paragraph>
          The mechanism is designed to prevent
          additional performance fees from being
          charged solely because an account has
          recovered previously incurred losses.
        </Paragraph>

        <HighWaterMarkExample />

        <Paragraph>
          For example, if an account falls from
          $1,000 to $900 and subsequently returns
          to $1,000, recovering the original
          allocation does not represent new
          profit above the reference level in
          this simplified model.
        </Paragraph>

        <Paragraph>
          For platform-specific calculations and
          fee settlement conditions, refer to the{" "}

          <SourceLink href="https://help.ctrader.com/ctrader-copy/high-water-mark-model/">
            official cTrader High-Water Mark documentation
          </SourceLink>

          .
        </Paragraph>

        <SubHeading>
          Standard Forex Trading Costs
        </SubHeading>

        <Paragraph>
          In addition to copying fees, followers
          may incur spreads, trading commissions
          and overnight financing charges depending
          on their account conditions and the
          instruments being traded.
        </Paragraph>

        <Paragraph>
          Our guides to{" "}

          <InternalLink href={LINKS.commissions}>
            trading commissions
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.swap}>
            forex swap fees
          </InternalLink>

          {" "}explain how these additional costs
          can affect net trading returns.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          08. ADVANTAGES AND DISADVANTAGES
      ==================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="Benefits and Limitations"
        title="Advantages and Disadvantages of Copy Trading"
      >
        <Paragraph>
          Copy trading provides an automated
          mechanism for replicating trading
          decisions and exploring different
          market strategies without manually
          entering every position.
        </Paragraph>

        <Paragraph>
          However, simplified trade execution
          should not be confused with a reduced
          level of financial risk.
        </Paragraph>

        <ProsAndCons />

        <SubHeading>
          Can Copy Trading Help Beginners Learn Forex?
        </SubHeading>

        <Paragraph>
          Observing copied positions may provide
          an opportunity to study entry prices,
          position sizes, exit decisions and how
          a strategy responds to changing market
          conditions.
        </Paragraph>

        <Paragraph>
          Nevertheless, seeing a trade without
          understanding the reasoning behind
          it does not necessarily develop
          independent trading skills, particularly
          when the provider does not disclose
          their complete methodology.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          09. RISKS AND COMMON MISTAKES
      ==================================================== */}

      <ArticleSection
        id="copy-trading-risks"
        eyebrow="Risk Management"
        title="Copy Trading Risks and Common Mistakes"
      >
        <Paragraph>
          Followers remain exposed to the market
          risks associated with forex and CFD
          trading, alongside additional risks
          arising from automated replication and
          dependence on another trader&apos;s
          decisions.
        </Paragraph>

        <CopyTradingRisks />

        <SubHeading>
          Martingale Strategies in Copy Trading
        </SubHeading>

        <Paragraph>
          Some strategies increase their position
          sizes after losses or add further
          positions when prices move against
          existing trades.
        </Paragraph>

        <Paragraph>
          These approaches can produce repeated
          small gains while accumulating large
          floating losses or using a substantial
          proportion of account margin.
          A prolonged adverse market movement
          may result in losses that exceed
          previous trading profits.
        </Paragraph>

        <Paragraph>
          These risks can become more significant
          when leverage is used or multiple
          correlated positions are maintained.
          Learn more in our guide to{" "}

          <InternalLink href={LINKS.leverageRisks}>
            the risks of high-leverage trading
          </InternalLink>

          .
        </Paragraph>

        <SubHeading>
          Do Copy Trading Risk Limits Prevent Losses?
        </SubHeading>

        <Paragraph>
          Available risk management settings may
          include maximum copied trade sizes,
          total position limits, equity-based
          stopping conditions or separate
          allocations for individual strategies.
        </Paragraph>

        <Paragraph>
          These settings do not eliminate trading
          risk or guarantee execution at a
          specified price during sharp market
          movements, gaps or periods of limited
          liquidity.
        </Paragraph>

        <Note title="Be Alert to Misleading Copy Trading Offers">
          Guaranteed monthly returns, requests to
          transfer money to a provider&apos;s personal
          account, and demands for trading passwords
          outside official platform procedures
          are warning signs that require further
          verification.
        </Note>

        <Paragraph>
          Our articles on{" "}

          <InternalLink href={LINKS.scamBrokers}>
            identifying scam forex brokers
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.clientFunds}>
            how forex brokers protect client funds
          </InternalLink>

          {" "}provide additional information about
          broker-related risks and financial
          safeguards.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          10. COPY TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="copy-trading-brokers"
        eyebrow="Copy Trading Brokers and Platforms"
        title="Forex Brokers That Offer Copy Trading Services"
      >
        <Paragraph>
          Some forex brokers operate dedicated
          copy trading platforms, while others
          support third-party solutions such as
          cTrader Copy or copying systems linked
          to MetaTrader accounts.
        </Paragraph>

        <Paragraph>
          Opening a regular forex account does
          not necessarily provide access to a
          broker&apos;s copy trading service.
          Separate account types, registration
          procedures and eligibility requirements
          may apply.
        </Paragraph>

        <CopyTradingBrokerShowcase
          brokers={brokers}
        />

        <SubHeading>
          What to Look for in a Copy Trading Platform
        </SubHeading>

        <div className="!my-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            {
              title: "Regulatory Permissions",
              text:
                "Identify the legal entity offering the service and the scope of its regulatory authorisation.",
            },
            {
              title: "Performance Transparency",
              text:
                "Review historical returns, drawdown, equity data and strategy age.",
            },
            {
              title: "Trading and Copying Fees",
              text:
                "Understand all applicable costs and how performance fees are calculated.",
            },
            {
              title: "Risk Management Tools",
              text:
                "Examine position sizing controls, equity limits and available stopping conditions.",
            },
            {
              title: "Copying Exit Procedures",
              text:
                "Check what happens to existing positions when copying is stopped.",
            },
            {
              title: "Regional Availability",
              text:
                "Confirm eligibility for the required platform and account type in your country.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <ShieldCheck
                size={19}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="min-w-0">
                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <SubHeading>
          Copy Trading Availability Across International Markets
        </SubHeading>

        <Paragraph>
          Copy trading availability varies across
          international markets. Residents of the
          United Kingdom, Australia, Indonesia,
          Malaysia, Thailand and other countries
          may encounter different regulatory
          requirements, account restrictions and
          service conditions.
        </Paragraph>

        <Paragraph>
          Traders in the Philippines, Vietnam,
          Singapore, South Africa, Kenya, Nigeria
          and Ghana should also confirm whether
          a broker&apos;s specific legal entity is
          able to provide the relevant service
          in their jurisdiction.
        </Paragraph>

        <CountryBrokerLinks />

        <SubHeading>
          Is Copy Trading Regulated?
        </SubHeading>

        <Paragraph>
          The UK Financial Conduct Authority
          identifies circumstances in which
          fully automated copy trading can
          constitute portfolio or investment
          management.
        </Paragraph>

        <Paragraph>
          The European Securities and Markets
          Authority has also published supervisory
          guidance addressing the provision of
          copy trading services and investor
          protection.
        </Paragraph>

        <Paragraph>
          A broker&apos;s general trading licence does
          not necessarily establish that every
          copy trading service is authorised.
          The applicable permissions depend on
          the service structure and legal entity.
        </Paragraph>

        <Paragraph>
          For further information, see our guide
          on{" "}

          <InternalLink href={LINKS.verifyLicense}>
            how to verify a forex broker&apos;s licence
          </InternalLink>

          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          11. GETTING STARTED
      ==================================================== */}

      <ArticleSection
        id="getting-started"
        eyebrow="Copy Trading Account Management"
        title="How to Start and Stop Copy Trading"
      >
        <Paragraph>
          The process of setting up copy trading
          varies depending on the selected broker
          and platform.
        </Paragraph>

        <Paragraph>
          It generally involves verifying the
          service, assessing available strategies,
          reviewing allocation requirements and
          understanding the account&apos;s copying
          and risk management settings.
        </Paragraph>

        <CopyTradingSteps />

        <SubHeading>
          Can You Allocate Funds to Multiple Strategies?
        </SubHeading>

        <Paragraph>
          Some platforms allow followers to
          allocate a portion of their account
          equity to each strategy instead of
          connecting their entire trading balance
          to a single provider.
        </Paragraph>

        <Paragraph>
          However, spreading capital across several
          providers does not guarantee effective
          diversification if those strategies trade
          the same currency pairs or maintain
          similar market exposures.
        </Paragraph>

        <SubHeading>
          Can You Stop Copy Trading?
        </SubHeading>

        <Paragraph>
          Many copy trading platforms provide
          options to stop following a strategy.
          The treatment of existing copied
          positions depends on the service
          and its exit conditions.
        </Paragraph>

        <StopCopyingOptions />

        <Paragraph>
          For example, stopping a strategy in
          cTrader Copy generally closes its
          existing copied positions, while
          Equiti Copy offers suspension and
          unsubscription options with different
          treatments of open positions.
        </Paragraph>

        <Note title="Stopping a Strategy Does Not Recover Previous Losses">
          Ending a copying relationship may prevent
          new trades or close existing positions
          according to the platform&apos;s rules.
          It does not recover capital already lost
          and may trigger outstanding fees or
          position closures at available prices.
        </Note>
      </ArticleSection>

      {/* ===================================================
          12. FAQ AND CONCLUSION
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Common Copy Trading Questions"
        title="Frequently Asked Questions About Copy Trading"
      >
        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <SubHeading>
          Broker Alarab&apos;s Conclusion
        </SubHeading>

        <Paragraph>
          Copy trading is a method of automatically
          replicating another trader&apos;s decisions,
          not a guaranteed way to generate investment
          income or achieve consistent returns from
          financial markets.
        </Paragraph>

        <Paragraph>
          Understanding the service requires
          examining strategy performance, maximum
          drawdown, account equity, copying settings
          and the fees that may reduce net results.
        </Paragraph>

        <Paragraph>
          Traders should also distinguish a
          provider&apos;s historical performance from
          the actual outcomes experienced by
          followers, especially when execution
          conditions and position sizes differ.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 sm:p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
              Compare Forex Brokers and Trading Accounts
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            Explore broker reviews, regulatory
            information, account conditions,
            trading platforms and costs through
            the Broker Alarab directory.
          </div>

          <Link
            href={LINKS.brokers}
            className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:w-auto"
          >
            Explore Broker Reviews

            <ExternalLink size={14} />
          </Link>
        </div>

        <SubHeading>
          Official Sources
        </SubHeading>

        <ResearchSources />

        <div className="!mt-5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle
              size={18}
              className="shrink-0 text-amber-700"
            />

            <div className="text-[13px] font-black text-[#102747]">
              Trading Risk Disclosure
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
            This article is provided for educational
            and informational purposes only. It does
            not recommend copying any specific trader
            or trading strategy. All numerical examples
            are hypothetical and do not represent
            future performance expectations. Forex
            and CFD trading involve significant risks,
            and copy trading may result in the loss
            of all allocated trading capital.
            Past performance is not a reliable
            indicator of future results.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}