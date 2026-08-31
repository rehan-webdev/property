"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div>
      <div className="relative h-[280px] overflow-hidden rounded-3xl sm:h-[420px] lg:h-[520px]">
        <Image src={current} alt={title} fill className="object-cover" sizes="100vw" priority />
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
          {images.map((src, index) => (
            <button
              key={src + index}
              type="button"
              onClick={() => setActive(index)}
              className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl ${
                index === active ? "ring-2 ring-gold" : "opacity-80"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="112px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
