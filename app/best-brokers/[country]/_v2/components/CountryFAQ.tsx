import { tr, type CountryLanguage } from "../lib/localization";
import {
  ChevronDown,
  MessageCircleQuestion,
} from "lucide-react";

/* =========================================================
   BROKER ALARAB
   COUNTRY PAGES V2 — FAQ ACCORDION
========================================================= */

export type CountryFaqItem = {
  question: string;
  answer: string;
};

export default function CountryFAQ({
  questions,
  language = "ar",
}: {
  questions: CountryFaqItem[];
  language?: CountryLanguage;
}) {

  if (!questions.length) return null;

  return (

    <section
      id="faq"
      className="my-10 scroll-mt-28 border-t border-slate-200 pt-8"
    >

      {/* SECTION HEADER */}

      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#176ac8]">

          <MessageCircleQuestion
            size={22}
            strokeWidth={1.8}
            aria-hidden="true"
          />

        </div>

        <h2 className="text-[23px] font-black leading-relaxed text-[#102747] sm:text-[28px]">

          {tr(language, "الأسئلة الشائعة", "Frequently asked questions")}

        </h2>

      </div>

      {/* FAQ ACCORDION */}

      <div className="space-y-2.5">

        {questions.map((item) => (

          <details
            key={item.question}
            className="group overflow-hidden rounded-[12px] border border-[#dce5ef] bg-white transition-colors open:border-[#bdd6ef] open:bg-[#f7faff]"
          >

            <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[14px] font-extrabold leading-7 text-[#102747] transition-colors hover:bg-[#f3f7fc] sm:px-5 sm:text-[15px] [&::-webkit-details-marker]:hidden">

              <span>

                {item.question}

              </span>

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#176ac8]">

                <ChevronDown
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-open:rotate-180"
                />

              </span>

            </summary>

            <div className="border-t border-[#e0e9f3] px-4 py-4 text-[14px] leading-[1.95] text-slate-600 sm:px-5 sm:text-[15px]">

              {item.answer}

            </div>

          </details>

        ))}

      </div>

    </section>

  );

}
