"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Photo } from "@/components/ui/Photo";
import { heroSlides } from "@/lib/photos";

/**
 * Desktop hero frame: while the hero is pinned (CSS sticky, see Hero), page scroll slides the shala
 * photographs up through the frame one after another. Reduced motion keeps the first photo still.
 */
export function HeroReel() {
  const frame = useRef<HTMLDivElement>(null);
  const range = useRef({ start: 0, end: 1 });
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const steps = heroSlides.length - 1;

  // The stretch of scroll during which the panel is stuck below the header.
  useEffect(() => {
    const el = frame.current!;
    const section = el.closest("section")!;
    const panel = el.closest<HTMLElement>("[data-hero-panel]")!;
    const measure = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
      const top = section.getBoundingClientRect().top + window.scrollY;
      range.current = { start: top - header, end: top + section.offsetHeight - panel.offsetHeight - header };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) => {
    const { start, end } = range.current;
    return Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
  });
  const smooth = useSpring(progress, { stiffness: 180, damping: 32, mass: 0.5 });
  const y = useTransform(smooth, (p) => `${-p * steps * 100}%`);
  useMotionValueEvent(progress, "change", (p) => setIndex(Math.round(p * steps)));

  return (
    <div ref={frame} className="relative size-full overflow-hidden">
      <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { y }}>
        {heroSlides.map((p, i) => (
          <div key={p.src} className="relative h-full" aria-hidden={i !== index || undefined}>
            <Photo img={p} fill eager={i === 0} quality={82} sizes="50vw" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
