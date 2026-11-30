"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Ruler,
  Clock,
} from "lucide-react";
import type { ProjectItem } from "@/data/siteData";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { useLanguage } from "@/context/LanguageContext";
import { getUiStrings } from "@/data/uiStrings";

interface LightboxModalProps {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  projects,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const [viewIndex, setViewIndex] = useState(0);
  const [openedPath, setOpenedPath] = useState<string | null>(null);

  const isOpen =
    activeIndex !== null &&
    projects[activeIndex] !== undefined &&
    (openedPath === null || openedPath === pathname);
  const currentProject =
    isOpen && activeIndex !== null ? projects[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setViewIndex(0);
        onNavigate((activeIndex - 1 + projects.length) % projects.length);
      } else if (e.key === "ArrowRight") {
        setViewIndex(0);
        onNavigate((activeIndex + 1) % projects.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, projects.length, onClose, onNavigate]);

  const handleClose = () => {
    setOpenedPath(null);
    onClose();
  };

  if (!isOpen || !currentProject || activeIndex === null) {
    return null;
  }

  const views =
    currentProject.galleryViews.length > 0
      ? currentProject.galleryViews
      : [currentProject.image];
  const safeViewIndex = viewIndex < views.length ? viewIndex : 0;
  const activeView = views[safeViewIndex];
  const categoryLabel =
    ui.categoryLabels[currentProject.category] ?? currentProject.category;

  const goPrevProject = () => {
    setViewIndex(0);
    onNavigate((activeIndex - 1 + projects.length) % projects.length);
  };
  const goNextProject = () => {
    setViewIndex(0);
    onNavigate((activeIndex + 1) % projects.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentProject.title}
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-navy-deep/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={handleClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-border-warm bg-surface shadow-2xl lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close project case study"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white/95 text-ink shadow-md transition-colors hover:bg-gold hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col bg-cream lg:col-span-7">
          <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-cream lg:min-h-[420px]">
            <ManagedMediaImage
              key={`${activeView.localPath}-${activeView.url}`}
              image={activeView}
              priority={true}
              className="h-full w-full object-contain object-center"
            />

            {projects.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrevProject}
                  aria-label="Previous project case study"
                  className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-gold hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNextProject}
                  aria-label="Next project case study"
                  className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-gold hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-3 rounded-md bg-navy/90 px-2.5 py-1 text-xs font-semibold text-white">
              {ui.projects.caseStudyLabel} {activeIndex + 1} / {projects.length}
            </div>
          </div>

          {views.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto border-t border-border-warm bg-surface px-4 py-3">
              <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                {ui.projects.viewsLabel} ({views.length}):
              </span>
              {views.map((view, idx) => (
                <button
                  key={`${view.localPath}-${idx}`}
                  type="button"
                  onClick={() => setViewIndex(idx)}
                  aria-label={`View angle ${idx + 1} for ${currentProject.title}`}
                  className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                    safeViewIndex === idx
                      ? "border-gold ring-2 ring-gold/30"
                      : "border-border-warm opacity-75 hover:opacity-100"
                  }`}
                >
                  <ManagedMediaImage
                    key={`thumb-${view.localPath}-${idx}`}
                    image={view}
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between overflow-y-auto p-6 lg:col-span-5 lg:p-7">
          <div>
            <span className="inline-block rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-hover">
              {categoryLabel}
            </span>
            <h3 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {currentProject.title}
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-lg border border-border-warm bg-cream/60 p-3 text-xs">
              <div className="flex items-center gap-1.5 text-ink">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                <span className="font-semibold">{currentProject.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-ink">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                <span>
                  {ui.projects.completedLabel} {currentProject.year}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-ink">
                <Ruler className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                <span>{currentProject.sqftOrScale}</span>
              </div>
              <div className="flex items-center gap-1.5 text-ink">
                <Clock className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                <span>{currentProject.duration}</span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {currentProject.scopeSummary}
            </p>

            <div className="mt-4 space-y-3 border-t border-border-warm pt-4 text-xs leading-relaxed">
              <div>
                <p className="font-bold uppercase tracking-wider text-ink">
                  {ui.projects.siteChallenge}
                </p>
                <p className="mt-1 text-ink-muted">{currentProject.challenge}</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-ink">
                  {ui.projects.solution}
                </p>
                <p className="mt-1 text-ink-muted">
                  {currentProject.craftsmanshipSolution}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-border-warm pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-ink">
                {ui.projects.scopeHighlights}
              </p>
              <ul className="mt-2 space-y-1.5">
                {currentProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2 text-xs font-medium text-ink"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-gold-hover"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-border-warm pt-5">
            <Link
              href={`/contact?service=${currentProject.serviceSlug}`}
              onClick={(event) => {
                handleClose();
                if (pathname === "/") {
                  event.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("sbr-prefill-service", {
                      detail: currentProject.serviceSlug,
                    })
                  );
                  window.dispatchEvent(
                    new CustomEvent("sbr-prefill-city", {
                      detail: currentProject.location,
                    })
                  );
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-gold-hover"
            >
              <span>{ui.projects.estimateModalBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/services/${currentProject.serviceSlug}`}
              onClick={(event) => {
                handleClose();
                if (pathname === "/") {
                  event.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("sbr-select-service", {
                      detail: currentProject.serviceSlug,
                    })
                  );
                  document.getElementById("services")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className="inline-flex w-full items-center justify-center rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
            >
              {ui.projects.exploreServiceBtn}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
