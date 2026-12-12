import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import WebsiteAssistant from "@/app/components/WebsiteAssistant";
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
    default: "Webpulse Studio | Web Design & AI Automation Agency Leeds",
    template: "%s | Webpulse Studio",
  },
  description:
    "Web design, AI agents, chatbots and business automation for UK businesses. Based in Leeds, Yorkshire. Book a free strategy call.",
  authors: [{ name: "Webpulse Studio" }],
  creator: "Webpulse Studio",
  publisher: "Webpulse Studio",
  alternates: {
    canonical: "https://webpulsestudio.co.uk",
  },
  openGraph: {
    title: "Webpulse Studio | Web Design & AI Automation Agency Leeds",
    description:
      "Custom websites, AI agents and business automation for UK businesses. Leeds & Yorkshire web design agency. Free strategy call.",
    type: "website",
    url: "https://webpulsestudio.co.uk",
    locale: "en_GB",
    siteName: "Webpulse Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webpulse Studio | Web Design & AI Automation Leeds",
    description:
      "Custom websites, AI agents and business automation for UK businesses. Free strategy call.",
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
        <script dangerouslySetInnerHTML={{__html: `(()=>{const nav=performance.getEntriesByType("navigation")[0];if(nav?.type!=="reload")return;history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);const top=()=>window.scrollTo({top:0,left:0,behavior:"instant"});top();window.addEventListener("pageshow",top,{once:true});})();`}} />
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
        <WebsiteAssistant />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
