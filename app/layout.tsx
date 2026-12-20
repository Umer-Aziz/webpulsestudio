import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import WebsiteAssistant from "@/app/components/WebsiteAssistant";
import Navbar from "@/app/components/Navbar";
import BackToTop from "@/app/components/BackToTop";
import StructuredData from "@/app/components/StructuredData";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { navLinks, siteUrl } from "./lib/navigation";
import "./globals.css";
import { CurrencyProvider } from "./components/CurrencyProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Old bookmarks use fragments, which are never sent to the server.
// Resolve them before the homepage loader mounts, preserving campaign queries.
const legacySections = {
  ...Object.fromEntries(navLinks.map(({ href }) => ["/#" + href.slice(1), href])),
  "/#testimonials": "/pricing#testimonials",
  "/services#process": "/#process",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Webpulse Studio | Web Design & AI Automation Worldwide",
    template: "%s | Webpulse Studio",
  },
  description:
    "Web design, AI agents, chatbots and business automation for businesses worldwide. UK-based in Leeds, Yorkshire. Book a free strategy call.",
  authors: [{ name: "Webpulse Studio" }],
  creator: "Webpulse Studio",
  publisher: "Webpulse Studio",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Webpulse Studio | Web Design & AI Automation Worldwide",
    description:
      "Custom websites, AI agents and business automation for businesses worldwide. UK-based digital agency in Leeds. Free strategy call.",
    type: "website",
    url: siteUrl,
    locale: "en_GB",
    siteName: "Webpulse Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webpulse Studio | Web Design & AI Automation Worldwide",
    description:
      "Custom websites, AI agents and business automation for businesses worldwide. UK-based studio. Free strategy call.",
    images: ["/opengraph-image"],
    creator: "@webpulsestudio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (() => {
            if (location.hash) {
              const target = ${JSON.stringify(legacySections)}[location.pathname + location.hash];
              if (typeof target === "string") {
                const url = new URL(target, location.origin);
                url.search = location.search;
                location.replace(url);
                return;
              }
            }
            if (location.hash || performance.getEntriesByType("navigation")[0]?.type !== "reload") return;
            history.scrollRestoration = "manual";
            const top = () => window.scrollTo({top: 0, left: 0, behavior: "instant"});
            top();
            window.addEventListener("pageshow", top, {once: true});
          })();
        `,
          }}
        />
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
      </head>
      <body className="antialiased overflow-x-hidden" suppressHydrationWarning>
        <Analytics />
        <SpeedInsights />
        <StructuredData />
        <CurrencyProvider>
        <Navbar />
        {children}
        <BackToTop />
        <WebsiteAssistant />
        </CurrencyProvider>
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
