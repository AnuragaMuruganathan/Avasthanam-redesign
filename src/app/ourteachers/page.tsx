import type { Metadata } from "next";
import { teachers, teachersPage } from "@/content/pages";
import { PageHero } from "@/components/sections/PageHero";
import { Founder } from "@/components/home/Founder";
import { CtaBand } from "@/components/sections/CtaBand";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = {
  title: teachersPage.seo.title,
  description: teachersPage.seo.description,
  alternates: { canonical: "/ourteachers" },
};

export default function TeachersPage() {
  return (
    <>
      <PageHero title={teachersPage.title} lede={teachersPage.lede} />
      <Founder />
      {teachers.map((t, i) => (
        <section
          key={t.name}
          aria-labelledby={`t-${i}`}
          className={`grid lg:grid-cols-12 ${i % 2 === 0 ? "bg-bg" : "bg-surface"}`}
        >
          <div className={`relative aspect-[4/5] lg:col-span-5 lg:aspect-auto lg:min-h-[100svh] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
            <Photo img={t.image} fill sizes="(min-width: 1024px) 42vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center gap-7 px-gutter py-section lg:col-span-7 lg:px-inner">
            <div data-reveal>
              <h2 id={`t-${i}`} className="t-h2">
                {t.name}
              </h2>
              <p className="mt-3 t-body font-medium text-saffron-ink">{t.role}</p>
            </div>
            <div className="grid measure gap-4 t-body" data-reveal>
              {t.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="flex flex-wrap gap-2" data-reveal aria-label="Teaching approach">
              {t.approach.map((a) => (
                <li key={a} className={`rounded-full px-4 py-2 t-small ${i % 2 === 0 ? "bg-surface" : "bg-bg"}`}>
                  {a}
                </li>
              ))}
            </ul>
            {t.quote && (
              <blockquote className="max-w-[36ch] t-quote" data-reveal>
                “{t.quote}”
              </blockquote>
            )}
          </div>
        </section>
      ))}
      <PhotoBand seed="teachers" exclude={teachers.map((t) => t.image.src)} />
      <CtaBand sentence="Practise with our teachers in Ubud. Tell us what you are looking for." />
    </>
  );
}
