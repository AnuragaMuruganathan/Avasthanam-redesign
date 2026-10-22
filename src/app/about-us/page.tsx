import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/content/pages";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Sections } from "@/components/sections/Sections";
import { Founder } from "@/components/home/Founder";
import { CtaBand } from "@/components/sections/CtaBand";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: about.seo.title,
  description: about.seo.description,
  alternates: { canonical: "/about-us" },
};

const story = { src: "/assets/images/Slider2.webp", alt: "Students in seated meditation inside the bamboo shala", focus: "50% 55%" };
const blessing = { src: "/assets/images/home2/Home3.webp", alt: "A teacher blessing students during a ceremony", focus: "50% 30%" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={about.title}
        lede={about.lede}
        image={about.hero}
        actions={<Button href="/contact">Begin your journey</Button>}
        facts={[
          { label: "Home", value: "Ubud, Bali" },
          { label: "Lineage", value: "18 Siddha Parampara" },
          { label: "Registered", value: `IYO school ${site.registration}` },
        ]}
      />

      <section aria-labelledby="meaning-title" className="bg-night px-gutter py-section text-on-night">
        <div className="wrap">
          <h2 id="meaning-title" className="sr-only">
            What Avasthanam means
          </h2>
          <p className="t-h2 max-w-[20ch] text-gold" lang="sa-Latn" data-reveal>
            tadā draṣṭuḥ svarūpe ’vasthānam
          </p>
          <p className="mt-8 max-w-[52ch] t-quote" data-reveal>
            {about.meaning}
          </p>
        </div>
      </section>

      <section aria-label="Mission and vision" className="bg-bg px-gutter py-section">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-6">
          {[
            { h: "Our mission", t: about.mission },
            { h: "Our vision", t: about.vision },
          ].map((b) => (
            <div key={b.h} data-reveal>
              <h2 className="t-h3 font-bold">{b.h}</h2>
              <p className="mt-4 measure-narrow t-lede">{b.t}</p>
            </div>
          ))}
        </div>
      </section>

      <Sections
        fallbackImage={about.hero}
        sections={[
          {
            kind: "prose",
            heading: about.story.heading,
            body: about.story.body,
            image: story,
          },
          { kind: "quote", text: about.story.quote },
        ]}
      />

      <section aria-labelledby="symbol-title" className="bg-bg px-gutter py-section">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="symbol-title" className="t-h2">
              The meaning of our mark
            </h2>
            <Image
              src="/assets/images/home2/avaslogonew.webp"
              alt="The Avasthanam logo: a twelve-petalled lotus around a seated yogi and an infinity sign"
              width={1000}
              height={256}
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="mt-10 h-auto w-full max-w-md mix-blend-multiply"
            />
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:pt-3">
            {about.symbolism.map((s) => (
              <li key={s.title} data-reveal>
                <h3 className="t-h3">{s.title}</h3>
                <p className="mt-2 t-body text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Founder />

      <Sections
        fallbackImage={blessing}
        sections={[
          { kind: "list", heading: "Whom we help", style: "rows", items: about.whomWeHelp },
          { kind: "testimonials", items: about.testimonials },
          { kind: "video", heading: "An introduction to Avasthanam", youtubeId: about.videoId },
        ]}
      />
      <PhotoBand seed="about" exclude={[about.hero.src, story.src, blessing.src]} />
      <CtaBand />
    </>
  );
}
