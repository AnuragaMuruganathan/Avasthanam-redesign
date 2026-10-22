import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Img } from "@/content/types";

export type LineupRow = { href: string; name: string; format: string; length: string; image: Img };
export type LineupGroup = { label: string; rows: LineupRow[] };

/** Every programme as one row: name with its format beneath, length, arrow. */
export function Lineup({ groups }: { groups: LineupGroup[] }) {
  return (
    <section aria-labelledby="lineup-title" className="bg-bg pb-section pt-10 md:pt-12">
      <div className="wrap px-gutter">
        <h2 id="lineup-title" className="t-h2 max-w-[14ch]" data-reveal>
          Choose your path
        </h2>
        <div className="mt-10 md:mt-14">
          {groups.map((g) => (
            <div key={g.label} className="mt-12 first:mt-0 md:mt-16">
              <h3 className="border-b border-surface-2 pb-3 t-small font-semibold uppercase tracking-[0.08em] text-saffron-ink">
                {g.label}
              </h3>
              <ul>
                {g.rows.map((r) => (
                  <li key={r.href + r.name} className="border-b border-surface-2" data-reveal>
                    <Link
                      href={r.href}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 py-4 md:grid-cols-[minmax(0,1fr)_10rem_2rem] md:py-5"
                    >
                      <span className="min-w-0">
                        <span className="block t-row transition-transform duration-300 ease-out group-hover:translate-x-2">
                          {r.name}
                        </span>
                        <span className="mt-1 block t-small font-normal text-muted">{r.format}</span>
                      </span>
                      <span className="pt-[0.3em] text-right t-small tabular-nums text-muted md:text-left md:text-ink">
                        {r.length}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-[0.35em] hidden size-6 justify-self-end text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kumkum md:block"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
