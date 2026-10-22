"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Google Maps that doesn't hijack scrolling: the map ignores the pointer until the visitor
 * chooses to use it, and there is always a plain link to open it in Google Maps.
 */
export function MapEmbed({ src, href, title }: { src: string; href: string; title: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="relative size-full">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`size-full border-0 grayscale-[35%] ${active ? "" : "pointer-events-none"}`}
      />
      {!active && (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="absolute inset-0 flex items-end justify-start bg-transparent p-4 text-left md:p-6"
        >
          <span className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 t-small font-semibold text-bg">Click to use the map</span>
        </button>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="absolute right-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-5 t-small font-semibold text-ink hover:bg-surface md:right-6 md:top-6"
      >
        Open in Google Maps <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}
