import type { Metadata } from "next";
import { affiliationsPage as a } from "@/content/pages";
import { PageHero } from "@/components/sections/PageHero";
import { Sections } from "@/components/sections/Sections";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: a.seo.title,
  description: a.seo.description,
  alternates: { canonical: "/affiliations" },
};

export default function AffiliationsPage() {
  const [main, ...rest] = a.certificates;
  return (
    <>
      <PageHero
        title={a.title}
        lede={a.lede}
        actions={
          <Button href="/assets/images/certification.pdf" variant="ink">
            Download certificate (PDF)
          </Button>
        }
      />
      <section aria-label="Registration details" className="bg-surface px-gutter py-section">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <Photo img={main} sizes="(min-width: 1024px) 56vw, 100vw" quality={82} className="h-auto w-full" />
          </div>
          <dl className="grid content-start gap-6 lg:col-span-5">
            {a.registration.map((r) => (
              <div key={r.label} data-reveal>
                <dt className="t-small text-muted">{r.label}</dt>
                <dd className="mt-1 t-h3 font-semibold">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-label="Certificates" className="bg-bg px-gutter py-section">
        <div className="wrap grid grid-cols-2 gap-3 md:grid-cols-4">
          {rest.map((c) => (
            <div key={c.src} className="relative aspect-[3/4] overflow-hidden bg-surface" data-reveal>
              <Photo img={c} fill sizes="(min-width: 768px) 25vw, 50vw" className="!object-contain p-4 mix-blend-multiply" />
            </div>
          ))}
        </div>
      </section>
      <Sections sections={a.sections.filter((s) => s.kind !== "prose")} fallbackImage={main} />
      <CtaBand sentence="Train with a registered IYO school. Ask us which certification suits your path." />
    </>
  );
}
