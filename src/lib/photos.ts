import type { Img } from "@/content/types";

/**
 * The school's own photographs (no generated images), for sections that need a picture the content
 * doesn't supply. `wide` ones are sharp enough to run full width; the rest are for half width or less.
 */
export const realPhotos: (Img & { wide?: boolean })[] = [
  { src: "/assets/images/Slider1.webp", alt: "Students meditating in the open-air shala", focus: "45% 50%", wide: true },
  { src: "/assets/images/Slider2.webp", alt: "Morning practice in the bamboo shala", focus: "50% 55%", wide: true },
  { src: "/assets/images/Slider3.webp", alt: "A teacher guiding students through a standing posture", wide: true },
  { src: "/assets/images/home2/Home1.webp", alt: "Practitioners in prayer pose in the morning sun", focus: "60% 35%", wide: true },
  { src: "/assets/images/home2/Home2.webp", alt: "A teacher at the sacred fire during a ritual" },
  { src: "/assets/images/home2/Home3.webp", alt: "A teacher blessing students during a ceremony", focus: "50% 30%" },
  { src: "/assets/images/home2/f1.webp", alt: "Students in marigold garlands around a sacred fire" },
  { src: "/assets/images/home2/about2.webp", alt: "A student with hands in prayer during practice", focus: "50% 30%" },
  { src: "/assets/images/home2/kr.webp", alt: "Two students meditating in a bamboo pavilion" },
  { src: "/assets/images/home2/workshop.webp", alt: "Retreat participants sitting together between sessions" },
  { src: "/assets/images/home2/contactus.webp", alt: "A teacher giving a blessing to a student", focus: "50% 35%" },
];

/** The photographs the home hero moves through. */
export const heroSlides: Img[] = realPhotos.filter((p) => p.wide);

const hash = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Picks `count` photographs, never one whose src is in `exclude`, starting at a point set by `seed`
 * so neighbouring pages differ. Returns fewer if the pool runs out.
 */
export function pickPhotos(seed: string, count: number, exclude: Iterable<string> = [], opts: { wide?: boolean } = {}): Img[] {
  const skip = new Set(exclude);
  const options = realPhotos.filter((p) => !skip.has(p.src) && (!opts.wide || p.wide));
  if (!options.length) return [];
  const start = hash(seed) % options.length;
  return Array.from({ length: Math.min(count, options.length) }, (_, i) => {
    const { src, alt, focus } = options[(start + i) % options.length];
    return { src, alt, focus };
  });
}
