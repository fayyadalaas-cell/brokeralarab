import { tr, type CountryLanguage } from "../lib/localization";
import type { ReactNode } from "react";

import {
  Table2,
} from "lucide-react";

type ColumnAlignment = "right" | "center" | "left";

type CountryDataTableProps = {
  language?: CountryLanguage;
  title?: string;
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  columnAlign?: ColumnAlignment[];
  mobileStack?: boolean;
};

export default function CountryDataTable({
  language = "ar",
  title,
  headers,
  rows,
  caption,
  columnAlign,
  mobileStack,
}: CountryDataTableProps) {

  const stackOnMobile =
    headers.length === 2 &&
    (
      mobileStack ??
      rows.some((row) =>
        typeof row[0] === "string" &&
        row[0].length > 32
      )
    );

  function alignment(index: number) {

    const value =
      columnAlign?.[index] ||
      (index === 0 ? (language === "en" ? "left" : "right") : "center");

    if (value === "left") return "text-left";

    if (value === "center") return "text-center";

    return "text-right";

  }

  return (

    <figure
      dir={language === "en" ? "ltr" : "rtl"}
      className="my-7 w-full min-w-0 overflow-hidden rounded-[17px] border border-[#dbe5f0] bg-white shadow-[0_4px_15px_rgba(15,39,71,0.035)]"
    >

      {/* TABLE TITLE */}

      {title && (

        <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#1d467b] px-4 py-4 text-white sm:px-6 sm:py-5 max-sm:px-3 max-sm:py-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10">

            <Table2
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
            />

          </div>

          <p className="text-[15px] font-extrabold leading-7 sm:text-[17px] max-sm:text-[13px]">

            {title}

          </p>

        </div>

      )}

      {/* STACKED MOBILE TABLE */}

      {stackOnMobile && (

        <dl className="divide-y divide-slate-200 sm:hidden">

          {rows.map((row, index) => (

            <div
              key={index}
              className="px-3 py-3 even:bg-[#f5f8fc]"
            >

              <dt className="text-[12px] font-extrabold leading-6 text-[#102747]">

                {row[0]}

              </dt>

              <dd className="mt-1 text-[12px] font-medium leading-6 text-slate-600">

                {row[1]}

              </dd>

            </div>

          ))}

        </dl>

      )}

      {/* MAIN TABLE */}

      <div className={`w-full overflow-x-auto ${
        stackOnMobile
          ? "hidden sm:block"
          : ""
      }`}>

        <table
          aria-label={title || tr(language, "جدول المقارنة", "Comparison table")}
          className={`w-full border-collapse ${
            headers.length > 3
              ? "min-w-[650px]"
              : "min-w-[360px] max-sm:min-w-0"
          }`}
        >

          <thead>

            <tr className="border-b border-[#dbe5f0] bg-[#eaf2fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`border-l border-[#dce7f3] px-4 py-3.5 align-middle text-[13px] font-extrabold leading-6 text-[#153c66] last:border-l-0 sm:px-5 sm:text-[14px] max-sm:px-2 max-sm:py-2.5 max-sm:text-[12px] ${alignment(index)} ${
                    index === 0 && headers.length === 2
                      ? "max-sm:w-[40%]"
                      : ""
                  }`}
                >

                  {header}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {rows.map((row, rowIndex) => (

              <tr
                key={rowIndex}
                className="border-b border-slate-100 bg-white transition-colors last:border-b-0 even:bg-[#f5f8fc] hover:bg-[#edf5ff]"
              >

                {row.map((cell, cellIndex) => {

                  const cellClass = `
                    border-l border-slate-100
                    px-4 py-3.5
                    align-middle
                    text-[13px]
                    leading-7
                    last:border-l-0
                    sm:px-5
                    sm:text-[14px]
                    max-sm:px-2
                    max-sm:py-2.5
                    max-sm:text-[12px]
                    max-sm:leading-6
                    ${alignment(cellIndex)}
                  `;

                  if (cellIndex === 0) {

                    return (

                      <th
                        key={cellIndex}
                        scope="row"
                        className={`${cellClass} font-extrabold text-[#102747] max-sm:text-[11px] ${
                          typeof cell === "string" &&
                          cell.length <= 28
                            ? "max-sm:whitespace-nowrap"
                            : ""
                        }`}
                      >

                        {cell}

                      </th>

                    );

                  }

                  return (

                    <td
                      key={cellIndex}
                      className={`${cellClass} font-medium tabular-nums text-slate-700`}
                    >

                      {cell}

                    </td>

                  );

                })}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* TABLE CAPTION */}

      {caption && (

        <figcaption className="border-t border-[#e3ebf5] bg-[#f8fafc] px-4 py-3 text-[12px] leading-6 text-slate-500 sm:px-5 max-sm:px-3 max-sm:py-2 max-sm:text-[11px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );

}
