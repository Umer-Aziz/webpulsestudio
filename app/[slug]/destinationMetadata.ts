import type { Metadata } from "next";
import { sectionMetadata, siteUrl } from "../lib/navigation";
import { seoPages } from "../lib/seoPages";
import { featureFor, projectFor } from "./showcase";

export function destinationMetadata(slug: string): Metadata {
  const page = seoPages.find((x) => x.slug === slug);
  if (!page) return {};
  const feature = featureFor(slug);
  const url = siteUrl + "/" + page.slug;
  const description = feature?.intro ?? page.intro;
  const images = feature ? [projectFor(feature.gallery[0]).src] : undefined;
  const title = slug === "blog" ? "Website Planning Guide & Digital Marketing Insights" : page.title;
  return {
    ...sectionMetadata("/" + page.slug, title, description),
    openGraph: {
      title: `${title} | WebPulse Studio`,
      description,
      url,
      siteName: "WebPulse Studio",
      locale: "en_GB",
      type: "website",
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
