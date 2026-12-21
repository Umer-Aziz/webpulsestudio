import { insightGuides } from "../lib/insightGuides";
import { seoPages } from "../lib/seoPages";
import { featureFor, projectFor, type Feature } from "./showcase";
import BlogHub, { type Resource } from "./BlogHub";

// Reuse the real guides and design concepts; do not invent posts, authors or publication dates.
export default function BlogDestination({ feature, title }: { feature: Feature; title: string }) {
  const slugs = ["blog", ...feature.related];
  const resources: Resource[] = slugs.flatMap<Resource>(slug => {
    const page = seoPages.find(item => item.slug === slug);
    const guide = featureFor(slug);
    if (!page || !guide) return [];
    const category = slug === "blog" ? "Planning" : slug === "local-seo" ? "SEO" : slug === "website-maintenance" ? "Maintenance" : "Web design";
    return [{ id: slug, title: page.title, description: guide.intro, category, href: slug === "blog" ? "#checklist" : `/${slug}`, image: projectFor(guide.gallery[0]), kind: "Guide" }];
  });
  resources.push({ id: "ai-automation", title: "AI & Automation", description: "Explore connected AI agents, chatbots and workflow automation for your business.", category: "AI & automation", href: "/ai-automation", kind: "Service overview" });
  resources.push(...insightGuides.map((guide): Resource => ({ id: guide.slug, title: guide.title, description: guide.intro, category: "AI & automation", href: `/${guide.slug}`, image: { name: guide.title, sector: "AI & automation", ...guide.cover }, featured: false, kind: "Guide" })));
  return <BlogHub title={title} feature={feature} resources={resources} projects={feature.gallery.map(projectFor)}/>;
}
