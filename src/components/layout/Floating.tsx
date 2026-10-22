"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const isField = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.matches("input, textarea, select") || el.isContentEditable);

/**
 * One WhatsApp button for the whole site. It steps aside where it would cover something:
 * over the footer (which has its own contact links), on /contact (which leads with WhatsApp and would
 * otherwise sit under it on phones) and, on touch screens, while a form field has focus.
 */
export function Floating() {
  const onContact = usePathname() === "/contact";
  const [overFooter, setOverFooter] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setOverFooter(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)");
    const onIn = (e: FocusEvent) => setTyping(touch.matches && isField(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const hidden = onContact || overFooter || typing;
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      // A floating action button genuinely floats above the page, so it carries a shadow.
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/0.4)] transition-[transform,opacity,background-color] duration-300 ease-out hover:bg-whatsapp-deep active:scale-95 sm:right-5 sm:size-14 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }` /* taste-skill-ignore */}
    >
      <WhatsAppIcon className="size-6 sm:size-7" />
    </a>
  );
}
