import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article, ArticleBlock } from "@/content/types";
import { site } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { autolink, slugify } from "@/lib/autolink";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const articleDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));

/** Body copy. Headings get ids (for contents lists and links); emails and URLs become links. */
export function Blocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="grid gap-5 t-body [&_h2]:mt-8 [&_h2]:t-h3 [&_h2]:font-semibold">
      {blocks.map((b, i) => {
        if ("h" in b) return <h2 key={i} id={slugify(b.h)}>{b.h}</h2>;
        if ("p" in b) return <p key={i}>{autolink(b.p)}</p>;
        if ("ul" in b)
          return (
            <ul key={i} className="grid gap-2">
              {b.ul.map((li) => (
                <li key={li} className="grid grid-cols-[auto_1fr] gap-3">
                  <span aria-hidden className="mt-[0.6em] size-2 rounded-full bg-saffron" />
                  <span>{autolink(li)}</span>
                </li>
              ))}
            </ul>
          );
        return (
          <figure key={i} className="my-4">
            <Photo img={b.img} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full" />
          </figure>
        );
      })}
    </div>
  );
}

export function ArticleTemplate({ article, more }: { article: Article; more: Article[] }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          datePublished: article.date,
          image: `${site.url}${article.image.src}`,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/${article.slug}`,
        }}
      />
      <article className="bg-bg">
        <header className="wrap px-gutter pb-10 pt-10 md:pt-16">
          <h1 className="max-w-[22ch] t-h2" data-reveal>
            {article.title}
          </h1>
          <p className="mt-6 measure t-lede" data-reveal>
            {article.excerpt}
          </p>
          <p className="mt-6 t-small text-muted" data-reveal>
            <time dateTime={article.date}>{articleDate(article.date)}</time> ·{" "}
            <Link href="/blog" className="underline-offset-4 hover:text-kumkum hover:underline">
              Journal
            </Link>
          </p>
        </header>
        <div className="wrap px-gutter">
          <div className="relative aspect-[16/9] max-h-[75svh] w-full overflow-hidden bg-surface">
            <Photo img={article.image} fill eager quality={82} sizes="(min-width: 1600px) 1600px, 100vw" />
          </div>
        </div>
        <div className="wrap grid px-gutter py-section lg:grid-cols-12">
          <div className="measure-prose lg:col-span-7 lg:col-start-4">
            <Blocks blocks={article.blocks} />
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section aria-labelledby="more-title" className="bg-surface">
          <div className="wrap px-gutter py-section">
            <h2 id="more-title" className="t-h2" data-reveal>
              More from the journal
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
              {more.map((a) => (
                <li key={a.slug} data-reveal>
                  <Link href={`/${a.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                      <Photo img={a.image} fill sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <h3 className="mt-4 flex items-start justify-between gap-4 t-h3 transition-colors group-hover:text-kumkum">
                      {a.title}
                      <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0" />
                    </h3>
                    <p className="mt-2 t-small text-muted">{articleDate(a.date)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
