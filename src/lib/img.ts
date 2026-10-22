import manifest from "@/content/image-manifest.json";

const sizes = manifest as unknown as Record<string, [number, number]>;

/** Intrinsic size of a file under /public/assets, from the generated manifest. */
export function dims(src: string): { width: number; height: number } {
  const hit = sizes[src];
  if (!hit) throw new Error(`Image not in manifest: ${src}`);
  return { width: hit[0], height: hit[1] };
}
