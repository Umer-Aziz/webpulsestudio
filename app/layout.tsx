import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import WebsiteAssistant from "@/app/components/WebsiteAssistant";
import Navbar from "@/app/components/Navbar";
import BackToTop from "@/app/components/BackToTop";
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
    default: "Web Design & AI Automation Agency UK | WebPulse Studio",
    template: "%s | WebPulse Studio",
  },
  description:
    "WebPulse Studio is a Leeds-based web design and AI automation agency serving UK and worldwide businesses. Websites from £499, AI agents, chatbots and workflows.",
  authors: [{ name: "WebPulse Studio" }],
  creator: "WebPulse Studio",
  publisher: "WebPulse Studio",
  alternates: {
    canonical: siteUrl + "/",
  },
  openGraph: {
    title: "Web Design & AI Automation Agency UK | WebPulse Studio",
    description:
      "WebPulse Studio is a Leeds-based web design and AI automation agency serving UK and worldwide businesses. Websites from £499, AI agents, chatbots and workflows.",
    type: "website",
    url: siteUrl + "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "WebPulse Studio – web design and AI automation" }],
    locale: "en_GB",
    siteName: "WebPulse Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & AI Automation Agency UK | WebPulse Studio",
    description:
      "WebPulse Studio is a Leeds-based web design and AI automation agency serving UK and worldwide businesses. Websites from £499, AI agents, chatbots and workflows.",
    images: ["/opengraph-image"],
    creator: "@webpulse_studio",
  },
  // Optional ownership tokens, supplied by the verified webmaster account.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION && { google: process.env.GOOGLE_SITE_VERIFICATION }),
    ...(process.env.BING_SITE_VERIFICATION && { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }),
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
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand-mark.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand-mark.png",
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
