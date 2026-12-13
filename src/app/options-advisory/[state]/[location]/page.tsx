import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getLocationByStateAndSlug,
  getPrimaryLocations,
  getRelatedLocations,
} from "@/lib/locations/locationData";
import { createPageMetadata } from "@/lib/seo";
import { LocationPageTemplate } from "@/components/locations/LocationPageTemplate";

export function generateStaticParams() {
  return getPrimaryLocations().map((loc) => ({
    state: loc.stateSlug,
    location: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; location: string }>;
}): Promise<Metadata> {
  const { state, location } = await params;
  const record = getLocationByStateAndSlug(state, location);
  if (!record) {
    return createPageMetadata({
      title: "Location Not Found",
      description: "The requested service area page could not be found.",
      path: `/options-advisory/${state}/${location}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: record.seo.title,
    description: record.seo.description,
    path: record.seo.canonicalPath,
    noIndex: !record.seo.indexable,
  });
}

export default async function LocationLandingPage({
  params,
}: {
  params: Promise<{ state: string; location: string }>;
}) {
  const { state, location } = await params;
  const record = getLocationByStateAndSlug(state, location);
  if (!record) {
    notFound();
  }

  const related = getRelatedLocations(record);

  return (
    <LocationPageTemplate location={record} relatedLocations={related} />
  );
}
