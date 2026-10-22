"use client";

import Link from "next/link";
import { useId, useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { batches, batchLengths } from "@/content/retreats";
import { whatsappLink } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/ui/icons";

type Days = (typeof batchLengths)[number]["days"];

const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const fmtYear = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const d = (iso: string) => new Date(`${iso}T00:00:00Z`);
const endOf = (b: (typeof batches)[number], days: Days) => (days === 4 ? b.end4 : days === 7 ? b.end7 : b.end10);
const noSubscribe = () => () => {};
const baliToday = () => new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);

/** Pick a length, see the next real start and end dates, and enquire with them already written. */
export function BatchFinder({
  heading = "Next silent retreat",
  showLink = true,
  tone = "bg",
}: {
  heading?: string;
  showLink?: boolean;
  tone?: "bg" | "surface";
}) {
  const id = useId();
  const [days, setDays] = useState<Days>(7);
  // Today in Bali (UTC+8) as an ISO date. It is null in the static HTML, which therefore shows a
  // placeholder instead of dates that may already have passed.
  const today = useSyncExternalStore(noSubscribe, baliToday, () => null);

  const upcoming = useMemo(() => (today ? batches.filter((b) => b.start >= today) : []), [today]);
  const next = upcoming[0];
  const later = upcoming.slice(1, 5);
  const length = batchLengths.find((l) => l.days === days)!;

  const until = useMemo(() => {
    if (!today || !next) return null;
    const n = Math.round((d(next.start).getTime() - d(today).getTime()) / 86400000);
    return n === 0 ? "Begins today" : n === 1 ? "Begins tomorrow" : `Begins in ${n} days`;
  }, [today, next]);

  const message = next
    ? `Hello Avasthanam, I'd like to join the ${days}-day silent retreat (${length.name}) from ${fmtYear.format(d(next.start))} to ${fmtYear.format(d(endOf(next, days)))}. Is there a place?`
    : "Hello Avasthanam, I'd like to know the next silent retreat dates.";

  const pick = (value: Days) => {
    setDays(value);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("days", String(value));
      window.history.replaceState(window.history.state, "", url);
    } catch {}
  };

  return (
    <section aria-labelledby={id} className={`grid lg:grid-cols-12 ${tone === "bg" ? "bg-bg" : "bg-surface"}`}>
      <div className="px-gutter py-section lg:col-span-7 lg:pr-inner">
        <h2 id={id} className="t-h2" data-reveal>
          {heading}
        </h2>

        {/* Native radios: one Tab stop, arrow keys move between lengths. */}
        <fieldset className="mt-8" data-reveal>
          <legend className="sr-only">Retreat length</legend>
          <div className={`inline-flex flex-wrap gap-1.5 rounded-full p-1.5 ${tone === "bg" ? "bg-surface" : "bg-bg"}`}>
            {batchLengths.map((l) => (
              <label
                key={l.days}
                className="grid min-h-11 cursor-pointer place-items-center rounded-full px-5 t-small font-semibold transition-colors duration-200 hover:text-kumkum has-[:checked]:bg-ink has-[:checked]:text-bg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
              >
                <input type="radio" name={`${id}-days`} value={l.days} checked={days === l.days} onChange={() => pick(l.days)} className="sr-only" />
                {l.days} days
              </label>
            ))}
          </div>
        </fieldset>

        {!today ? (
          <div aria-hidden className="mt-8 animate-pulse">
            <div className="h-[clamp(2.25rem,3.6vw,3.5rem)] w-4/5 max-w-xl rounded-lg bg-surface-2" />
            <div className="mt-4 h-5 w-2/3 max-w-md rounded bg-surface-2" />
            <div className="mt-7 h-12 w-56 rounded-full bg-surface-2" />
            <div className="mt-10 grid max-w-md gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-5 rounded bg-surface-2" />
              ))}
            </div>
          </div>
        ) : next ? (
          <div className="mt-8" data-reveal>
            <div aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${days}-${next.start}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="t-stat">
                    {fmt.format(d(next.start))} – {fmt.format(d(endOf(next, days)))}
                  </p>
                  <p className="mt-3 t-body font-medium text-saffron-ink">
                    {until ? `${until}. ` : ""}
                    {length.name}, {days} days in noble silence.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-kumkum px-6 t-small font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-kumkum-deep active:scale-[0.97]"
              >
                <WhatsAppIcon className="size-5" /> Reserve these dates
              </a>
              {showLink && (
                <Link
                  href="/vipassana-retreat"
                  className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-6 t-small font-semibold transition-[background-color,transform] duration-200 ease-out active:scale-[0.97] ${
                    tone === "bg" ? "bg-surface hover:bg-surface-2" : "bg-bg hover:bg-surface-2"
                  }`}
                >
                  Retreat details
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>

            {later.length > 0 && (
              <div className="mt-10 max-w-md">
                <h3 className="t-small text-muted">Later batches, {days} days</h3>
                <ul className="mt-2 divide-y divide-ink/10">
                  {later.map((b) => (
                    <li key={b.start} className="py-2.5 t-body tabular-nums">
                      {fmt.format(d(b.start))} – {fmt.format(d(endOf(b, days)))}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-8 t-body">New dates are being set. Ask us on WhatsApp for the next batch.</p>
        )}
      </div>

      <div className="relative min-h-[60svh] lg:col-span-5 lg:min-h-0">
        <Photo
          img={{ src: "/assets/images/home2/workshop.webp", alt: "Retreat participants sitting together in the garden between sessions" }}
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
        />
        <ul className="absolute bottom-[var(--gutter)] left-[var(--gutter)] right-[var(--gutter)] flex flex-wrap gap-2">
          {["Noble silence", "White clothing", "No phones", "Sattvic meals"].map((c) => (
            <li key={c} className="rounded-full bg-bg px-4 py-2 t-small">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
