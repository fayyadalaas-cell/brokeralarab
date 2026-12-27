import { tr, type CountryLanguage } from "../lib/localization";
import CountryBrokerMobileList from "./CountryBrokerMobileList";
import { getCountryBrokerLogoScale } from "../lib/brokerLogo";
import Image from "next/image";
import Link from "next/link";

import {
  Star,
  ShieldCheck,
  Wallet,
  Monitor,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Scale,
  Info,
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

import { getDisplayedBrokers } from "../lib/displayedBrokers";

/* =========================================================
   BROKER ALARAB
   COUNTRY PAGES V2 — BROKER RANKING
========================================================= */

type BrokerRankingProps = {
  language?: CountryLanguage;
  rankings: RankedBroker[];
  countryName: string;
  limit?: number;
  sponsor?: SponsoredPartner | null;
};

function splitValues(value?: string | null): string[] {

  if (!value) return [];

  return [
    ...new Set(
      value
        .split(/[,،|;]+/)
        .map((item) => item.trim())
        .filter(Boolean)
    ),
  ];

}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function BrokerRanking({
  language = "ar",
  rankings,
  countryName,
  limit = 5,
  sponsor = null,
}: BrokerRankingProps) {

  const rows = getDisplayedBrokers(
    rankings,
    sponsor,
    limit
  );

  if (!rows.length) return null;

  const activePartner = rows.find(
    (item) => item.isSponsored
  );

  const gridLayout =
    "xl:grid-cols-[minmax(225px,1.45fr)_minmax(170px,1.25fr)_90px_minmax(145px,1.1fr)_110px_145px]";

  return (

    <section
      id="top-brokers"
      className="scroll-mt-28 overflow-hidden rounded-[22px] border border-[#dce5ef] bg-white shadow-[0_6px_25px_rgba(15,39,71,0.045)]"
    >

      {/* SECTION HEADER */}

      <div className="border-b border-slate-200 px-5 py-6 sm:px-7 sm:py-8 max-sm:px-3.5 max-sm:py-4">

        <div className="flex items-start gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#eaf3ff] text-[#176ac8] sm:h-14 sm:w-14">

            <Scale
              size={25}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </div>

          <div className="min-w-0 flex-1">

            <h2 className="text-[23px] max-sm:text-[19px] font-black leading-[1.5] text-[#102747] sm:text-[29px]">

              {language === "en" ? `Best Forex Brokers in ${countryName}` : `أفضل شركات الفوركس في ${countryName}`}

            </h2>

            <p className="mt-2 text-[14px] leading-7 text-slate-600 sm:text-[15px] max-sm:text-[12px] max-sm:leading-6">

              {tr(language, "قارن شركات التداول المتاحة من حيث التقييمات والتراخيص العامة والحد الأدنى للإيداع والمنصات وشروط الحسابات الإسلامية، قبل الانتقال إلى التقييم الكامل لكل شركة.", "Compare broker ratings, general licenses, minimum deposits, trading platforms and Islamic account conditions before opening the full broker review.")}

            </p>

          </div>

        </div>

      </div>

      {activePartner && (

        <p className="border-b border-[#e2eaf4] bg-[#f7faff] px-5 py-2.5 text-[12px] leading-6 text-slate-600 sm:px-7">

          {language === "en" ? `The display includes a temporary commercial placement for ${activePartner.broker.name}; it does not represent an independent editorial ranking.` : `يتضمن ترتيب العرض موضعاً تجارياً مؤقتاً لشركة ${activePartner.broker.name}؛ ولا يمثل هذا الموضع مركزاً مستقلاً في التقييم التحريري.`}

        </p>

      )}

      {/* DESKTOP TABLE HEADER */}

      <div className={`hidden gap-3 text-center bg-gradient-to-l from-[#102747] to-[#1c477e] px-5 py-4 text-[13px] font-extrabold text-white xl:grid ${gridLayout}`}>

        <div>{tr(language, "شركة التداول والتقييم", "Broker and rating")}</div>

        <div>{tr(language, "التراخيص العامة", "General licenses")}</div>

        <div>{tr(language, "أقل إيداع", "Min. deposit")}</div>

        <div>{tr(language, "منصات التداول", "Trading platforms")}</div>

        <div>{tr(language, "الحساب الإسلامي", "Islamic account")}</div>

        <div className="text-center">{tr(language, "التفاصيل", "Details")}</div>

      </div>

      {/* MOBILE BROKER LIST */}

      <div className="sm:hidden">
        <CountryBrokerMobileList rows={rows} language={language} />
      </div>

      {/* BROKER ROWS */}

      <div className="hidden sm:block space-y-3 bg-[#f5f8fc] p-3 sm:p-4 xl:space-y-0 xl:bg-white xl:p-0">

        {rows.map((item, index) => {

          const {
            row,
            broker,
            position,
            rating,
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

          const reviewHref = brokerHref(broker, language);

          const ratingLabel =
            !item.isSponsored && row.country_rating !== null
              ? tr(language, "تقييم الدولة", "Country rating")
              : tr(language, "التقييم العام", "Overall rating");

          return (

            <div
              key={row.id}
              className={`grid grid-cols-2 items-center gap-4 rounded-[16px] border border-slate-200 bg-white p-4 transition-colors hover:bg-[#f7faff] sm:gap-5 xl:rounded-none xl:border-0 xl:border-b xl:border-slate-200 xl:gap-3 xl:px-5 xl:py-4 ${gridLayout} ${
                index % 2 === 1
                  ? "xl:bg-[#f9fbfe]"
                  : ""
              }`}
            >

              {/* COMPANY */}

              <div className="col-span-2 min-w-0 border-b border-slate-100 pb-4 xl:col-span-1 xl:border-0 xl:pb-0">

                <div className="flex items-center justify-center gap-2.5 xl:mx-auto xl:w-full xl:max-w-[300px] xl:justify-start">

                  <span
                    title={tr(language, "موضع العرض", "Display position")}
                    aria-label={(language === "en" ? `Display position ${position}` : `موضع العرض ${position}`)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[13px] font-black text-[#176ac8]"
                  >

                    {position}

                  </span>

                  <Link
                    href={reviewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={(language === "en" ? `${broker.name || "Broker"} review - opens in a new tab` : `تقييم شركة ${broker.name || "التداول"} - نافذة جديدة`)}
                    className="group relative flex h-[58px] w-[110px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2 transition hover:border-blue-300 sm:h-[60px] sm:w-[120px]"
                  >

                    {broker.logo ? (

                      <Image
                        src={broker.logo}
                        alt={(language === "en" ? `${broker.name || "Broker"} logo` : `شعار ${broker.name || "شركة التداول"}`)}
                        fill
                        sizes="125px"
                        className={`object-contain transition-transform ${getCountryBrokerLogoScale(broker, "scale-[1.15]")}` }
                      />

                    ) : (

                      <span className="text-center text-xs font-bold text-slate-600">

                        {broker.name}

                      </span>

                    )}

                  </Link>

                  <div className="min-w-0">

                    <Link
                      href={reviewHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[14px] font-black leading-6 text-[#102747] hover:text-[#176ac8] sm:text-[15px]"
                    >

                      {broker.name}

                    </Link>

                    {rating !== null &&
                     rating !== undefined && (

                      <div>

                        <div className="mt-1 flex items-center justify-center gap-1.5">

                          <Star
                            size={16}
                            className="shrink-0 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />

                          <span className="text-[17px] font-black text-[#102747]">

                            {formatRating(rating)}

                          </span>

                          <span className="text-[11px] text-slate-400">

                            / 5

                          </span>

                        </div>

                        <span className="text-[10px] text-slate-500">

                          {ratingLabel}

                        </span>

                      </div>

                    )}

                  </div>

                </div>

              </div>

              {/* REGULATORS */}

              <div className="col-span-2 min-w-0 xl:col-span-1">

                <div className="mb-2 text-[11px] font-bold text-slate-500 xl:hidden">

                  {tr(language, "التراخيص العامة", "General licenses")}

                </div>

                {licenses.length ? (

                  <div className="flex flex-wrap justify-center gap-1.5">

                    {licenses.map((license) => (

                      <span
                        key={license}
                        dir="ltr"
                        className="inline-flex items-center gap-1 rounded-md border border-[#d6e6f7] bg-[#edf5ff] px-2 py-1.5 text-[10px] font-extrabold text-[#235b98] sm:text-[11px]"
                      >

                        <ShieldCheck
                          size={12}
                          aria-hidden="true"
                        />

                        {license}

                      </span>

                    ))}

                  </div>

                ) : (

                  <span className="text-sm text-slate-500">

                    {tr(language, tr(language, "غير محدد", "Not specified"), "Not specified")}

                  </span>

                )}

              </div>

              {/* DEPOSIT */}

              <div className="min-w-0 rounded-lg bg-[#f5f8fc] p-3 text-center xl:bg-transparent xl:p-0">

                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-slate-500 xl:hidden">

                  <Wallet size={13} />

                  {tr(language, "أقل إيداع", "Min. deposit")}

                </div>

                <span
                  dir="ltr"
                  className="inline-block text-[16px] font-black text-[#102747] sm:text-[19px]"
                >

                  {formatDeposit(broker.min_deposit, language)}

                </span>

              </div>

              {/* PLATFORMS */}

              <div className="min-w-0 rounded-lg bg-[#f5f8fc] p-3 text-center xl:bg-transparent xl:p-0">

                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-500 xl:hidden">

                  <Monitor size={13} />

                  {tr(language, "المنصات", "Platforms")}

                </div>

                <div className="flex flex-wrap justify-center gap-1.5">

                  {platforms.length ? (

                    platforms.map((platform) => (

                      <span
                        key={platform}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-700 sm:text-[11px]"
                      >

                        {platform}

                      </span>

                    ))

                  ) : (

                    <span className="text-xs text-slate-500">

                      {tr(language, tr(language, "غير محدد", "Not specified"), "Not specified")}

                    </span>

                  )}

                </div>

              </div>

              {/* ISLAMIC ACCOUNT */}

              <div className="col-span-2 text-center xl:col-span-1">

                <div className="mb-2 text-[11px] font-bold text-slate-500 xl:hidden">

                  {tr(language, "الحساب الإسلامي", "Islamic account")}

                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12px] font-bold ${
                    islamic === tr(language, "متاح", "Available")
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >

                  {islamic === tr(language, "متاح", "Available") && (

                    <CheckCircle2
                      size={15}
                      aria-hidden="true"
                    />

                  )}

                  {islamic}

                </span>

              </div>

              {/* ACTION BUTTONS */}

              <div className="col-span-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 xl:col-span-1 xl:grid-cols-1 xl:border-0 xl:pt-0">

                {broker.slug &&
                 broker.real_account_url && (

                  <Link
                    href={realHref(broker, language)}
                    rel="nofollow sponsored"
                    className="flex min-h-[40px] items-center justify-center gap-2 rounded-[9px] bg-gradient-to-l from-[#176ac8] to-[#194b92] px-3 text-[12px] font-extrabold text-white transition hover:brightness-110"
                  >

                    {tr(language, "فتح حساب", "Open account")}

                    <ExternalLink
                      size={13}
                      aria-hidden="true"
                    />

                  </Link>

                )}

                <Link
                  href={reviewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center justify-center gap-2 rounded-[9px] border border-[#cbdced] bg-white px-3 text-[12px] font-extrabold text-[#194b92] transition hover:border-[#176ac8] hover:bg-[#edf5ff]"
                >

                  {tr(language, "التقييم الكامل", "Full review")}

                  <ArrowLeft className="ltr:rotate-180"
                    size={14}
                    aria-hidden="true"
                  />

                </Link>

              </div>

            </div>

          );

        })}

      </div>

      {/* IMPORTANT INFORMATION */}

      <div className="flex items-start gap-2.5 border-t border-slate-200 bg-[#f8fafc] px-5 py-4 sm:px-7">

        <Info
          size={17}
          className="mt-1 shrink-0 text-[#176ac8]"
          aria-hidden="true"
        />

        <p className="text-[12px] leading-7 text-slate-500 sm:text-[13px]">

          {tr(language, "قد تختلف التراخيص وشروط الحسابات حسب الكيان القانوني الذي يقدم الخدمة للعميل. التراخيص العامة للشركة لا تعني بالضرورة أن جميع العملاء يخضعون لها.", "Licenses and account conditions depend on the legal entity serving the client. Group-level licenses do not necessarily apply to every customer.")}

        </p>

      </div>

    </section>

  );

}
