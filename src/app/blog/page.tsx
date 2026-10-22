import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/content/articles";
import { Photo } from "@/components/ui/Photo";
import { CtaBand } from "@/components/sections/CtaBand";
import { articleDate } from "@/components/templates/ArticleTemplate";

export const metadata: Metadata = {
  title: "Journal: Kundalini, Retreat & Yoga Stories | Avasthanam Bali",
  description:
    "The Avasthanam journal: stories and guides from Ubud on Kundalini workshops, silent Vipassana retreats, and why Bali supports deep spiritual practice.",
  alternates: { canonical: "/blog" },
};

// Columns on a 6-track grid so the cards always fill whole rows: a leftover pair sets wider.
const span = (i: number, n: number) => {
  const r = n % 3;
  const lg = r === 2 && i < 2 ? "lg:col-span-3" : r === 1 && i === 0 ? "lg:col-span-6" : "lg:col-span-2";
  const md = n % 2 === 1 && i === n - 1 ? "md:col-span-2" : "";
  return `${lg} ${md}`;
};

export default function BlogPage() {
  const [lead, ...rest] = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="bg-bg px-gutter pb-section pt-10 md:pt-16">
        <div className="wrap">
          <h1 className="t-display" data-reveal>
            Journal
          </h1>
          <Link href={`/${lead.slug}`} className="group mt-10 grid gap-6 md:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:col-span-7" data-reveal>
              <Photo img={lead.image} fill eager sizes="(min-width: 1024px) 58vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="lg:col-span-5" data-reveal>
              <h2 className="t-h3 font-bold transition-colors group-hover:text-kumkum">{lead.title}</h2>
              <p className="mt-2 t-small text-muted">{articleDate(lead.date)}</p>
              <p className="mt-4 measure t-body">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 t-small font-semibold">
                Read the story <ArrowUpRight aria-hidden className="size-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section aria-label="More from the journal" className="bg-surface px-gutter py-section">
        <ul className="wrap grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
          {rest.map((a, i) => (
            <li key={a.slug} className={span(i, rest.length)} data-reveal>
              <Link href={`/${a.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                  <Photo img={a.image} fill sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <h2 className="mt-4 t-h3 transition-colors group-hover:text-kumkum">{a.title}</h2>
                <p className="mt-2 measure t-body text-muted">{a.excerpt}</p>
                <p className="mt-3 t-small text-muted">{articleDate(a.date)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
