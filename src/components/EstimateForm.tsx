"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Send,
  Globe,
  ArrowRight,
  ArrowLeft,
  MapPin,
} from "lucide-react";
import {
  buildWhatsAppHref,
  LEGACY_SERVICE_SLUG_MAP,
  SERVICES,
  SITE_INFO,
  type ServiceSlug,
} from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";

interface EstimateFormProps {
  defaultService?: ServiceSlug;
  defaultCity?: string;
  defaultBudgetRange?: string;
  prefilledNotes?: string;
  readUrlService?: boolean;
  formKey?: number;
  heading?: string;
  subheading?: string;
  darkSurface?: boolean;
}

interface DeliveryOutcome {
  deliveredViaServer: boolean;
  mailtoHref: string;
  whatsappHref: string;
}

const VALID_SLUGS = new Set<ServiceSlug>(SERVICES.map((s) => s.slug));

function resolveServiceSlug(rawParam: string | null): ServiceSlug | undefined {
  if (!rawParam) return undefined;
  if (VALID_SLUGS.has(rawParam as ServiceSlug)) {
    return rawParam as ServiceSlug;
  }
  return LEGACY_SERVICE_SLUG_MAP[rawParam];
}

function EstimateFormWithUrlParams(props: EstimateFormProps) {
  const searchParams = useSearchParams();
  const urlService = resolveServiceSlug(searchParams.get("service"));

  const effectiveService =
    props.formKey && props.formKey > 0
      ? (props.defaultService ?? "adus")
      : (urlService ?? props.defaultService ?? "adus");

  return (
    <EstimateFormBase
      {...props}
      key={`${props.formKey ?? 0}-${urlService ?? "none"}`}
      defaultService={effectiveService}
    />
  );
}

export function EstimateForm(props: EstimateFormProps) {
  if (props.readUrlService) {
    return (
      <Suspense fallback={<EstimateFormBase {...props} />}>
        <EstimateFormWithUrlParams {...props} />
      </Suspense>
    );
  }

  return <EstimateFormBase {...props} key={props.formKey ?? 0} />;
}

