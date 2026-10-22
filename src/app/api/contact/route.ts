import nodemailer from "nodemailer";
import { site } from "@/content/site";
import { MIN_FILL_MS, subjects } from "@/lib/contact";

type Body = { name?: string; email?: string; phone?: string; subject?: string; message?: string; company?: string; elapsed?: unknown };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Per-IP limit: 5 enquiries per 10 minutes. It lives in this server instance's memory, so on
// serverless hosting each warm instance counts separately; it stops bursts, not a determined sender.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  for (const [key, v] of hits) if (v.reset < now) hits.delete(key);
  const entry = hits.get(ip) ?? { count: 0, reset: now + WINDOW_MS };
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > LIMIT;
}

/** Only accept posts made from this site's own pages. */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Sends a contact enquiry by SMTP. Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
 * (and optionally CONTACT_TO, CONTACT_FROM). Without them the client falls back to WhatsApp.
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ ok: false, error: "Please send your message from the contact page." }, { status: 403 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (limited(ip)) {
    return Response.json(
      { ok: false, error: "You've sent several messages in a short time. Please wait a few minutes, or write to us on WhatsApp." },
      { status: 429 },
    );
  }

  let body: Body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: real visitors never fill the hidden "company" field.
  if (body.company) return Response.json({ ok: true });
  // A person can't fill name, email and message in under a few seconds.
  if (typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) {
    return Response.json({ ok: false, error: "That was quick. Please check your message and send it again." }, { status: 422 });
  }

  const name = clean(body.name, 120).replace(/[\r\n]+/g, " ");
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const subject = (subjects as readonly string[]).includes(clean(body.subject, 160)) ? clean(body.subject, 160) : "";
  const message = clean(body.message, 5000);
  if (!name || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) || !message) {
    return Response.json({ ok: false, error: "Please add your name, a valid email and a message." }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("[contact] SMTP is not configured; the enquiry was handed to WhatsApp instead.");
    return Response.json({ ok: false, fallback: true }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: Number(SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: CONTACT_FROM ?? `Avasthanam website <${SMTP_USER}>`,
      to: CONTACT_TO ?? site.email,
      replyTo: { name, address: email },
      subject: `Website enquiry: ${subject || "General"} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nSubject: ${subject || "-"}\n\n${message}`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.warn("[contact] SMTP send failed; the enquiry was handed to WhatsApp instead.", err);
    return Response.json({ ok: false, fallback: true }, { status: 502 });
  }
}
