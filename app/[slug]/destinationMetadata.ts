import type { Metadata } from "next";
import { siteUrl } from "../lib/navigation";
import { seoPages } from "../lib/seoPages";
import { featureFor, projectFor } from "./showcase";

export function destinationMetadata(slug: string): Metadata {
  const page = seoPages.find((x) => x.slug === slug);
  if (!page) return {};
  const feature = featureFor(slug);
  const url = siteUrl + "/" + page.slug;
  const description = feature?.intro ?? page.intro;
  const images = feature ? [projectFor(feature.gallery[0]).src] : undefined;
  return {
    title: page.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description,
      url,
      ...(images && { images }),
    },
    ...(images && {
      twitter: {
        card: "summary_large_image",
        title: page.title,
        description,
        images,
      },
    }),
  };
}
