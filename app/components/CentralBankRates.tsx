
import "server-only";

import Link from "next/link";

/* =========================================================
   BROKER ALARAB
   GLOBAL CENTRAL BANK INTEREST RATES
   BILINGUAL COMPONENT — AR / EN
========================================================= */

type Language = "ar" | "en";

const BANK_SLUGS = [
  "fed",
  "ecb",
  "boe",
  "boj",
  "boc",
  "rba",
  "snb",
  "rbnz",
] as const;


/* =========================================================
   CENTRAL BANK DETAILS
========================================================= */

const BANK_DETAILS: Record<
  string,
  {
    nameAr: string;
    nameEn: string;
    currency: string;
    flag: string;
  }
> = {

  fed: {
    nameAr: "الاحتياطي الفيدرالي الأمريكي",
    nameEn: "Federal Reserve",
    currency: "USD",
    flag: "us",
  },

  ecb: {
    nameAr: "البنك المركزي الأوروبي",
    nameEn: "European Central Bank",
    currency: "EUR",
    flag: "eu",
  },

  boe: {
    nameAr: "بنك إنجلترا",
    nameEn: "Bank of England",
    currency: "GBP",
    flag: "gb",
  },

  boj: {
    nameAr: "بنك اليابان",
    nameEn: "Bank of Japan",
    currency: "JPY",
    flag: "jp",
  },

  boc: {
    nameAr: "بنك كندا",
    nameEn: "Bank of Canada",
    currency: "CAD",
    flag: "ca",
  },

  rba: {
    nameAr: "الاحتياطي الأسترالي",
    nameEn: "Reserve Bank of Australia",
    currency: "AUD",
    flag: "au",
  },

  snb: {
    nameAr: "البنك الوطني السويسري",
    nameEn: "Swiss National Bank",
    currency: "CHF",
    flag: "ch",
  },

  rbnz: {
    nameAr: "الاحتياطي النيوزيلندي",
    nameEn: "Reserve Bank of New Zealand",
    currency: "NZD",
    flag: "nz",
  },

};


/* =========================================================
   TYPES
========================================================= */

type Meeting = {

  meeting_date?: string;

  announcement_at?: string | null;

  status?: string;

};

type Bank = {

  slug: string;

  bank_name_ar: string;

  bank_short_name_ar: string | null;

  currency_code: string | null;

  current_rate: number | null;

  current_rate_lower: number | null;

  current_rate_upper: number | null;

  rate_type_ar: string | null;

  previous_rate: number | null;

  last_change_bps: number | null;

  last_decision_date: string | null;

  meetings: Meeting[] | null;

  display_order: number | null;

  is_published: boolean | null;

};

type CentralBankRatesProps = {

  language?: Language;

};


/* =========================================================
   NUMERIC FORMATTERS
========================================================= */

function numeric(
  value: unknown
): number | null {

  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {

    return value;

  }

  if (
    typeof value === "string" &&
    value.trim() !== ""
  ) {

    const parsed = Number(value);

    return Number.isFinite(parsed)
      ? parsed
      : null;

  }

  return null;

}


/* =========================================================
   INTEREST RATE FORMATTER
========================================================= */

function formatRate(
  value: unknown
): string {

  const rate = numeric(value);

  return rate === null
    ? "—"
    : `${rate.toFixed(2)}%`;

}

function rateLabel(
  bank: Bank
): string {

  const lower =
    numeric(bank.current_rate_lower);

  const upper =
    numeric(bank.current_rate_upper);

  const current =
    numeric(bank.current_rate);

  // Federal Reserve comparison uses the upper bound
  // of the federal funds target range.

  if (bank.slug === "fed") {

    return formatRate(
      upper ?? current
    );

  }

  if (
    lower !== null &&
    upper !== null &&
    lower !== upper
  ) {

    return `${formatRate(lower)} – ${formatRate(upper)}`;

  }

  return formatRate(
    current ?? upper ?? lower
  );

}


/* =========================================================
   INTEREST RATE TYPE LABEL
========================================================= */

