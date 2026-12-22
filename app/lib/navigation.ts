import type { Metadata } from "next";

export const siteUrl = "https://www.webpulsestudio.co.uk";
export const brandName = "WebPulse Studio";
export const homeTitle = "WebPulse Studio | Web Design & AI Automation UK";
export const homeDescription = "WebPulse Studio (Aurapulse Ltd) is a UK web design and AI automation agency serving Leeds and beyond. Bespoke websites, SEO, AI agents and chatbots.";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/ai-automation", label: "AI & Automation" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

type SectionPath = string;

export function sectionMetadata(
  path: SectionPath,
  title: string,
  description: string,
): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | WebPulse Studio`,
      description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "WebPulse Studio" }],
      siteName: "WebPulse Studio",
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | WebPulse Studio`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
