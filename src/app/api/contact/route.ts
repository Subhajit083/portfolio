import { NextResponse } from "next/server";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendViaResend(params: {
  apiKey: string;
  to: string;
  name: string;
  senderEmail: string;
  message: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: [params.to],
      reply_to: params.senderEmail,
      subject: `Portfolio message from ${params.name}`,
      text: `Name: ${params.name}\nEmail: ${params.senderEmail}\n\nMessage:\n${params.message}`,
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #161614;">
          <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
          <p><strong>From:</strong> ${escapeHtml(params.name)} (${escapeHtml(params.senderEmail)})</p>
          <hr style="border: 0; border-top: 1px solid #e2dfd7; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(params.message)}</p>
        </div>
      `,
    }),
  });

  return response.ok;
}

async function sendViaWeb3Forms(params: {
  accessKey: string;
  name: string;
  senderEmail: string;
  message: string;
}) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: params.accessKey,
      subject: `Portfolio message from ${params.name}`,
      from_name: "Subhajit Das Portfolio",
      name: params.name,
      email: params.senderEmail,
      message: params.message,
    }),
  });

  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please enter a brief message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const recipientEmail = process.env.CONTACT_EMAIL || PORTFOLIO_DATA.profile.email;
  const resendApiKey = process.env.RESEND_API_KEY;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (resendApiKey) {
    const delivered = await sendViaResend({
      apiKey: resendApiKey,
      to: recipientEmail,
      name,
      senderEmail: email,
      message,
    });

    if (!delivered) {
      return NextResponse.json(
        { ok: false, error: "Email delivery service returned an error. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "delivered",
      message: `Thanks, ${name}. Your message has been delivered to ${recipientEmail}.`,
    });
  }

  if (web3FormsKey) {
    const delivered = await sendViaWeb3Forms({
      accessKey: web3FormsKey,
      name,
      senderEmail: email,
      message,
    });

    if (!delivered) {
      return NextResponse.json(
        { ok: false, error: "Email delivery service returned an error. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "delivered",
      message: `Thanks, ${name}. Your message has been delivered to ${recipientEmail}.`,
    });
  }

  console.info("[portfolio/contact]", {
    name,
    email,
    recipientEmail,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "client-relay",
    recipient: recipientEmail,
    message: `Validated for delivery to ${recipientEmail}.`,
  });
}
