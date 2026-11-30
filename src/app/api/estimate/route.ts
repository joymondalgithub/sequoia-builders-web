import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";

interface EstimatePayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  serviceTitle?: string;
  serviceSlug?: string;
  timeline?: string;
  budgetRange?: string;
  consultLang?: string;
  language?: "en" | "es";
  notes?: string;
}

function clean(value: unknown, maxLen = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  let body: EstimatePayload;
  try {
    body = (await req.json()) as EstimatePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const name = clean(body.name, 140);
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 160);
  const city = clean(body.city, 100) || "Fresno, CA";
  const serviceTitle = clean(body.serviceTitle, 120) || "Custom Build / Remodel";
  const timeline = clean(body.timeline, 120) || "Within 1–3 Months";
  const budgetRange = clean(body.budgetRange, 120) || "To be reviewed on site";
  const consultLang = clean(body.consultLang, 40) || "English";
  const uiLang = body.language === "es" ? "es" : "en";
  const notes = clean(body.notes, 2000);

  if (!name || !phone) {
    return NextResponse.json(
      {
        ok: false,
        error:
          uiLang === "es"
            ? "Por favor proporcione su nombre completo y número de teléfono."
            : "Please provide your full name and callback phone number.",
      },
      { status: 400 }
    );
  }

  const subject = `Free Estimate Request: ${serviceTitle} in ${city} — ${name} (${SITE_INFO.licenseBadge})`;

  const lines = [
    `${SITE_INFO.name} (${SITE_INFO.caLicenseFull})`,
    `Recipient: ${SITE_INFO.primaryEmail} (${SITE_INFO.leaderName}, ${SITE_INFO.leaderTitle})`,
    "",
    `Client Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `City / Area: ${city}`,
    `Service Line: ${serviceTitle}`,
    `Scope / Budget Range: ${budgetRange}`,
    `Target Timeline: ${timeline}`,
    `Preferred Consultation Language: ${consultLang}`,
    notes ? `Notes / Project Details:\n${notes}` : "",
  ].filter(Boolean);

  const messageText = lines.join("\n");

  const whatsappMessage =
    uiLang === "es"
      ? [
          `Hola ${SITE_INFO.name} (${SITE_INFO.licenseBadge}), solicito un estimado gratis:`,
          `• Nombre: ${name}`,
          `• Teléfono: ${phone}`,
          email ? `• Correo: ${email}` : null,
          `• Ciudad: ${city}`,
          `• Servicio: ${serviceTitle}`,
          `• Presupuesto / Alcance: ${budgetRange}`,
          `• Plazo: ${timeline}`,
          `• Idioma: ${consultLang}`,
          notes ? `• Detalles: ${notes}` : null,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello ${SITE_INFO.name} (${SITE_INFO.licenseBadge}), I would like a free on-site estimate:`,
          `• Name: ${name}`,
          `• Phone: ${phone}`,
          email ? `• Email: ${email}` : null,
          `• City: ${city}`,
          `• Service Line: ${serviceTitle}`,
          `• Scope / Budget: ${budgetRange}`,
          `• Timeline: ${timeline}`,
          `• Language: ${consultLang}`,
          notes ? `• Notes: ${notes}` : null,
        ]
          .filter(Boolean)
          .join("\n");

  const whatsappHref = buildWhatsAppHref(whatsappMessage);
  const mailtoHref = `mailto:${SITE_INFO.primaryEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(messageText)}`;

  let deliveredViaServer = false;
  let provider: "smtp" | "web3forms" | "formspree" | "fallback" = "fallback";

  // 1. Optional SMTP delivery (Nodemailer)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from:
          process.env.SMTP_FROM ||
          `"${SITE_INFO.name} Concierge" <${smtpUser}>`,
        to: SITE_INFO.primaryEmail,
        replyTo: email || undefined,
        subject,
        text: messageText,
      });

      deliveredViaServer = true;
      provider = "smtp";
    } catch {
      deliveredViaServer = false;
    }
  }

  // 2. Optional Web3Forms delivery
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!deliveredViaServer && web3Key) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          to: SITE_INFO.primaryEmail,
          subject,
          from_name: name,
          email: email || SITE_INFO.primaryEmail,
          phone,
          city,
          service: serviceTitle,
          budget_range: budgetRange,
          timeline,
          preferred_language: consultLang,
          message: messageText,
        }),
      });
      if (res.ok) {
        deliveredViaServer = true;
        provider = "web3forms";
      }
    } catch {
      deliveredViaServer = false;
    }
  }

  // 3. Optional Formspree delivery
  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT ||
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  if (!deliveredViaServer && formspreeEndpoint) {
    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subject,
          _replyto: email || undefined,
          recipient: SITE_INFO.primaryEmail,
          name,
          phone,
          email,
          city,
          service: serviceTitle,
          budgetRange,
          timeline,
          consultLang,
          notes,
          message: messageText,
        }),
      });
      if (res.ok) {
        deliveredViaServer = true;
        provider = "formspree";
      }
    } catch {
      deliveredViaServer = false;
    }
  }

  return NextResponse.json({
    ok: true,
    deliveredViaServer,
    provider,
    to: SITE_INFO.primaryEmail,
    mailtoHref,
    whatsappHref,
  });
}
