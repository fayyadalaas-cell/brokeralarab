import { tr, type CountryLanguage } from "../lib/localization";
import { getCountryBrokerLogoScale } from "../lib/brokerLogo";
import AccountComparisonTabs from "./AccountComparisonTabs";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  Scale,
  Info,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import type {
  RankedBroker,
  BrokerAccount,
  SponsoredPartner,
} from "../lib/types";

import {
  formatDeposit,
  formatSpread,
} from "../lib/brokerUtils";

import {
  getDisplayedBrokers,
} from "../lib/displayedBrokers";

import {
  buildComparisonGroups,
  type ComparableAccount,
  type ComparisonPair,
} from "../lib/accountComparisonUtils";

/* =========================================================
   COUNTRY PAGES V2 — ACCOUNT COMPARISONS
========================================================= */

type AccountComparisonProps = {
  language?: CountryLanguage;
  rankings: RankedBroker[];
  accounts: BrokerAccount[];
  countryName: string;
  sponsor?: SponsoredPartner | null;
  limit?: number;
};

/* =========================================================
   BROKER LOGO AND ACCOUNT
========================================================= */


function AccountIdentity({
  item,
  language,
}: {
  item: ComparableAccount;
  language: CountryLanguage;
}) {

  return (

    <div className="min-w-0 flex-1 text-center">

      <div className="relative mx-auto flex h-[54px] w-full max-w-[120px] items-center justify-center overflow-hidden sm:h-[62px]">

        {item.broker.logo ? (

          <Image
            src={item.broker.logo}
            alt={(language === "en" ? `${item.broker.name || "Broker"} logo` : `شعار ${item.broker.name || "شركة التداول"}`)}
            fill
            sizes="120px"
            className={`object-contain p-1 ${getCountryBrokerLogoScale(
              item.broker,
              "scale-[1.1]"
            )}`}
          />

        ) : (

          <span className="flex h-full items-center justify-center text-center text-sm font-black text-[#102747]">

            {item.broker.name}

          </span>

        )}

      </div>

      <span className="mt-2 inline-block rounded-md bg-[#eaf3ff] px-2.5 py-1 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">

        {item.account.account_name}

      </span>

    </div>

  );

}

/* =========================================================
   COMPARISON METRIC
========================================================= */

function MetricRow({
  label,
  first,
  second,
}: {
  label: string;
  first: string;
  second: string;
}) {

  return (

    <div className="grid grid-cols-[minmax(0,1fr)_85px_minmax(0,1fr)] items-center gap-1 border-b border-slate-200/70 px-2 py-3 max-sm:py-2.5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_100px_minmax(0,1fr)]">

      <div className="break-words text-center text-[12px] font-black tabular-nums text-[#102747] sm:text-[14px]">

        <bdi dir="auto">

          {first}

        </bdi>

      </div>

      <div className="text-center text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">

        {label}

      </div>

      <div className="break-words text-center text-[12px] font-black tabular-nums text-[#102747] sm:text-[14px]">

        <bdi dir="auto">

          {second}

        </bdi>

      </div>

    </div>

  );

}

/* =========================================================
   DIRECT COMPARISON CARD
========================================================= */

