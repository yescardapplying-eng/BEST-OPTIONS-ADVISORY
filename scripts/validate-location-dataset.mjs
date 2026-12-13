import fs from "node:fs";
import path from "node:path";

const REGISTRY_PATH = "d:\\BEST OPTIONS ADVISORY\\src\\data\\locations\\location-registry.json";
const SRC_DIR = "d:\\BEST OPTIONS ADVISORY\\src";

const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
const errors = [];

if (registry.length !== 847) {
  errors.push(`Expected 847 records, got ${registry.length}`);
}

const sourceSlugs = new Set(registry.map((r) => r.sourceSlug));
if (sourceSlugs.size !== 847) {
  errors.push(`Expected 847 unique source slugs, got ${sourceSlugs.size}`);
}

const primary = registry.filter((r) => r.publicationStatus !== "alias");
const canonicalPaths = new Set(primary.map((r) => r.seo.canonicalPath));
if (canonicalPaths.size !== primary.length) {
  errors.push(`Canonical paths are not unique: ${canonicalPaths.size} vs ${primary.length}`);
}

for (const r of primary) {
  if (!/^[a-z0-9-]+$/.test(r.slug) || !/^[a-z0-9-]+$/.test(r.stateSlug)) {
    errors.push(`Invalid slug characters in ${r.id}: ${r.stateSlug}/${r.slug}`);
  }
  if (r.seo.canonicalPath.startsWith("/services/")) {
    errors.push(`Route collision with PART 01 service route: ${r.seo.canonicalPath}`);
  }
  if (r.seo.indexable && r.reviewStatus !== "approved") {
    errors.push(`Unapproved record marked indexable: ${r.id}`);
  }
}

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walkFiles(SRC_DIR)) {
  const content = fs.readFileSync(file, "utf8");
  if (/sharemarketexpert\.in/i.test(content)) {
    errors.push(`Reference domain found in ${file}`);
  }
  if (/EducationalOrganization|"@type":\s*"Course"/i.test(content)) {
    errors.push(`Educational schema found in ${file}`);
  }
  if (/stock-market-classes-in-/i.test(content)) {
    errors.push(`Reference educational URL prefix found in ${file}`);
  }
}

if (errors.length > 0) {
  console.error("VALIDATION FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: ${registry.length} source records, ${primary.length} distinct primary locations, 0 errors.`
);
