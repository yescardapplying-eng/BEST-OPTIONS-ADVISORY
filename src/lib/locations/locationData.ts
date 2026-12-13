import locationRegistryRaw from "@/data/locations/location-registry.json";

export interface AdvisoryLocation {
  id: string;
  sourceSlug: string;
  sourceFile: string;
  sourceGroup: string;
  sourceRegion: string;
  slug: string;
  name: string;
  displayName: string;
  state: string | null;
  stateSlug: string;
  unionTerritory: string | null;
  district: string | null;
  parentCity: string | null;
  metroRegion: string | null;
  locationType: string;
  aliases: string[];
  canonicalLocationId: string | null;
  geographyStatus: string;
  coverageStatus: string;
  serviceDeliveryMode: string;
  seo: {
    title: string;
    description: string;
    h1: string;
    canonicalPath: string;
    indexable: boolean;
  };
  relatedLocationIds: string[];
  reviewStatus: string;
  publicationStatus: string;
}

const ALL_LOCATIONS = locationRegistryRaw as AdvisoryLocation[];
const PRIMARY_LOCATIONS = ALL_LOCATIONS.filter(
  (loc) => loc.publicationStatus !== "alias"
);

const BY_ID = new Map<string, AdvisoryLocation>(
  ALL_LOCATIONS.map((loc) => [loc.id, loc])
);

const BY_STATE_AND_SLUG = new Map<string, AdvisoryLocation>(
  PRIMARY_LOCATIONS.map((loc) => [`${loc.stateSlug}/${loc.slug}`, loc])
);

export function getAllImportedLocations(): AdvisoryLocation[] {
  return ALL_LOCATIONS;
}

export function getPrimaryLocations(): AdvisoryLocation[] {
  return PRIMARY_LOCATIONS;
}

export function getLocationByStateAndSlug(
  stateSlug: string,
  locationSlug: string
): AdvisoryLocation | undefined {
  return BY_STATE_AND_SLUG.get(
    `${stateSlug.toLowerCase()}/${locationSlug.toLowerCase()}`
  );
}

export function getRelatedLocations(
  location: AdvisoryLocation
): AdvisoryLocation[] {
  return location.relatedLocationIds
    .map((id) => BY_ID.get(id))
    .filter((x): x is AdvisoryLocation => Boolean(x));
}

export interface StateDirectoryGroup {
  stateSlug: string;
  territoryName: string;
  isUnionTerritory: boolean;
  locations: AdvisoryLocation[];
}

export function getStateDirectoryGroups(): StateDirectoryGroup[] {
  const map = new Map<string, StateDirectoryGroup>();
  for (const loc of PRIMARY_LOCATIONS) {
    const territoryName = loc.state || loc.unionTerritory || "India";
    if (!map.has(loc.stateSlug)) {
      map.set(loc.stateSlug, {
        stateSlug: loc.stateSlug,
        territoryName,
        isUnionTerritory: Boolean(loc.unionTerritory && !loc.state),
        locations: [],
      });
    }
    map.get(loc.stateSlug)!.locations.push(loc);
  }
  return Array.from(map.values()).sort((a, b) =>
    a.territoryName.localeCompare(b.territoryName)
  );
}

export function getLocationsByStateSlug(
  stateSlug: string
): StateDirectoryGroup | undefined {
  return getStateDirectoryGroups().find(
    (g) => g.stateSlug === stateSlug.toLowerCase()
  );
}

export function getIndexableLocations(): AdvisoryLocation[] {
  return PRIMARY_LOCATIONS.filter(
    (loc) => loc.publicationStatus === "public-indexable" && loc.seo.indexable
  );
}
