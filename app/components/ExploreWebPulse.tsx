import { seoPages } from "@/app/lib/seoPages";
import ServiceIndex from "./ServiceIndex";

const guideLinkTitles: Record<string, string> = {
  "ai-agent-vs-chatbot": "AI agent vs chatbot",
  "ai-automation-readiness-checklist": "AI automation readiness checklist",
};

export default function ExploreWebPulse({
  currentSection,
}: {
  currentSection?: "services" | "ai-automation";
}) {
  const groups = [
    {
      title: "Web Design", art: "design",
      description: "Modern websites for businesses worldwide.",
      href: currentSection === "services" ? "#services" : "/services",
      slugs: [
        "web-design-leeds",
        "web-design-sheffield",
        "web-design-bradford",
        "web-design-york",
      ],
    },
    {
      title: "AI Automation", art: "automation",
      description: "Save time and connect your business systems.",
      href: currentSection === "ai-automation" ? "#ai-automation" : "/ai-automation",
      slugs: [],
    },
    {
      title: "Guides & Resources", art: "guides",
      description: "Practical resources and industry expertise.",
      href: "/blog",
      slugs: [
        "websites-for-plumbers",
        "websites-for-restaurants",
        "websites-for-dentists",
        "local-seo",
        "website-maintenance",
        "website-planning-guide",
        "ai-agent-vs-chatbot",
        "ai-automation-readiness-checklist",
      ],
    },
  ].map(({ slugs, ...group }) => ({
    ...group,
    links: seoPages.filter(page => slugs.includes(page.slug))
      .map(({ slug, title }) => ({ slug, title: guideLinkTitles[slug] ?? title })),
  }));

  return (
    <section
      id="explore"
      data-nav-theme="dark"
      data-static-headings="true"
      data-tour="Explore WebPulse|Explore our services and practical guides."
      aria-labelledby="explore-title"
    >
      <ServiceIndex groups={groups} initial={currentSection === "services" ? 0 : 1} />
    </section>
  );
}
