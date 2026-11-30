"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Layers, MapPin, Ruler } from "lucide-react";
import { type ServiceSlug } from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { SectionReveal } from "@/components/SectionReveal";

const RECENT_PROJECT_IDS = [
  "gal-01",
  "gal-19",
  "gal-18",
  "gal-26",
  "gal-24",
  "gal-02",
  "gal-17",
  "gal-11",
] as const;

const GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function RecentProjectsSection() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { projects } = getLocalizedSiteData(language);

  const recentProjects = RECENT_PROJECT_IDS.map((id) =>
    projects.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => item !== undefined);

  const handleRequestSimilar = (serviceSlug: ServiceSlug, city: string) => {
    window.dispatchEvent(
      new CustomEvent("sbr-prefill-service", { detail: serviceSlug })
    );
    window.dispatchEvent(new CustomEvent("sbr-prefill-city", { detail: city }));
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      id="recent-projects"
      className="mb-16 scroll-mt-28 border-b border-border-warm pb-16"
    >
      <SectionReveal
        direction="down"
        className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
            {language === "es"
              ? "Obras Recientes • CA LIC #1160042"
              : "Recent Completions • CA LIC #1160042"}
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {language === "es" ? "Nuestros Proyectos Recientes" : "Our Recent Projects"}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            {language === "es"
              ? "Construcciones nuevas, ADUs, cabañas de montaña, decks y remodelaciones reales entregadas en Fresno, Clovis, Oakhurst, Windsor y Dunlap."
              : "Recently completed custom builds, backyard ADUs, foothill cabins, decks, and architectural remodels delivered across Fresno, Clovis, Oakhurst, Windsor, and Dunlap."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleRequestSimilar("adus", "Fresno, CA")}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
        >
          <span>{ui.nav.cta}</span>
          <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
        </button>
      </SectionReveal>

      <motion.div
        variants={GRID_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {recentProjects.map((project) => (
          <motion.article
            key={project.id}
            variants={CARD_VARIANTS}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#18232E]/10 bg-cream/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
          >
            <div className="bg-surface p-2.5 pb-0">
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-[#18232E]/12 bg-[#FAF8F5] transition-colors duration-300 hover:border-[#B89B67]/60">
                <ManagedMediaImage
                  key={`recent-${project.image.localPath}-${project.image.url}`}
                  image={project.image}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 rounded-md bg-navy/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold shadow-sm">
                  {ui.categoryLabels[project.category]}
                </span>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-medium">
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 font-semibold text-ink shadow-sm">
                    <MapPin className="h-3 w-3 text-gold-hover" aria-hidden="true" />
                    {project.location}
                  </span>
                  <span className="rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-ink shadow-sm">
                    {project.year}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between bg-surface p-4">
              <div>
                <h3 className="font-heading text-lg font-bold leading-snug text-ink line-clamp-2">
                  {project.title}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-gold-hover">
                  <span className="inline-flex items-center gap-1">
                    <Ruler className="h-3 w-3" aria-hidden="true" />
                    {project.sqftOrScale}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {project.duration}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-3 sm:text-[13px]">
                  {project.scopeSummary}
                </p>
              </div>

              <div className="mt-4 border-t border-[#18232E]/10 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    handleRequestSimilar(project.serviceSlug, project.location)
                  }
                  className="inline-flex w-full items-center justify-between rounded-lg border border-gold/40 bg-cream/70 px-3.5 py-2 text-xs font-bold text-navy transition-all duration-200 hover:bg-gold hover:text-white"
                >
                  <span>
                    {language === "es"
                      ? "Solicitar Obra Similar"
                      : "Request Similar Build"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] px-6 py-5 shadow-2xs sm:flex-row">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B89B67]/35 bg-white text-navy shadow-2xs">
            <Layers className="h-5 w-5 text-gold-hover" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink sm:text-base">
              {language === "es"
                ? "Explora Nuestro Archivo Completo de Obras en California"
                : "Explore Our Complete California Portfolio Archive"}
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              {language === "es"
                ? "Vea todas las remodelaciones, cabañas, ADUs, baños y decks terminados con filtros por ciudad y servicio."
                : "Browse every completed remodel, ADU, mountain cabin, bath transformation, and deck filtered by city and service."}
            </p>
          </div>
        </div>

        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
        >
          <span>{ui.projects.seeMoreBtn}</span>
          <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
