
import { Resend } from "resend";
import { NextResponse } from "next/server";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    /* Check Resend configuration */

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error(
        "[Contact API] RESEND_API_KEY is missing"
      );

      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    /* Read form data */

    const formData = await req.formData();

    const website =
      formData.get("website")?.toString() || "";

    /* Honeypot spam protection */

    if (website) {
      return NextResponse.json(
        { success: false },
        { status: 400 }
      );
    }

    const name =
      formData.get("name")?.toString().trim() || "";

    const email =
      formData.get("email")?.toString().trim() || "";

    const phone =
      formData.get("phone")?.toString().trim() || "";

    const type =
      formData.get("type")?.toString().trim() || "";

    const subject =
      formData.get("subject")?.toString().trim() || "";

    const message =
      formData.get("message")?.toString().trim() || "";

    /* Validate required fields */

    if (!name || !email || !type || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const isAdvertising = type === "Advertising";

    /* Send email */

    const { data, error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ||
        "Broker Alarab <onboarding@resend.dev>",

      to: "info@brokeralarab.com",

      replyTo: email,

      subject: `[${type}] ${subject}`,

      html: `
        <h2>
          ${
            isAdvertising
              ? "New Advertising Inquiry"
              : "New Contact Form Submission"
          }
        </h2>

        <p><strong>Name:</strong> ${escapeHtml(name)}</p>

        <p><strong>Email:</strong> ${escapeHtml(email)}</p>

        <p><strong>Phone:</strong> ${
          escapeHtml(phone || "Not provided")
        }</p>

        <p><strong>Inquiry Type:</strong> ${
          escapeHtml(type)
        }</p>

        <p><strong>Subject:</strong> ${
          escapeHtml(subject)
        }</p>

        <hr />

        <p><strong>Message:</strong></p>

        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    /* Check actual Resend response */

    if (error) {
      console.error("[Resend Error]", error);

      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    console.log(
      "[Contact API] Email accepted by Resend:",
      data?.id
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error("[Contact API Error]", error);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
