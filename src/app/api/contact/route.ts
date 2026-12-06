import { NextResponse } from "next/server";
import { services } from "@/data/services";
import { site } from "@/data/site";

/**
 * POST /api/contact — receives the contact form.
 *
 * Delivery uses Resend (https://resend.com). Set these env vars (see .env.example):
 *   RESEND_API_KEY      required in production
 *   CONTACT_TO_EMAIL    where enquiries go (defaults to site.email)
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "CloudTecHosting <hello@yourdomain.com>"
 *
 * In development with no key set, the message is just logged to the terminal.
 * In production with no key, the form shows an error with email/WhatsApp fallback —
 * we never pretend a message was sent when it wasn't.
 */

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// Strip line breaks from anything that ends up in an email header.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill this, humans never see it. Pretend success, send nothing.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const service = services.find((s) => s.id === body.service);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || message.length < 10) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] (dev, not emailed)", { name, email, service: service.name, message });
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY is not set — enquiry was NOT delivered.");
    return NextResponse.json(
      {
        error: `The contact form isn't available right now. Please email ${site.email} or WhatsApp ${site.phone}.`,
      },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL ?? site.email],
      reply_to: email,
      subject: oneLine(`New enquiry: ${service.name} — ${name}`),
      text: [
        `Name: ${oneLine(name)}`,
        `Email: ${email}`,
        `Service: ${service.name}`,
        "",
        message,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend rejected the message", res.status, await res.text());
    return NextResponse.json(
      {
        error: `We couldn't send your message. Please email ${site.email} or WhatsApp ${site.phone}.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
