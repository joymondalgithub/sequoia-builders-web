"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/siteData";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = variant === "dark";

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center rounded-md px-3 py-1.5 font-heading text-sm font-extrabold tracking-tight ${
          isDark
            ? "bg-white text-navy ring-1 ring-gold/40"
            : "bg-cream text-navy border border-border-warm"
        }`}
      >
        {SITE_INFO.name}
      </span>
    );
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1 ${
        isDark
          ? "shadow-sm ring-1 ring-gold/40"
          : "border border-border-warm/80 shadow-2xs"
      } ${compact ? "h-10" : "h-12 sm:h-14"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SITE_INFO.logoUrl}
        alt={SITE_INFO.name}
        width={720}
        height={476}
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="h-full w-auto max-w-[140px] object-contain"
      />
    </div>
  );
}
