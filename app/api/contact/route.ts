import { NextResponse } from "next/server";

import { siteConfig } from "@/config/site";

/**
 * Contact form endpoint.
 *
 * Delivery uses the Resend REST API (https://resend.com) so no extra
 * dependency is needed. Configure these environment variables:
 *
 *   RESEND_API_KEY       your Resend API key
 *   CONTACT_TO_EMAIL     where enquiries are delivered; comma-separated for several
 *                        addresses (defaults to every address in siteConfig.emails)
 *   CONTACT_FROM_EMAIL   verified sender, e.g. "Shree Tech <no-reply@shreetech.in>"
 *
 * If RESEND_API_KEY is missing the route answers 503, and the form tells the
 * visitor to call/WhatsApp instead of pretending the message was sent.
 */

export const runtime = "nodejs";

const MAX = { name: 100, email: 200, phone: 30, company: 150, service: 60, message: 4000 };

// Very small in-memory rate limit (per server instance) to blunt spam bursts.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const name = text(body.name, MAX.name);
  const email = text(body.email, MAX.email);
  const phone = text(body.phone, MAX.phone);
  const company = text(body.company, MAX.company);
  const service = text(body.service, MAX.service);
  const message = text(body.message, MAX.message);

  if (name.length < 2 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter your name, a valid email and a short message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry was NOT delivered.");
    return NextResponse.json(
      { error: "Our enquiry service is temporarily unavailable." },
      { status: 503 },
    );
  }

  // CONTACT_TO_EMAIL may hold one address or several separated by commas.
  const to = process.env.CONTACT_TO_EMAIL
    ? process.env.CONTACT_TO_EMAIL.split(",").map((address) => address.trim()).filter(Boolean)
    : [...siteConfig.emails];
  const from = process.env.CONTACT_FROM_EMAIL || "Shree Tech Website <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "-"],
    ["Company", company || "-"],
    ["Service", service || "-"],
  ];

  const html = `
    <h2>New website enquiry</h2>
    <table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table>
    <p><b>Message</b></p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New enquiry from ${name}${service ? ` – ${service}` : ""}`,
        html,
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend error", response.status, await response.text());
      return NextResponse.json(
        { error: "We couldn't send your message. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] delivery failed", error);
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again." },
      { status: 502 },
    );
  }
}
