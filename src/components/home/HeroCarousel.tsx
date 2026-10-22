"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { heroSlides as slides } from "@/lib/photos";

/** The shala photographs one frame at a time: swipe on touch, arrows for mouse users. Nothing moves on its own. */
export function HeroCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current!;
    const update = () => setIndex(el.clientWidth ? Math.round(el.scrollLeft / el.clientWidth) : 0);
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  const go = (i: number) => {
    const el = track.current!;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const nav = "grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/15 disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div className="relative size-full">
      <ul
        ref={track}
        aria-label="Photographs of the shala"
        className="flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((p, i) => (
          <li key={p.src} className="relative size-full shrink-0 snap-start" aria-hidden={i !== index || undefined}>
            <Photo img={p} fill eager={i === 0} quality={82} sizes="(min-width: 1024px) 50vw, 100vw" />
          </li>
        ))}
      </ul>

      <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-night/60 p-1 text-white backdrop-blur-sm">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous photo" className={nav}>
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <p aria-live="polite" className="min-w-[3.5ch] text-center t-small tabular-nums">
          {index + 1} / {slides.length}
        </p>
        <button type="button" onClick={() => go(index + 1)} disabled={index === slides.length - 1} aria-label="Next photo" className={nav}>
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
