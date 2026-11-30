import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Arely Fernandez VP & CA LIC #1160042",
  description:
    "Learn about Sequoia Builders & Remodeled Inc (LIC #1160042), Vice President Arely Fernandez, our Dunlap, CA headquarters (35671 E Kings Canyon Rd), and bilingual English & Español residential construction across California.",
  openGraph: {
    title: `About Us | ${SITE_INFO.name}`,
    description:
      "Structural-first California residential construction led by Vice President Arely Fernandez under LIC #1160042.",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
