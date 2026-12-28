import { PageSchema } from "@/app/components/StructuredData";
import { notFound } from "next/navigation";
import { seoPages } from "@/app/lib/seoPages";
import BlogDestination from "../../[slug]/BlogDestination";
import { destinationMetadata } from "../../[slug]/destinationMetadata";
import { featureFor } from "../../[slug]/showcase";

export const metadata = destinationMetadata("blog");

export default function BlogPage() {
  const page = seoPages.find(item => item.slug === "blog");
  const feature = featureFor("website-planning-guide");
  if (!page || !feature) notFound();
  return <><PageSchema path="/blog" title={page.title} description={page.intro} pageType="CollectionPage"/><BlogDestination feature={feature}/></>;
}
