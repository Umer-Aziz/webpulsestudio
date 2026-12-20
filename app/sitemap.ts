import type { MetadataRoute } from "next";
import { seoPages } from "./lib/seoPages";
import { navLinks, siteUrl } from "./lib/navigation";

// Only canonical, indexable pages. Do not include fictional standalone demos,
// API routes, redirects or the newsletter confirmation page.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set(["/", ...navLinks.map(({ href }) => href), ...seoPages.map(({ slug }) => "/" + slug), "/privacy", "/terms"]);
  return [...paths].map(path => ({ url: new URL(path, siteUrl).href }));
}
