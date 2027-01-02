import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import {
  BLOG_ARTICLES,
  estimateReadingMinutes,
  getBlogBySlug,
} from "@/data/blogArticles";
import { siteConfig } from "@/config/site";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { RequestCallbackButton } from "@/components/home/HomeClientActions";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested Market Insights article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    notFound();
  }

  const readingMinutes = estimateReadingMinutes(article);
  const relatedArticles = BLOG_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: buildCanonicalUrl(`/blog/${article.slug}`),
  };

  return (
    <div className="bg-[#F8F7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Article Header */}
      <section className="border-b border-[#D6DDD1] bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Market Insights", path: "/blog" },
              { name: article.title, path: `/blog/${article.slug}` },
            ]}
          />
          <span className="inline-block rounded-full bg-[#F8F7F2] px-3 py-1 text-xs font-semibold text-[#92703C]">
            {article.category}
          </span>
          <h1 className="mt-3 max-w-4xl font-heading text-3xl font-bold leading-tight text-[#052E24] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#52675B] sm:text-sm">
            <span>By {article.authorName}</span>
            <span>·</span>
            <span>Published: {article.publishedAt}</span>
            <span>·</span>
            <span>Updated: {article.updatedAt}</span>
            <span>·</span>
            <span>{readingMinutes} min read</span>
          </div>
          <p className="mt-2 text-xs text-[#92703C]">{article.reviewerNote}</p>
        </div>
      </section>

      {/* Main Content + Sticky Desktop TOC */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 space-y-6">
              <nav
                aria-label="Table of contents"
                className="rounded-2xl border border-[#D6DDD1] bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#92703C]">
                  In This Article
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {article.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block text-[#52675B] hover:text-[#14532D] hover:underline"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#article-faqs"
                      className="block text-[#52675B] hover:text-[#14532D] hover:underline"
                    >
                      Frequently Asked Questions
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="rounded-2xl border border-[#D6DDD1] bg-[#052E24] p-6 text-white">
                <p className="font-heading text-lg font-bold">
                  Evaluate Advisory Scope
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#D6DDD1]">
                  Review approved service categories, subscription terms, and
                  risk disclosures before proceeding.
                </p>
                <div className="mt-4">
                  <RequestCallbackButton
                    label="Request a Callback"
                    variant="gold"
                    trigger={`blog_${article.slug}`}
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Article Body */}
          <article className="space-y-8 lg:col-span-8">
            <div className="boa-img-wrap aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D6DDD1] bg-[#052E24] shadow-sm">
              <img
                src={article.featuredImage}
                alt={article.featuredImageAlt}
                width={1280}
                height={720}
                className="boa-img-zoom h-full w-full object-cover"
              />
            </div>

            {/* Mobile Collapsible TOC */}
            <details className="rounded-xl border border-[#D6DDD1] bg-white p-4 lg:hidden">
              <summary className="cursor-pointer font-heading text-sm font-bold text-[#052E24]">
                Table of Contents
              </summary>
              <ul className="mt-3 space-y-1.5 text-sm">
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#14532D] hover:underline"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <div className="rounded-2xl border border-[#D6DDD1] bg-white p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#1F2925] sm:text-lg">
                {article.introduction}
              </p>

              <div className="mt-8 space-y-8">
                {article.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="scroll-mt-28">
                    <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                      {sec.heading}
                    </h2>
                    <div className="mt-3 space-y-3 text-base leading-relaxed text-[#52675B]">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {sec.bullets && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#1F2925] sm:text-base">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Risk Disclosure Box */}
              <div className="mt-8 rounded-xl border-2 border-[#B42318]/40 bg-[#F8F7F2] p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B42318]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Market Risk Consideration</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2925]">
                  {article.riskConsideration}
                </p>
              </div>

              {/* Conclusion */}
              <div className="mt-8 border-t border-[#D6DDD1] pt-6">
                <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                  Conclusion
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#52675B]">
                  {article.conclusion}
                </p>
              </div>

              {/* Internal Links */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#D6DDD1] pt-5">
                {article.internalLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D6DDD1] bg-[#F8F7F2] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#D6DDD1]/60"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              {/* Primary Sources */}
              <div className="mt-6 border-t border-[#D6DDD1] pt-5">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#052E24]">
                  Official Reference Sources
                </h3>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#14532D]">
                  {article.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Article FAQs */}
            <div id="article-faqs" className="scroll-mt-28">
              <h2 className="font-heading text-2xl font-bold text-[#052E24]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4">
                <AccordionFaq items={article.faqs} defaultOpenIndex={0} />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Related Articles */}
      <section className="border-t border-[#D6DDD1] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-[#052E24]">
            Related Market Insights
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="boa-card-hover rounded-2xl border border-[#D6DDD1] bg-[#F8F7F2]/60 p-5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92703C]">
                  {rel.category}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#052E24]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-xs text-[#52675B]">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
