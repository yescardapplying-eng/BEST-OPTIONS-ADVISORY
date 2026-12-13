import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ADVISORY_SERVICES } from "@/config/services";
import { BLOG_ARTICLES } from "@/data/blogArticles";
import { getIndexableLocations } from "@/lib/locations/locationData";

export default function sitemap(): MetadataRoute.Sitemap {
  if (siteConfig.isPrivatePreview) {
    // Private preview: return empty sitemap until public launch is authorised
    return [];
  }

  const staticRoutes = [
    "",
    "/about-us",
    "/our-services",
    "/our-packages",
    "/research-methodology",
    "/risk-management",
    "/how-it-works",
    "/service-areas",
    "/blog",
    "/faqs",
    "/contact-us",
    "/regulatory-disclosures",
    "/investor-charter",
    "/investor-complaints",
    "/grievance-redressal",
    "/conflict-of-interest",
    "/risk-disclosure",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-and-cancellation",
    "/service-delivery-policy",
    "/cookie-policy",
    "/disclaimer",
    "/copyright-policy",
  ];

  const coreEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = ADVISORY_SERVICES.map((s) => ({
    url: `${siteConfig.siteUrl}${s.href}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((a) => ({
    url: `${siteConfig.siteUrl}/blog/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const locationEntries: MetadataRoute.Sitemap = getIndexableLocations().map(
    (loc) => ({
      url: `${siteConfig.siteUrl}${loc.seo.canonicalPath}`,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  return [
    ...coreEntries,
    ...serviceEntries,
    ...blogEntries,
    ...locationEntries,
  ];
}
