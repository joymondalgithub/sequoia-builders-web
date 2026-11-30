"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoveHorizontal, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import type { BeforeAfterItem } from "@/data/siteData";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { useLanguage } from "@/context/LanguageContext";
import { getUiStrings } from "@/data/uiStrings";

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
}

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleEstimateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("sbr-prefill-service", {
          detail: "decks",
        })
      );
      window.dispatchEvent(
        new CustomEvent("sbr-prefill-city", {
          detail: "Clovis, CA",
        })
      );
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[#18232E]/12 bg-surface p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5">
      <div className="mb-3.5 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-hover">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {item.location} • {item.category}
          </span>
          <h3 className="mt-0.5 font-heading text-xl font-bold text-ink sm:text-2xl">
            {item.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-border-warm bg-cream px-2.5 py-1 text-ink">
            {item.beforeLabel}: {position}%
          </span>
          <span className="rounded-full bg-navy px-2.5 py-1 text-white">
            {item.afterLabel}: {100 - position}%
          </span>
        </div>
      </div>

      {/* Compact aspect-[16/10] container with controlled height so slider and controls fit comfortably */}
      <div className="group/slider relative mx-auto aspect-[16/10] max-h-[360px] w-full select-none overflow-hidden rounded-xl border border-[#18232E]/12 bg-cream focus-within:ring-2 focus-within:ring-gold/60 sm:max-h-[410px]">
        <ManagedMediaImage
          key={`${item.afterImage.localPath}-${item.afterImage.url}`}
          image={item.afterImage}
          className="h-full w-full object-cover object-center"
        />

        <div
          className={`absolute inset-0 overflow-hidden ${
            isDragging ? "" : "transition-[clip-path] duration-300 ease-out"
          }`}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ManagedMediaImage
            key={`${item.beforeImage.localPath}-${item.beforeImage.url}`}
            image={item.beforeImage}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div
          className={`pointer-events-none absolute left-3.5 top-3.5 z-10 rounded-md border border-border-warm bg-white/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-ink shadow-sm backdrop-blur-xs transition-opacity duration-200 ${
            position <= 8 ? "opacity-0" : "opacity-100"
          }`}
        >
          {item.beforeLabel}
        </div>
        <div
          className={`pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-md bg-navy/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-gold shadow-sm backdrop-blur-xs transition-opacity duration-200 ${
            position >= 92 ? "opacity-0" : "opacity-100"
          }`}
        >
          {item.afterLabel}
        </div>

        <div
          className={`pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-gold shadow-[0_0_16px_rgba(24,35,46,0.5)] ${
            isDragging ? "" : "transition-[left] duration-300 ease-out"
          }`}
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy text-gold shadow-xl transition-transform duration-200 group-hover/slider:scale-105">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label="Compare before and after remodel transformation"
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          onBlur={() => setIsDragging(false)}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3.5 flex flex-col gap-3 border-t border-[#18232E]/10 pt-3.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {item.scopeHighlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-1.5 rounded-lg border border-border-warm bg-cream/70 px-3 py-2 text-[11px] font-medium text-ink"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-gold-hover"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm">
            {item.summary}
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(100);
              }}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all ${
                position >= 90
                  ? "border-gold bg-cream text-ink shadow-2xs"
                  : "border-border-warm bg-cream/60 text-ink-muted hover:border-gold hover:text-ink"
              }`}
            >
              {ui.beforeAfter.showBefore}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(50);
              }}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all ${
                position > 10 && position < 90
                  ? "border-gold bg-cream text-ink shadow-2xs"
                  : "border-border-warm bg-cream/60 text-ink-muted hover:border-gold hover:text-ink"
              }`}
            >
              {ui.beforeAfter.halfHalf}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(0);
              }}
              className="rounded-md bg-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              {ui.beforeAfter.showAfter}
            </button>
            <Link
              href="/contact?service=decks"
              onClick={handleEstimateClick}
              className="inline-flex items-center gap-1 rounded-md bg-gold px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gold-hover"
            >
              <span>{ui.beforeAfter.estimateSimilar}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
