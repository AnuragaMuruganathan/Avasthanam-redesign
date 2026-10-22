import type { Metadata } from "next";
import { yttcIndex } from "@/content/programs";
import { PageHero } from "@/components/sections/PageHero";
import { Sections } from "@/components/sections/Sections";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: yttcIndex.seo.title,
  description: yttcIndex.seo.description,
  alternates: { canonical: "/yttc" },
};

export default function YttcPage() {
  return (
    <>
      <PageHero
        title={yttcIndex.title}
        lede={yttcIndex.lede}
        image={yttcIndex.hero}
        facts={[
          { label: "Levels", value: "100 · 200 · 300 · 500 hours" },
          { label: "Certification", value: "IYO registered school" },
          { label: "Location", value: "Ubud, Bali" },
        ]}
        actions={<Button href="/contact">Apply now</Button>}
      />
      <Sections sections={yttcIndex.sections} fallbackImage={yttcIndex.hero} />
      <CtaBand />
    </>
  );
}
