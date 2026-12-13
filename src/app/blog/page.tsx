import { BLOG_ARTICLES } from "@/data/blogArticles";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogDirectoryClient } from "@/components/blog/BlogDirectoryClient";

export const metadata = createPageMetadata({
  title: "Options Market Insights & Research | India",
  description:
    "Explore original articles covering Indian options markets, research considerations, advisory services, volatility and financial risks.",
  path: "/blog",
});

export default function BlogListingPage() {
  return (
    <div className="bg-[#F8F7F2]">
      <section className="border-b border-[#D6DDD1] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Market Insights", path: "/blog" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
            Research Perspectives
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-5xl">
            Options Market Insights &amp; Research Perspectives
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#52675B] sm:text-lg">
            Original financial research commentary, investor awareness, and
            advisory service evaluation guides for Indian options market
            participants.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <BlogDirectoryClient articles={BLOG_ARTICLES} />
        </div>
      </section>
    </div>
  );
}
