"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategory,
  estimateReadingMinutes,
} from "@/data/blogArticles";

export function BlogDirectoryClient({ articles }: { articles: BlogArticle[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "All">(
    "All"
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch =
        selectedCategory === "All" || a.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedCategory]);

  const featured = articles[0];

  return (
    <div className="space-y-12">
      {/* Featured Article */}
      {featured && (
        <article className="group boa-card-hover grid grid-cols-1 overflow-hidden rounded-2xl border border-[#D6DDD1] bg-white lg:grid-cols-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="boa-img-wrap block aspect-[16/9] bg-[#052E24] lg:col-span-5 lg:aspect-auto lg:min-h-[280px]"
          >
            <img
              src={featured.featuredImage}
              alt={featured.featuredImageAlt}
              width={1280}
              height={720}
              className="boa-img-zoom h-full w-full object-cover"
            />
          </Link>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="inline-block rounded-full bg-[#F8F7F2] px-3 py-1 text-xs font-semibold text-[#92703C]">
                Featured Perspective · {featured.category}
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#052E24] sm:text-3xl">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="hover:text-[#14532D]"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52675B] sm:text-base">
                {featured.summary}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6DDD1] pt-4 text-xs text-[#52675B]">
              <span>
                Published {featured.publishedAt} ·{" "}
                {estimateReadingMinutes(featured)} min read
              </span>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
              >
                <span>Read Article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#D6DDD1] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52675B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights..."
            aria-label="Search market insights articles"
            className="w-full rounded-lg border border-[#D6DDD1] bg-[#F8F7F2]/60 py-2 pl-9 pr-3 text-sm text-[#1F2925] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === "All"
                ? "bg-[#052E24] text-white"
                : "border border-[#D6DDD1] bg-[#F8F7F2] text-[#052E24] hover:bg-[#D6DDD1]/60"
            }`}
          >
            All ({articles.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-[#052E24] text-white"
                  : "border border-[#D6DDD1] bg-[#F8F7F2] text-[#052E24] hover:bg-[#D6DDD1]/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D6DDD1] bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#052E24]">
            No articles matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group boa-card-hover flex flex-col overflow-hidden rounded-2xl border border-[#D6DDD1] bg-white"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="boa-img-wrap block aspect-[16/9] w-full bg-[#052E24]"
              >
                <img
                  src={article.featuredImage}
                  alt={article.featuredImageAlt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="boa-img-zoom h-full w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
                    {article.category}
                  </span>
                  <h2 className="mt-1.5 font-heading text-lg font-bold leading-snug text-[#052E24]">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="hover:text-[#14532D]"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52675B]">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#D6DDD1] pt-3 text-xs text-[#52675B]">
                  <span>
                    {article.publishedAt} · {estimateReadingMinutes(article)} min
                    read
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="font-semibold text-[#14532D] hover:underline"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
