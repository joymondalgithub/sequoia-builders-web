import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServiceAreasPageClient } from "@/components/pages/ServiceAreasPageClient";

export const metadata: Metadata = {
  title: "Service Areas | Fresno, Clovis, Oakhurst, Windsor & Dunlap, CA",
  description:
    "Sequoia Builders & Remodeled Inc (LIC #1160042) is based at 35671 E Kings Canyon Rd, Dunlap, CA 93621 and serves Fresno, Clovis, Oakhurst, Windsor, and Central & Northern California.",
  openGraph: {
    title: `Service Areas | ${SITE_INFO.name}`,
    description:
      "Licensed residential construction and remodeling in Dunlap, Fresno, Clovis, Oakhurst, Windsor & surrounding California areas.",
  },
};

export default function ServiceAreasPage() {
  return <ServiceAreasPageClient />;
}
