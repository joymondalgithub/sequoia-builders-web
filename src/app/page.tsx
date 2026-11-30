import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { HomePageClient } from "@/components/pages/HomePageClient";

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | ${SITE_INFO.licenseBadge} | Luxury Design-Build & Remodeling`,
  description:
    "Sequoia Builders & Remodeled Inc (LIC #1160042) in Dunlap, CA crafts custom ADUs, mountain cabins, architectural kitchen & bath remodels, decks, and new construction across Fresno, Clovis, Oakhurst, Windsor, and Dunlap. FREE ESTIMATES — Hablamos Español.",
};

export default function HomePage() {
  return <HomePageClient />;
}
