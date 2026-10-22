import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { about, founderQuote } from "@/content/pages";

// Only facts stated plainly on the source site.
const facts = [
  { value: "11", label: "Age he began his sadhana" },
  { value: "18", label: "Siddhas in his lineage" },
  { value: "48", label: "Days of Kriya initiation he guides" },
];

/** The founder. `compact` is the short introduction for the home page; `full` adds facts and his words. */
export function Founder({ variant = "full" }: { variant?: "full" | "compact" }) {
  const f = about.founder;
  const full = variant === "full";
  return (
    <section aria-labelledby="founder-title" className="bg-surface">
      <div className="wrap grid lg:grid-cols-12">
        <div className={`relative aspect-[4/5] lg:col-span-5 lg:aspect-auto ${full ? "lg:min-h-[92svh]" : "lg:min-h-[72svh]"}`}>
          <Photo img={f.image} fill sizes="(min-width: 1024px) 42vw, 100vw" />
        </div>
        <div className="flex flex-col justify-center gap-8 px-gutter py-section lg:col-span-7 lg:px-inner">
          <div data-reveal>
            <h2 id="founder-title" className="t-h2">
              {f.name}
            </h2>
            <p className="mt-3 t-body font-medium text-saffron-ink">{f.role}</p>
          </div>
          <div className="grid measure gap-4 t-body" data-reveal>
            {(full ? f.bio : f.bio.slice(0, 1)).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          {full && (
            <>
              <dl className="grid grid-cols-3 gap-x-6 gap-y-5" data-reveal>
                {facts.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-2 t-small text-muted">{s.label}</dt>
                    <dd className="t-stat">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <figure className="measure-narrow" data-reveal>
                <blockquote className="t-quote">“{founderQuote.replace(/^[“"]|[”"]$/g, "")}”</blockquote>
                <figcaption className="mt-3 t-small text-muted">— {f.name}</figcaption>
              </figure>
            </>
          )}
          <Link
            href="/about-us"
            className="group inline-flex min-h-11 w-fit items-center gap-2 t-small font-semibold text-ink hover:text-kumkum"
            data-reveal
          >
            Our story
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
