import type { Metadata } from "next";
import { counselling } from "@/content/pages";
import { whatsappLink } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Sections } from "@/components/sections/Sections";
import { CtaBand } from "@/components/sections/CtaBand";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: counselling.seo.title,
  description: counselling.seo.description,
  alternates: { canonical: "/spiritual-counselling" },
};

export default function CounsellingPage() {
  return (
    <>
      <PageHero
        title={counselling.title}
        lede={counselling.lede}
        image={counselling.hero}
        facts={[
          { label: "Guide", value: "Siddha Yogi Raj" },
          { label: "Format", value: "In person or online" },
          { label: "Where", value: "Ubud, Bali" },
        ]}
        actions={
          <Button href={whatsappLink("Hello Avasthanam, I’d like to book a spiritual counselling session.")}>
            Book a session
          </Button>
        }
      />
      <Sections sections={counselling.sections} fallbackImage={counselling.hero} />
      <PhotoBand seed="counselling" exclude={[counselling.hero.src]} />
      <CtaBand word="Book" sentence="Book a one-to-one session in Ubud or online. We’ll arrange a time that suits you." />
    </>
  );
}
