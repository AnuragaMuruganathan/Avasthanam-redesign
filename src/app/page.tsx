import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { RatingsBand } from "@/components/home/RatingsBand";
import { Lineup, type LineupGroup } from "@/components/home/Lineup";
import { SiddhaScroller } from "@/components/home/SiddhaScroller";
import { Founder } from "@/components/home/Founder";
import { Curtain } from "@/components/home/Curtain";
import { BatchFinder } from "@/components/sections/BatchFinder";
import { Testimonials } from "@/components/sections/Testimonials";
import { Accreditation } from "@/components/sections/Accreditation";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { retreats } from "@/content/retreats";
import { programs } from "@/content/programs";
import { faqs, homeTestimonials } from "@/content/pages";
import { site } from "@/content/site";
import type { ProgramPage } from "@/content/types";

export const metadata: Metadata = {
  title: "Kundalini Yoga Teacher Training & Retreats in Bali | Avasthanam",
  description:
    "Himalayan Kriya Yoga academy in Ubud, Bali: Kundalini and yoga teacher training, silent Vipassana retreats and a 48-day Kriya initiation in the 18 Siddha lineage.",
  alternates: { canonical: "/" },
};

const row = (p: ProgramPage) => ({ href: `/${p.slug}`, ...p.card });
const pick = (list: ProgramPage[], slugs: string[]) =>
  slugs.map((s) => list.find((p) => p.slug === s)).filter((p): p is ProgramPage => !!p).map(row);

const groups: LineupGroup[] = [
  {
    label: "Retreats",
    rows: pick(retreats, [
      "vipassana-retreat",
      "3-k-kundalini-workshop-in-bali",
      "kundalini-retreat",
      "spiritual-retreat",
      "kriya-yoga-retreat",
    ]),
  },
  {
    label: "Teacher training",
    rows: [
      ...pick(programs, [
        "100-hours-kundalini-yoga-teacher-training-in-bali",
        "200-hours-kundalini-yoga-teacher-training-in-bali",
        "500-hours-kundalini-yoga-teacher-training-in-bali",
        "100-hrs-yoga-teacher-training-in-bali-indonesia",
        "200-hours-yoga-teacher-training-in-bali",
        "300-hours-yoga-teacher-training-in-bali",
      ]),
      {
        href: "/contact",
        name: "1500-Hour Master Training",
        format: "Master pathway, 1500 hours",
        length: "Enquire",
        image: { src: "/assets/images/home2/f1.webp", alt: "Students at a fire ceremony during training" },
      },
    ],
  },
  {
    label: "Initiation & online",
    rows: pick(programs, ["kriya-yoga-initiation", "online-yoga-classes"]),
  },
];

// Eight questions chosen by hand to cover courses, practice, retreats, food and travel.
const homeQuestions = [
  "What is Avasthanam?",
  "Are the teacher training courses certified?",
  "Do I need prior experience?",
  "What is Kundalini Yoga?",
  "What should I expect on a silent Vipassana retreat?",
  "What food is served?",
  "What rooms are available?",
  "How do I get to Avasthanam from the airport?",
];
const homeFaqs = homeQuestions.map((q) => faqs.find((f) => f.q === q)).filter((f) => f !== undefined);

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SportsActivityLocation",
          name: "Avasthanam",
          description: "Himalayan Kriya Yoga academy and holistic retreats in Ubud, Bali.",
          url: site.url,
          email: site.email,
          telephone: site.phone,
          image: `${site.url}/assets/images/og.jpg`,
          address: { "@type": "PostalAddress", addressLocality: "Ubud", addressRegion: "Bali", postalCode: "80571", addressCountry: "ID" },
          sameAs: site.social.map((s) => s.href),
        }}
      />
      <Hero />
      <RatingsBand />
      <Lineup groups={groups} />
      <SiddhaScroller />
      <Founder variant="compact" />
      <Curtain />
      <BatchFinder />
      <Testimonials items={homeTestimonials} />
      <FaqList items={homeFaqs} />
      <Accreditation />
      <CtaBand />
    </>
  );
}
