"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { EstimateForm } from "@/components/EstimateForm";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { buildWhatsAppHref, SITE_INFO, type ServiceSlug } from "@/data/siteData";

interface ContactWorkspaceProps {
  directContactSlot?: ReactNode;
}

export function ContactWorkspace({ directContactSlot }: ContactWorkspaceProps) {
  const { language } = useLanguage();
  const { services } = getLocalizedSiteData(language);
  const [selectedService, setSelectedService] = useState<ServiceSlug>("adus");
  const [selectedCity, setSelectedCity] = useState<string>("Fresno, CA");
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [prefilledNotes, setPrefilledNotes] = useState("");
  const [formKey, setFormKey] = useState(0);
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPrefillService = (event: Event) => {
      const detail = (event as CustomEvent<ServiceSlug>).detail;
      if (detail) {
        setSelectedService(detail);
        setFormKey((prev) => prev + 1);
      }
    };
    const onPrefillCity = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        setSelectedCity(detail);
        setFormKey((prev) => prev + 1);
      }
    };
    window.addEventListener("sbr-prefill-service", onPrefillService);
    window.addEventListener("sbr-prefill-city", onPrefillCity);
    return () => {
      window.removeEventListener("sbr-prefill-service", onPrefillService);
      window.removeEventListener("sbr-prefill-city", onPrefillCity);
    };
  }, []);

  const handleApplyToForm = (
    serviceSlug: ServiceSlug,
    summaryText: string,
    rangeLabel: string
  ) => {
    setSelectedService(serviceSlug);
    setBudgetRange(rangeLabel);
    setPrefilledNotes(summaryText);
    setFormKey((prev) => prev + 1);
    formContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const activeServiceObj =
    services.find((s) => s.slug === selectedService) ?? services[0];

  const walkthroughWhatsappHref = buildWhatsAppHref(
    language === "es"
      ? `Hola Sequoia Builders & Remodeled Inc (LIC #1160042), me gustaría agendar una visita gratis en sitio para ${activeServiceObj.title} en ${selectedCity}.${prefilledNotes.trim() ? ` Referencia: ${prefilledNotes.trim()}` : ""}`
      : `Hello Sequoia Builders & Remodeled Inc (LIC #1160042), I would like to schedule a free on-site walkthrough for ${activeServiceObj.title} in ${selectedCity}.${prefilledNotes.trim() ? ` Scope note: ${prefilledNotes.trim()}` : ""}`
  );

  const walkthroughHighlights =
    language === "es"
      ? [
          "Evaluación estructural en sitio, medidas exactas y revisión de servicios/tablero eléctrico.",
          "Alcance por escrito partida por partida bajo CA LIC #1160042, sin cargos ocultos.",
          "Planificación clara de permisos Title 24 y calendario realista en Español o Inglés.",
        ]
      : [
          "On-site structural & site check covering measurements, setbacks, and utility capacity.",
          "Written line-item scope and milestone breakdown under CA LIC #1160042 with zero obligation.",
          "Clear California permit & Title 24 timeline coordination in English or Español.",
        ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6">
          <ProjectEstimator onApplyToForm={handleApplyToForm} />
        </div>

        <div
          ref={formContainerRef}
          id="estimate-form"
          className="flex scroll-mt-28 flex-col gap-6 lg:col-span-6"
        >
          <EstimateForm
            defaultService={selectedService}
            defaultCity={selectedCity}
            defaultBudgetRange={budgetRange}
            prefilledNotes={prefilledNotes}
            formKey={formKey}
            readUrlService={true}
          />

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] p-6 shadow-2xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {language === "es"
                    ? "Qué Incluye su Visita Gratis"
                    : "What Your Free Walkthrough Includes"}
                </span>
                <span className="rounded-full border border-[#18232E]/12 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                  CA {SITE_INFO.licenseBadge}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {walkthroughHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#18232E]/12 pt-4">
              <div className="text-xs text-ink-muted">
                <strong className="text-ink">{SITE_INFO.leaderName}</strong> •{" "}
                {language === "es"
                  ? "Vicepresidenta • Atención Bilingüe"
                  : `${SITE_INFO.leaderTitle} • English & Español`}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={walkthroughWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#18232E]/15 bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-2xs transition-colors hover:border-gold hover:text-gold-hover"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-gold-hover"
                    aria-hidden="true"
                  />
                  <span>
                    {language === "es" ? "Mensaje WhatsApp" : "Message WhatsApp"}
                  </span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {directContactSlot}
    </div>
  );
}