function rateTypeLabel(
  bank: Bank,
  language: Language
): string {

  const ar = language === "ar";

  if (bank.slug === "fed") {

    return ar
      ? "الحد الأعلى لنطاق الفائدة المستهدف"
      : "Upper bound of the federal funds target range";

  }

  if (ar) {

    return (
      bank.rate_type_ar ||
      "سعر الفائدة الحالي"
    );

  }

  return "Current policy interest rate";

}


/* =========================================================
   DATE HELPERS
========================================================= */

function dateOnly(
  value?: string | null
): string | null {

  if (!value) return null;

  return (
    value.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ??
    null
  );

}

function formatDate(
  value?: string | null,
  language: Language = "ar"
): string {

  const ar = language === "ar";

  const date = dateOnly(value);

  if (!date) {

    return ar
      ? "غير متاح"
      : "Not available";

  }

  const parsed =
    new Date(`${date}T12:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {

    return ar
      ? "غير متاح"
      : "Not available";

  }

  return new Intl.DateTimeFormat(

    ar
      ? "ar-SA-u-ca-gregory-nu-latn"
      : "en-GB",

    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }

  ).format(parsed);

}


/* =========================================================
   LATEST INTEREST RATE DECISION
========================================================= */

function decisionLabel(
  value: number | null,
  language: Language = "ar"
): string {

  const ar = language === "ar";

  const change = numeric(value);

  if (change === null) {

    return ar
      ? "غير متاح"
      : "Not available";

  }

  if (change === 0) {

    return ar
      ? "تثبيت الفائدة"
      : "Rate unchanged";

  }

  if (change > 0) {

    return ar
      ? `رفع ${change} نقطة أساس`
      : `Hike ${change} bps`;

  }

  return ar
    ? `خفض ${Math.abs(change)} نقطة أساس`
    : `Cut ${Math.abs(change)} bps`;

}


/* =========================================================
   DECISION COLORS
========================================================= */

function decisionColor(
  value: number | null
): string {

  const change = numeric(value);

  if (change === null) {

    return "text-slate-500";

  }

  if (change > 0) {

    return "text-rose-700";

  }

  if (change < 0) {

    return "text-emerald-700";

  }

  return "text-blue-700";

}


/* =========================================================
   UPCOMING CENTRAL BANK MEETINGS
========================================================= */

function getNextMeeting(
  bank: Bank
): Meeting | null {

  const today =
    new Date().toISOString().slice(0, 10);

  const lastDecision =
    dateOnly(bank.last_decision_date);

  return (

    (Array.isArray(bank.meetings)
      ? bank.meetings
      : []
    )

      .filter((meeting) => {

        const date =
          dateOnly(meeting.meeting_date);

        if (!date) {

          return false;

        }

        if (meeting.status !== "scheduled") {

          return false;

        }

        if (date < today) {

          return false;

        }

        if (
          lastDecision &&
          date <= lastDecision
        ) {

          return false;

        }

        return true;

      })

      .sort((a, b) =>

        (a.meeting_date || "").localeCompare(
          b.meeting_date || ""
        )

      )[0] ?? null

  );

}


/* =========================================================
   SUPABASE DATA
========================================================= */

async function getCentralBankRates(): Promise<Bank[]> {

  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {

    console.error(
      "[Central Bank Rates] Missing Supabase environment variables"
    );

    return [];

  }

  const query = new URLSearchParams({

    select: [

      "slug",
      "bank_name_ar",
      "bank_short_name_ar",
      "currency_code",
      "current_rate",
      "current_rate_lower",
      "current_rate_upper",
      "rate_type_ar",
      "previous_rate",
      "last_change_bps",
      "last_decision_date",
      "meetings",
      "display_order",
      "is_published",

    ].join(","),

    slug: `in.(${BANK_SLUGS.join(",")})`,

    order: "display_order.asc",

  });

  try {

    const response = await fetch(

      `${url.replace(/\/$/, "")}/rest/v1/interest_rates?${query.toString()}`,

      {

        headers: {

          apikey: key,

          ...(key.startsWith("sb_publishable_")
            ? {}
            : {
                Authorization: `Bearer ${key}`,
              }),

        },

        next: {

          revalidate: 300,

        },

        signal: AbortSignal.timeout(8000),

      }

    );

    if (!response.ok) {

      console.error(

        "[Central Bank Rates] Supabase error:",

        response.status

      );

      return [];

    }

    const records =
      (await response.json()) as Bank[];

    if (!Array.isArray(records)) {

      return [];

    }

    return records

      .filter(

        (bank) =>

          BANK_SLUGS.some(
            (slug) => slug === bank.slug
          ) &&

          bank.is_published !== false

      )

      .sort((a, b) =>

        BANK_SLUGS.findIndex(
          (slug) => slug === a.slug
        ) -

        BANK_SLUGS.findIndex(
          (slug) => slug === b.slug
        )

      );

  } catch (error) {

    console.error(

      "[Central Bank Rates] Fetch failed:",

      error

    );

    return [];

  }

}


/* =========================================================
   BANK FLAG
========================================================= */

function BankFlag({
  code,
}: {
  code: string;
}) {

  return (

    <span className="inline-flex h-[25px] w-[36px] shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white">

      <img
        src={`https://flagcdn.com/${code}.svg`}
        alt=""
        aria-hidden="true"
        width={36}
        height={25}
        loading="lazy"
        className="h-full w-full object-cover"
      />

    </span>

  );

}


