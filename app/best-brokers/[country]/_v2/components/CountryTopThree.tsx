import { tr, type CountryLanguage } from "../lib/localization";
import { getCountryBrokerLogoScale } from "../lib/brokerLogo";
import Image from "next/image";
import Link from "next/link";

import {
  Star,
  Wallet,
  Monitor,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

import type {
  RankedBroker,
  SponsoredPartner,
} from "../lib/types";

import {
  brokerHref,
  realHref,
  formatRating,
  formatDeposit,
  formatIslamicAccount,
} from "../lib/brokerUtils";

import {
  getDisplayedBrokers,
} from "../lib/displayedBrokers";

/* =========================================================
   COUNTRY PAGES V2 — BOTTOM BROKER CARDS
========================================================= */

type CountryTopThreeProps = {
  language?: CountryLanguage;
  rankings: RankedBroker[];
  countryName: string;
  sponsor?: SponsoredPartner | null;
  limit?: number;
};

export default function CountryTopThree({
  language = "ar",
  rankings,
  countryName,
  sponsor = null,
}: CountryTopThreeProps) {

  const rows = getDisplayedBrokers(
    rankings,
    sponsor,
    3
  );

  if (!rows.length) return null;

  const activePartner = rows.find(
    (item) => item.isSponsored
  );

  return (

    <section
      id="featured-brokers"
      className="my-10 scroll-mt-28 border-t border-slate-200 pt-8 max-sm:my-6 max-sm:pt-5"
    >

      {/* SECTION HEADER */}

      <div className="mb-6">

        <h2 className="border-s-[3px] border-[#176ac8] ps-3 text-[23px] max-sm:text-[19px] font-black leading-relaxed text-[#102747] sm:text-[28px]">

          {language === "en" ? `Featured Forex Brokers in ${countryName}` : `أبرز شركات التداول في ${countryName}`}

        </h2>

        <p className="mt-3 text-[14px] leading-7 max-sm:mt-2 max-sm:text-[12px] max-sm:leading-6 text-slate-600">

          {tr(language, "استعرض أبرز خصائص الشركات المدرجة، وقارن متطلبات الإيداع والمنصات وشروط الحسابات قبل قراءة التقييم الكامل.", "Review the main features of the listed brokers, including deposit requirements, platforms and account conditions, before reading their full reviews.")}

        </p>

      </div>

      {/* BROKER CARDS */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {rows.map((item) => {

          const {
            row,
            broker,
            rating,
          } = item;

          const islamic = formatIslamicAccount(
            broker.islamic_account, language
          );

          return (

            <div
              key={row.id}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-[19px] border border-[#dce5ef] bg-white shadow-[0_6px_20px_rgba(15,39,71,0.045)] transition-shadow hover:shadow-md"
            >

              <div className="h-1 bg-gradient-to-l from-[#194b92] to-[#6ea9e6]" />

              <div className="flex flex-1 flex-col p-4 sm:p-5 max-sm:p-3">

                {/* COMPANY LOGO */}

                <Link
                  href={brokerHref(broker, language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mx-auto block h-[85px] w-full max-w-[210px] max-sm:h-[58px] max-sm:max-w-[155px]"
                >

                  {broker.logo ? (

                    <Image
                      src={broker.logo}
                      alt={(language === "en" ? `${broker.name || "Broker"} logo` : `شعار ${broker.name || "شركة التداول"}`)}
                      fill
                      sizes="210px"
                      className={`object-contain transition-transform ${getCountryBrokerLogoScale(broker, "scale-[1.3]")}` }
                    />

                  ) : (

                    <span className="flex h-full items-center justify-center font-black">

                      {broker.name}

                    </span>

                  )}

                </Link>



                {rating !== null &&
                 rating !== undefined && (

                  <div className="mt-3 max-sm:mt-1 flex items-center justify-center gap-1.5">

                    <Star
                      size={17}
                      className="fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />

                    <span className="text-[20px] font-black text-[#102747]">

                      {formatRating(rating)}

                    </span>

                    <span className="text-xs text-slate-500">

                      / 5

                    </span>

                  </div>

                )}

                {/* ACCOUNT DETAILS */}

                <div className="mt-5 space-y-2 max-sm:mt-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:space-y-0">

                  <div className="rounded-xl bg-[#f3f7fc] p-3 max-sm:p-2">

                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-slate-500">

                      <Wallet size={14} />

                      {tr(language, "أقل إيداع", "Min. deposit")}

                    </div>

                    <p
                      dir="ltr"
                      className="mt-1 text-center text-[19px] font-black text-[#102747]"
                    >

                      {formatDeposit(broker.min_deposit, language)}

                    </p>

                  </div>

                  <div className="rounded-xl bg-[#f3f7fc] p-3 max-sm:p-2">

                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-slate-500">

                      <Monitor size={14} />

                      {tr(language, "منصات التداول", "Trading platforms")}

                    </div>

                    <p className="mt-1 break-words text-center text-[12px] font-extrabold leading-6 text-[#102747]">

                      {broker.platforms || tr(language, "غير محدد", "Not specified")}

                    </p>

                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl max-sm:col-span-2 bg-[#f3f7fc] p-3 max-sm:p-2">

                    <span className="text-[11px] font-semibold text-slate-500">

                      {tr(language, "الحساب الإسلامي", "Islamic account")}

                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#102747]">

                      {islamic === tr(language, "متاح", "Available") && (

                        <CheckCircle2
                          size={14}
                          className="text-emerald-600"
                        />

                      )}

                      {islamic}

                    </span>

                  </div>

                </div>

                {/* ACTION BUTTONS */}

                <div className="mt-auto space-y-2 pt-5 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:space-y-0 max-sm:pt-3">

                  {broker.slug &&
                   broker.real_account_url && (

                    <Link
                      href={realHref(broker, language)}
                      rel="nofollow sponsored"
                      className="flex min-h-[43px] max-sm:min-h-[39px] items-center justify-center gap-2 rounded-[10px] bg-gradient-to-l from-[#176ac8] to-[#194b92] px-3 text-[13px] font-extrabold text-white transition hover:brightness-110"
                    >

                      {tr(language, "فتح حساب", "Open account")}

                      <ExternalLink size={13} />

                    </Link>

                  )}

                  <Link
                    href={brokerHref(broker, language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[43px] max-sm:min-h-[39px] items-center justify-center gap-2 rounded-[10px] border border-[#cbdced] bg-white px-3 text-[13px] font-extrabold text-[#194b92] transition hover:bg-[#edf5ff]"
                  >

                    {tr(language, "التقييم الكامل", "Full review")}

                    <ArrowLeft className="ltr:rotate-180" size={14} />

                  </Link>

                </div>

              </div>

            </div>

          );

        })}

      </div>

      {activePartner && (

        <p className="mt-3 text-[11px] leading-6 text-slate-500">

          {language === "en" ? `This list contains a temporary commercial placement for ${activePartner.broker.name}, not an independent editorial ranking.` : `تتضمن القائمة موضعاً تجارياً مؤقتاً لشركة ${activePartner.broker.name}، لا يمثل ترتيباً تحريرياً مستقلاً.`}

        </p>

      )}

    </section>

  );

}
