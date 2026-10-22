import { Button } from "@/components/ui/Button";
import { heroSlides } from "@/lib/photos";
import { HeroCarousel } from "./HeroCarousel";
import { HeroReel } from "./HeroReel";

/** Scroll spent on each change of photo while the hero is pinned. */
const STEP = "60svh";

/**
 * The tagline beside the shala photographs; it fits the first screen with the offer bar. On desktop the
 * hero pins while scrolling moves the photos up through the frame; on phones they swipe sideways.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-bg lg:motion-safe:h-[calc(100svh-var(--header-h)-var(--offer-h)+var(--reel))]"
      style={{ "--reel": `calc(${heroSlides.length - 1} * ${STEP})` } as React.CSSProperties}
    >
      <div
        data-hero-panel
        className="wrap grid gap-y-8 px-gutter pb-section pt-6 lg:h-[calc(100svh-var(--header-h)-var(--offer-h))] lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:py-10 lg:motion-safe:sticky lg:motion-safe:top-[var(--header-h)]"
      >
        <div className="flex flex-col gap-6 lg:col-span-6 lg:gap-8">
          <h1 id="hero-title" className="t-display max-w-[11ch]">
            Awaken the Divine Within
          </h1>
          <p className="t-lede measure">
            Kundalini and Kriya teacher training, silent retreats and the 48-day initiation in Ubud, Bali, taught in the 18
            Siddha lineage.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Begin your journey</Button>
            <Button href="https://www.youtube.com/channel/UCRlN8G_IIIlSLw7b1-O1Ihw" variant="surface">
              Watch on YouTube
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface lg:col-span-6 lg:aspect-auto lg:h-full lg:max-h-[46rem]">
          <div className="size-full lg:hidden">
            <HeroCarousel />
          </div>
          <div className="hidden size-full lg:block">
            <HeroReel />
          </div>
        </div>
      </div>
    </section>
  );
}
