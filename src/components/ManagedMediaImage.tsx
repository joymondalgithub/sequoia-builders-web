"use client";

import { useState } from "react";
import type { ManagedImage } from "@/data/siteData";

interface ManagedMediaImageProps {
  image: ManagedImage;
  className?: string;
  priority?: boolean;
}

/**
 * Attempts the local image path in public/images/ first, then seamlessly falls
 * back to the verified architectural URL if the local asset is not present yet.
 */
export function ManagedMediaImage({
  image,
  className = "h-full w-full object-cover object-center",
  priority = false,
}: ManagedMediaImageProps) {
  const [src, setSrc] = useState(image.localPath);
  const effectiveClassName = image.objectPosition
    ? className.replace(/\bobject-center\b/g, image.objectPosition)
    : className;

  return (
    // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onError={() => {
        if (src !== image.url) {
          setSrc(image.url);
        }
      }}
      className={effectiveClassName}
    />
  );
}
