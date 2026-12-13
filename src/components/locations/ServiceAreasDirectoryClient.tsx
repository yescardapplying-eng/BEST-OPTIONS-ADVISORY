"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Search, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export interface DirectoryLocationItem {
  id: string;
  name: string;
  slug: string;
  stateSlug: string;
  territoryName: string;
  sourceGroup: string;
  parentCity: string | null;
  canonicalPath: string;
  aliases: string[];
}

export function ServiceAreasDirectoryClient({
  items,
  territories,
  sourceGroups,
}: {
  items: DirectoryLocationItem[];
  territories: string[];
  sourceGroups: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedTerritory, setSelectedTerritory] = useState("All");
  const [selectedGroup, setSelectedGroup] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => {
        if (
          selectedTerritory !== "All" &&
          item.territoryName !== selectedTerritory
        ) {
          return false;
        }
        if (selectedGroup !== "All" && item.sourceGroup !== selectedGroup) {
          return false;
        }
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.territoryName.toLowerCase().includes(q) ||
          (item.parentCity && item.parentCity.toLowerCase().includes(q)) ||
          item.sourceGroup.toLowerCase().includes(q) ||
          item.aliases.some((al) => al.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [items, query, selectedTerritory, selectedGroup]);

  const hasFilters =
    query.trim() !== "" ||
    selectedTerritory !== "All" ||
    selectedGroup !== "All";

  const clearFilters = () => {
    setQuery("");
    setSelectedTerritory("All");
    setSelectedGroup("All");
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="rounded-2xl border border-[#D6DDD1] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52675B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim().length >= 3) {
                  trackEvent("location_directory_search");
                }
              }}
              placeholder="Search city, locality, state, or region..."
              aria-label="Search locations by name, state, or parent city"
              className="w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 py-2.5 pl-10 pr-3 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by State or Union Territory"
              value={selectedTerritory}
              onChange={(e) => {
                setSelectedTerritory(e.target.value);
                trackEvent("location_state_filter", {
                  state_slug: e.target.value,
                });
              }}
              className="w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
            >
              <option value="All">All States / UTs</option>
              {territories.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by Geographic Group"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 px-3 py-2.5 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Geographic Groups (15)</option>
              {sourceGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center md:col-span-1">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear all directory filters"
                className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-[#D6DDD1] px-3 py-2.5 text-xs font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <p className="mt-3 text-xs font-medium text-[#52675B]" aria-live="polite">
          Showing {filtered.length} of {items.length} distinct directory locations
        </p>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D6DDD1] bg-white p-10 text-center">
          <p className="font-heading text-lg font-bold text-[#052E24]">
            No matching locations found
          </p>
          <p className="mt-1 text-sm text-[#52675B]">
            Try clearing your filters or searching for a broader city or state
            name.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#052E24]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.slice(0, hasFilters ? 200 : 48).map((loc) => (
            <Link
              key={loc.id}
              href={loc.canonicalPath}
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
                  {loc.parentCity && loc.parentCity !== loc.name
                    ? `${loc.parentCity}, `
                    : ""}
                  {loc.territoryName}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!hasFilters && filtered.length > 48 && (
        <p className="text-center text-xs text-[#52675B]">
          Showing the first 48 alphabetical entries. Use the search box or select
          a State / Territory directory below to browse all {items.length}{" "}
          locations.
        </p>
      )}
    </div>
  );
}
