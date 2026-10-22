import Link from "next/link";
import { useId } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Faq } from "@/content/types";

/** Heading in the left column, questions on the right. Native <details>, so it works without script. */
export function FaqList({
  items,
  heading = "Questions, answered",
  more = true,
  tone = "surface",
}: {
  items: Faq[];
  heading?: string;
  more?: boolean;
  tone?: "surface" | "bg";
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={`${tone === "surface" ? "bg-surface" : "bg-bg"} py-section`}>
      <div className="wrap grid gap-y-8 px-gutter lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <h2 id={id} className="t-sub max-w-[12ch] lg:sticky lg:top-[calc(var(--header-h)+2rem)]" data-reveal>
            {heading}
          </h2>
        </div>
        <div className="min-w-0 lg:col-span-8">
          {items.map((f) => (
            <details
              key={f.q}
              className={`group -mx-3 rounded-2xl px-3 transition-colors ${tone === "surface" ? "open:bg-bg" : "open:bg-surface"} lg:-mx-6 lg:px-6`}
              data-reveal
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 t-lede font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="measure pb-6 t-body">{f.a}</p>
            </details>
          ))}
          {more && (
            <Link
              href="/faqs"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 t-small font-semibold hover:text-kumkum"
            >
              All questions
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
