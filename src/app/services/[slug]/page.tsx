import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import {
  LEGACY_SERVICE_SLUG_MAP,
  SERVICES,
  SITE_INFO,
  type ServiceSlug,
} from "@/data/siteData";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug = LEGACY_SERVICE_SLUG_MAP[slug] ?? slug;
  const service = SERVICES.find((s) => s.slug === resolvedSlug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} in California`,
    description: `${service.summary} Licensed general contractor (${SITE_INFO.licenseBadge}) serving Fresno, Clovis, Oakhurst, Windsor & Dunlap.`,
    openGraph: {
      title: `${service.title} | ${SITE_INFO.name}`,
      description: service.tagline,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (LEGACY_SERVICE_SLUG_MAP[slug]) {
    redirect(`/services/${LEGACY_SERVICE_SLUG_MAP[slug]}`);
  }

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient slug={service.slug as ServiceSlug} />;
}
