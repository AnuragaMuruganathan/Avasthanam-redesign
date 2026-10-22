import { statSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import type { Img, Section } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { VideoPoster } from "@/components/ui/VideoPoster";
import { gridFor } from "@/lib/grid";
import { pickPhotos } from "@/lib/photos";
import { BatchFinder } from "./BatchFinder";
import { Testimonials } from "./Testimonials";
import { Accreditation } from "./Accreditation";

export type Tone = "bg" | "surface";
const toneCls: Record<Tone, string> = { bg: "bg-bg", surface: "bg-surface" };
const other = (t: Tone): Tone => (t === "bg" ? "surface" : "bg");

/**
 * The picture each section shows, by index. A section's own image is used unless it repeats the page
 * hero; split lists and testimonials without one get a real photograph not used elsewhere on the page,
 * and videos get a wide one as their poster (the YouTube thumbnails carry their own logo and play button).
 */
export function planImages(sections: Section[], hero: Img, exclude: string[] = []): (Img | undefined)[] {
  const blocked = new Set([hero.src, ...exclude]);
  const own = (img?: Img) => (img && !blocked.has(img.src) ? img : undefined);
  const used = new Set(blocked);
  for (const s of sections) if ((s.kind === "list" || s.kind === "prose") && own(s.image)) used.add(s.image!.src);
  return sections.map((s, i) => {
    if (s.kind === "prose") return s.image ? (own(s.image) ?? pick()) : undefined;
    if (s.kind === "list" && s.style === "split") return own(s.image) ?? pick();
    if (s.kind === "testimonials") return pick();
    if (s.kind === "video") return pick(true);
    return undefined;
    function pick(wide = false) {
      const [img] = pickPhotos(`${hero.src}-${i}`, 1, used, { wide });
      if (img) used.add(img.src);
      return img;
    }
  });
}

/**
 * Renders a page's sections, alternating the two light grounds so neighbours never share a field.
 * The first section takes `initialTone` (surface by default, because page heroes sit on bg).
 * `fallbackImage` is the page hero: it is never shown again further down the page.
 */
export function Sections({
  sections,
  fallbackImage: hero,
  initialTone = "surface",
  exclude = [],
}: {
  sections: Section[];
  fallbackImage: Img;
  initialTone?: Tone;
  /** Image srcs already shown elsewhere on the page. */
  exclude?: string[];
}) {
  const images = planImages(sections, hero, exclude);
  // Ground for each light section, and which side its photo sits on (alternating among pictured sections only).
  const tones: Tone[] = [];
  const flips: boolean[] = [];
  for (let i = 0, t = initialTone, pictured = 0; i < sections.length; i++) {
    tones.push(t);
    if (!["phases", "quote", "video", "download"].includes(sections[i].kind)) t = other(t);
    const s = sections[i];
    const sidePhoto = (s.kind === "list" && s.style === "split") || (s.kind === "prose" && !!images[i]);
    flips.push(sidePhoto && pictured++ % 2 === 1);
  }
  return (
    <>
      {sections.map((s, i) => {
        const key = `${s.kind}-${i}`;
        const img = images[i];
        const nextTone = () => tones[i];
        const nextFlip = () => flips[i];
        switch (s.kind) {
          case "list":
            if (s.style === "split" && img) return <SplitList key={key} s={s} tone={nextTone()} image={img} flip={nextFlip()} />;
            if (s.style === "chips" && s.items.every((it) => !it.text)) return <Chips key={key} s={s} tone={nextTone()} />;
            return <Rows key={key} s={s} tone={nextTone()} />;
          case "prose":
            return <Prose key={key} s={s} tone={nextTone()} image={img} flip={nextFlip()} />;
          case "schedule":
            return <Schedule key={key} s={s} tone={nextTone()} />;
          case "phases":
            return <Phases key={key} s={s} />;
          case "quote":
            return <QuoteBand key={key} s={s} />;
          case "testimonials":
            return <Testimonials key={key} items={s.items} image={img} tone={nextTone()} />;
          case "variants":
            return <Variants key={key} s={s} tone={nextTone()} />;
          case "batches":
            return <BatchFinder key={key} heading={s.heading} showLink={false} tone={nextTone()} />;
          case "video":
            return <Video key={key} s={s} poster={img} />;
          case "accreditation":
            return <Accreditation key={key} tone={nextTone()} />;
          case "links":
            return <Links key={key} s={s} tone={nextTone()} />;
          case "download":
            return <DownloadBand key={key} s={s} />;
        }
      })}
    </>
  );
}

type Of<K extends Section["kind"]> = Extract<Section, { kind: K }>;

/** Bare labels only; lists whose items carry descriptions render as Rows so the text is visible. */
function Chips({ s, tone }: { s: Of<"list">; tone: Tone }) {
  return (
    <section className={toneCls[tone]}>
      <div className="wrap grid gap-8 px-gutter py-section lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <h2 className="t-sub">{s.heading}</h2>
          {s.intro && <p className="mt-5 measure t-body">{s.intro}</p>}
        </div>
        <ul className="flex flex-wrap content-start gap-2.5 lg:col-span-7 lg:pt-3">
          {s.items.map((it) => (
            <li key={it.title} className={`rounded-full px-5 py-3 t-body font-medium ${tone === "bg" ? "bg-surface" : "bg-bg"}`} data-reveal>
              {it.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Rows({ s, tone }: { s: Of<"list">; tone: Tone }) {
  const g = gridFor(s.items.length);
  return (
    <section className={toneCls[tone]}>
      <div className="wrap px-gutter py-section">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <h2 className="t-h2 lg:col-span-7">{s.heading}</h2>
          {s.intro && <p className="measure t-body lg:col-span-5">{s.intro}</p>}
        </div>
        <ul className={`mt-10 grid gap-x-10 gap-y-8 md:mt-14 ${g.grid}`}>
          {s.items.map((it, i) => (
            <li key={it.title} className={g.item(i)} data-reveal>
              <h3 className="t-h3">{it.title}</h3>
              {it.text && <p className="mt-2 measure-narrow t-body text-muted">{it.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SplitList({ s, tone, image, flip }: { s: Of<"list">; tone: Tone; image: Img; flip: boolean }) {
  return (
    <section className={`${toneCls[tone]} grid lg:grid-cols-2`}>
      <div className={`relative min-h-[60svh] ${flip ? "lg:order-2" : ""}`}>
        <Photo img={image} fill sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <div className="flex flex-col justify-center px-gutter py-section lg:px-inner">
        <h2 className="t-sub" data-reveal>
          {s.heading}
        </h2>
        {s.intro && (
          <p className="mt-5 measure t-body" data-reveal>
            {s.intro}
          </p>
        )}
        <ul className="mt-8 grid gap-5">
          {s.items.map((it) => (
            <li key={it.title} className="grid grid-cols-[auto_1fr] gap-x-4" data-reveal>
              <span aria-hidden className="mt-[0.55em] size-2.5 rounded-full bg-saffron" />
              <span>
                <span className="block t-lede font-semibold">{it.title}</span>
                {it.text && <span className="mt-1 block t-body text-muted">{it.text}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Prose({ s, tone, image, flip }: { s: Of<"prose">; tone: Tone; image?: Img; flip: boolean }) {
  if (image)
    return (
      <section className={`${toneCls[tone]} grid lg:grid-cols-2`}>
        <div className={`relative min-h-[60svh] ${flip ? "lg:order-2" : ""}`}>
          <Photo img={image} fill sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="flex flex-col justify-center gap-5 px-gutter py-section lg:px-inner">
          <h2 className="t-sub" data-reveal>
            {s.heading}
          </h2>
          {s.body.map((p) => (
            <p key={p.slice(0, 30)} className="measure t-body" data-reveal>
              {p}
            </p>
          ))}
        </div>
      </section>
    );
  return (
    <section className={toneCls[tone]}>
      <div className="wrap grid gap-6 px-gutter py-section lg:grid-cols-12">
        <h2 className="t-h2 lg:col-span-6" data-reveal>
          {s.heading}
        </h2>
        <div className="grid content-start gap-4 lg:col-span-5 lg:col-start-8 lg:pt-3">
          {s.body.map((p, i) => (
            <p key={p.slice(0, 30)} className={i === 0 ? "t-lede font-medium" : "t-body"} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

const isTime = (label?: string) => !!label && /\d/.test(label);

function Schedule({ s, tone }: { s: Of<"schedule">; tone: Tone }) {
  const labelled = s.rows.some((r) => r.time);
  // Clock times stay on one line in a narrow column; word labels ("Nature & Observation") get room to wrap.
  const times = labelled && s.rows.every((r) => !r.time || isTime(r.time));
  return (
    <section className={toneCls[tone]}>
      <div className="wrap grid gap-8 px-gutter py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]" data-reveal>
            <h2 className="t-sub">{s.heading}</h2>
            {s.note && <p className="mt-5 measure-narrow t-body text-muted">{s.note}</p>}
          </div>
        </div>
        <table className="w-full lg:col-span-7 lg:col-start-6">
          <caption className="sr-only">{s.heading}</caption>
          <tbody>
            {s.rows.map((r, i) => (
              <tr key={`${r.time}-${i}`} className="align-baseline" data-reveal>
                {labelled && (
                  <th
                    scope="row"
                    className={`py-3 pr-4 text-left t-body font-semibold text-saffron-ink sm:pr-6 ${
                      times ? "w-[5.5rem] whitespace-nowrap tabular-nums sm:w-[9.5rem]" : "w-[38%] sm:w-[13rem]"
                    }`}
                  >
                    {r.time}
                  </th>
                )}
                <td className="py-3 t-lede font-medium">{r.activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Phases({ s }: { s: Of<"phases"> }) {
  const g = gridFor(s.phases.length);
  return (
    <section className="bg-night text-on-night">
      <div className="wrap px-gutter py-section">
        <h2 className="t-h2 max-w-[18ch]" data-reveal>
          {s.heading}
        </h2>
        <ol className={`mt-10 grid gap-x-6 gap-y-10 md:mt-14 ${g.grid}`}>
          {s.phases.map((p, i) => (
            <li key={p.label} className={g.item(i)} data-reveal>
              <p className="t-h3 font-bold text-gold">{p.label}</p>
              <h3 className="mt-4 t-lede font-semibold">{p.title}</h3>
              <p className="mt-2 measure-narrow t-body text-on-night-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function QuoteBand({ s }: { s: Of<"quote"> }) {
  return (
    <section className="bg-night text-on-night">
      <figure className="wrap px-gutter py-section" data-reveal>
        <blockquote className="measure-narrow t-h3 font-medium">“{s.text}”</blockquote>
        {s.author && <figcaption className="mt-5 t-small text-on-night-muted">{s.author}</figcaption>}
      </figure>
    </section>
  );
}

function Variants({ s, tone }: { s: Of<"variants">; tone: Tone }) {
  const card = tone === "bg" ? "bg-surface" : "bg-bg";
  return (
    <section className={toneCls[tone]}>
      <div className="wrap px-gutter py-section">
        <h2 className="t-h2 max-w-[18ch]" data-reveal>
          {s.heading}
        </h2>
        <div className={`mt-10 grid gap-4 md:mt-14 ${s.variants.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {s.variants.map((v) => (
            <article key={v.title} className={`p-6 md:p-10 ${card}`} data-reveal>
              <h3 className="t-sub">{v.title}</h3>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {v.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="t-small text-muted">{f.label}</dt>
                    <dd className="t-lede font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 grid gap-2.5 t-body">
                {v.items.map((it) => (
                  <li key={it} className="grid grid-cols-[auto_1fr] gap-3">
                    <span aria-hidden className="mt-[0.6em] size-2 rounded-full bg-saffron" />
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The heading comes first so screen readers meet it before the player. */
function Video({ s, poster }: { s: Of<"video">; poster?: Img }) {
  return (
    <section className="bg-night text-on-night">
      <h2 className="wrap px-gutter pb-8 pt-section t-sub" data-reveal>
        <span className="block max-w-[24ch]">{s.heading}</span>
      </h2>
      <div className="wrap px-gutter pb-section">
        <VideoPoster youtubeId={s.youtubeId} title={s.heading} poster={poster} className="aspect-video w-full lg:aspect-[21/9]" sizes="(min-width: 1600px) 1600px, 100vw" />
      </div>
    </section>
  );
}

function Links({ s, tone }: { s: Of<"links">; tone: Tone }) {
  return (
    <section className={toneCls[tone]}>
      <div className="wrap px-gutter py-section">
        <h2 className="t-h2 max-w-[18ch]" data-reveal>
          {s.heading}
        </h2>
        <ul className="mt-10 md:mt-14">
          {s.links.map((l) => (
            <li key={l.href + l.title} data-reveal>
              <Link href={l.href} className="group grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[8rem_1fr_auto] md:gap-8">
                <span className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                  {l.image && <Photo img={l.image} fill sizes="128px" className="transition-transform duration-500 group-hover:scale-105" />}
                </span>
                <span>
                  <span className="block t-row font-semibold transition-colors group-hover:text-kumkum">{l.title}</span>
                  <span className="mt-1 block measure t-body text-muted">{l.text}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-6 text-muted transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kumkum" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "PDF, 54 KB" for a file under /public, read at build time; empty if it can't be found. */
function fileInfo(href: string) {
  const ext = path.extname(href).slice(1).toUpperCase();
  try {
    const bytes = statSync(path.join(process.cwd(), "public", decodeURIComponent(href))).size;
    const size = bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return ext ? `${ext}, ${size}` : size;
  } catch {
    return ext;
  }
}

function DownloadBand({ s }: { s: Of<"download"> }) {
  const info = s.href.startsWith("/") ? fileInfo(s.href) : "";
  return (
    <section className="bg-leaf text-white">
      <div className="wrap grid gap-6 px-gutter py-section lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7" data-reveal>
          <h2 className="t-h2">{s.heading}</h2>
          <p className="mt-4 measure t-body text-white/85">{s.text}</p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
          <a
            href={s.href}
            download
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-bg px-6 t-small font-semibold text-ink transition-colors hover:bg-gold"
          >
            <Download aria-hidden className="size-4" /> {s.label}
            {info && <span className="font-normal text-muted">({info})</span>}
          </a>
        </div>
      </div>
    </section>
  );
}
