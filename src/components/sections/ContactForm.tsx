"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, LoaderCircle } from "lucide-react";
import { whatsappLink } from "@/content/site";
import { subjects } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/icons";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string } | { kind: "fallback"; link: string };
type Field = "name" | "email" | "message";

const field =
  "mt-2 block w-full rounded-xl border-2 border-field bg-bg px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-ink aria-[invalid=true]:border-kumkum-deep";
const labelCls = "t-small font-semibold";
const errorCls = "mt-1.5 block t-small text-kumkum-deep";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === "sent") done.current?.focus();
  }, [status.kind]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Partial<Record<Field, string>> = {};
    if (!data.name?.trim()) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Please enter a valid email address, like name@example.com.";
    if (!data.message?.trim()) next.message = "Please write a short message.";
    setErrors(next);
    const first = (["name", "email", "message"] as const).find((k) => next[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    const text = `Hello Avasthanam, I'm ${data.name} (${data.email}${data.phone ? `, ${data.phone}` : ""}). ${
      data.subject ? `About: ${data.subject}. ` : ""
    }${data.message}`;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt.current }),
      });
      const json = await res.json();
      if (json.ok) setStatus({ kind: "sent" });
      else if (json.fallback) setStatus({ kind: "fallback", link: whatsappLink(text) });
      else setStatus({ kind: "error", message: json.error ?? "Something went wrong. Please send the same message on WhatsApp." });
    } catch {
      setStatus({ kind: "fallback", link: whatsappLink(text) });
    }
  }

  if (status.kind === "sent")
    return (
      <div ref={done} tabIndex={-1} className="rounded-3xl bg-surface p-8 outline-none md:p-10" role="status">
        <Check className="size-10 text-leaf" aria-hidden />
        <p className="mt-4 t-h3 font-bold">Thank you — your message is with us.</p>
        <p className="mt-3 t-body text-muted">We&rsquo;ll reply by email. For anything urgent, WhatsApp is fastest.</p>
      </div>
    );

  const err = (k: Field) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `e-${k}` } : { "aria-invalid": false as const };
  const sending = status.kind === "sending";

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      noValidate
      aria-busy={sending}
      className="grid gap-5 rounded-3xl bg-surface p-6 md:grid-cols-2 md:p-10"
    >
      <p className="t-small text-muted md:col-span-2">All fields are required unless marked optional.</p>
      <div>
        <label htmlFor="f-name" className={labelCls}>
          Full name
        </label>
        <input id="f-name" name="name" autoComplete="name" aria-required className={field} {...err("name")} />
        {errors.name && (
          <span id="e-name" className={errorCls}>
            {errors.name}
          </span>
        )}
      </div>
      <div>
        <label htmlFor="f-email" className={labelCls}>
          Email
        </label>
        <input
          id="f-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          autoCapitalize="off"
          aria-required
          className={field}
          {...err("email")}
        />
        {errors.email && (
          <span id="e-email" className={errorCls}>
            {errors.email}
          </span>
        )}
      </div>
      <div>
        <label htmlFor="f-phone" className={labelCls}>
          Phone or WhatsApp <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor="f-subject" className={labelCls}>
          I&rsquo;m interested in <span className="font-normal text-muted">(optional)</span>
        </label>
        <div className="relative">
          <select id="f-subject" name="subject" className={`${field} appearance-none pr-11`} defaultValue="">
            <option value="">Choose a programme</option>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 mt-1 size-5 -translate-y-1/2 text-muted" />
        </div>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="f-message" className={labelCls}>
          Message
        </label>
        <textarea id="f-message" name="message" rows={5} aria-required className={`${field} resize-y`} {...err("message")} />
        {errors.message && (
          <span id="e-message" className={errorCls}>
            {errors.message}
          </span>
        )}
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-kumkum px-7 t-small font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-kumkum-deep active:scale-[0.97] disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="t-small text-muted">
          We reply by email and use your details only to answer you. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-kumkum">
            privacy policy
          </Link>
          .
        </p>
        {status.kind === "error" && (
          <p className="w-full t-small text-kumkum-deep" role="alert">
            {status.message}
          </p>
        )}
      </div>

      {status.kind === "fallback" && (
        <div className="rounded-2xl bg-night p-5 text-on-night md:col-span-2" role="alert">
          <p className="t-body">Email isn&rsquo;t available right now. Send the same message on WhatsApp instead; it&rsquo;s already written for you.</p>
          <a
            href={status.link}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 t-small font-semibold text-white transition-colors hover:bg-whatsapp-deep"
          >
            <WhatsAppIcon className="size-4" /> Send on WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
