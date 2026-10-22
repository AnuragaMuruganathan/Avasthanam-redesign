"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const menuId = (label: string) => `menu-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const last = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  // Close any open menu when the route changes (adjusting state during render, not in an effect).
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last.current + 4);
      if (y < last.current - 4) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setMobile(false);
    menuButton.current?.focus();
  };

  // Lock the page behind the open menu and move focus into it.
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    if (mobile) dialog.current?.querySelector<HTMLElement>("[data-close]")?.focus();
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobile) {
        setMobile(false);
        menuButton.current?.focus();
      } else if (open) {
        triggers.current[open]?.focus();
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile, open]);

  // Keep Tab inside the open menu.
  const trapTab = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialog.current) return;
    const items = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = items[0];
    const end = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      end?.focus();
    } else if (!e.shiftKey && document.activeElement === end) {
      e.preventDefault();
      first?.focus();
    }
  };

  // A dropdown closes once focus has left it.
  const leaveFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
  };

  const enter = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <>
      <header
        onFocus={() => setFocusInside(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusInside(false);
        }}
        className={`sticky top-0 z-50 bg-bg transition-transform duration-500 ease-out ${
          hidden && !open && !mobile && !focusInside ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="flex h-[var(--header-h)] items-center gap-6 px-gutter">
          <Link href="/" aria-label="Avasthanam home" className="shrink-0">
            <Image
              src="/assets/images/home2/avaslogonew.webp"
              alt=""
              width={1600}
              height={409}
              sizes="240px"
              loading="eager"
              className="h-11 w-auto md:h-12"
            />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((g) =>
              g.links.length === 0 ? (
                <Link
                  key={g.label}
                  href={g.href!}
                  className="rounded-full px-4 py-2.5 t-small text-ink transition-colors hover:bg-surface"
                >
                  {g.label}
                </Link>
              ) : (
                <div
                  key={g.label}
                  className="relative"
                  onMouseEnter={() => enter(g.label)}
                  onMouseLeave={leave}
                  onBlur={leaveFocus}
                >
                  <button
                    type="button"
                    ref={(el) => {
                      triggers.current[g.label] = el;
                    }}
                    aria-expanded={open === g.label}
                    aria-controls={menuId(g.label)}
                    // With a hovering mouse the menu is already open, so a click keeps it open
                    // instead of toggling it shut; keyboard and touch activation toggles.
                    onClick={(e) =>
                      setOpen(e.detail > 0 && window.matchMedia("(hover: hover)").matches ? g.label : open === g.label ? null : g.label)
                    }
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 t-small text-ink transition-colors hover:bg-surface ${
                      open === g.label ? "bg-surface" : ""
                    }`}
                  >
                    {g.label}
                    <ChevronDown
                      aria-hidden
                      className={`size-4 transition-transform duration-300 ${open === g.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {open === g.label && (
                      <motion.div
                        id={menuId(g.label)}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6, transition: { duration: 0.12 } }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-10 w-[22rem] -translate-x-1/2 pt-3"
                      >
                        {/* An open menu floats over the page, so it carries a shadow. */}
                        <ul className={"rounded-2xl bg-bg p-2 shadow-[0_24px_60px_-20px_rgb(26_23_21/0.35)]" /* taste-skill-ignore */}>
                          {g.links.map((l) => (
                            <li key={l.href + l.label}>
                              <Link
                                href={l.href}
                                className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-surface"
                              >
                                <span>
                                  <span className="block t-small font-semibold text-ink">{l.label}</span>
                                  {l.note && <span className="block text-[0.875rem] text-muted">{l.note}</span>}
                                </span>
                                <ArrowUpRight
                                  aria-hidden
                                  className="mt-1 size-4 text-muted opacity-0 transition-[transform,opacity] group-hover:translate-x-0.5 group-hover:opacity-100"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ),
            )}
          </nav>

          <Link
            href="/contact"
            className="group ml-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-kumkum px-4 t-small font-semibold text-white transition-colors hover:bg-kumkum-deep sm:px-5 lg:ml-4"
          >
            <span>
              Apply<span className="hidden sm:inline"> now</span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="hidden size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block"
            />
          </Link>
          <button
            type="button"
            ref={menuButton}
            onClick={() => setMobile(true)}
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink hover:bg-surface lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            ref={dialog}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onKeyDown={trapTab}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35, ease: [0.65, 0, 0.35, 1] } }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-night text-on-night"
          >
            <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-gutter">
              <span className="text-xl font-extrabold tracking-[-0.04em]">Avasthanam</span>
              <button
                type="button"
                data-close
                onClick={closeMobile}
                className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <div className="flex-1 px-gutter pb-10">
              {nav.map((g, i) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="py-4"
                >
                  {g.links.length === 0 ? (
                    <Link href={g.href!} className="text-4xl font-bold tracking-[-0.04em]">
                      {g.label}
                    </Link>
                  ) : (
                    <>
                      {g.href ? (
                        <Link href={g.href} className="text-4xl font-bold tracking-[-0.04em]">
                          {g.label}
                        </Link>
                      ) : (
                        <p className="text-4xl font-bold tracking-[-0.04em]">{g.label}</p>
                      )}
                      <ul className="mt-2 grid">
                        {g.links.map((l) => (
                          <li key={l.href + l.label}>
                            <Link
                              href={l.href}
                              className="flex min-h-11 items-center text-lg text-on-night-muted hover:text-on-night active:text-on-night"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              ))}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center rounded-full bg-kumkum px-6 font-semibold text-white"
                >
                  Apply now
                </Link>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-6 font-semibold"
                >
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