/* =========================================================
   CENTRAL BANK RATE CARD — PREMIUM DESIGN
========================================================= */

function BankRateCard({
  bank,
  language,
}: {
  bank: Bank;
  language: Language;
}) {

  const ar = language === "ar";

  const details = BANK_DETAILS[bank.slug];

  const name = ar
    ? bank.bank_short_name_ar ||
      bank.bank_name_ar ||
      details.nameAr
    : details.nameEn;

  const currency =
    bank.currency_code || details.currency;

  const meeting = getNextMeeting(bank);

  const basePath = ar
    ? "/interest-rates"
    : "/en/interest-rates";

  const change = numeric(bank.last_change_bps);

  const decisionBackground =
    change === null
      ? "border-slate-200 bg-slate-100"
      : change > 0
        ? "border-rose-200 bg-rose-50"
        : change < 0
          ? "border-emerald-200 bg-emerald-50"
          : "border-blue-200 bg-blue-50";

  return (

    <Link
      href={`${basePath}/${bank.slug}`}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#d6e0ed] bg-white shadow-[0_3px_12px_rgba(15,23,42,0.045)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_8px_24px_rgba(15,23,42,0.09)]"
    >

      {/* TOP ACCENT */}

      <div className="h-[3px] w-full bg-[linear-gradient(90deg,#123967_0%,#2875cc_100%)]" />

      {/* BANK CARD CONTENT */}

      <div className="flex flex-1 flex-col p-3.5 xl:p-4">

        {/* ===============================================
            BANK NAME AND FLAG
        =============================================== */}

        <div className="flex min-h-[58px] min-w-0 items-start gap-2.5">

          <div className="mt-1 flex shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#f1f6fc] p-1.5">

            <BankFlag code={details.flag} />

          </div>

          <div className="min-w-0 flex-1">

            <h3 className="text-[14px] font-black leading-[1.65] text-[#102747] transition group-hover:text-brand-600 xl:text-[16px]">

              {name}

            </h3>

            <span
              dir="ltr"
              className="mt-0.5 inline-flex text-[11px] font-extrabold tracking-wide text-slate-500"
            >

              {currency}

            </span>

          </div>

          <span
            aria-hidden="true"
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[15px] font-black text-brand-600 transition group-hover:border-blue-300 group-hover:bg-blue-100 ${
              ar
                ? "group-hover:-translate-x-0.5"
                : "group-hover:translate-x-0.5"
            }`}
          >

            {ar ? "←" : "→"}

          </span>

        </div>

        {/* ===============================================
            CURRENT INTEREST RATE
        =============================================== */}

        <div className="mt-2 rounded-xl border border-[#e0eaf5] bg-[linear-gradient(135deg,#f7faff_0%,#edf4fc_100%)] px-3 py-3">

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">

            <div className="min-w-0">

              <div className="mb-1 text-[10px] font-bold text-slate-500 xl:text-[11px]">

                {ar
                  ? "سعر الفائدة الحالي"
                  : "Current interest rate"}

              </div>

              <div
                dir="ltr"
                className="text-start text-[29px] font-black leading-none tracking-tight tabular-nums text-[#174b88] xl:text-[34px]"
              >

                {rateLabel(bank)}

              </div>

            </div>

            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[10px] font-extrabold xl:text-[11px] ${decisionBackground} ${decisionColor(
                bank.last_change_bps
              )}`}
            >

              {change !== null && (

                <span
                  aria-hidden="true"
                  className="text-[12px]"
                >

                  {change > 0
                    ? "↑"
                    : change < 0
                      ? "↓"
                      : "−"}

                </span>

              )}

              {decisionLabel(
                bank.last_change_bps,
                language
              )}

            </span>

          </div>

        </div>

        {/* ===============================================
            RATE TYPE
        =============================================== */}

        <p className="mt-2 min-h-[40px] text-[11px] font-medium leading-5 text-slate-500">

          {rateTypeLabel(bank, language)}

        </p>

        {/* ===============================================
            LAST DECISION AND NEXT MEETING
        =============================================== */}

        <div className="mt-auto border-t border-[#e1e8f0] pt-3">

          <div className="grid grid-cols-2 gap-2">

            {/* LAST DECISION */}

            <div className="min-w-0 rounded-lg bg-[#f5f7fa] px-2.5 py-2.5">

              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 xl:text-[11px]">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                >

                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="2"
                  />

                  <path d="M7 3v4M17 3v4M3 10h18" />

                </svg>

                {ar
                  ? "آخر قرار"
                  : "Last decision"}

              </div>

              <div className="mt-1.5 text-[11px] font-extrabold leading-5 text-[#102747] xl:text-[12px]">

                {formatDate(
                  bank.last_decision_date,
                  language
                )}

              </div>

            </div>

            {/* NEXT MEETING */}

            <div className="min-w-0 rounded-lg border border-blue-100 bg-[#edf5ff] px-2.5 py-2.5">

              <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#35679e] xl:text-[11px]">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                >

                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                  />

                  <path d="M12 7v5l3 2" />

                </svg>

                {ar
                  ? "الاجتماع القادم"
                  : "Next meeting"}

              </div>

              <div className="mt-1.5 text-[11px] font-black leading-5 text-[#174b88] xl:text-[12px]">

                {formatDate(
                  meeting?.meeting_date,
                  language
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </Link>

  );

}

/* =========================================================
   MAIN SECTION — GLOBAL INTEREST RATES
========================================================= */

export default async function CentralBankRates({

  language = "ar",

}: CentralBankRatesProps = {}) {

  const ar = language === "ar";

  const banks = await getCentralBankRates();

  const basePath = ar
    ? "/interest-rates"
    : "/en/interest-rates";

  if (!banks.length) {

    return null;

  }

  return (

    <section
      id="central-bank-rates"
      dir={ar ? "rtl" : "ltr"}
      lang={language}
      className="hidden min-w-0 scroll-mt-24 overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-[0_10px_35px_rgba(15,23,42,0.065)] lg:block xl:rounded-[22px]"
    >

      {/* ===============================================
          PREMIUM NAVY SECTION HEADER
      =============================================== */}

      <div className="relative isolate overflow-hidden bg-[#102747] px-5 py-5 xl:px-6">

        {/* HEADER BACKGROUND */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >

          <div className="absolute inset-0 bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)]" />

          <div className="absolute -end-24 -top-36 h-[280px] w-[280px] rounded-full bg-blue-400/15 blur-[80px]" />

          <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(147,197,253,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.6)_1px,transparent_1px)] [background-size:42px_42px]" />

        </div>

        {/* HEADER CONTENT */}

        <div className="relative flex flex-wrap items-center justify-between gap-4">

          <div className="flex min-w-0 flex-1 items-center gap-3.5">

            {/* BANK ICON */}

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#8bceff] shadow-sm xl:h-14 xl:w-14">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-7 w-7 xl:h-8 xl:w-8"
              >

                <path d="M3 9h18L12 3 3 9Z" />

                <path d="M5 10v8M10 10v8M14 10v8M19 10v8" />

                <path d="M3 21h18M4 18h16" />

              </svg>

            </div>

            {/* SECTION TITLE */}

            <div className="min-w-0">

              <h2 className="text-[23px] font-black leading-[1.5] tracking-tight text-white xl:text-[28px]">

                {ar
                  ? "أسعار الفائدة العالمية"
                  : "Global Interest Rates"}

              </h2>

              <p className="mt-0.5 text-[12px] font-medium leading-7 text-blue-100/85 xl:text-[13px]">

                {ar
                  ? "آخر قرارات البنوك المركزية ومواعيد اجتماعات السياسة النقدية القادمة."
                  : "Latest central bank interest rates, monetary policy decisions and upcoming meetings."}

              </p>

            </div>

          </div>

          {/* VIEW ALL RATES */}

          <Link
            href={basePath}
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-[12px] font-extrabold text-white shadow-sm transition hover:border-blue-300 hover:bg-white/20 xl:text-[13px]"
          >

            {ar
              ? "جميع أسعار الفائدة"
              : "View All Interest Rates"}

            <span
              aria-hidden="true"
              className={`text-[16px] text-blue-200 transition ${
                ar
                  ? "group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
            >

              {ar ? "←" : "→"}

            </span>

          </Link>

        </div>

      </div>

      {/* ===============================================
          SECTION SUMMARY
      =============================================== */}

      <div className="flex items-center justify-between gap-3 border-b border-[#dce6f0] bg-[#edf4fc] px-4 py-2.5 xl:px-5">

        <div className="flex items-center gap-2 text-[11px] font-extrabold text-[#244d77] xl:text-[12px]">

          <span className="h-2 w-2 shrink-0 rounded-full bg-[#2875cc]" />

          {ar
            ? "أسعار الفائدة لدى البنوك المركزية الرئيسية"
            : "Interest rates from major central banks"}

        </div>

        <span className="shrink-0 rounded-md border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-black text-[#174b88]">

          {banks.length}

          {" "}

          {ar
            ? "بنوك مركزية"
            : "Central banks"}

        </span>

      </div>

      {/* ===============================================
          CENTRAL BANKS GRID
      =============================================== */}

      <div className="grid grid-cols-4 items-stretch gap-3 bg-[#f4f7fb] p-3.5 xl:gap-4 xl:p-5">

        {banks.map((bank) => (

          <BankRateCard
            key={bank.slug}
            bank={bank}
            language={language}
          />

        ))}

      </div>

      {/* ===============================================
          DATA METHODOLOGY
      =============================================== */}

      <div className="border-t border-[#dce6f0] bg-white px-5 py-3.5">

        <div className="flex items-start gap-2.5">

          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[11px] font-black text-brand-600">

            i

          </span>

          <p className="text-[11px] font-medium leading-6 text-slate-500 xl:text-[12px]">

            {ar
              ? "تعرض البطاقات آخر أسعار الفائدة المسجلة لدى بروكر العرب. ويُستخدم الحد الأعلى لنطاق الفائدة المستهدف في المقارنة الخاصة بالاحتياطي الفيدرالي. قد تتغير مواعيد الاجتماعات وفق إعلانات البنوك المركزية."
              : "The cards display the latest interest rates recorded by Broker Alarab. The upper bound of the federal funds target range is used for Federal Reserve comparisons. Meeting dates may change following central bank announcements."}

            {" "}

            <Link
              href={basePath}
              className="font-extrabold text-brand-600 hover:underline"
            >

              {ar
                ? "السجل التاريخي ومنهجية البيانات."
                : "Historical rates and data methodology."}

            </Link>

          </p>

        </div>

      </div>

    </section>

  );

}