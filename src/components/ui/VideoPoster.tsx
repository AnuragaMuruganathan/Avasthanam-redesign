"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Img } from "@/content/types";

/** A poster that swaps itself for the YouTube player only when asked: no third-party weight until then. */
export function VideoPoster({
  youtubeId,
  title,
  poster,
  className = "",
  sizes = "100vw",
}: {
  youtubeId: string;
  title: string;
  poster?: Img;
  className?: string;
  sizes?: string;
}) {
  const [play, setPlay] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The poster button disappears on play; hand focus to the player so keyboard users aren't dropped to <body>.
  useEffect(() => {
    if (play) frame.current?.focus();
  }, [play]);
  return (
    <div className={`relative overflow-hidden bg-night ${className}`}>
      {play ? (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full text-left"
        >
          {poster ? (
            <Photo img={poster} fill sizes={sizes} className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt=""
              className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
              loading="lazy"
              onError={(e) => {
                // Not every video has a max-resolution thumbnail; hq always exists.
                const img = e.currentTarget;
                if (!img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
              }}
            />
          )}
          <span className="scrim-b absolute inset-0" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-bg text-ink transition-transform duration-300 ease-out group-hover:scale-110 md:size-24">
              <Play aria-hidden className="ml-1 size-7 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
