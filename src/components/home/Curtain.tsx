import { Photo } from "@/components/ui/Photo";
import { VideoPoster } from "@/components/ui/VideoPoster";
import type { Img } from "@/content/types";

// The caption describes the scene, so the photograph itself is decorative.
const still: Img = { src: "/assets/images/Slider3.webp", alt: "", focus: "50% 40%" };

/** One full-bleed photograph of a class, then the film. */
export function Curtain() {
  return (
    <section aria-label="The shala" className="bg-night">
      <figure className="relative h-[64svh] overflow-hidden md:h-[78svh]">
        <Photo img={still} fill sizes="100vw" quality={82} />
        <div className="scrim-b absolute inset-x-0 bottom-0 h-40" />
        <figcaption className="wrap absolute inset-x-0 bottom-0 px-gutter pb-6 t-body font-medium text-white md:pb-10">
          A teacher guiding a standing posture in the shala, Ubud
        </figcaption>
      </figure>
      <VideoPoster
        youtubeId="z1mpSrE2M2Y"
        title="Avasthanam yoga and retreats in Bali"
        poster={{ src: "/assets/images/home2/Home1.webp", alt: "", focus: "60% 35%" }}
        className="aspect-video max-h-[86svh] w-full"
      />
    </section>
  );
}
