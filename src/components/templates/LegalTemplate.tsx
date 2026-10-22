import type { LegalPage } from "@/content/pages";
import { slugify } from "@/lib/autolink";
import { Blocks } from "./ArticleTemplate";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Long legal text: a contents list beside the body on wide screens, above it on phones. */
export function LegalTemplate({ page }: { page: LegalPage & { updated?: string } }) {
  const headings = page.blocks.flatMap((b) => ("h" in b ? [b.h] : []));
  return (
    <article className="bg-bg">
      <header className="wrap px-gutter pb-6 pt-10 md:pt-16">
        <h1 className="t-h2 max-w-[16ch]">{page.title}</h1>
        {page.updated && (
          <p className="mt-5 t-small text-muted">
            Effective <time dateTime={page.updated}>{fmt.format(new Date(`${page.updated}T00:00:00Z`))}</time>
          </p>
        )}
      </header>
      <div className="wrap grid gap-10 px-gutter pb-section pt-6 lg:grid-cols-12">
        {headings.length > 2 && (
          <nav aria-label="Contents" className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <h2 className="t-small font-semibold text-muted">Contents</h2>
              <ol className="mt-3 grid gap-0.5 border-l border-ink/15">
                {headings.map((h) => (
                  <li key={h}>
                    <a href={`#${slugify(h)}`} className="block py-1.5 pl-4 t-small text-muted transition-colors hover:text-kumkum">
                      {h}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
        <div className={`measure-prose lg:col-span-7 ${headings.length > 2 ? "lg:col-start-5" : "lg:col-start-4"}`}>
          <Blocks blocks={page.blocks} />
        </div>
      </div>
    </article>
  );
}
