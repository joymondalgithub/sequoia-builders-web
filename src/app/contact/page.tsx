import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Free Estimates & Contact | Dunlap, CA Office",
  description:
    "Request a FREE ESTIMATE from Sequoia Builders & Remodeled Inc (LIC #1160042). Call (559) 480-9933, email sequoiabuilders@icloud.com, or visit 35671 E Kings Canyon Rd, Dunlap, CA 93621. Mon–Fri 8 AM – 5 PM. Hablamos Español.",
  openGraph: {
    title: `Free Estimates & Contact | ${SITE_INFO.name}`,
    description:
      "Use our interactive scope estimator or request a free on-site estimate for ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction.",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