function ComparisonCard({
  pair,
  language,
}: {
  pair: ComparisonPair;
  language: CountryLanguage;
}) {

  const { first, second, href } = pair;

  return (

    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[17px] border border-[#dce5ef] bg-white shadow-[0_3px_12px_rgba(15,39,71,0.035)] transition-colors hover:border-[#a9caed]">

      {/* ACCOUNT IDENTITIES */}

      <div className="grid grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] items-start gap-2 px-3 pb-4 pt-4 sm:px-4 max-sm:pb-3 max-sm:pt-3">

        <AccountIdentity item={first} language={language} />

        <div className="mt-[11px] flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#102747] sm:mt-[15px] text-[11px] font-black text-white">

          VS

        </div>

        <AccountIdentity item={second} language={language} />

      </div>

      {/* COMPARISON DATA */}

      <div className="mx-3 overflow-hidden rounded-[11px] border border-[#e1e9f3] bg-[#f5f8fc] sm:mx-4">

        <MetricRow
          label={tr(language, "السبريد", "Spread")}
          first={formatSpread(first.account, language)}
          second={formatSpread(second.account, language)}
        />

        <MetricRow
          label={tr(language, "العمولة", "Commission")}
          first={(language === "en" ? first.account.commission_en?.trim() : first.account.commission) || tr(language, "غير محدد", "Not specified")}
          second={(language === "en" ? second.account.commission_en?.trim() : second.account.commission) || tr(language, "غير محدد", "Not specified")}
        />

        <MetricRow
          label={tr(language, "أقل إيداع", "Min. deposit")}
          first={formatDeposit(first.account.min_deposit, language)}
          second={formatDeposit(second.account.min_deposit, language)}
        />

      </div>

      {/* DIRECT COMPARISON URL */}

      <div className="mt-auto p-3 sm:p-4">

        <Link
          href={href}
          className="flex min-h-[44px] max-sm:min-h-[40px] w-full items-center justify-center gap-2 rounded-[10px] bg-gradient-to-l from-[#176ac8] to-[#194b92] px-3 text-[13px] font-extrabold text-white transition hover:brightness-110"
        >

          {tr(language, "مقارنة الحسابين بالتفصيل", "Compare accounts in detail")}

          <ArrowLeft className="ltr:rotate-180"
            size={15}
            aria-hidden="true"
          />

        </Link>

      </div>

    </div>

  );

}

/* =========================================================
   MAIN SERVER COMPONENT
========================================================= */

export default async function AccountComparison({
  language = "ar",
  rankings,
  accounts,
  countryName,
  sponsor = null,
  limit = 5,
}: AccountComparisonProps) {

  const displayedRows = getDisplayedBrokers(
    rankings,
    sponsor,
    limit
  );

  const brokers = displayedRows.map(
    (item) => item.broker
  );

  let availableAccounts = [...accounts];

  /* ===============================================
     INCLUDE ACTIVE PARTNER ACCOUNTS
  =============================================== */

  const activePartner = displayedRows.find(
    (item) => item.isSponsored
  );

  if (

    activePartner &&

    !availableAccounts.some(
      (account) =>
        Number(account.broker_id) ===
        Number(activePartner.broker.id)
    )

  ) {

    try {

      const supabase = await createClient();

      const { data, error } = await supabase
        .from("broker_accounts")
        .select("*")
        .eq(
          "broker_id",
          activePartner.broker.id
        )
        .order("sort_order", {
          ascending: true,
          nullsFirst: false,
        });

      if (error) {

        console.error(
          "Country account comparison:",
          error.message
        );

      } else if (data) {

        availableAccounts = [
          ...availableAccounts,
          ...(data as BrokerAccount[]),
        ];

      }

    } catch (error) {

      console.error(
        "Country partner accounts:",
        error
      );

    }

  }

  /* ===============================================
     BUILD SAME-CATEGORY COMPARISONS
  =============================================== */

  const groups = buildComparisonGroups(
    brokers,
    availableAccounts, language
  );

  return (

    <section
      id="compare-accounts"
      className="scroll-mt-28 overflow-hidden rounded-[22px] border border-[#dce5ef] bg-white shadow-[0_6px_25px_rgba(15,39,71,0.045)]"
    >

      {/* SECTION HEADER */}

      <div className="flex items-start gap-3 border-b border-slate-200 px-5 py-6 sm:px-7 sm:py-8 max-sm:px-3.5 max-sm:py-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#eaf3ff] text-[#176ac8] sm:h-14 sm:w-14">

          <Scale
            size={25}
            strokeWidth={1.8}
            aria-hidden="true"
          />

        </div>

        <div className="min-w-0 flex-1">

          <h2 className="text-[23px] max-sm:text-[19px] font-black leading-relaxed text-[#102747] sm:text-[29px]">

            {language === "en" ? `Trading Account Comparison in ${countryName}` : `مقارنة حسابات التداول في ${countryName}`}

          </h2>

          <p className="mt-2 text-[14px] leading-7 text-slate-600 sm:text-[15px] max-sm:text-[12px] max-sm:leading-6">

            {tr(language, "قارن السبريد والعمولات ومتطلبات الإيداع بين حسابات شركات التداول المختلفة من الفئة نفسها، وانتقل إلى المقارنة التفصيلية لمعرفة الفروقات.", "Compare spreads, commissions and minimum deposits across accounts of the same category, then explore detailed side-by-side comparisons.")}

          </p>

        </div>

      </div>


      {/* ACCOUNT GROUPS */}

      {groups.length ? (

        <AccountComparisonTabs
          language={language}
          groups={groups.map((group) => ({

            type: group.type,

            label: group.label,

            accountCount: group.accounts.length,

            cards: [
              ...group.primaryPairs,
              ...group.additionalPairs,
            ].map((pair) => ({

              href: pair.href,

              content: (
                <ComparisonCard
                  key={pair.href}
                  pair={pair}
                  language={language}
                />
              ),

            })),

          }))}
        />

      ) : (

        <p className="p-6 text-center text-sm leading-7 text-slate-600">

          {tr(language, "لا تتوفر حالياً حسابات من شركات مختلفة ضمن الفئة نفسها لإجراء مقارنة مباشرة.", "No accounts from different brokers in the same category are currently available for direct comparison.")}

        </p>

      )}

      {/* FOOTER */}

      <div className="border-t border-slate-200 p-4 sm:p-6 max-sm:p-3">

        <div className="flex items-start gap-2">

          <Info
            size={16}
            className="mt-1 shrink-0 text-[#176ac8]"
            aria-hidden="true"
          />

          <p className="text-[12px] leading-6 text-slate-500 sm:text-[13px]">

            <span className="hidden sm:inline">
    {tr(language, "البيانات المعروضة إرشادية وليست أسعاراً لحظية. تختلف تكاليف التداول وتوفر الحسابات حسب الشركة والكيان القانوني والأداة المالية وبلد الإقامة.", "Figures are indicative, not live quotes. Costs and account availability vary by broker, legal entity, instrument and country of residence.")}
  </span>
  <span className="sm:hidden">
    {tr(language, "البيانات إرشادية، وقد تختلف التكاليف وشروط الحساب حسب الدولة والكيان القانوني.", "Indicative data; costs and account terms vary by country and legal entity.")}
  </span>

          </p>

        </div>

        <Link
          href={language === "en" ? "/en/compare-accounts" : "/compare-accounts"}
          className="mt-4 max-sm:mt-2 max-sm:border-0 max-sm:px-0 max-sm:py-1 max-sm:text-[12px] inline-flex items-center gap-2 rounded-xl border border-[#cbdced] px-4 py-3 text-[13px] font-extrabold text-[#176ac8] transition hover:bg-[#edf5ff]"
        >

          {tr(language, "استعراض جميع مقارنات حسابات التداول", "Browse all account comparisons")}

          <ArrowLeft className="ltr:rotate-180" size={15} />

        </Link>

      </div>

    </section>

  );

}
