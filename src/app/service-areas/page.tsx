import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import {
  getPrimaryLocations,
  getStateDirectoryGroups,
} from "@/lib/locations/locationData";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  DirectoryLocationItem,
  ServiceAreasDirectoryClient,
} from "@/components/locations/ServiceAreasDirectoryClient";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export const metadata = createPageMetadata({
  title: "Options Advisory Services Across India | Mumbai Based",
  description:
    "Explore intended PAN India options advisory coverage from Mumbai and understand the approved service delivery process.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const primaryLocations = getPrimaryLocations();
  const stateGroups = getStateDirectoryGroups();

  const directoryItems: DirectoryLocationItem[] = primaryLocations.map((l) => ({
    id: l.id,
    name: l.name,
    slug: l.slug,
    stateSlug: l.stateSlug,
    territoryName: l.state || l.unionTerritory || "India",
    sourceGroup: l.sourceGroup,
    parentCity: l.parentCity,
    canonicalPath: l.seo.canonicalPath,
    aliases: l.aliases,
  }));

  const territories = Array.from(
    new Set(directoryItems.map((i) => i.territoryName))
  ).sort();
  const sourceGroups = Array.from(
    new Set(directoryItems.map((i) => i.sourceGroup))
  ).sort();

  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Service Areas", path: "/service-areas" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Geographic Directory
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Options Advisory Service Areas Across India
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Explore geographic service coverage for Best Options Advisory. Based
            in Dadar West, Mumbai, our intended service model supports eligible
            clients across India through approved remote communication channels.
          </p>
        </div>
      </section>

      {/* Coverage Explanation */}
      <section className="border-b border-[#D6DDD1] bg-[#F8F7F2] py-8">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-[#D6DDD1] bg-white p-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" aria-hidden="true" />
            <div>
              <h2 className="font-heading text-base font-bold text-[#052E24]">
                Mumbai Business Base
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#52675B] sm:text-sm">
                {siteConfig.address.shortDisplay}. Inclusion of a city or
                locality in this directory does not represent a physical branch
                office in that location.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-[#D6DDD1] bg-white p-5">
            <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" aria-hidden="true" />
            <div>
              <h2 className="font-heading text-base font-bold text-[#052E24]">
                Remote Service Delivery
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#52675B] sm:text-sm">
                Services are delivered remotely through approved communication
                channels following completion of onboarding, KYC, and
                regulatory disclosures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* State / Territory Directory Cards */}
      <section className="py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24]">
            Browse by State or Union Territory
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {stateGroups.map((group) => (
              <Link
                key={group.stateSlug}
                href={`/service-areas/${group.stateSlug}`}
                className="boa-card-hover flex items-center justify-between rounded-xl border border-[#D6DDD1] bg-white p-4"
              >
                <div>
                  <p className="font-heading text-base font-bold text-[#052E24]">
                    {group.territoryName}
                  </p>
                  <p className="text-xs text-[#52675B]">
                    {group.locations.length} directory locations
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Directory */}
      <section className="border-t border-[#D6DDD1] bg-[#F8F7F2] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="mb-6 font-heading text-2xl font-bold text-[#052E24]">
            Search All Directory Locations
          </h2>
          <ServiceAreasDirectoryClient
            items={directoryItems}
            territories={territories}
            sourceGroups={sourceGroups}
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#052E24] py-14 text-center text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Enquire About Advisory Services in Your Region
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#D6DDD1]">
            Understand approved research scope, subscription plans, and
            onboarding requirements.
          </p>
          <div className="mt-6">
            <RequestCallbackButton
              label="Request a Callback"
              variant="gold"
              trigger="service_areas_cta"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
