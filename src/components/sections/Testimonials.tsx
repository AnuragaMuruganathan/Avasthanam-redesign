import { useId } from "react";
import { Photo } from "@/components/ui/Photo";
import type { Img, Testimonial } from "@/content/types";

const defaultImg: Img = {
  src: "/assets/images/home2/Home3.webp",
  alt: "A teacher blessing students during a ceremony",
  focus: "50% 30%",
};

/** One photograph beside the quotations, stacked and divided, so both columns read as one block. */
export function Testimonials({
  items,
  heading = "In their words",
  image = defaultImg,
  tone = "surface",
}: {
  items: Testimonial[];
  heading?: string;
  image?: Img;
  tone?: "bg" | "surface";
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={tone === "bg" ? "bg-bg" : "bg-surface"}>
      <div className="wrap px-gutter py-section">
        <h2 id={id} className="t-h2" data-reveal>
          {heading}
        </h2>
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-x-10">
          <div className="relative aspect-[4/5] md:sticky md:top-[calc(var(--header-h)+2rem)] md:col-span-5 md:self-start lg:col-span-4" data-reveal>
            <Photo img={image} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 42vw, 100vw" />
          </div>
          <div className="grid content-center divide-y divide-ink/15 md:col-span-7 lg:col-span-7 lg:col-start-6">
            {items.map((t) => (
              <figure key={t.name + t.quote.slice(0, 12)} className="py-8 first:pt-0 last:pb-0" data-reveal>
                <blockquote className="measure t-quote">“{t.quote}”</blockquote>
                <figcaption className="mt-4 t-small text-muted">
                  {t.name}
                  {t.place ? `, ${t.place}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
