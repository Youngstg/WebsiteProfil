import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.email("Enter a valid email address").max(160),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters")
    .max(5000, "Message is too long"),
  company: z.string().max(200).optional().default(""),
});

type RateEntry = { count: number; resetAt: number };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const rateLimit = new Map<string, RateEntry>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, entry] of rateLimit) {
    if (entry.resetAt <= now) rateLimit.delete(key);
  }
  const current = rateLimit.get(ip);
  if (!current) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (current.count >= MAX_REQUESTS) return true;
  current.count += 1;
  return false;
}

function textBody(name: string, email: string, message: string) {
  return [
    "New message from the Lucky Immanuel portfolio",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Send a valid JSON body." },
      { status: 400 },
    );
  }

  const parsed = ContactSchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { message: issue?.message ?? "Check the form fields and try again." },
      { status: 422 },
    );
  }

  if (parsed.data.company.trim().length > 0) {
    return NextResponse.json({ message: "Message received. Thank you." });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        message:
          "Too many messages from this connection. Please try again later or email immanuelsgt@gmail.com.",
      },
      { status: 429 },
    );
  }

  const { name, email, message } = parsed.data;
  const resendKey = process.env.RESEND_API_KEY;
  const formspreeId = process.env.FORMSPREE_FORM_ID;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "immanuelsgt@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Lucky Portfolio <onboarding@resend.dev>";

  if (resendKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: textBody(name, email, message),
      }),
    }).catch(() => null);

    if (!response?.ok) {
      console.error("Resend delivery failed", response?.status ?? "network");
      return NextResponse.json(
        {
          message:
            "The mail service did not accept the message. Please email immanuelsgt@gmail.com directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Message received. I usually reply within 1–2 business days.",
    });
  }

  if (formspreeId) {
    const response = await fetch(
      `https://formspree.io/f/${encodeURIComponent(formspreeId)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
        }),
      },
    ).catch(() => null);

    if (!response?.ok) {
      console.error("Formspree delivery failed", response?.status ?? "network");
      return NextResponse.json(
        {
          message:
            "The form service did not accept the message. Please email immanuelsgt@gmail.com directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Message received. I usually reply within 1–2 business days.",
    });
  }

  return NextResponse.json(
    {
      message:
        "The contact channel is not configured yet. Please email immanuelsgt@gmail.com directly.",
    },
    { status: 503 },
  );
}
