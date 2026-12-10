import Image from "next/image";

/* =========================================================
   BROKER ALARAB — COUNTRY FLAGS
========================================================= */

type Props = {
  countryCode: string | null | undefined;
  className?: string;
};

const AVAILABLE_FLAGS = new Set([
  "ae", "at", "au", "be", "bh",
  "br", "ca", "ch", "cn", "de",
  "dk", "eg", "es", "eu", "fi",
  "fr", "gb", "hk", "id", "ie",
  "in", "it", "jo", "jp", "kr",
  "kw", "mx", "my", "nl", "no",
  "nz", "om", "pl", "pt", "qa",
  "sa", "se", "sg", "th", "tr",
  "us", "za",
]);

const COUNTRY_ALIASES: Record<string, string> = {
  uk: "gb",
  ez: "eu",
  ea: "eu",
  emu: "eu",
  eurozone: "eu",
};

export default function CountryFlag({
  countryCode,
  className = "",
}: Props) {
  const rawCode =
    countryCode?.trim().toLowerCase() ?? "";

  const code =
    COUNTRY_ALIASES[rawCode] ?? rawCode;

  if (!AVAILABLE_FLAGS.has(code)) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-[18px] w-6 shrink-0 items-center justify-center rounded-[3px] border border-slate-200 bg-slate-100 text-[9px] font-bold text-slate-500 ${className}`}
      >
        {code.length === 2
          ? code.toUpperCase()
          : "—"}
      </span>
    );
  }

  return (
    <Image
      src={`/flags/${code}.svg`}
      alt=""
      title={code.toUpperCase()}
      width={24}
      height={18}
      unoptimized
      className={`inline-block h-[18px] w-6 shrink-0 rounded-[3px] border border-black/10 object-cover ${className}`}
    />
  );
}