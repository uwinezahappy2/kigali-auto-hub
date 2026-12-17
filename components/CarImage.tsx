"use client";

import { useState } from "react";
import { Car as CarIcon } from "lucide-react";
import type { Car } from "@/types/car";

export const PHOTO_LABELS = ["Front view", "Interior", "Rear view", "Side profile"];

interface Props {
  car: Car;
  index?: number;
  className?: string;
  showLabel?: boolean;
}

/**
 * Renders car.images[index] with object-cover. Uses a plain <img> so any image host works
 * without extra config. If there is no URL, or it fails to load, a neutral placeholder shows.
 */
export default function CarImage({ car, index = 0, className = "", showLabel = true }: Props) {
  const src = car.images[index];
  const [failed, setFailed] = useState(false);
  const alt = `${car.year} ${car.make} ${car.model}`;

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full bg-slate-200 object-cover ${className}`}
      />
    );
  }

  const h = car.placeholderHue;
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${h} 45% 18%) 0%, hsl(${h} 30% 34%) 100%)` }}
    >
      <CarIcon className="h-1/3 w-1/3 max-h-24 max-w-24 text-white/80" strokeWidth={1.25} aria-hidden />
      {showLabel && (
        <span className="absolute bottom-2 left-3 text-xs font-medium text-white/80">
          {PHOTO_LABELS[index] ?? "Photo"}
        </span>
      )}
    </div>
  );
}
