import type { Metadata } from "next";
import { sectionMetadata, siteUrl } from "../lib/navigation";
import { insightGuides } from "../lib/insightGuides";
import { seoPages } from "../lib/seoPages";
import { featureFor, projectFor } from "./showcase";

export function destinationMetadata(slug: string): Metadata {
  const page = seoPages.find((x) => x.slug === slug);
  if (!page) return {};
  const feature = featureFor(slug);
  const url = siteUrl + "/" + page.slug;
  const description = page.metaDescription;
  const guide = insightGuides.find(item => item.slug === slug);
  const images = guide ? [guide.cover.src] : feature ? [projectFor(feature.gallery[0]).src] : undefined;
  const title = page.metaTitle;
  return {
    ...sectionMetadata("/" + page.slug, title, description),
    openGraph: {
      title: `${title} | WebPulse Studio`,
      description,
      url,
      siteName: "WebPulse Studio",
      locale: "en_GB",
      ...(guide ? { type: "article" as const, publishedTime: guide.datePublished } : { type: "website" as const }),
      images: images ?? ["/opengraph-image"],
    },
    ...(images && {
      twitter: {
        card: "summary_large_image",
        title: `${title} | WebPulse Studio`,
        description,
        images,
      },
    }),
  };
}
