"use client";

import { useRef, useState } from "react";
import { Copy, CheckCircle2, FileText } from "lucide-react";

type Props = {
  title: string;
  text: string;
  language?: "ar" | "en";
  direction?: "rtl" | "ltr";
};

export default function ComplaintTemplate({
  title,
  text,
  language = "ar",
  direction = "rtl",
}: Props) {
  const [status, setStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isArabic = language === "ar";

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      textareaRef.current?.focus();
      textareaRef.current?.select();
      setStatus("error");
    }
  }

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="!my-5 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#102747] px-4 py-3.5 text-white">
        <div className="flex min-w-0 items-center gap-2">
          <FileText
            size={21}
            className="shrink-0 text-[#b8d8ff]"
          />

          <span className="text-[13px] font-black sm:text-[15px]">
            {title}
          </span>
        </div>

        <button
          type="button"
          onClick={copyTemplate}
          className={`flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-bold transition ${
            status === "copied"
              ? "bg-emerald-600 text-white"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {status === "copied" ? (
            <CheckCircle2 size={16} />
          ) : (
            <Copy size={16} />
          )}

          {status === "copied"
            ? isArabic
              ? "تم النسخ"
              : "Copied"
            : isArabic
              ? "نسخ النموذج"
              : "Copy Template"}
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <pre
          dir={direction}
          className="!m-0 whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-[#f8fafc] p-4 font-sans text-[12px] leading-7 text-slate-700 sm:text-[14px]"
        >
          {text}
        </pre>

        <p
          aria-live="polite"
          className="!mb-0 !mt-3 text-[11px] leading-6 text-slate-500"
        >
          {status === "copied"
            ? isArabic
              ? "تم نسخ النموذج. استبدل البيانات بين الأقواس قبل الإرسال."
              : "Template copied. Replace the placeholders before sending."
            : status === "error"
              ? isArabic
                ? "تعذر النسخ التلقائي. انسخ النص المحدد يدوياً."
                : "Automatic copying failed. Copy the selected text manually."
              : isArabic
                ? "انسخ النموذج وعدّل البيانات بما يتناسب مع شكواك."
                : "Copy the template and customize it for your complaint."}
        </p>

        <textarea
          ref={textareaRef}
          readOnly
          value={text}
          dir={direction}
          aria-label={isArabic ? "نص الشكوى" : "Complaint text"}
          className={
            status === "error"
              ? "mt-3 h-48 w-full rounded-lg border border-slate-200 p-3 text-sm"
              : "sr-only"
          }
        />
      </div>
    </div>
  );
}