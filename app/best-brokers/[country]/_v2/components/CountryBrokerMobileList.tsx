import { tr, type CountryLanguage } from "../lib/localization";
import Image from "next/image";
import Link from "next/link";

import {
  Star,
  ShieldCheck,
  Monitor,
  ChevronDown,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
} from "lucide-react";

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

import {
  getCountryBrokerLogoScale,
} from "../lib/brokerLogo";

/* =========================================================
   COUNTRY PAGES V2 — MOBILE BROKER LIST
========================================================= */

type Props = {
  language?: CountryLanguage;
  rows: ReturnType<typeof getDisplayedBrokers>;
};

function splitValues(value?: string | null) {

  return (value || "")
    .split(/[,،|;]+/)
    .map((item) => item.trim())
    .filter(Boolean);

}

export default function CountryBrokerMobileList({
  language = "ar",
  rows,
}: Props) {

  return (

    <div className="space-y-2.5 bg-[#f4f7fb] p-2.5">

      {rows.map((item) => {

        const {
          row,
          broker,
          rating,
          position,
        } = item;

        const licenses = splitValues(
          broker.regulation_short ||
          broker.regulation
        );

        const platforms = splitValues(
          broker.platforms
        );

        const islamic = formatIslamicAccount(
          broker.islamic_account, language
        );

        return (

          <div
            key={row.id}
            className="overflow-hidden rounded-[14px] border border-[#dce5ef] bg-white p-3 shadow-[0_2px_8px_rgba(15,39,71,0.035)]"
          >

            {/* BROKER HEADER */}

            <div className="grid min-h-[52px] grid-cols-[28px_minmax(0,1fr)_74px] items-center gap-2">

              <span
                aria-label={(language === "en" ? `Display position ${position}` : `موضع العرض ${position}`)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[12px] font-black text-[#176ac8]"
              >

                {position}

              </span>

              <Link
                href={brokerHref(broker, language)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={(language === "en" ? `${broker.name || "Broker"} review` : `تقييم ${broker.name || "الشركة"}`)}
                className="relative mx-auto h-[52px] w-full max-w-[145px] overflow-hidden"
              >

                {broker.logo ? (

                  <span className="absolute inset-0 scale-[1.28]">
                    <Image
                      src={broker.logo}
                      alt={language === "en" ? `${broker.name || "Broker"} logo` : `شعار ${broker.name || "الشركة"}`}
                      fill
                      sizes="185px"
                      className={`object-contain p-1 ${getCountryBrokerLogoScale(
                        broker,
                        "scale-[1.4]"
                      )}`}
                    />
                  </span>

                ) : (

                  <span className="flex h-full items-center justify-center text-center text-sm font-black">

                    {broker.name}

                  </span>

                )}

              </Link>

              <div className="text-center">

                {rating !== null &&
                 rating !== undefined && (

                  <>

                    <div
                      dir="ltr"
                      className="flex items-center justify-center gap-1"
                    >

                      <Star
                        size={14}
                        className="fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />

                      <span className="text-[17px] font-black text-[#102747]">

                        {formatRating(rating)}

                      </span>

                      <span className="text-[10px] text-slate-400">

                        /5

                      </span>

                    </div>

                    <span className="text-[10px] text-slate-500">

                      {!item.isSponsored &&
                       row.country_rating !== null
                        ? tr(language, "تقييم الدولة", "Country rating")
                        : tr(language, "التقييم العام", "Overall rating")}

                    </span>

                  </>

                )}

              </div>

            </div>

            {/* ESSENTIAL INFORMATION */}

            <div className="mt-2.5 grid grid-cols-2 gap-2">

              <div className="rounded-lg bg-[#f3f7fc] px-2 py-2 text-center">

                <div className="text-[10px] font-medium text-slate-500">

                  {tr(language, "أقل إيداع", "Min. deposit")}

                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-[15px] font-black text-[#102747]"
                >

                  {formatDeposit(broker.min_deposit, language)}

                </div>

              </div>

              <div className="rounded-lg bg-[#f3f7fc] px-2 py-2 text-center">

                <div className="text-[10px] font-medium text-slate-500">

                  {tr(language, "الحساب الإسلامي", "Islamic account")}

                </div>

                <div className={`mt-0.5 flex items-center justify-center gap-1 text-[13px] font-extrabold ${
                  islamic === tr(language, "متاح", "Available")
                    ? "text-emerald-700"
                    : "text-slate-600"
                }`}>

                  {islamic === tr(language, "متاح", "Available") && (

                    <CheckCircle2
                      size={13}
                      aria-hidden="true"
                    />

                  )}

                  {islamic}

                </div>

              </div>

            </div>

            {/* EXPANDABLE DETAILS */}

            <details className="group mt-1.5">

              <summary className="flex min-h-[38px] cursor-pointer list-none items-center justify-center gap-2 rounded-lg text-[11px] font-bold text-[#176ac8] [&::-webkit-details-marker]:hidden">

                {tr(language, "التراخيص والمنصات", "Licenses and platforms")}

                <ChevronDown
                  size={14}
                  className="transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />

              </summary>

              <div className="space-y-3 rounded-lg bg-[#f7faff] p-3">

                <div>

                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-600">

                    <ShieldCheck size={14} />

                    {tr(language, "التراخيص العامة", "General licenses")}

                  </p>

                  <div className="flex flex-wrap gap-1.5">

                    {licenses.length ? (

                      licenses.map((license) => (

                        <span
                          key={license}
                          dir="ltr"
                          className="rounded-md border border-[#d6e6f7] bg-white px-2 py-1 text-[10px] font-bold text-[#194b92]"
                        >

                          {license}

                        </span>

                      ))

                    ) : tr(language, "غير محدد", "Not specified")}

                  </div>

                </div>

                <div>

                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-600">

                    <Monitor size={14} />

                    {tr(language, "منصات التداول", "Trading platforms")}

                  </p>

                  <div className="flex flex-wrap gap-1.5">

                    {platforms.length ? (

                      platforms.map((platform) => (

                        <span
                          key={platform}
                          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-700"
                        >

                          {platform}

                        </span>

                      ))

                    ) : tr(language, "غير محدد", "Not specified")}

                  </div>

                </div>

              </div>

            </details>

            {/* QUICK ACTIONS */}

            <div className="mt-1 grid grid-cols-2 gap-2">

              {broker.slug &&
               broker.real_account_url && (

                <Link
                  href={realHref(broker, language)}
                  rel="nofollow sponsored"
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#194b92] px-2 text-[12px] font-extrabold text-white"
                >

                  {tr(language, "فتح حساب", "Open account")}

                  <ExternalLink size={12} />

                </Link>

              )}

              <Link
                href={brokerHref(broker, language)}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#cbdced] bg-white px-2 text-[12px] font-extrabold text-[#194b92] ${
                  broker.slug && broker.real_account_url
                    ? ""
                    : "col-span-2"
                }`}
              >

                {tr(language, "التقييم الكامل", "Full review")}

                <ArrowLeft className="ltr:rotate-180" size={12} />

              </Link>

            </div>

          </div>

        );

      })}

    </div>

  );

}
