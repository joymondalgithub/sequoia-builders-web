"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Send, ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";

const TOPICS = [
  { id: "adus", en: "ADUs", es: "ADUs" },
  { id: "cabins", en: "Cabins", es: "Cabañas" },
  { id: "kitchen-bath", en: "Kitchen & Bath", es: "Cocina y Baño" },
  { id: "decks-new", en: "Decks / New Build", es: "Decks / Obra Nueva" },
] as const;

export function WhatsAppWidget() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const activeTopic = selectedTopicId
    ? (TOPICS.find((item) => item.id === selectedTopicId) ?? null)
    : null;
  const topicLabel = activeTopic
    ? language === "es"
      ? activeTopic.es
      : activeTopic.en
    : "";

  const trimmed = messageText.trim();
  const composedPayload =
    language === "es"
      ? `Hola ${SITE_INFO.name} (${SITE_INFO.licenseBadge})${topicLabel ? `, consulta sobre ${topicLabel}` : ""}:${trimmed ? ` ${trimmed}` : " Me gustaría solicitar un estimado gratis."}`
      : `Hello ${SITE_INFO.name} (${SITE_INFO.licenseBadge})${topicLabel ? `, inquiry regarding ${topicLabel}` : ""}:${trimmed ? ` ${trimmed}` : " I would like to request a free on-site estimate."}`;

  const whatsappHref = buildWhatsAppHref(composedPayload);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-20 right-4 z-40 flex flex-col items-end sm:right-6 lg:bottom-6 lg:right-6"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-quick-popup"
            role="dialog"
            aria-label={
              language === "es"
                ? "Mensaje rápido por WhatsApp"
                : "Quick WhatsApp Message"
            }
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-[#18232E]/15 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#B89B67]/35 bg-[#18232E] px-4 py-3.5 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  CA {SITE_INFO.licenseBadge}
                </span>
                <p className="mt-0.5 font-heading text-xl font-bold text-white">
                  {language === "es"
                    ? "WhatsApp Directo"
                    : "WhatsApp Quick Estimate"}
                </p>
                <p className="text-xs text-on-dark-muted">
                  {SITE_INFO.leaderName} •{" "}
                  {language === "es"
                    ? "Vicepresidenta • Estimados Gratis"
                    : `${SITE_INFO.leaderTitle} • Free Estimates`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={
                  language === "es"
                    ? "Cerrar ventana de WhatsApp"
                    : "Close WhatsApp popup"
                }
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 bg-[#FAF8F5]/60 p-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {language === "es"
                    ? "Tema (Opcional)"
                    : "Project Topic (Optional)"}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {TOPICS.map((topic) => {
                    const active = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setSelectedTopicId((prev) =>
                            prev === topic.id ? null : topic.id
                          )
                        }
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[#18232E] text-white"
                            : "border border-[#18232E]/15 bg-white text-ink hover:border-gold"
                        }`}
                      >
                        {language === "es" ? topic.es : topic.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wa-quick-message"
                  className="block text-[11px] font-bold uppercase tracking-wider text-ink-muted"
                >
                  {language === "es" ? "Su Mensaje" : "Direct Message"}
                </label>
                <textarea
                  id="wa-quick-message"
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={
                    language === "es"
                      ? topicLabel
                        ? `Cuéntenos sobre su proyecto de ${topicLabel} o ciudad en California...`
                        : "Cuéntenos brevemente sobre su proyecto o ciudad en California..."
                      : topicLabel
                        ? `Share brief project details or your California city for ${topicLabel}...`
                        : "Share brief project details or your California city..."
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#18232E]/15 bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none"
                />
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-gold-hover"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === "es"
                    ? "Enviar por WhatsApp"
                    : "Send on WhatsApp"}
                </span>
              </a>

              <div className="flex items-center justify-between border-t border-[#18232E]/12 pt-2.5 text-xs text-ink-muted">
                <span>
                  {language === "es"
                    ? "Hablamos Español"
                    : "English & Español"}
                </span>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-navy hover:text-gold-hover"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Refined Two-Line Luxury Editorial WhatsApp Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-quick-popup"
        aria-label={
          language === "es"
            ? "Abrir mensaje directo por WhatsApp"
            : "Open WhatsApp direct message"
        }
        className="group inline-flex items-center gap-3 rounded-full border border-[#B89B67]/80 bg-[#18232E] py-2.5 pl-2.5 pr-4 text-left text-white ring-1 ring-[#B89B67]/25 shadow-[0_12px_32px_rgba(24,35,46,0.28),0_0_0_4px_rgba(184,155,103,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89B67] hover:bg-navy-deep hover:shadow-[0_16px_38px_rgba(24,35,46,0.34),0_0_0_5px_rgba(184,155,103,0.22)]"
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B89B67] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
          {isOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          )}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#18232E] bg-[#FAF8F5]"
            />
          )}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B89B67]">
            WhatsApp
          </span>
          <span className="text-xs font-semibold text-[#FAF8F5] sm:text-sm">
            {language === "es" ? "Mensaje Directo" : "Direct Message"}
          </span>
        </span>
      </button>
    </div>
  );
}
