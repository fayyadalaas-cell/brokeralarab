
"use client";

import { useState } from "react";

function Label({
  children,
  required = false,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="mb-2 block text-sm font-extrabold text-slate-800">
      {children}
      {required && (
        <span className="mr-1 text-red-600">*</span>
      )}
    </label>
  );
}

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

/* =========================================================
   CONTACT FORM SETTINGS
========================================================= */

type ContactFormProps = {
  lang?: "ar" | "en";
  mode?: "general" | "advertising";
};

export default function ContactForm({
  lang = "ar",
  mode = "general",
}: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const isAr = lang === "ar";
  const isAdvertising = mode === "advertising";

  /* =========================================================
     FORM SUBMISSION
  ========================================================= */

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);

    /* Advertising-specific submission */

    if (isAdvertising) {
      const company = String(
        formData.get("company") || ""
      ).trim();

      const rawWebsite = String(
  formData.get("companyWebsite") || ""
).trim();

const companyWebsite = rawWebsite
  ? /^https?:\/\//i.test(rawWebsite)
    ? rawWebsite
    : `https://${rawWebsite}`
  : "";

      const message = String(
        formData.get("message") || ""
      ).trim();

      formData.set("type", "Advertising");

      formData.set(
        "subject",
        company
          ? `Advertising Inquiry - ${company}`
          : "New Advertising Inquiry"
      );

      /* Include company details in the existing message field */

      const advertisingMessage = [
        `Company: ${company}`,
        `Company Website: ${companyWebsite || "Not provided"}`,
        "",
        "Advertising Inquiry:",
        message,
      ].join("\n");

      formData.set("message", advertisingMessage);

      formData.delete("company");
      formData.delete("companyWebsite");
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  /* =========================================================
     SUCCESS MESSAGE
  ========================================================= */

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[28px] border border-green-200 bg-green-50 p-6 text-center shadow-sm md:p-8"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl font-extrabold text-green-700">
          ✓
        </div>

        <h3 className="text-2xl font-extrabold text-green-800">
          {isAdvertising
            ? isAr
              ? "تم إرسال طلبك الإعلاني بنجاح"
              : "Your advertising inquiry has been sent"
            : isAr
              ? "تم إرسال رسالتك بنجاح"
              : "Your message has been sent"}
        </h3>

        <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-green-700">
          {isAdvertising
            ? isAr
              ? "شكراً لاهتمامك بالإعلان على بروكر العرب. سيتواصل معك فريق الإعلانات لمناقشة الفرص المتاحة."
              : "Thank you for your interest in advertising on Broker Alarab. Our advertising team will contact you to discuss the available opportunities."
            : isAr
              ? "شكراً لتواصلك معنا. سنراجع رسالتك ونعود إليك في أقرب وقت ممكن."
              : "Thank you for contacting us. We will review your message and get back to you as soon as possible."}
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center justify-center rounded-2xl bg-green-700 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-green-800"
        >
          {isAdvertising
            ? isAr
              ? "إرسال طلب آخر"
              : "Send Another Inquiry"
            : isAr
              ? "إرسال رسالة أخرى"
              : "Send another message"}
        </button>
      </div>
    );
  }

  /* =========================================================
     CONTACT FORM
  ========================================================= */

  return (
    <form onSubmit={handleSubmit}>

      {/* Existing anti-spam honeypot */}

      <div className="hidden" aria-hidden="true">
        <label>
          Website

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {/* Automatic advertising fields */}

      {isAdvertising && (
        <>
          <input
            type="hidden"
            name="type"
            value="Advertising"
          />

          <input
            type="hidden"
            name="subject"
            value="New Advertising Inquiry"
          />
        </>
      )}

      <div className="grid gap-4 md:grid-cols-2">

        {/* Full name */}

        <div>
          <Label required>
            {isAr ? "الاسم الكامل" : "Full Name"}
          </Label>

          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={
              isAr
                ? "اكتب اسمك الكامل"
                : "Your full name"
            }
            className={inputClass}
          />
        </div>

        {/* Company name - advertising only */}

        {isAdvertising && (
          <div>
            <Label required>
              {isAr ? "اسم الشركة" : "Company Name"}
            </Label>

            <input
              name="company"
              type="text"
              required
              autoComplete="organization"
              placeholder={
                isAr
                  ? "اسم الشركة"
                  : "Your company name"
              }
              className={inputClass}
            />
          </div>
        )}

        {/* Email address */}

        <div>
          <Label required>
  {isAr ? "البريد الإلكتروني" : "Email Address"}
</Label>

          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={
              isAdvertising
                ? "name@company.com"
                : "you@example.com"
            }
            className={inputClass}
            dir="ltr"
          />
        </div>

        {/* Phone number */}

        <div>
          <Label>
            {isAr ? "رقم الهاتف" : "Phone Number"}
          </Label>

          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={
              isAr ? "اختياري" : "Optional"
            }
            className={inputClass}
            dir="ltr"
          />
        </div>

        {/* Company website - advertising only */}

        {isAdvertising && (
          <div className="md:col-span-2">
            <Label>
  {isAr ? "الموقع الإلكتروني" : "Website"}
</Label>

            <input
  name="companyWebsite"
  type="text"
  inputMode="url"
  autoComplete="url"
  autoCapitalize="none"
  spellCheck={false}
  placeholder="company.com"
  className={inputClass}
  dir="ltr"
/>
          </div>
        )}

        {/* General contact fields */}

        {!isAdvertising && (
          <>
            <div>
              <Label required>
                {isAr ? "نوع الطلب" : "Inquiry Type"}
              </Label>

              <select
                name="type"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  {isAr
                    ? "اختر نوع الطلب"
                    : "Select inquiry type"}
                </option>

                <option value="General Inquiry">
                  {isAr
                    ? "استفسار عام"
                    : "General Inquiry"}
                </option>

                <option value="Content Update">
                  {isAr
                    ? "تحديث محتوى"
                    : "Content Update"}
                </option>

                <option value="Broker Inquiry">
                  {isAr
                    ? "استفسار عن شركة تداول"
                    : "Broker Inquiry"}
                </option>

                <option value="Partnership">
                  {isAr
                    ? "شراكة أو تعاون"
                    : "Partnership"}
                </option>

                <option value="Advertising">
                  {isAr
                    ? "إعلان أو رعاية"
                    : "Advertising"}
                </option>

                <option value="Technical Issue">
                  {isAr
                    ? "مشكلة تقنية"
                    : "Technical Issue"}
                </option>
              </select>
            </div>

            {/* Subject */}

            <div className="md:col-span-2">
              <Label required>
                {isAr ? "عنوان الرسالة" : "Subject"}
              </Label>

              <input
                name="subject"
                type="text"
                required
                placeholder={
                  isAr
                    ? "اكتب عنواناً مختصراً"
                    : "Brief subject"
                }
                className={inputClass}
              />
            </div>
          </>
        )}

      </div>

      {/* Message */}

      <div className="mt-4">
        <Label required>
          {isAdvertising
            ? isAr
              ? "تفاصيل الطلب الإعلاني"
              : "Advertising Inquiry Details"
            : isAr
              ? "الرسالة"
              : "Message"}
        </Label>

        <textarea
          name="message"
          required
          rows={isAdvertising ? 5 : 6}
          placeholder={
            isAdvertising
              ? isAr
                ? "أخبرنا عن أهداف حملتك الإعلانية والأسواق التي تستهدفها، أو اطلب الدليل الإعلاني..."
                : "Tell us about your advertising objectives, target markets, or request our media kit..."
              : isAr
                ? "اكتب رسالتك هنا..."
                : "Write your message here..."
          }
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Error message */}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700"
        >
          {isAr
            ? "حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى."
            : "Something went wrong while submitting your inquiry. Please try again."}
        </div>
      )}

      {/* Submit button and footer */}

      <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-5 md:flex-row md:items-center md:justify-between">

        <p className="text-sm leading-7 text-slate-500">
          {isAdvertising
            ? isAr
              ? "سيتواصل معك فريق الإعلانات لمناقشة الفرص المتاحة."
              : "Our advertising team will contact you to discuss the available opportunities."
            : isAr
              ? "يرجى عدم إرسال كلمات مرور، بيانات دفع، أو معلومات دخول خاصة بحسابات التداول."
              : "Please avoid sending passwords, payment details, or trading account login information."}
        </p>

        <button
          type="submit"
          disabled={status === "loading"}
          className={
            isAdvertising
              ? "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#20528c] px-7 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#163f70] disabled:cursor-not-allowed disabled:opacity-60"
              : "inline-flex items-center justify-center rounded-2xl bg-blue-700 px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          }
        >
          {status === "loading"
            ? isAr
              ? "جارٍ الإرسال..."
              : "Sending..."
            : isAdvertising
              ? isAr
                ? "إرسال الطلب"
                : "Submit Inquiry"
              : isAr
                ? "إرسال الرسالة"
                : "Send Message"}
        </button>

      </div>

    </form>
  );
}
