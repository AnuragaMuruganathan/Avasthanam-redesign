import Image from "next/image";
import type { Img } from "@/content/types";
import { dims } from "@/lib/img";

type Props = {
  img: Img;
  sizes: string;
  className?: string;
  /** Fill the positioned parent (object-cover). Otherwise render at intrinsic ratio. */
  fill?: boolean;
  /** First-screen image: load eagerly with high priority. */
  eager?: boolean;
  quality?: 70 | 82;
};

export function Photo({ img, sizes, className, fill, eager, quality = 70 }: Props) {
  const common = {
    src: img.src,
    sizes,
    quality,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
    style: { objectPosition: img.focus ?? "50% 50%" },
  };
  if (fill) return <Image {...common} alt={img.alt} fill className={`object-cover ${className ?? ""}`} />;
  return <Image {...common} alt={img.alt} {...dims(img.src)} className={className} />;
}
