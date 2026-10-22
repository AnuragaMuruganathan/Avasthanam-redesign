import type { ProgramPage } from "@/content/types";
import { site, whatsappLink } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Sections, planImages } from "@/components/sections/Sections";
import { CtaBand } from "@/components/sections/CtaBand";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/JsonLd";

const relatedHeading: Record<ProgramPage["group"], string> = {
  retreat: "Other retreats",
  "kundalini-yttc": "Other Kundalini trainings",
  "hatha-yttc": "Other yoga trainings",
  kriya: "Continue the path",
  online: "Continue the path",
};

export function ProgramTemplate({ page, related }: { page: ProgramPage; related: ProgramPage[] }) {
  const enquiry = whatsappLink(`Hello Avasthanam, I'd like to know more about the ${page.card.name}.`);
  // Every photograph already on the page, so the band below shows three new ones.
  const shown = [page.hero.src, ...planImages(page.sections, page.hero).flatMap((img) => (img ? [img.src] : []))];
  const showRelated = related.length > 0 && !page.sections.some((s) => s.kind === "links");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: page.title,
          description: page.seo.description,
          url: `${site.url}/${page.slug}`,
          image: `${site.url}${page.hero.src}`,
          provider: { "@type": "Organization", name: site.name, sameAs: site.url },
        }}
      />
      <PageHero
        title={page.title}
        lede={page.lede}
        image={page.hero}
        facts={page.facts}
        actions={
          <>
            <Button href="/contact">Apply now</Button>
            <Button href={enquiry} variant="surface" arrow={false} icon={<WhatsAppIcon className="size-5 text-whatsapp" />}>
              Ask on WhatsApp
            </Button>
          </>
        }
      />
      <Sections sections={page.sections} fallbackImage={page.hero} />
      <PhotoBand seed={page.slug} exclude={shown} />
      {showRelated && (
        <Sections
          fallbackImage={page.hero}
          initialTone="surface"
          sections={[
            {
              kind: "links",
              heading: relatedHeading[page.group],
              links: related.map((r) => ({
                title: r.card.name,
                text: `${r.card.format} · ${r.card.length}`,
                href: `/${r.slug}`,
                image: r.card.image,
              })),
            },
          ]}
        />
      )}
      <CtaBand sentence={`Ready for the ${page.card.name}? Tell us your dates and we'll guide you from there.`} />
    </>
  );
}
