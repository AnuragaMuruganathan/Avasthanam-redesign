import { Photo } from "@/components/ui/Photo";
import { pickPhotos } from "@/lib/photos";

/** Three of the school's own photographs edge to edge, chosen by page so neighbouring pages differ. */
export function PhotoBand({ seed, exclude = [] }: { seed: string; exclude?: string[] }) {
  const picks = pickPhotos(seed, 3, exclude);
  if (picks.length < 3) return null;
  return (
    <section aria-label="Life at Avasthanam" className="grid grid-cols-2 md:grid-cols-3">
      {picks.map((img, i) => (
        <div key={img.src} className={`relative aspect-[4/5] overflow-hidden ${i === 2 ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-[4/5]" : ""}`}>
          <Photo img={img} fill sizes={i === 2 ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} />
        </div>
      ))}
    </section>
  );
}
