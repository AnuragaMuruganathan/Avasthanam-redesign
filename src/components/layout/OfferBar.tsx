"use client";

import { X } from "lucide-react";
import { site, whatsappLink } from "@/content/site";

const KEY = "offer-dismissed";

// The short line fits a phone on one row; the full lines show from sm up.
const offer: { lines: readonly string[]; short?: string } = site.offer;
const full = offer.lines.join(" · ");

/** Hides the bar for the rest of the visit. CSS keys off the class, so nothing re-renders or shifts. */
function dismiss() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {}
  document.documentElement.classList.add("offer-dismissed");
}

/**
 * The seasonal offer as a slim bar above the header: it scrolls away with the page and never covers content.
 * Always rendered; a pre-paint script in the layout hides it for visitors who already dismissed it.
 */
export function OfferBar() {
  return (
    <div data-offer-bar className="relative h-[var(--offer-h)] bg-night text-on-night">
      <a
        href={whatsappLink("Hello Avasthanam, I'd like to know more about the current offer.")}
        target="_blank"
        rel="noopener"
        className="group flex h-full items-center justify-center gap-x-2 overflow-hidden whitespace-nowrap px-12 text-center text-[0.875rem]"
      >
        <span className="truncate sm:hidden">{offer.short ?? full}</span>
        <span className="hidden truncate sm:inline">{full}</span>
        <span className="font-semibold text-gold underline-offset-4 group-hover:underline">
          <span className="sm:hidden">Ask →</span>
          <span className="hidden sm:inline">Ask on WhatsApp</span>
        </span>
        <span className="sr-only">(opens WhatsApp)</span>
      </a>
      <button
        type="button"
        aria-label="Dismiss offer"
        onClick={dismiss}
        className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-on-night-muted hover:bg-white/10 hover:text-on-night"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}
