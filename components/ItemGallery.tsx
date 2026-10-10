"use client";
import { useState } from "react";
import Image from "next/image";

// Main photo plus the thumbnail strip (frozen). The photo answers the cursor: hover magnifies at the
// pointer, so the depth element responds to the cursor. Touch and reduced motion get a still photo.
export function ItemGallery({ images, alt, focus }: { images: string[]; alt: string; focus?: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const src = images[active];
  return (
    <div className="space-y-3">
      <div
        className="relative aspect-[4/5] overflow-clip rounded-bb-lg border border-line bg-surface-tint shadow-bb-lg sm:aspect-square"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onPointerLeave={() => setZoom(null)}
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover transition-transform duration-500 ease-bb"
          style={{
            objectPosition: focus ?? "50% 50%",
            transform: zoom ? "scale(1.6)" : "scale(1)",
            transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%",
          }}
        />
      </div>
      <div className="flex gap-3" role="group" aria-label="Photos">
        {images.map((im, n) => (
          <button
            key={im}
            type="button"
            onClick={() => setActive(n)}
            aria-label={`Photo ${n + 1} of ${images.length}`}
            aria-pressed={n === active}
            className={`relative size-20 overflow-clip rounded-bb-sm border-2 bg-surface-tint transition-colors ${
              n === active ? "border-ink" : "border-transparent hover:border-line-strong"
            }`}
          >
            <Image src={im} alt="" fill sizes="80px" className="object-cover" style={{ objectPosition: focus ?? "50% 50%" }} />
          </button>
        ))}
      </div>
    </div>
  );
}
