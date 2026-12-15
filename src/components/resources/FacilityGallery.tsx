"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import clsx from "clsx";

type Props = { photos: StaticImageData[]; name: string; priority?: boolean };

/** One large photo with thumbnails. Nothing moves until the visitor picks a photo. */
export default function FacilityGallery({ photos, name, priority }: Props) {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
        <Image
          key={index}
          src={photos[index]}
          alt={photos.length > 1 ? `${name}, photo ${index + 1} of ${photos.length}` : name}
          fill
          priority={priority}
          placeholder="blur"
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      {photos.length > 1 && (
        <ul className="mt-2 flex gap-2 overflow-x-auto p-1 [scrollbar-width:thin]" aria-label={`Photos of ${name}`}>
          {photos.map((photo, i) => (
            <li key={photo.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${name}`}
                aria-pressed={i === index}
                className={clsx(
                  "relative block h-12 w-16 overflow-hidden rounded-md ring-2 transition focus-visible:outline-none focus-visible:ring-primary",
                  i === index ? "ring-secondary" : "opacity-70 ring-transparent hover:opacity-100"
                )}
              >
                <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
