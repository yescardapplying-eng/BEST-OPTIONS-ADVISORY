import fs from "node:fs";
import path from "node:path";

const REF_DIR = "d:\\Share Market Expert\\src\\data";
const OUT_DATA_DIR = "d:\\BEST OPTIONS ADVISORY\\src\\data\\locations";
const OUT_REPORTS_DIR = "d:\\BEST OPTIONS ADVISORY\\reports";

fs.mkdirSync(OUT_DATA_DIR, { recursive: true });
fs.mkdirSync(OUT_REPORTS_DIR, { recursive: true });

function parseLocationArray(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const eqIdx = raw.indexOf("= [");
  const startIdx = eqIdx !== -1 ? eqIdx + 2 : raw.indexOf("[");
  const endIdx = raw.lastIndexOf("]");
  if (startIdx === -1 || endIdx === -1) {
    throw new Error(`Could not find array in ${filePath}`);
  }
  const jsonText = raw.slice(startIdx, endIdx + 1);
  return JSON.parse(jsonText);
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolveNcrGeography(name, slug) {
  const s = slug.toLowerCase();
  const n = name.toLowerCase();
  if (
    s.includes("noida") ||
    s.includes("ghaziabad") ||
    s.includes("indirapuram") ||
    s.includes("vaishali") ||
    s.includes("vasundhara") ||
    s.includes("kaushambi") ||
    s.includes("raj-nagar") ||
    s.includes("meerut") ||
    s.includes("muzaffarnagar") ||
    s.includes("bulandshahr") ||
    s.includes("hapur") ||
    s.includes("baghpat") ||
    s.includes("shamli") ||
    s.includes("modinagar") ||
    s.includes("dadri") ||
    s.includes("jewar")
  ) {
    return { state: "Uttar Pradesh", unionTerritory: null, metroRegion: "Delhi NCR" };
  }
  if (
    s.includes("gurgaon") ||
    s.includes("gurugram") ||
    s.includes("dlf-") ||
    s.includes("cyber-city") ||
    s.includes("sohna") ||
    s.includes("manesar") ||
    s.includes("faridabad") ||
    s.includes("ballabhgarh") ||
    s.includes("palwal") ||
    s.includes("sonipat") ||
    s.includes("kundli") ||
    s.includes("karnal") ||
    s.includes("panipat") ||
    s.includes("rohtak") ||
    s.includes("bahadurgarh") ||
    s.includes("jhajjar") ||
    s.includes("rewari") ||
    s.includes("bhiwani") ||
    s.includes("jind") ||
    s.includes("mahendragarh") ||
    s.includes("nuh") ||
    n.includes("haryana")
  ) {
    return { state: "Haryana", unionTerritory: null, metroRegion: "Delhi NCR" };
  }
  if (
    s.includes("alwar") ||
    s.includes("bhiwadi") ||
    s.includes("neemrana") ||
    s.includes("bharatpur")
  ) {
    return { state: "Rajasthan", unionTerritory: null, metroRegion: "Delhi NCR" };
  }
  return { state: null, unionTerritory: "Delhi", metroRegion: "Delhi NCR" };
}

function inferLocationType(name, slug) {
  const n = name.toLowerCase();
  if (n.includes("sector ")) return "sector";
  if (n.includes("station") || n.includes("road") || n.includes("marg"))
    return "station-area";
  if (
    slug === "dadar" ||
    slug === "vashi" ||
    slug === "nerul" ||
    slug === "kharghar" ||
    slug === "cbd-belapur" ||
    n.includes("nagar") ||
    n.includes("vihar") ||
    n.includes("colony") ||
    n.includes("enclave") ||
    n.includes("extension") ||
    n.includes("phase")
  ) {
    return "locality";
  }
  return "city";
}

const files = [
  { file: "locationLandingPagesPart1.ts", data: parseLocationArray(path.join(REF_DIR, "locationLandingPagesPart1.ts")) },
  { file: "locationLandingPagesPart2.ts", data: parseLocationArray(path.join(REF_DIR, "locationLandingPagesPart2.ts")) },
  { file: "locationLandingPagesPart3.ts", data: parseLocationArray(path.join(REF_DIR, "locationLandingPagesPart3.ts")) },
];

const sourceFileCounts = {};
const geographicGroupCounts = {};
const allRaw = [];

for (const f of files) {
  sourceFileCounts[f.file] = f.data.length;
  for (const item of f.data) {
    geographicGroupCounts[item.state] = (geographicGroupCounts[item.state] || 0) + 1;
    allRaw.push({ ...item, sourceFile: f.file });
  }
}

// Detect duplicate names
const nameToRecords = new Map();
for (const r of allRaw) {
  const key = r.name.trim().toLowerCase();
  if (!nameToRecords.has(key)) nameToRecords.set(key, []);
  nameToRecords.get(key).push(r);
}

const duplicatePairs = [];
const aliasToCanonicalSlug = new Map();

for (const [nameKey, recs] of nameToRecords.entries()) {
  if (recs.length > 1) {
    const primary = recs.find((x) => !x.slug.endsWith("-ncr")) || recs[0];
    const aliases = recs.filter((x) => x.slug !== primary.slug);
    for (const al of aliases) {
      aliasToCanonicalSlug.set(al.slug, primary.slug);
    }
    duplicatePairs.push({
      locationName: primary.name,
      primarySourceSlug: primary.slug,
      primarySourceGroup: primary.state,
      duplicateSourceSlugs: aliases.map((a) => ({
        sourceSlug: a.slug,
        sourceGroup: a.state,
      })),
      resolution: "Consolidated under primary canonical identity; -ncr marked as alias",
    });
  }
}

const registry = allRaw.map((raw, idx) => {
  const cleanRegion = (raw.region || "").replace(/\s*\(Academic HQ\)/i, "").trim();
  let state = null;
  let unionTerritory = null;
  let metroRegion = null;

  if (raw.state === "Delhi NCR") {
    const ncr = resolveNcrGeography(raw.name, raw.slug);
    state = ncr.state;
    unionTerritory = ncr.unionTerritory;
    metroRegion = ncr.metroRegion;
  } else if (raw.state === "Chandigarh") {
    state = null;
    unionTerritory = "Chandigarh";
  } else {
    state = raw.state;
  }

  const territoryName = state || unionTerritory || "India";
  const stateSlug = slugify(territoryName);
  const cleanSlug = raw.slug.replace(/-ncr$/, "");
  const isAlias = aliasToCanonicalSlug.has(raw.slug);
  const canonicalSlug = aliasToCanonicalSlug.get(raw.slug) || raw.slug;
  const canonicalPath = `/options-advisory/${stateSlug}/${cleanSlug}`;

  const isDadar = raw.slug === "dadar";

  return {
    id: `loc-${String(idx + 1).padStart(4, "0")}`,
    sourceSlug: raw.slug,
    sourceFile: raw.sourceFile,
    sourceGroup: raw.state,
    sourceRegion: cleanRegion,
    slug: cleanSlug,
    name: raw.name,
    displayName: isDadar ? "Dadar, Mumbai" : raw.name,
    state,
    stateSlug,
    unionTerritory,
    district: null,
    parentCity: cleanRegion || null,
    metroRegion,
    locationType: inferLocationType(raw.name, raw.slug),
    aliases: isAlias ? [] : duplicatePairs.find((d) => d.primarySourceSlug === raw.slug)?.duplicateSourceSlugs.map((x) => x.sourceSlug) || [],
    canonicalLocationId: isAlias ? `canonical:${canonicalSlug}` : null,
    geographyStatus: isAlias ? "duplicate-candidate" : "requires-review",
    coverageStatus: "unconfirmed",
    serviceDeliveryMode: isDadar ? "unconfirmed" : "remote",
    seo: {
      title: isDadar
        ? "Options Advisory in Dadar, Mumbai | Best Options Advisory"
        : `Options Advisory Services for ${raw.name} | Best Options Advisory`,
      description: isDadar
        ? "Explore options advisory service information, research coverage and subscription plans from Best Options Advisory, based in Dadar West, Mumbai."
        : `Review options advisory service coverage, subscription information and onboarding requirements for eligible clients in ${raw.name}, ${territoryName}.`,
      h1: isDadar
        ? "Options Advisory Services in Dadar, Mumbai"
        : `Options Advisory Services for ${raw.name}`,
      canonicalPath,
      indexable: false,
    },
    relatedLocationIds: [],
    reviewStatus: "draft",
    publicationStatus: isAlias ? "alias" : "public-noindex",
  };
});

// Populate relatedLocationIds (same sourceRegion or stateSlug, excluding aliases)
const nonAlias = registry.filter((r) => r.publicationStatus !== "alias");
for (const loc of nonAlias) {
  const sameRegion = nonAlias.filter(
    (other) => other.id !== loc.id && other.sourceRegion === loc.sourceRegion && other.sourceRegion !== ""
  );
  const sameState = nonAlias.filter(
    (other) => other.id !== loc.id && other.stateSlug === loc.stateSlug && !sameRegion.includes(other)
  );
  loc.relatedLocationIds = [...sameRegion, ...sameState].slice(0, 6).map((x) => x.id);
}

// Write registry
fs.writeFileSync(
  path.join(OUT_DATA_DIR, "location-registry.json"),
  JSON.stringify(registry, null, 2),
  "utf8"
);

// Reports
const importReport = {
  generatedAt: new Date().toISOString(),
  sourceFileCounts,
  totalSourceRecords: allRaw.length,
  uniqueSourceSlugs: new Set(allRaw.map((x) => x.slug)).size,
  geographicGroupCounts,
  successfullyImportedRecords: registry.length,
  missingRecords: 0,
  duplicateCandidateCount: duplicatePairs.length,
};
fs.writeFileSync(
  path.join(OUT_REPORTS_DIR, "location-import-report.json"),
  JSON.stringify(importReport, null, 2),
  "utf8"
);

fs.writeFileSync(
  path.join(OUT_REPORTS_DIR, "duplicate-location-report.json"),
  JSON.stringify({ totalPairs: duplicatePairs.length, pairs: duplicatePairs }, null, 2),
  "utf8"
);

const pubReport = {
  generatedAt: new Date().toISOString(),
  sourceRecordsImported: registry.length,
  distinctGeographicIdentities: nonAlias.length,
  aliasRecords: registry.filter((r) => r.publicationStatus === "alias").length,
  publicIndexablePages: registry.filter((r) => r.publicationStatus === "public-indexable").length,
  publicNoindexUtilityPages: registry.filter((r) => r.publicationStatus === "public-noindex").length,
  privateDraftPages: registry.filter((r) => r.publicationStatus === "private").length,
  pendingGeographyVerification: registry.filter((r) => r.geographyStatus === "requires-review").length,
  pendingEditorialVerification: registry.filter((r) => r.reviewStatus === "draft").length,
  pendingComplianceVerification: registry.length,
};
fs.writeFileSync(
  path.join(OUT_REPORTS_DIR, "location-publication-report.json"),
  JSON.stringify(pubReport, null, 2),
  "utf8"
);

const csvEscape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const manifestRows = [
  [
    "Source ID",
    "Source File",
    "Original Source Slug",
    "Original Name",
    "Original Geographic Group",
    "Verified State or Territory",
    "Verified District",
    "Parent City",
    "Location Type",
    "Canonical Path",
    "Alias Status",
    "Geography Status",
    "Coverage Status",
    "Review Status",
    "Publication Status",
    "Indexability Status",
  ].join(","),
  ...registry.map((r) =>
    [
      r.id,
      r.sourceFile,
      r.sourceSlug,
      r.name,
      r.sourceGroup,
      r.state || r.unionTerritory || "",
      r.district || "",
      r.parentCity || "",
      r.locationType,
      r.seo.canonicalPath,
      r.publicationStatus === "alias" ? `alias->${r.canonicalLocationId}` : "primary",
      r.geographyStatus,
      r.coverageStatus,
      r.reviewStatus,
      r.publicationStatus,
      r.seo.indexable ? "indexable" : "noindex",
    ]
      .map(csvEscape)
      .join(",")
  ),
];
fs.writeFileSync(
  path.join(OUT_REPORTS_DIR, "location-route-manifest.csv"),
  manifestRows.join("\n"),
  "utf8"
);

const seoRows = [
  [
    "Location ID",
    "Location Name",
    "Geographic Group",
    "Final URL",
    "SEO Title",
    "Meta Description",
    "H1",
    "Canonical Path",
    "Robots Status",
    "Sitemap Inclusion",
    "Related Location Count",
    "Editorial Approval",
    "Compliance Approval",
  ].join(","),
  ...registry.map((r) =>
    [
      r.id,
      r.name,
      r.sourceGroup,
      r.seo.canonicalPath,
      r.seo.title,
      r.seo.description,
      r.seo.h1,
      r.seo.canonicalPath,
      r.seo.indexable ? "index,follow" : "noindex,nofollow",
      r.seo.indexable ? "included" : "excluded",
      r.relatedLocationIds.length,
      r.reviewStatus,
      "pending",
    ]
      .map(csvEscape)
      .join(",")
  ),
];
fs.writeFileSync(
  path.join(OUT_REPORTS_DIR, "location-seo-audit.csv"),
  seoRows.join("\n"),
  "utf8"
);

console.log("Import complete:", importReport);
