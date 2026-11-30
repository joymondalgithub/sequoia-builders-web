"use client";

import { ShieldCheck, Globe, ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_INFO } from "@/data/siteData";
import { BrandLogo } from "@/components/BrandLogo";

export function LanguageEntryModal() {
  const { showEntryModal, setLanguage } = useLanguage();

  if (!showEntryModal) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-navy/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-2xl">
        {/* Top Accent Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-6 py-3 text-xs text-white">
          <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            CA {SITE_INFO.licenseBadge}
          </span>
          <span className="text-on-dark-muted">
            Dunlap • Fresno • Clovis • Oakhurst • Windsor, CA
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-center">
            <BrandLogo variant="light" />
          </div>

          <div className="mt-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-hover">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              English &amp; Español
            </span>
            <h2
              id="lang-modal-title"
              className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl"
            >
              Choose Your Language
              <span className="block text-2xl text-gold-hover sm:text-3xl">
                Elige tu Idioma
              </span>
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Select your preferred language for {SITE_INFO.name}.{" "}
              <strong className="text-ink">
                Free Estimates / Estimados Gratis.
              </strong>
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className="group flex flex-col justify-between rounded-xl border-2 border-border-warm bg-cream/60 p-5 text-left transition-all hover:border-gold hover:bg-cream focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-hover">
                  English
                </span>
                <p className="mt-1 font-heading text-2xl font-bold text-ink">
                  Continue in English
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  ADUs, Cabins, Kitchen &amp; Bath Remodels, Decks &amp; New
                  Construction — Free On-Site Estimates.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-gold-hover">
                <span>Select English</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLanguage("es")}
              className="group flex flex-col justify-between rounded-xl border-2 border-border-warm bg-cream/60 p-5 text-left transition-all hover:border-gold hover:bg-cream focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-hover">
                  Español
                </span>
                <p className="mt-1 font-heading text-2xl font-bold text-ink">
                  Continuar en Español
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  ADUs, Cabañas, Remodelaciones de Cocina y Baño, Decks y
                  Construcción Nueva — Estimados Gratis.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-gold-hover">
                <span>Elegir Español</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-border-warm pt-4 text-xs text-ink-muted">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-gold-hover"
            >
              <Phone className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <span>•</span>
            <span>
              {SITE_INFO.leaderName} ({SITE_INFO.leaderTitle})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
