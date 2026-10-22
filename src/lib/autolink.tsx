import type { ReactNode } from "react";

// Emails and http(s) URLs in plain copy. Trailing sentence punctuation is left outside the link.
const pattern = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[^\s)]+[^\s).,;:!?'"])/g;

/** Turns emails and URLs inside a plain string into links; everything else stays text. */
export function autolink(text: string): ReactNode {
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part;
    return (
      <a
        key={i}
        href={href}
        className="underline decoration-1 underline-offset-4 hover:text-kumkum"
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
      >
        {part}
      </a>
    );
  });
}

/** URL fragment for a heading. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
