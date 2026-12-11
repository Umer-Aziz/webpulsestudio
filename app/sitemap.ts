import { seoPages } from "./lib/seoPages";
import { MetadataRoute } from "next";

const BASE_URL = "https://webpulsestudio.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...seoPages.map(({slug}) => ({url: `${BASE_URL}/${slug}`, changeFrequency: "monthly" as const, priority: 0.7})),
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
