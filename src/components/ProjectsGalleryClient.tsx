"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Expand,
  ArrowUpRight,
  Ruler,
  Clock,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import type {
  ProjectCategory,
  ProjectItem,
  ServiceLocation,
  ServiceSlug,
} from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { LightboxModal } from "@/components/LightboxModal";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";

const CATEGORY_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "ADUs",
  "Cabins",
  "Kitchen & Bath Remodels",
  "Decks",
  "New Construction",
];

const LOCATION_FILTERS: Array<"All Locations" | ServiceLocation> = [
  "All Locations",
  "Fresno, CA",
  "Clovis, CA",
  "Oakhurst, CA",
  "Windsor, CA",
  "Dunlap, CA",
];

const PROJECT_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const PROJECT_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface ProjectsGalleryClientProps {
  initialProjects?: ProjectItem[];
  showFilters?: boolean;
  defaultShowAllArchive?: boolean;
}

export function ProjectsGalleryClient({
  initialProjects,
  showFilters = true,
  defaultShowAllArchive = true,
}: ProjectsGalleryClientProps = {}) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { projects: localizedProjects, archiveProjects: localizedArchive } =
    getLocalizedSiteData(language);
  const projects = initialProjects ?? localizedProjects;
  const archivePool = useMemo(
    () => (initialProjects ? [] : localizedArchive),
    [initialProjects, localizedArchive]
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedLocation, setSelectedLocation] = useState<
    "All Locations" | ServiceLocation
  >("All Locations");
  const [showAllArchive, setShowAllArchive] = useState(defaultShowAllArchive);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredFeatured = useMemo(() => {
    return projects.filter((project) => {
      const catMatch =
        selectedCategory === "All" || project.category === selectedCategory;
      const locMatch =
        selectedLocation === "All Locations" ||
        project.location === selectedLocation;
      return catMatch && locMatch;
    });
  }, [projects, selectedCategory, selectedLocation]);

  const filteredArchive = useMemo(() => {
    return archivePool.filter((project) => {
      const catMatch =
        selectedCategory === "All" || project.category === selectedCategory;
      const locMatch =
        selectedLocation === "All Locations" ||
        project.location === selectedLocation;
      return catMatch && locMatch;
    });
  }, [archivePool, selectedCategory, selectedLocation]);

  const autoExpandedForFilter =
    !showAllArchive &&
    filteredFeatured.length === 0 &&
    filteredArchive.length > 0;

  const filteredProjects = useMemo(() => {
    if (showAllArchive || autoExpandedForFilter) {
      return [...filteredArchive, ...filteredFeatured];
    }
    return filteredFeatured;
  }, [filteredFeatured, filteredArchive, showAllArchive, autoExpandedForFilter]);

  const relatedProjects = useMemo(() => {
    if (filteredProjects.length > 0) return [];
    const allItems = [...projects, ...archivePool];
    const byCategory =
      selectedCategory === "All"
        ? []
        : allItems.filter((p) => p.category === selectedCategory);
    const byLocation =
      selectedLocation === "All Locations"
        ? []
        : allItems.filter((p) => p.location === selectedLocation);
    const merged = Array.from(
      new Map(
        [...byCategory, ...byLocation, ...allItems].map((p) => [p.id, p])
      ).values()
    );
    return merged.slice(0, 3);
  }, [
    filteredProjects.length,
    projects,
    archivePool,
    selectedCategory,
    selectedLocation,
  ]);

  const displayedProjects =
    filteredProjects.length > 0 ? filteredProjects : relatedProjects;

  const resetAllFilters = () => {
    setSelectedCategory("All");
    setSelectedLocation("All Locations");
    setLightboxIndex(null);
  };

  const handleEstimateSimilar = (
    event: React.MouseEvent<HTMLAnchorElement>,
    serviceSlug: ServiceSlug,
    location: string
  ) => {
    if (pathname === "/") {
      event.preventDefault();
      window.dispatchEvent(
        new CustomEvent("sbr-prefill-service", { detail: serviceSlug })
      );
      window.dispatchEvent(
        new CustomEvent("sbr-prefill-city", { detail: location })
      );
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div>
      {showFilters && (
        <>
          {/* Filter Controls */}
          <div className="rounded-2xl border border-border-warm bg-cream/60 p-5 shadow-2xs sm:p-6">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              {ui.projects.filterByService}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    selectedCategory === cat
                      ? "bg-navy text-white shadow-sm"
                      : "border border-border-warm bg-surface text-ink-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {ui.categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border-warm pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              {ui.projects.filterByLocation}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {LOCATION_FILTERS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setSelectedLocation(loc);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    selectedLocation === loc
                      ? "bg-gold text-white shadow-2xs"
                      : "border border-border-warm bg-surface text-ink-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {loc !== "All Locations" && (
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {loc === "All Locations" ? ui.projects.allLocationsLabel : loc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-ink-muted sm:text-sm">
        <span>
          {ui.projects.showing}{" "}
          <strong className="text-ink">{filteredProjects.length}</strong>{" "}
          {filteredProjects.length === 1
            ? ui.projects.completedProject
            : ui.projects.completedProjects}
        </span>
            {(selectedCategory !== "All" ||
              selectedLocation !== "All Locations") && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-gold-hover transition-colors hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.projects.resetFilters}</span>
              </button>
            )}
          </div>
        </>
      )}

      {/* Empty Match Message + Matching / Related Builds Fallback */}
      {filteredProjects.length === 0 && (
        <div className="mt-6 rounded-2xl border border-border-warm bg-cream/60 p-7 text-center sm:p-9">
          <p className="font-heading text-2xl font-bold text-ink">
            {ui.projects.noMatchTitle}
          </p>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-ink-muted">
            {ui.projects.noMatchBody}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-navy-deep"
          >
            <RotateCcw className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{ui.projects.resetFilters}</span>
          </button>

          <div className="mt-7 border-t border-border-warm pt-5 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {language === "es"
                ? "Proyectos Relacionados en California"
                : "Matching & Related California Builds"}
            </p>
          </div>
        </div>
      )}

      {/* Uniform Staggered Project Cards Grid */}
      <motion.div
        key={`${selectedCategory}-${selectedLocation}-${showAllArchive ? "expanded" : "featured"}`}
        variants={PROJECT_GRID_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {displayedProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            variants={PROJECT_CARD_VARIANTS}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
          >
            <div className="p-3 pb-0">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-[#18232E]/12 bg-[#FAF8F5] text-left transition-colors duration-300 hover:border-[#B89B67]/60 focus:outline-none"
                aria-label={`Open case study for ${project.title}`}
              >
                <motion.div
                  initial={{ scale: 1.04 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  <ManagedMediaImage
                    key={`${project.image.localPath}-${project.image.url}`}
                    image={project.image}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
                <span className="absolute left-3 top-3 rounded-md bg-navy/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold shadow-sm">
                  {ui.categoryLabels[project.category]}
                </span>
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-navy shadow-sm transition-transform duration-200 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 font-semibold text-ink shadow-sm">
                    <MapPin className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                    {project.location}
                  </span>
                  <span className="rounded-md bg-white/95 px-2 py-1 text-[11px] font-semibold text-ink shadow-sm">
                    {project.year}
                  </span>
                </div>
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-heading text-xl font-bold leading-snug text-ink line-clamp-2">
                  {project.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-gold-hover">
                  <span className="inline-flex items-center gap-1">
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.sqftOrScale}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.duration}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3">
                  {project.scopeSummary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.highlights.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border-warm bg-cream px-2 py-0.5 text-[11px] font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="text-navy transition-colors hover:text-gold-hover"
                >
                  {ui.projects.viewCaseStudy}
                </button>
                <Link
                  href={`/contact?service=${project.serviceSlug}`}
                  onClick={(e) =>
                    handleEstimateSimilar(e, project.serviceSlug, project.location)
                  }
                  className="inline-flex items-center gap-1 text-gold-hover transition-colors hover:text-ink"
                >
                  <span>{ui.projects.estimateSimilar}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Expandable "See More Projects" Full Client Archive Toggle */}
      {filteredArchive.length > 0 && !autoExpandedForFilter && (
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] px-6 py-5 shadow-2xs sm:flex-row">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B89B67]/35 bg-white text-navy shadow-2xs">
              <Layers className="h-5 w-5 text-gold-hover" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">
                {showAllArchive
                  ? language === "es"
                    ? `Mostrando los ${filteredProjects.length} proyectos del archivo completo`
                    : `Showing all ${filteredProjects.length} California builds in archive`
                  : language === "es"
                    ? `${filteredArchive.length} obras y remodelaciones adicionales disponibles`
                    : `${filteredArchive.length} additional completed client photos ready to view`}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {language === "es"
                  ? "Incluye ADUs, cabañas A-frame, baños tipo spa, decks estructurales y ampliaciones en Fresno, Clovis, Oakhurst, Windsor y Dunlap."
                  : "Includes verified client ADUs, Sierra A-frame cabins, spa baths, structural framing, and outdoor decks across Fresno, Clovis, Oakhurst, Windsor & Dunlap."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setLightboxIndex(null);
              setShowAllArchive((prev) => !prev);
            }}
            aria-expanded={showAllArchive}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-navy bg-navy px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep sm:text-sm"
          >
            <span>
              {showAllArchive
                ? ui.projects.seeLessBtn
                : `${ui.projects.seeMoreBtn} (+${filteredArchive.length})`}
            </span>
            {showAllArchive ? (
              <ChevronUp className="h-4 w-4 text-gold" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
            )}
          </button>
        </div>
      )}

      <LightboxModal
        projects={displayedProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
