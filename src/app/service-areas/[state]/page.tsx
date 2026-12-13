import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import {
  getLocationsByStateSlug,
  getStateDirectoryGroups,
} from "@/lib/locations/locationData";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export function generateStaticParams() {
  return getStateDirectoryGroups().map((g) => ({
    state: g.stateSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const group = getLocationsByStateSlug(state);
  if (!group) {
    return createPageMetadata({
      title: "State Directory Not Found",
      description: "The requested service area directory was not found.",
      path: `/service-areas/${state}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `Options Advisory Service Areas in ${group.territoryName}`,
    description: `Explore the ${group.territoryName} locations included in the Best Options Advisory service directory. Based in Dadar West, Mumbai with remote service coverage.`,
    path: `/service-areas/${group.stateSlug}`,
    noIndex: true,
  });
}

export default async function StateServiceAreasPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const group = getLocationsByStateSlug(state);
  if (!group) {
    notFound();
  }

  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Service Areas", path: "/service-areas" },
              {
                name: group.territoryName,
                path: `/service-areas/${group.stateSlug}`,
              },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            {group.isUnionTerritory ? "Union Territory Directory" : "State Directory"}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Options Advisory Service Areas in {group.territoryName}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Explore the {group.territoryName} locations included in the Best
            Options Advisory service directory. Our stated business base is
            Dadar West, Mumbai. Service access from other locations depends on
            approved remote delivery arrangements and applicable onboarding
            requirements.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {group.locations.map((loc) => (
              <Link
                key={loc.id}
                href={loc.seo.canonicalPath}
                className="boa-card-hover flex items-start gap-2.5 rounded-xl border border-[#D6DDD1] bg-white p-4"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-[#052E24]">
                    {loc.name}
                  </p>
                  <p className="truncate text-xs text-[#52675B]">
                    {loc.parentCity || group.territoryName}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <RequestCallbackButton
              label="Request a Callback"
              variant="primary"
              trigger={`state_${group.stateSlug}`}
            />
            <Link
              href="/service-areas"
              className="rounded-lg border border-[#14532D] bg-white px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              Back to All Service Areas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
