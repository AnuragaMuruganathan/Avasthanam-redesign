import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { faqPage, faqs } from "@/content/pages";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: faqPage.seo.title,
  description: faqPage.seo.description,
  alternates: { canonical: "/faqs" },
};

const slug = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");
const heroImage = { src: "/assets/images/Slider3.webp", alt: "A teacher guiding students through a standing posture" };

export default function FaqsPage() {
  const topics = [...new Set(faqs.map((f) => f.topic))];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero
        title={faqPage.title}
        lede={faqPage.lede}
        compact
        image={heroImage}
        actions={
          <nav aria-label="Topics">
            <p className="t-small text-muted">Jump to a topic</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {topics.map((t) => (
                <li key={t}>
                  <a href={`#${slug(t)}`} className="inline-flex min-h-11 items-center t-small font-semibold underline decoration-surface-2 decoration-2 underline-offset-4 hover:decoration-kumkum">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      {topics.map((t, i) => (
        <section
          key={t}
          id={slug(t)}
          aria-labelledby={`${slug(t)}-h`}
          className={`px-gutter py-section ${i % 2 === 0 ? "bg-surface" : "bg-bg"}`}
        >
          {/* The heading sits above its questions until there is room for a column wide enough for its longest word. */}
          <div className="wrap grid gap-6 xl:grid-cols-12 xl:gap-8">
            <h2 id={`${slug(t)}-h`} className="min-w-0 t-sub hyphens-auto break-words xl:col-span-4" data-reveal>
              {t}
            </h2>
            <div className="min-w-0 xl:col-span-8">
              {faqs
                .filter((f) => f.topic === t)
                .map((f) => (
                  <details
                    key={f.q}
                    className={`group -mx-3 rounded-2xl px-3 transition-colors lg:-mx-6 lg:px-6 ${i % 2 === 0 ? "open:bg-bg" : "open:bg-surface"}`}
                    data-reveal
                  >
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 t-lede font-medium [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <p className="measure pb-6 t-body">{f.a}</p>
                  </details>
                ))}
            </div>
          </div>
        </section>
      ))}
      <PhotoBand seed="faqs" exclude={[heroImage.src]} />
      <section className="bg-night px-gutter py-section text-on-night">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="t-h2 max-w-[14ch]">Still have a question?</h2>
          <div className="flex flex-wrap gap-3">
            <Button href={site.whatsapp}>Ask on WhatsApp</Button>
            <Button href="/contact" variant="ghost-light">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
