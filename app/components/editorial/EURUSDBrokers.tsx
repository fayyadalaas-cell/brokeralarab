import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowUpRight,
  ArrowUpLeft,
  ExternalLink,
} from "lucide-react";

type Language = "ar" | "en";

export type EURUSDBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

const BROKER_SLUGS = [
  "exness",
  "equiti",
  "xs",
];

const BROKER_CONTENT: Record<
  string,
  {
    ar: string;
    en: string;
    name: string;
  }
> = {
  exness: {
    name: "Exness",
    ar: "حسابات متنوعة لتداول العملات، مع منصتي MT4 وMT5 وخيارات مختلفة لتكاليف التداول.",
    en: "Multiple forex account types, MT4 and MT5 platforms, and different trading cost structures.",
  },

  equiti: {
    name: "Equiti",
    ar: "تداول أزواج العملات الرئيسية عبر حسابات Standard وPremier وفق شروط الحساب المتاح.",
    en: "Major currency pairs with Standard and Premier account options, subject to account availability.",
  },

  xs: {
    name: "XS",
    ar: "خيارات متعددة لحسابات الفوركس وأحجام التداول، مع دعم منصات ميتاتريدر بحسب الحساب.",
    en: "A selection of forex account types and contract sizes, with MetaTrader platform support.",
  },
};

export async function getEURUSDBrokers(): Promise<
  EURUSDBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[EURUSD Brokers]", error.message);
      return [];
    }

    const brokers = (data || []) as EURUSDBroker[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error("[EURUSD Brokers]", error);
    return [];
  }
}

function safeAccountUrl(
  value: string | null
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export default function EURUSDBrokers({
  brokers,
  language,
}: {
  brokers: EURUSDBroker[];
  language: Language;
}) {
  if (!brokers.length) return null;

  const isArabic = language === "ar";

  const ReviewArrow = isArabic
    ? ArrowUpLeft
    : ArrowUpRight;

  return (
    <aside
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={
        isArabic
          ? "شركات تداول اليورو مقابل الدولار"
          : "EUR/USD forex brokers"
      }
      className="my-5 overflow-hidden rounded-2xl border border-[#243e5e] bg-[#102747] shadow-sm sm:my-7"
    >
      <div className="h-[3px] bg-gradient-to-r from-[#a77d30] via-[#f2d88d] to-[#e1b95c]" />

      <div className="grid gap-2.5 p-2.5 sm:gap-3 sm:p-4 xl:grid-cols-3">

        {brokers.map((broker) => {
          const content = BROKER_CONTENT[broker.slug];

          if (!content) return null;

          const name =
            broker.name_en ||
            broker.name ||
            content.name;

          const reviewHref =
            (isArabic ? "/brokers/" : "/en/brokers/") +
            broker.slug;

          const accountUrl = safeAccountUrl(
            broker.real_account_url
          );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4 xl:px-5 xl:py-4"
            >
              <div className="grid grid-cols-[126px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[155px_minmax(0,1fr)] sm:gap-4 xl:grid-cols-1 xl:gap-3">

                <Link
                  href={reviewHref}
                  aria-label={name}
                  className="flex h-[74px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white !no-underline sm:h-[74px] xl:h-[70px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={name + " logo"}
                      loading="lazy"
                      decoding="async"
                      className="!m-0 !block !h-[64px] !w-[116px] !max-w-none !rounded-none object-contain sm:!h-[74px] sm:!w-[145px] xl:!h-[78px] xl:!w-[170px]"
                      style={{
                        transform:
                          broker.slug === "exness"
                            ? "scale(1.4)"
                            : broker.slug === "equiti"
                              ? "scale(1.95)"
                              : broker.slug === "xs"
                                ? "scale(1.8)"
                                : "scale(1.5)",
                        transformOrigin: "center",
                      }}
                    />
                  ) : (
                    <span className="text-xl font-black text-[#102747]">
                      {name}
                    </span>
                  )}
                </Link>

                <div
                  className="min-w-0 text-[13px] font-medium leading-6 text-slate-600 sm:text-sm sm:leading-7 xl:min-h-[56px] xl:text-center"
                >
                  {isArabic ? content.ar : content.en}
                </div>

              </div>

              <div className="flex-1" />

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">

                <Link
                  href={reviewHref}
                  className={
                    "flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#d5e1ee] bg-[#f4f7fa] px-2 !text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:!text-[13px] " +
                    (accountUrl ? "" : "col-span-2")
                  }
                >
                  {isArabic ? "تقييم الشركة" : "Read Review"}

                  <ReviewArrow
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 !text-[12px] font-black !text-white !no-underline transition hover:bg-[#102747] sm:!text-[13px]"
                  >
                    {isArabic ? "فتح حساب" : "Open Account"}

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                )}

              </div>
            </div>
          );
        })}

      </div>

      <div className="border-t border-white/10 px-4 py-3 text-center text-[11px] leading-5 text-slate-300 sm:text-xs">
        {isArabic
          ? "قد يحصل بروكر العرب على مقابل عبر روابط الإحالة. تختلف شروط التداول وتوفر المنتجات بحسب الحساب والكيان القانوني ودولة الإقامة. تداول الفوركس وعقود الفروقات ينطوي على مخاطر خسارة رأس المال."
          : "Broker Alarab may receive compensation through referral links. Trading conditions and product availability vary by account, legal entity and country of residence. Forex and CFD trading involves a risk of capital loss."}
      </div>
    </aside>
  );
}
