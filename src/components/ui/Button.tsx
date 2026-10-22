import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "kumkum" | "ink" | "light" | "surface" | "ghost-light";

const styles: Record<Variant, string> = {
  kumkum: "bg-kumkum text-white hover:bg-kumkum-deep",
  ink: "bg-ink text-bg hover:bg-night-2",
  light: "bg-bg text-ink hover:bg-surface",
  surface: "bg-surface text-ink hover:bg-surface-2",
  "ghost-light": "bg-white/12 text-white hover:bg-white/22",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
  /** Leading icon, e.g. the WhatsApp glyph. */
  icon?: ReactNode;
};

/** The one button shape on the site: a full pill, flat fill, arrow that nudges on hover. */
export function Button({ href, children, variant = "kumkum", className = "", arrow = true, external, icon }: Props) {
  const cls = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 t-small font-semibold transition-[background-color,transform] duration-200 ease-out active:scale-[0.97] ${styles[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
