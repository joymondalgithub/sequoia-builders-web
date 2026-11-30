import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProcessPageClient } from "@/components/pages/ProcessPageClient";

export const metadata: Metadata = {
  title: "4-Step Construction Process & FAQs",
  description:
    "See how Sequoia Builders & Remodeled Inc (LIC #1160042) delivers ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction in 4 clear steps—plus searchable California construction FAQs.",
  openGraph: {
    title: `Process & FAQ | ${SITE_INFO.name}`,
    description:
      "From free on-site estimate and permits to structural craftsmanship and final walkthrough.",
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
