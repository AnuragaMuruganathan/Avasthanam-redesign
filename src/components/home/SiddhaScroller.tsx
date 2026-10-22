"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { siddhas } from "@/content/siddhas";

/** The lineage as a row of portraits the visitor scrolls sideways at their own pace. */
export function SiddhaScroller() {
  const track = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current!;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section aria-labelledby="siddhas-title" className="bg-night py-section text-on-night">
      <div className="wrap grid gap-6 px-gutter lg:grid-cols-12 lg:items-end">
        <h2 id="siddhas-title" className="t-h2 lg:col-span-7" data-reveal>
          The 18 Siddhas
        </h2>
        <div className="lg:col-span-4 lg:col-start-9" data-reveal>
          <p className="t-body text-on-night-muted">
            18 realised masters of the Tamil Siddha tradition. Their yoga, breath and Kriya are the root of everything
            taught here.
          </p>
          <Link
            href="/18-siddhas"
            className="group mt-3 inline-flex min-h-11 items-center gap-2 t-small font-semibold text-gold hover:text-on-night"
          >
            Meet the lineage
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <ol
        ref={track}
        aria-label="The 18 Siddhas"
        className="wrap mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto overscroll-x-contain px-gutter pb-2 [scrollbar-width:none] md:gap-5 lg:mt-12 [&::-webkit-scrollbar]:hidden"
      >
        {siddhas.map((s) => (
          <li key={s.n} className="w-[68vw] shrink-0 snap-start sm:w-[38vw] lg:w-[clamp(13rem,17vw,17rem)]">
            <Link href={`/18-siddhas#siddha-${s.n}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-night-2">
                {/* Taller than its frame so the painting's bottom border stays out of view. */}
                <div className="absolute inset-x-0 top-0 h-[112%]">
                  <Photo
                    img={s.image}
                    fill
                    sizes="(min-width: 1024px) 17vw, (min-width: 640px) 38vw, 68vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <p className="mt-3 t-body font-semibold">{s.name}</p>
              <p className="mt-1 line-clamp-2 t-small font-normal text-on-night-muted">{s.essence}</p>
            </Link>
          </li>
        ))}
      </ol>

      <div className="wrap mt-6 px-gutter">
        <div aria-hidden className="h-0.5 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full origin-left rounded-full bg-gold transition-transform duration-150"
            style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
          />
        </div>
      </div>
    </section>
  );
}
