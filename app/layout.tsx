import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import BackToTop from "@/app/components/BackToTop";
import StructuredData from "@/app/components/StructuredData";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Webpulse Studio | Web Design Agency Leeds, Yorkshire",
    template: "%s | Webpulse Studio",
  },
  description:
    "Web design agency Leeds & Yorkshire. Custom websites from £499 that rank on Google, drive enquiries & convert visitors into customers. 50+ businesses trust us. Free strategy call.",
  authors: [{ name: "Webpulse Studio" }],
  creator: "Webpulse Studio",
  publisher: "Webpulse Studio",
  alternates: {
    canonical: "https://webpulsestudio.co.uk",
  },
  openGraph: {
    title: "Webpulse Studio | Web Design Agency Leeds, Yorkshire",
    description:
      "Custom websites from £499 that rank on Google & convert visitors into customers. Leeds & Yorkshire web design agency. Free strategy call.",
    type: "website",
    url: "https://webpulsestudio.co.uk",
    locale: "en_GB",
    siteName: "Webpulse Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webpulse Studio | Web Design Agency Leeds",
    description:
      "Custom websites from £499 that rank on Google & convert visitors into customers. Free strategy call.",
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
    <html lang="en-GB" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
      </head>
      <body className="antialiased overflow-x-hidden" suppressHydrationWarning>
        <Analytics/>
        <SpeedInsights/>
        <StructuredData />
        {children}
        <BackToTop />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
