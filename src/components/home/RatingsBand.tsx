import { ratings } from "@/content/pages";

/** Review platforms and their scores as one quiet row under the hero. */
export function RatingsBand() {
  const total = ratings.reduce((n, r) => n + parseInt(r.reviews, 10), 0);
  return (
    <section aria-labelledby="ratings-title" className="border-y border-surface-2 bg-bg">
      <div className="wrap flex flex-col gap-4 px-gutter py-8 md:py-10 lg:flex-row lg:items-center lg:gap-10">
        <h2 id="ratings-title" className="t-small shrink-0 uppercase tracking-[0.08em] text-muted">
          Rated by students · {total}+ reviews
        </h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 lg:gap-x-10">
          {ratings.map((r) => (
            <li key={r.platform} className="flex items-baseline gap-2">
              <span className="t-h3 font-bold tabular-nums">{r.score}</span>
              <span className="t-small text-muted">{r.platform}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
