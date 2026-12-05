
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
   CENTRAL BANK RATE CARD
========================================================= */

function BankRateCard({
  bank,
  language,
}: {
  bank: Bank;
  language: Language;
}) {

  const ar = language === "ar";

  const details =
    BANK_DETAILS[bank.slug];

  const name = ar

    ? bank.bank_short_name_ar ||
      bank.bank_name_ar ||
      details.nameAr

    : details.nameEn;

  const currency =
    bank.currency_code ||
    details.currency;

  const meeting =
    getNextMeeting(bank);

  const basePath = ar
    ? "/interest-rates"
    : "/en/interest-rates";

  return (

    <Link
      href={`${basePath}/${bank.slug}`}
      className="group flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-300 hover:bg-blue-50/30"
    >

      {/* ===============================================
          BANK NAME AND FLAG
      =============================================== */}

      <div className="flex min-w-0 items-center gap-2">

        <BankFlag
          code={details.flag}
        />

        <div className="min-w-0 flex-1">

          <h3 className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

            {name}

          </h3>

          <span className="text-[10px] font-bold text-slate-500">

            {currency}

          </span>

        </div>

        <span
          aria-hidden="true"
          className={`shrink-0 text-[16px] font-bold text-brand-600 transition ${
            ar
              ? "group-hover:-translate-x-1"
              : "group-hover:translate-x-1"
          }`}
        >

          {ar ? "←" : "→"}

        </span>

      </div>


      {/* ===============================================
          CURRENT INTEREST RATE
      =============================================== */}

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">

        <span
          dir="ltr"
          className="text-[30px] font-black leading-none tracking-tight tabular-nums text-brand-600"
        >

          {rateLabel(bank)}

        </span>

        <span
          className={`rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold ${decisionColor(
            bank.last_change_bps
          )}`}
        >

          {decisionLabel(
            bank.last_change_bps,
            language
          )}

        </span>

      </div>


      {/* ===============================================
          RATE TYPE
      =============================================== */}

      <p className="mt-1.5 text-[10px] leading-5 text-slate-500">

        {rateTypeLabel(
          bank,
          language
        )}

      </p>


      {/* ===============================================
          LAST DECISION AND NEXT MEETING
      =============================================== */}

      <div className="mt-auto pt-3">

        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5">

          {/* LAST DECISION */}

          <div className="min-w-0">

            <div className="text-[10px] font-medium text-slate-500">

              {ar
                ? "آخر قرار"
                : "Last decision"}

            </div>

            <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747]">

              {formatDate(
                bank.last_decision_date,
                language
              )}

            </div>

          </div>


          {/* NEXT MEETING */}

          <div className="min-w-0 border-s border-slate-200 ps-3">

            <div className="text-[10px] font-medium text-slate-500">

              {ar
                ? "الاجتماع القادم"
                : "Next meeting"}

            </div>

            <div className="mt-1 text-[11px] font-black leading-5 text-brand-600">

              {formatDate(
                meeting?.meeting_date,
                language
              )}

            </div>

          </div>

        </div>

      </div>

    </Link>

  );

}


/* =========================================================
   MAIN SECTION — DESKTOP
========================================================= */

export default async function CentralBankRates({

  language = "ar",

}: CentralBankRatesProps = {}) {

  const ar =
    language === "ar";

  const banks =
    await getCentralBankRates();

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

      className="hidden min-w-0 scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white lg:block"

    >

      {/* ===============================================
          SECTION HEADER
      =============================================== */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">

        <div className="min-w-0">

          <h2 className="text-[26px] font-black leading-[1.4] tracking-tight text-[#091b32]">

            {ar

              ? "أسعار الفائدة العالمية"

              : "Global Interest Rates"}

          </h2>

          <p className="mt-1 text-[13px] leading-7 text-slate-500">

            {ar

              ? "آخر قرارات البنوك المركزية ومواعيد اجتماعات السياسة النقدية القادمة."

              : "Latest central bank interest rates, monetary policy decisions and upcoming meetings."}

          </p>

        </div>


        {/* VIEW ALL INTEREST RATES */}

        <Link

          href={basePath}

          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-[12px] font-black text-brand-600 transition hover:bg-blue-100"

        >

          {ar

            ? "جميع أسعار الفائدة"

            : "View All Interest Rates"}

          <span aria-hidden="true">

            {ar ? "←" : "→"}

          </span>

        </Link>

      </div>


      {/* ===============================================
          CENTRAL BANKS GRID
      =============================================== */}

      <div className="grid grid-cols-4 gap-3 p-3 xl:p-4">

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

      <div className="border-t border-slate-100 bg-[#f8fafc] px-5 py-3">

        <p className="text-[11px] leading-6 text-slate-500">

          {ar

            ? "تعرض البطاقات آخر أسعار الفائدة المسجلة لدى بروكر العرب. ويُستخدم الحد الأعلى لنطاق الفائدة المستهدف في المقارنة الخاصة بالاحتياطي الفيدرالي. قد تتغير مواعيد الاجتماعات وفق إعلانات البنوك المركزية."

            : "The cards display the latest interest rates recorded by Broker Alarab. The upper bound of the federal funds target range is used for Federal Reserve comparisons. Meeting dates may change following central bank announcements."}

          {" "}

          <Link

            href={basePath}

            className="font-bold text-brand-600 hover:underline"

          >

            {ar

              ? "السجل التاريخي ومنهجية البيانات."

              : "Historical rates and data methodology."}

          </Link>

        </p>

      </div>

    </section>

  );

}
