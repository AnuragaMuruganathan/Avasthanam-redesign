import type { Item, Siddha } from "./types";

const portrait = (n: number, name: string) => ({
  src: `/assets/images/${String(n).padStart(2, "0")}.webp`,
  alt: `Symbolic portrait of ${name}`,
  focus: "50% 25%",
});

export const siddhaPage: {
  seo: { title: string; description: string };
  title: string;
  lede: string;
  dimensions: Item[];
  fields: Item[];
  artNote: string;
} = {
  seo: {
    title: "18 Siddha Parampara: Pathinen Siddhargal | Avasthanam",
    description:
      "Explore the 18 Siddha Parampara (Pathinen Siddhargal) at Avasthanam. Discover their teachings on yoga, medicine, alchemy, and spiritual realisation.",
  },
  title: "The 18 Siddha Parampara",
  lede: "The Pathinen Siddhargal, 18 realised masters of the Tamil Siddha tradition, whose legacy spans yoga, medicine, alchemy, poetry and liberation.",
  dimensions: [
    { title: "Yoga", text: "Disciplined practice of body, breath, mind and awareness." },
    { title: "Medicine", text: "A traditional system of health, diagnosis, diet and therapeutics." },
    { title: "Alchemy & Kaya-kalpam", text: "Transformation, longevity and refinement of the body." },
    { title: "Gnana", text: "Direct inquiry into consciousness, reality and liberation." },
  ],
  fields: [
    { title: "Yoga & sadhana", text: "Asana, pranayama, mudra, mantra, meditation and disciplined practice." },
    { title: "Kriya & breath", text: "Regulation of prana, breath control, inner awareness and refinement." },
    { title: "Siddha medicine", text: "Diagnosis, diet, medical formulations, lifestyle and therapeutics." },
    { title: "Kaya-kalpam", text: "Physical refinement, vitality, longevity and disciplined living." },
    { title: "Alchemy & Rasavada", text: "How substance transforms, and how matter, body and spirit relate." },
    { title: "Gnana", text: "Direct inquiry into consciousness, self, reality and liberation." },
    { title: "Poetry & teaching", text: "Concise Tamil verses conveying spiritual insight, ethics and wisdom." },
    { title: "Nature & observation", text: "Herbs, natural cycles, diet and human harmony with nature." },
  ],
  artNote:
    "The artwork is original symbolic art created for Avasthanam. It reflects each Siddhar’s symbolic character rather than an exact historical likeness.",
};

const raw: Omit<Siddha, "image">[] = [
  {
    n: 1,
    name: "Nandi Devar",
    variants: ["Nandi", "Nandisvara"],
    themes: ["Transmission", "Yoga", "Medicine", "Siddha knowledge"],
    essence: "Foundational recipient of sacred knowledge; master teacher of yoga, medicine and discipline.",
  },
  {
    n: 2,
    name: "Agathiyar",
    variants: ["Agathiyar", "Agastyar", "Agastya"],
    themes: ["Medicine", "Yoga", "Kaya-kalpam", "Tamil knowledge"],
    essence: "Foundational teacher of Siddha medicine and yoga, with works on formulations and kaya-kalpam.",
  },
  {
    n: 3,
    name: "Thirumoolar",
    variants: ["Tirumoolar", "Thirumoolar"],
    themes: ["Yoga", "Mantra", "Ethics", "Spiritual realisation"],
    essence: "Author of the Tirumantiram, the great Tamil Shaiva-yogic text on yoga and realisation.",
  },
  {
    n: 4,
    name: "Punnakeesar",
    variants: ["Punnakkeesar", "Punnakkeerar"],
    essence: "Named among the eighteen; manuscripts link him closely to medical and yogic knowledge.",
  },
  {
    n: 5,
    name: "Pulastiyar",
    variants: ["Pulastiyar", "Pulathiyar"],
    essence: "Associated with deep knowledge of Siddha medicine, gnana and esoteric disciplines.",
  },
  {
    n: 6,
    name: "Poonaikkannar",
    variants: ["Poonaikkannar"],
    essence: "Connected with practical and esoteric knowledge in the medical and yogic corpus.",
  },
  {
    n: 7,
    name: "Idaikkadar",
    variants: ["Idaikkadar", "Edaikkadar"],
    essence: "Remembered for close observation of nature, practical wisdom and insight into planetary cycles.",
  },
  {
    n: 8,
    name: "Bogar",
    variants: ["Bogar", "Bhogar", "Boganathar"],
    themes: ["Alchemy", "Medicine", "Yoga", "Kaya-kalpam"],
    essence: "Linked with Palani hills; attributed Bogar 7000 on alchemy, medicine and rejuvenation.",
  },
  {
    n: 9,
    name: "Pulippani",
    variants: ["Pulippani", "Pulikkaisar"],
    essence: "Disciple of Bogar at Palani, known for practical medicine, alchemy and yogic discipline.",
  },
  {
    n: 10,
    name: "Karuvoorar",
    variants: ["Karuvoorar", "Karurar"],
    essence: "Associated with Siddha medicine, yoga and the consecration of sacred temples across Chola lands.",
  },
  {
    n: 11,
    name: "Konganar",
    variants: ["Konganar", "Konganavar"],
    essence: "Prominent Siddhar of practical medicine, alchemy, yoga, kaya-kalpam and philosophy.",
  },
  {
    n: 12,
    name: "Kalangi Nathar",
    variants: ["Kalangi", "Kalanginathar"],
    essence: "Guru of Bogar, revered for advanced yoga, alchemy and higher esoteric transmission.",
  },
  {
    n: 13,
    name: "Sattainathar",
    variants: ["Sattainathar", "Sattai Nathar"],
    essence: "Linked with gnana, yoga, medical remedies and rigorous spiritual discipline.",
  },
  {
    n: 14,
    name: "Azhuganni",
    variants: ["Azhuganni", "Alukkannar", "Azhukanni"],
    essence: "Devotional gnana verses on impermanence, inner realisation and liberation.",
  },
  {
    n: 15,
    name: "Agappei",
    variants: ["Agappei", "Agappayan"],
    essence: "Teacher of inner inquiry: turn awareness inward and transcend superficial identity.",
  },
  {
    n: 16,
    name: "Pambatti Siddhar",
    variants: ["Pambatti", "Pampatti"],
    essence: "Snake-charmer turned realised master; his dancing snake sings of Kundalini awakening.",
  },
  {
    n: 17,
    name: "Theraiyar",
    variants: ["Theraiyar", "Therayar"],
    themes: ["Siddha medicine", "Diagnosis", "Practical knowledge"],
    essence: "Disciple of Agathiyar, celebrated for Siddha diagnosis, formulations and clinical observation.",
  },
  {
    n: 18,
    name: "Kudambai Siddhar",
    variants: ["Kudambai", "Kuthambai"],
    themes: ["Gnana", "Simplicity", "Direct realisation"],
    essence: "Concise gnana songs that question pretension and ritualism in favour of direct realisation.",
  },
];

export const siddhas: Siddha[] = raw.map((s) => ({ ...s, image: portrait(s.n, s.name) }));
