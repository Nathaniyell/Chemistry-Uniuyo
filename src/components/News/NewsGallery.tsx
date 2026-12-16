"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import clsx from "clsx";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

/**
 * Replaces the autoplaying Swiper: no auto-advance (people read captions/faces),
 * keyboard + thumbnail navigation, and only the visible image is loaded eagerly.
 */
export default function NewsGallery({ photos, title }: { photos: StaticImageData[]; title: string }) {
  const [index, setIndex] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);
  const count = photos.length;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    // Moves the strip only: scrollIntoView would also scroll the page, hiding the story's title on load.
    const strip = thumbs.current;
    const thumb = strip?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (!strip || !thumb) return;
    const left = strip.scrollLeft + thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    strip.scrollTo({ left: left - (strip.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  if (count === 0) return null;

  return (
    <figure
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
      aria-roledescription="carousel"
      aria-label={`Photos: ${title}`}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); // Otherwise the browser scrolls the strip as well.
        go(e.key === "ArrowLeft" ? index - 1 : index + 1);
      }}
    >
      <div className="group relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
        {/* Ambient backdrop: the current photo's tiny blur placeholder, stretched and softened,
            so portrait / odd-sized photos sit on their own colours instead of black bars. */}
        {photos.map((photo, i) =>
          photo.blurDataURL ? (
            <div
              key={`bg-${i}`}
              aria-hidden
              className={clsx(
                "absolute inset-0 scale-125 bg-cover bg-center blur-2xl saturate-150 transition-opacity duration-500",
                i === index ? "opacity-100" : "opacity-0"
              )}
              style={{ backgroundImage: `url(${photo.blurDataURL})` }}
            />
          ) : null
        )}
        <div className="absolute inset-0 bg-white/20" aria-hidden />
        {photos.map((photo, i) => {
          // Only mount the current photo and its neighbours, so a 20-photo story doesn't download everything.
          const distance = Math.abs(i - index);
          if (distance > 1 && distance !== count - 1) return null;
          return (
          <Image
            key={i}
            src={photo}
            alt={`${title}, photo ${i + 1} of ${count}`}
            fill
            priority={i === 0}
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 900px"
            className={clsx(
              "object-contain drop-shadow-xl transition-opacity duration-300",
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            )}
            aria-hidden={i !== index}
          />
          );
        })}

        {count > 1 && (
          <>
            {(["prev", "next"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(index + (dir === "prev" ? -1 : 1))}
                aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
                className={clsx(
                  "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-blue-950 shadow-lg transition hover:bg-white focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100",
                  dir === "prev" ? "left-3" : "right-3"
                )}
              >
                {dir === "prev" ? <HiChevronLeft className="size-5" /> : <HiChevronRight className="size-5" />}
              </button>
            ))}
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium tabular-nums text-white">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div ref={thumbs} className="flex gap-2 overflow-x-auto border-t border-slate-200 bg-white p-3 [scrollbar-width:thin]">
          {photos.map((photo, i) => (
            <button
              key={i}
              type="button"
              data-index={i}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={clsx(
                "relative h-14 w-20 shrink-0 overflow-hidden rounded-md ring-2 transition sm:h-16 sm:w-24",
                i === index ? "opacity-100 ring-secondary" : "opacity-60 ring-transparent hover:opacity-100"
              )}
            >
              <Image src={photo} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
