// Content model for every page on the site. Copy rules (enforced by review, not types):
// - `title` (the H1) stays within ~32 characters so it sets on two lines or fewer.
// - `lede` is one sentence, 25 words at most.
// - Item titles are 2–5 words; item text is one line of 16 words at most.
// - No invented facts: prices, dates or durations appear only when the source page states them.

/** Path under /public, e.g. "/assets/images/home2/kr.webp". Dimensions come from image-manifest.json. */
export type Img = { src: string; alt: string; /** CSS object-position, e.g. "50% 20%" */ focus?: string };

export type Fact = { label: string; value: string };

export type Item = { title: string; text?: string };

export type ScheduleRow = { time?: string; activity: string };

export type Testimonial = { quote: string; name: string; place?: string };

export type Section =
  /** Short list of points. `chips` = compact tags, `rows` = title + one line, `split` = list beside an image. */
  | { kind: "list"; heading: string; intro?: string; items: Item[]; style: "chips" | "rows" | "split"; image?: Img }
  /** One or two short paragraphs. Use sparingly. */
  | { kind: "prose"; heading: string; body: string[]; image?: Img }
  | { kind: "schedule"; heading: string; note?: string; rows: ScheduleRow[] }
  | { kind: "phases"; heading: string; phases: { label: string; title: string; text: string }[] }
  | { kind: "quote"; text: string; author?: string }
  | { kind: "testimonials"; items: Testimonial[] }
  /** Sub-courses on one page (e.g. the 12-week and 6-week online courses). */
  | { kind: "variants"; heading: string; variants: { title: string; facts: Fact[]; items: string[] }[] }
  /** Silent-retreat batch finder (data lives in retreats.ts `batches`). */
  | { kind: "batches"; heading: string }
  | { kind: "video"; heading: string; youtubeId: string }
  /** IYO / IYS accreditation strip. */
  | { kind: "accreditation" }
  /** Cards linking to other pages. */
  | { kind: "links"; heading: string; links: { title: string; text: string; href: string; image?: Img }[] }
  /** Downloadable file (brochure, PDF). */
  | { kind: "download"; heading: string; text: string; href: string; label: string };

export type ProgramGroup = "retreat" | "kundalini-yttc" | "hatha-yttc" | "kriya" | "online";

/** A retreat, workshop, training or course page rendered by the shared template at /[slug]. */
export type ProgramPage = {
  slug: string;
  group: ProgramGroup;
  seo: { title: string; description: string };
  title: string;
  lede: string;
  hero: Img;
  facts: Fact[];
  sections: Section[];
  /** How the programme appears in lists and the home line-up. */
  card: { name: string; format: string; length: string; image: Img };
};

export type Batch = { start: string; end4: string; end7: string; end10: string }; // ISO dates

export type ArticleBlock = { h: string } | { p: string } | { ul: string[] } | { img: Img };

export type Article = {
  slug: string;
  seo: { title: string; description: string };
  title: string;
  date: string; // ISO
  image: Img; // card + hero
  excerpt: string;
  blocks: ArticleBlock[];
};

export type Siddha = {
  n: number;
  name: string;
  variants: string[];
  themes?: string[];
  essence: string;
  image: Img;
};

export type Teacher = {
  name: string;
  role: string;
  image: Img;
  bio: string[];
  approach: string[];
  quote?: string;
};

export type Faq = { q: string; a: string; topic: string };