function EstimateFormBase({
  defaultService = "adus",
  defaultCity = "Fresno, CA",
  defaultBudgetRange = "",
  prefilledNotes = "",
  heading,
  subheading,
  darkSurface = false,
}: EstimateFormProps) {
  const { language: siteLanguage } = useLanguage();
  const ui = getUiStrings(siteLanguage);
  const { services } = getLocalizedSiteData(siteLanguage);

  const cityOptions = [
    "Fresno, CA",
    "Clovis, CA",
    "Oakhurst, CA",
    "Windsor, CA",
    "Dunlap, CA",
    ui.form.otherCa,
  ];

  const budgetPresets =
    siteLanguage === "es"
      ? [
          "$25,000 – $75,000",
          "$75,000 – $175,000",
          "$175,000 – $350,000",
          "$350,000+",
        ]
      : [
          "$25,000 – $75,000",
          "$75,000 – $175,000",
          "$175,000 – $350,000",
          "$350,000+",
        ];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] =
    useState<ServiceSlug>(defaultService);
  const [city, setCity] = useState<string>(defaultCity);
  const [budgetRange, setBudgetRange] = useState<string>(defaultBudgetRange);
  const [timelineIdx, setTimelineIdx] = useState<number>(1);
  const [consultLang, setConsultLang] = useState<"English" | "Español">(
    siteLanguage === "es" ? "Español" : "English"
  );
  const [notes, setNotes] = useState(prefilledNotes);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [botField, setBotField] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryOutcome, setDeliveryOutcome] =
    useState<DeliveryOutcome | null>(null);

  const activeServiceObj =
    services.find((s) => s.slug === selectedService) ?? services[0];
  const timelineLabel = ui.form.timelines[timelineIdx] ?? ui.form.timelines[1];
  const resolvedBudgetRange =
    budgetRange.trim() || activeServiceObj.priceRangeHint;

  const fallbackWhatsappHref = buildWhatsAppHref(
    siteLanguage === "es"
      ? [
          `Hola ${SITE_INFO.name} (${SITE_INFO.licenseBadge}), solicito un estimado gratis:`,
          fullName.trim() ? `• Nombre: ${fullName.trim()}` : null,
          phone.trim() ? `• Teléfono: ${phone.trim()}` : null,
          email.trim() ? `• Correo: ${email.trim()}` : null,
          `• Ciudad: ${city}`,
          `• Servicio: ${activeServiceObj.title}`,
          `• Presupuesto / Alcance: ${resolvedBudgetRange}`,
          `• Plazo: ${timelineLabel}`,
          `• Idioma: ${consultLang}`,
          notes.trim() ? `• Detalles: ${notes.trim()}` : null,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello ${SITE_INFO.name} (${SITE_INFO.licenseBadge}), I would like a free estimate:`,
          fullName.trim() ? `• Name: ${fullName.trim()}` : null,
          phone.trim() ? `• Phone: ${phone.trim()}` : null,
          email.trim() ? `• Email: ${email.trim()}` : null,
          `• City: ${city}`,
          `• Service Line: ${activeServiceObj.title}`,
          `• Scope / Budget: ${resolvedBudgetRange}`,
          `• Timeline: ${timelineLabel}`,
          `• Language: ${consultLang}`,
          notes.trim() ? `• Notes: ${notes.trim()}` : null,
        ]
          .filter(Boolean)
          .join("\n")
  );

  const fallbackSubject = `Free Estimate Request: ${activeServiceObj.title} in ${city}${
    fullName.trim() ? ` — ${fullName.trim()}` : ""
  } (${SITE_INFO.licenseBadge})`;
  const fallbackMailtoHref = `mailto:${SITE_INFO.primaryEmail}?subject=${encodeURIComponent(
    fallbackSubject
  )}&body=${encodeURIComponent(
    [
      `${SITE_INFO.name} (${SITE_INFO.caLicenseFull})`,
      `Name: ${fullName.trim() || "—"}`,
      `Phone: ${phone.trim() || "—"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `City: ${city}`,
      `Service: ${activeServiceObj.title}`,
      `Scope / Budget: ${resolvedBudgetRange}`,
      `Timeline: ${timelineLabel}`,
      `Preferred Consultation Language: ${consultLang}`,
      notes.trim() ? `Notes:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev === 1 ? 2 : 3));
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      setErrorMessage(ui.form.errorRequired);
      return;
    }
    if (botField) {
      setSubmitted(true);
      return;
    }

    setErrorMessage("");
    setSubmitting(true);

    let outcome: DeliveryOutcome = {
      deliveredViaServer: false,
      mailtoHref: fallbackMailtoHref,
      whatsappHref: fallbackWhatsappHref,
    };

    try {
      const apiRes = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city,
          serviceTitle: activeServiceObj.title,
          serviceSlug: activeServiceObj.slug,
          timeline: timelineLabel,
          budgetRange: resolvedBudgetRange,
          consultLang,
          language: siteLanguage,
          notes: notes.trim(),
        }),
      });
      if (apiRes.ok) {
        const data = (await apiRes.json()) as {
          deliveredViaServer?: boolean;
          mailtoHref?: string;
          whatsappHref?: string;
        };
        outcome = {
          deliveredViaServer: Boolean(data.deliveredViaServer),
          mailtoHref: data.mailtoHref || fallbackMailtoHref,
          whatsappHref: data.whatsappHref || fallbackWhatsappHref,
        };
      }
    } catch {
      // Fall back cleanly to client-triggered Mailto + WhatsApp
    }

    // Best-effort background Netlify Forms capture when hosted on Netlify
    try {
      const netlifyPayload = new URLSearchParams({
        "form-name": "estimate-request",
        name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city,
        service: activeServiceObj.title,
        budgetRange: resolvedBudgetRange,
        timeline: timelineLabel,
        consultLang,
        notes: notes.trim(),
      });
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: netlifyPayload.toString(),
      });
    } catch {
      // Ignore outside Netlify runtime
    }

    setDeliveryOutcome(outcome);
    setSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setDeliveryOutcome(null);
    setStep(1);
    setFullName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setErrorMessage("");
  };

  const confirmedWhatsappHref =
    deliveryOutcome?.whatsappHref ?? fallbackWhatsappHref;
  const confirmedMailtoHref =
    deliveryOutcome?.mailtoHref ?? fallbackMailtoHref;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold/60 bg-surface p-6 text-ink shadow-md sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-hover">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.form.confirmedEyebrow}
            </span>
            <h3 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {ui.form.thankYou} {fullName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {deliveryOutcome?.deliveredViaServer
                ? siteLanguage === "es"
                  ? `Su solicitud fue enviada por correo a ${SITE_INFO.primaryEmail} para Arely Fernandez (Vicepresidenta). Envíela también por WhatsApp con un clic para respuesta inmediata.`
                  : `Your inquiry was emailed directly to ${SITE_INFO.primaryEmail} for Arely Fernandez (Vice President). You can also dispatch it to WhatsApp in one click below.`
                : siteLanguage === "es"
                  ? `Su resumen completo para Arely Fernandez (Vicepresidenta) está listo. Envíelo ahora por WhatsApp y/o Correo Directo a ${SITE_INFO.primaryEmail}:`
                  : `Your inquiry summary for Arely Fernandez (Vice President) is ready. Send it immediately via WhatsApp and/or Email (${SITE_INFO.primaryEmail}) below:`}
            </p>
          </div>
        </div>

        {/* Immediate Dual-Channel Action Buttons (User-triggered, zero popup blockers) */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={confirmedWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-gold-hover"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {siteLanguage === "es"
                ? "Enviar Esta Solicitud por WhatsApp"
                : "Send This Inquiry on WhatsApp"}
            </span>
          </a>
          <a
            href={confirmedMailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#18232E] bg-[#18232E] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-navy-deep"
          >
            <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              {deliveryOutcome?.deliveredViaServer
                ? siteLanguage === "es"
                  ? "Enviar Copia por Correo"
                  : "Send Email Copy"
                : siteLanguage === "es"
                  ? `Enviar a ${SITE_INFO.primaryEmail}`
                  : `Email ${SITE_INFO.primaryEmail}`}
            </span>
          </a>
        </div>

        <div className="mt-6 rounded-xl border border-[#18232E]/12 bg-cream/60 p-4 text-sm">
          <p className="font-semibold text-ink">{ui.form.summaryTitle}</p>
          <dl className="mt-2 grid grid-cols-1 gap-2 text-xs text-ink-muted sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">
                {ui.form.serviceSelected}
              </dt>
              <dd>{activeServiceObj.title}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">{ui.form.cityTimeline}</dt>
              <dd>
                {city} • {timelineLabel}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">
                {siteLanguage === "es"
                  ? "Alcance / Presupuesto"
                  : "Scope / Budget Range"}
              </dt>
              <dd>{resolvedBudgetRange}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">
                {ui.form.callbackPhone}
              </dt>
              <dd>
                {phone} ({consultLang})
              </dd>
            </div>
          </dl>
          {notes.trim() && (
            <p className="mt-3 border-t border-border-warm pt-2 text-xs text-ink-muted">
              <strong className="text-ink">{ui.form.scopeNotes}</strong> {notes}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-hover"
          >
            <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
            <span>
              {ui.nav.callLabel} {SITE_INFO.phoneDisplay}
            </span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-md border border-border-warm bg-cream px-4 py-2 text-xs font-semibold text-ink hover:border-gold"
          >
            {ui.form.newInquiry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm sm:p-8 ${
        darkSurface
          ? "border-white/15 bg-navy text-white"
          : "border-[#18232E]/12 bg-surface text-ink"
      }`}
    >
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            CA {SITE_INFO.licenseBadge}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              darkSurface ? "bg-white/10 text-gold" : "bg-cream text-ink"
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
            {siteLanguage === "es"
              ? "ESTIMADOS GRATIS • Español e Inglés"
              : `${SITE_INFO.freeEstimatesOffer} • English & Español`}
          </span>
        </div>

        <h3
          className={`mt-2 font-heading text-2xl font-bold sm:text-3xl ${
            darkSurface ? "text-white" : "text-ink"
          }`}
        >
          {heading ?? ui.form.heading}
        </h3>
        <p
          className={`mt-1 text-sm ${
            darkSurface ? "text-on-dark-muted" : "text-ink-muted"
          }`}
        >
          {subheading ?? ui.form.subheading}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { num: 1 as const, label: ui.form.step1 },
            { num: 2 as const, label: ui.form.step2 },
            { num: 3 as const, label: ui.form.step3 },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`rounded-md border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                step === item.num
                  ? "border-gold bg-navy text-white"
                  : step > item.num
                    ? "border-gold/50 bg-cream text-ink"
                    : "border-border-warm bg-cream/40 text-ink-muted hover:border-gold"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <form
        name="estimate-request"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
      >
        <input type="hidden" name="form-name" value="estimate-request" />
        <input type="hidden" name="service" value={activeServiceObj.title} />
        <input type="hidden" name="city" value={city} />
        <input type="hidden" name="budgetRange" value={resolvedBudgetRange} />
        <input type="hidden" name="timeline" value={timelineLabel} />
        <input type="hidden" name="consultLang" value={consultLang} />
        <p className="hidden" aria-hidden="true">
          <label>
            Do not fill this out if you are human:
            <input
              name="bot-field"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
          </label>
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {errorMessage}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.form.selectService}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {services.map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedService(service.slug)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      selectedService === service.slug
                        ? "border-gold bg-navy text-white shadow-sm"
                        : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                    }`}
                  >
                    <span className="block text-sm font-bold">
                      {service.title}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        selectedService === service.slug
                          ? "text-gold"
                          : "text-ink-muted"
                      }`}
                    >
                      {service.timeline}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.form.selectCity}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {cityOptions.map((cityName) => (
                  <button
                    key={cityName}
                    type="button"
                    onClick={() => setCity(cityName)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      city === cityName
                        ? "border-gold bg-gold text-white"
                        : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{cityName}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-deep"
            >
              <span>{ui.form.nextStep2}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.form.timelineLabel}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {ui.form.timelines.map((option, idx) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTimelineIdx(idx)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      timelineIdx === idx
                        ? "border-gold bg-navy text-white"
                        : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {siteLanguage === "es"
                  ? "Rango de Presupuesto / Alcance"
                  : "Estimated Scope / Budget Range"}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {budgetPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBudgetRange(preset)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      resolvedBudgetRange === preset
                        ? "border-gold bg-navy text-white"
                        : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.form.languageLabel}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {(["English", "Español"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setConsultLang(lang)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      consultLang === lang
                        ? "border-gold bg-gold text-white"
                        : "border-border-warm bg-cream/60 text-ink hover:border-gold"
                    }`}
                  >
                    {lang === "Español" ? "Español (Estimados Gratis)" : "English"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="est-notes"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {ui.form.notesLabel}
              </label>
              <textarea
                id="est-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={`${activeServiceObj.title} (${city})...`}
                className="mt-1.5 w-full rounded-md border border-border-warm bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border-warm bg-cream px-4 py-3 text-sm font-semibold text-ink hover:border-gold"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{ui.form.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-deep"
              >
                <span>{ui.form.nextStep3}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-lg border border-border-warm bg-cream/60 px-3.5 py-2.5 text-xs text-ink">
              <strong>{ui.form.selectedLabel}</strong> {activeServiceObj.title}{" "}
              • {city} • {resolvedBudgetRange} • {timelineLabel} ({consultLang})
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="est-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
                >
                  {ui.form.nameLabel}
                </label>
                <input
                  id="est-name"
                  name="name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={ui.form.namePlaceholder}
                  className="mt-1.5 w-full rounded-md border border-border-warm bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="est-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
                >
                  {ui.form.phoneLabel}
                </label>
                <input
                  id="est-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(559) 555-0199"
                  className="mt-1.5 w-full rounded-md border border-border-warm bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="est-email"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {ui.form.emailLabel}
              </label>
              <input
                id="est-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-md border border-border-warm bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setStep(2)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border-warm bg-cream px-4 py-3 text-sm font-semibold text-ink hover:border-gold disabled:opacity-60"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{ui.form.back}</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gold px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-gold-hover disabled:opacity-70"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitting
                    ? siteLanguage === "es"
                      ? "Enviando..."
                      : "Preparing & Sending..."
                    : ui.form.submit}
                </span>
              </button>
            </div>
          </div>
        )}

        <p
          className={`border-t border-border-warm pt-3 text-center text-xs ${
            darkSurface ? "text-on-dark-muted" : "text-ink-muted"
          }`}
        >
          {ui.form.directLine}{" "}
          <a
            href={SITE_INFO.phoneHref}
            className={`font-semibold underline ${
              darkSurface ? "text-gold" : "text-navy"
            }`}
          >
            {SITE_INFO.phoneDisplay}
          </a>{" "}
          •{" "}
          <a
            href={fallbackWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 font-semibold underline ${
              darkSurface ? "text-gold" : "text-gold-hover hover:text-navy"
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {siteLanguage === "es" ? "WhatsApp Directo" : "WhatsApp Direct"}
            </span>
          </a>{" "}
          •{" "}
          <a
            href={`mailto:${SITE_INFO.primaryEmail}`}
            className={`font-semibold underline ${
              darkSurface ? "text-gold" : "text-navy"
            }`}
          >
            {SITE_INFO.primaryEmail}
          </a>
        </p>
      </form>
    </div>
  );
}
