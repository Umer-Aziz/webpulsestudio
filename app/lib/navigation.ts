import type { Metadata } from "next";

export const siteUrl = "https://www.webpulsestudio.co.uk";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/ai-automation", label: "AI & Automation" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

type SectionPath = (typeof navLinks)[number]["href"];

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
      title,
      description,
      url,
      siteName: "WebPulse Studio",
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
