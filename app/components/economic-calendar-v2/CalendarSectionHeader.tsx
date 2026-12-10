import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  badge?: string;
  action?: ReactNode;
  align?: "right" | "center";
  className?: string;
};

export default function CalendarSectionHeader({
  title,
  subtitle,
  badge,
  action,
  align = "right",
  className = "",
}: Props) {

  return (

    <header
      className={[
        "bg-[linear-gradient(120deg,#071a31_0%,#123967_65%,#2059a4_100%)]",
        "px-3.5 py-3.5 sm:px-6 sm:py-5",
        className,
      ].join(" ")}
    >

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div
          className={`min-w-0 flex-1 ${
            align === "center"
              ? "text-center"
              : "text-center sm:text-start"
          }`}
        >

          <h2 className="text-[18px] font-black leading-7 text-white sm:text-[25px] sm:leading-9">

            {title}

          </h2>

          {subtitle && (

            <p className="mt-1 text-[11px] font-medium leading-5 text-blue-100 sm:text-[13px] sm:leading-6">

              {subtitle}

            </p>

          )}

        </div>

        {badge && (

          <div className="hidden shrink-0 rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-center text-[12px] font-bold text-white sm:block">

            {badge}

          </div>

        )}

        {action && (

          <div className="shrink-0 self-center">

            {action}

          </div>

        )}

      </div>

    </header>

  );

}