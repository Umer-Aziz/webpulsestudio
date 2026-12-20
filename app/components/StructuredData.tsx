// Supply factual brand and page information to search engines.
import { siteUrl } from "../lib/navigation";

const HOME = siteUrl + "/";
const ORGANIZATION = HOME + "#organization";
const WEBSITE = HOME + "#website";
const context = "https://schema.org";
const email = "hello@webpulsestudio.co.uk";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const organization = {
  "@context": context,
  "@type": "Organization",
  "@id": ORGANIZATION,
  name: "WebPulse Studio",
  legalName: "Aurapulse Ltd",
  url: HOME,
  description: "UK-based web design, development and AI automation agency serving businesses worldwide.",
  logo: { "@type": "ImageObject", "@id": HOME + "#logo", url: siteUrl + "/brand-mark.png", width: 512, height: 512 },
  email,
  identifier: { "@type": "PropertyValue", propertyID: "UK company number", value: "16647513" },
  areaServed: [{ "@type": "Country", name: "United Kingdom" }, "Worldwide"],
  contactPoint: { "@type": "ContactPoint", email, contactType: "customer service", availableLanguage: "English" },
  sameAs: [
    "https://www.facebook.com/webpulsestudio.co.uk",
    "https://instagram.com/webpulse_studio",
    "https://x.com/webpulse_studio",
    "https://www.linkedin.com/company/webpulsestudio",
  ],
  knowsAbout: ["Web design", "Website development", "Search engine optimisation", "Website maintenance", "AI agents", "AI chatbots", "Retrieval-augmented generation", "Business automation"],
};

const website = {
  "@context": context,
  "@type": "WebSite",
  "@id": WEBSITE,
  url: HOME,
  name: "WebPulse Studio",
  alternateName: "WebPulse",
  publisher: { "@id": ORGANIZATION },
  inLanguage: "en-GB",
};

export function HomePageSchema() {
  return <JsonLd data={{
    "@context": context,
    "@type": "WebPage",
    "@id": HOME + "#webpage",
    url: HOME,
    name: "Web Design & AI Automation Agency UK | WebPulse Studio",
    description: "WebPulse Studio is a Leeds-based web design and AI automation agency serving UK and worldwide businesses. Websites from £499, AI agents, chatbots and workflows.",
    isPartOf: { "@id": WEBSITE },
    about: { "@id": ORGANIZATION },
    inLanguage: "en-GB",
  }} />;
}

type PageSchemaProps = {
  path: string;
  title: string;
  description: string;
  pageType?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  parent?: { path: string; name: string };
  service?: { name: string; area?: string };
};

export function PageSchema({ path, title, description, pageType = "WebPage", parent, service }: PageSchemaProps) {
  const url = new URL(path, siteUrl).href;
  const crumbs = [{ name: "Home", item: HOME }, ...(parent ? [{ name: parent.name, item: new URL(parent.path, siteUrl).href }] : []), { name: title, item: url }];
  const data = {
    "@context": context, "@type": pageType, "@id": url + "#webpage",
    url, name: title, description, inLanguage: "en-GB",
    isPartOf: { "@id": WEBSITE },
    publisher: { "@id": ORGANIZATION },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    },
    ...(service && { mainEntity: {
      "@type": "Service", "@id": url + "#service",
      name: service.name, description, url,
      provider: { "@id": ORGANIZATION },
      areaServed: service.area || "Worldwide",
    } }),
  };
  return <JsonLd data={data}/>;
}

export default function StructuredData() {
  // Organisation and website identity belong on the home page, not duplicated
  // as distinct businesses on every landing page.
  return <><JsonLd data={organization}/><JsonLd data={website}/></>;
}
