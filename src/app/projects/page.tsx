import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProjectsPageClient } from "@/components/pages/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects & Photo Gallery",
  description:
    "Browse completed California construction and remodeling projects by Sequoia Builders & Remodeled Inc (LIC #1160042) across Fresno, Clovis, Oakhurst, Windsor, and Dunlap—ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction.",
  openGraph: {
    title: `Projects & Gallery | ${SITE_INFO.name}`,
    description:
      "Filter completed ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction across Central & Northern California.",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
