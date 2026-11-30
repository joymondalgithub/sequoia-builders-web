import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageEntryModal } from "@/components/LanguageEntryModal";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { SITE_INFO } from "@/data/siteData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE_INFO.domain}`),
  title: {
    default: `${SITE_INFO.name} | ${SITE_INFO.licenseBadge} | Luxury Design-Build & Remodeling`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "Sequoia Builders & Remodeled Inc (LIC #1160042) in Dunlap, CA crafts custom ADUs, mountain cabins, architectural kitchen & bath remodels, decks, and new construction across Fresno, Clovis, Oakhurst, Windsor, and Dunlap. Free Estimates — Hablamos Español.",
  icons: {
    icon: "/images/sbr-logo.png",
    shortcut: "/images/sbr-logo.png",
    apple: "/images/sbr-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | ${SITE_INFO.licenseBadge}`,
    description:
      "ADUs, Cabins, Kitchen & Bath Remodels, Decks & New Construction across Fresno, Clovis, Oakhurst, Windsor & Dunlap, CA. Free Estimates — Hablamos Español.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_INFO.name,
  url: SITE_INFO.websiteUrl,
  telephone: SITE_INFO.phoneSchema,
  email: SITE_INFO.primaryEmail,
  description:
    "Licensed California General Building Contractor (CA Contractor License #1160042) headquartered in Dunlap, CA, specializing in ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction.",
  priceRange: "$$$",
  knowsLanguage: ["English", "Spanish"],
  identifier: "CA Contractor License #1160042",
  hasMap: SITE_INFO.address.googleMapsUrl,
  sameAs: [SITE_INFO.address.googleMapsUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE_INFO.googleRating.ratingValue,
    reviewCount: SITE_INFO.googleRating.reviewCount,
    bestRating: "5",
    worstRating: "1",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_INFO.address.street,
    addressLocality: SITE_INFO.address.city,
    addressRegion: SITE_INFO.address.state,
    postalCode: SITE_INFO.address.postalCode,
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  founder: {
    "@type": "Person",
    name: SITE_INFO.leaderName,
    jobTitle: SITE_INFO.leaderTitle,
  },
  areaServed: [
    { "@type": "City", name: "Dunlap", addressRegion: "CA" },
    { "@type": "City", name: "Fresno", addressRegion: "CA" },
    { "@type": "City", name: "Clovis", addressRegion: "CA" },
    { "@type": "City", name: "Oakhurst", addressRegion: "CA" },
    { "@type": "City", name: "Windsor", addressRegion: "CA" },
    { "@type": "State", name: "California" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction & Remodeling Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ADUs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cabins" } },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Kitchen & Bath Remodels" },
      },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Decks" } },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "New Construction" },
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans selection:bg-gold selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <LanguageEntryModal />
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <WhatsAppWidget />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
