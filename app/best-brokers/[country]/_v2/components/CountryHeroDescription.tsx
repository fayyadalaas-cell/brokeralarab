/* =========================================================
   COUNTRY PAGES V2 — RESPONSIVE DESCRIPTION
========================================================= */

type Props = {
  description: string;
  mobileDescription?: string;
  className?: string;
  isArabic?: boolean;
};

export default function CountryHeroDescription({
  description,
  mobileDescription,
  className = "",
}: Props) {

  return (

    <p className={`${className} max-sm:text-[13px] max-sm:leading-[1.85] max-sm:line-clamp-3`}>

      <span className="hidden sm:inline">

        {description}

      </span>

      <span className="sm:hidden">

        {mobileDescription || description}

      </span>

    </p>

  );

}
