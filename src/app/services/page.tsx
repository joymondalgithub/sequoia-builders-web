import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | ADUs, Cabins, Kitchen & Bath Remodels, Decks & New Construction",
  description:
    "Explore all 5 core services by Sequoia Builders & Remodeled Inc (LIC #1160042): ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction across Fresno, Clovis, Oakhurst, Windsor & Dunlap, CA.",
  openGraph: {
    title: `Services | ${SITE_INFO.name}`,
    description:
      "ADUs, Cabins, Kitchen & Bath Remodels, Decks & New Construction in California. FREE ESTIMATES — Hablamos Español.",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
