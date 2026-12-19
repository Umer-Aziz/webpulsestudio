import { seoPages } from "./lib/seoPages";
import { MetadataRoute } from "next";

import { navLinks, siteUrl as BASE_URL } from "./lib/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navLinks.map(({ href }) => ({
      url: BASE_URL + href,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...seoPages.map(({ slug }) => ({
      url: `${BASE_URL}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
