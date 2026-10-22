import type { Metadata } from "next";
import { siddhaPage, siddhas } from "@/content/siddhas";
import { PageHero } from "@/components/sections/PageHero";
import { Sections } from "@/components/sections/Sections";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: siddhaPage.seo.title,
  description: siddhaPage.seo.description,
  alternates: { canonical: "/18-siddhas" },
};

// Siddha Karuvoorar: the lineage in which Siddha Yogi Raj received Diksha.
const karuvoorar = siddhas.find((s) => s.name === "Karuvoorar")!;

export default function SiddhasPage() {
  return (
    <>
      <PageHero
        title={siddhaPage.title}
        lede={siddhaPage.lede}
        image={{ ...karuvoorar.image, alt: "Symbolic portrait of Siddha Karuvoorar" }}
        facts={[
          { label: "Tradition", value: "Tamil Siddha" },
          { label: "Also called", value: "Pathinen Siddhargal" },
          { label: "Practised here as", value: "Kriya, breath, meditation" },
        ]}
        actions={<Button href="/kriya-yoga-initiation">Kriya Yoga Initiation</Button>}
      />

      <Sections
        fallbackImage={siddhas[0].image}
        sections={[{ kind: "list", heading: "Four dimensions of practice", style: "rows", items: siddhaPage.dimensions }]}
      />

      <section aria-labelledby="eighteen-title" className="bg-night px-gutter py-section text-on-night">
        <div className="wrap">
          <h2 id="eighteen-title" className="t-h2" data-reveal>
            All 18 Siddhas
          </h2>
          <p className="mt-6 measure t-body text-on-night-muted" data-reveal>
            {siddhaPage.artNote}
          </p>
          {/* 2 or 3 columns, so all 18 fill complete rows. */}
          <ol className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {siddhas.map((s) => {
              const others = s.variants.filter((v) => v !== s.name);
              return (
                <li key={s.n} id={`siddha-${s.n}`} className="scroll-mt-28" data-reveal>
                  <div className="relative aspect-[4/5] overflow-hidden bg-night-2">
                    <Photo img={s.image} fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw" />
                  </div>
                  <h3 className="mt-4 t-h3 font-bold">{s.name}</h3>
                  {others.length > 0 && <p className="mt-1 t-small font-normal text-on-night-muted">{others.join(" · ")}</p>}
                  <p className="mt-3 t-body">{s.essence}</p>
                  {s.themes && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Themes">
                      {s.themes.map((t) => (
                        <li key={t} className="rounded-full bg-white/10 px-3 py-1 t-small font-normal">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Sections
        fallbackImage={siddhas[0].image}
        sections={[{ kind: "list", heading: "Fields of Siddha work", style: "rows", items: siddhaPage.fields }]}
      />
      <CtaBand sentence="Practise the Kriya of the Siddhas in Ubud, guided by Siddha Yogi Raj." />
    </>
  );
}
