import type { Metadata } from "next";
import { Inter } from "next/font/google";
import BackToTop from "@/app/components/BackToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webpulse Studio | Web Design Agency Leeds, Yorkshire",
  description:
    "Professional web design agency based in Leeds, Yorkshire. We build fast, beautiful websites that convert visitors into customers for local businesses across Yorkshire and the UK.",
  keywords:
    "web design Leeds, web design Yorkshire, web agency Leeds, website design Yorkshire, local business websites UK",
  authors: [{ name: "Webpulse Studio" }],
  openGraph: {
    title: "Webpulse Studio | Web Design Agency Leeds, Yorkshire",
    description:
      "Professional web design for Yorkshire businesses — custom websites, SEO & mobile responsive design.",
    type: "website",
    locale: "en_GB",
    siteName: "Webpulse Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webpulse Studio | Web Design Agency Leeds",
    description:
      "Professional web design for Yorkshire businesses — custom websites, SEO & mobile responsive design.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="antialiased overflow-x-hidden">
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
