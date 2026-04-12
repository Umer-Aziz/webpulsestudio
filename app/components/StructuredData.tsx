// Server component — renders JSON-LD structured data for SEO.
// Google uses these schemas for rich results, local pack, and business knowledge panels.

const BASE_URL = "https://webpulsestudio.co.uk";
const LOGO_URL = `${BASE_URL}/opengraph-image`;
const EMAIL = "hello@webpulsestudio.co.uk";

/* ─── 1. Organization ─────────────────────────────────────────────
   Tells Google who we are as a company — used for Knowledge Panel
   and brand recognition across the web.
─────────────────────────────────────────────────────────────────── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Webpulse Studio",
  legalName: "Webpulse Studio Ltd",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#logo`,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    width: 1200,
    height: 630,
    caption: "Webpulse Studio — Web Design Agency Leeds",
  },
  image: { "@id": `${BASE_URL}/#logo` },
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Leeds",
    addressRegion: "West Yorkshire",
    addressCountry: "GB",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: EMAIL,
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: "English",
    },
  ],
  sameAs: [
    "https://www.facebook.com/webpulsestudio",
    "https://www.instagram.com/webpulsestudio",
    "https://www.linkedin.com/company/webpulsestudio",
  ],
};

/* ─── 2. LocalBusiness / ProfessionalService ──────────────────────
   The most important schema for local SEO. Powers the Google Maps
   local pack, "near me" queries, and rich business results.
─────────────────────────────────────────────────────────────────── */
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${BASE_URL}/#business`,
  name: "Webpulse Studio",
  description:
    "Professional web design agency based in Leeds, Yorkshire. We build fast, beautiful websites that convert visitors into customers for local businesses across Yorkshire and the UK.",
  url: BASE_URL,
  email: EMAIL,
  image: LOGO_URL,
  logo: LOGO_URL,
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Bank Transfer, Card",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Leeds",
    addressRegion: "West Yorkshire",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 53.7996,
    longitude: -1.5491,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Leeds" },
    { "@type": "City", name: "Bradford" },
    { "@type": "City", name: "Sheffield" },
    { "@type": "City", name: "York" },
    { "@type": "City", name: "Harrogate" },
    { "@type": "City", name: "Wakefield" },
    { "@type": "City", name: "Huddersfield" },
    { "@type": "City", name: "Hull" },
    { "@type": "AdministrativeArea", name: "West Yorkshire" },
    { "@type": "AdministrativeArea", name: "South Yorkshire" },
    { "@type": "AdministrativeArea", name: "North Yorkshire" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  knowsAbout: [
    "Web Design",
    "Website Development",
    "SEO Optimisation",
    "Local SEO",
    "Mobile Responsive Design",
    "E-commerce Websites",
    "WordPress",
    "Lead Generation Websites",
    "Conversion Rate Optimisation",
    "Google Business Profile",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Design & Digital Services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Starter Website Package",
        description: "5-page custom website with mobile responsive design and basic SEO",
        price: "499",
        priceCurrency: "GBP",
        itemOffered: {
          "@type": "Service",
          name: "Starter Website Design Leeds",
          description: "Professional 5-page website for solo founders and early-stage local businesses",
        },
      },
      {
        "@type": "Offer",
        name: "Business Website Package",
        description: "Up to 10-page bespoke website with advanced SEO and booking system",
        price: "999",
        priceCurrency: "GBP",
        itemOffered: {
          "@type": "Service",
          name: "Business Website Design Leeds",
          description: "Premium bespoke website for established businesses ready to scale enquiries",
        },
      },
      {
        "@type": "Offer",
        name: "Pro Website Package",
        description: "Unlimited pages with custom functionality, e-commerce and premium SEO",
        price: "1999",
        priceCurrency: "GBP",
        itemOffered: {
          "@type": "Service",
          name: "Pro Website Design Leeds",
          description: "Full performance website package for ambitious Yorkshire brands",
        },
      },
      {
        "@type": "Offer",
        name: "Website Care Plan",
        description: "Monthly security, updates, backups and performance monitoring",
        price: "149",
        priceCurrency: "GBP",
        itemOffered: {
          "@type": "Service",
          name: "Website Maintenance Leeds",
          description: "Ongoing website care plan keeping your site secure and up to date",
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Sarah Thompson" },
      reviewBody:
        "Webpulse Studio completely transformed our online presence. Within six weeks of launch we'd tripled our enquiry volume and our Google rating climbed to 4.9 stars. The process was so easy — they just got on with it.",
      datePublished: "2024-06-01",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Mike Henderson" },
      reviewBody:
        "Since Webpulse built my site I'm on page one of Google for 'emergency plumber Bradford' and my phone hasn't stopped. Best money I've ever spent on the business.",
      datePublished: "2024-07-01",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Emma Clarke" },
      reviewBody:
        "Webpulse gave us a site that felt genuinely premium — our online bookings went up 89% and we were featured in the local press. Couldn't recommend them more highly.",
      datePublished: "2024-08-01",
    },
  ],
};

/* ─── 3. WebSite ──────────────────────────────────────────────────
   Helps Google understand the site structure and enables Sitelinks
   Searchbox in search results.
─────────────────────────────────────────────────────────────────── */
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "Webpulse Studio",
  description:
    "Web design agency Leeds & Yorkshire — custom websites that rank on Google and convert visitors into customers.",
  publisher: { "@id": `${BASE_URL}/#organization` },
  inLanguage: "en-GB",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

/* ─── 4. WebPage (home) ───────────────────────────────────────────
   Marks the homepage explicitly so Google understands page type
   and associates it with the business entity.
─────────────────────────────────────────────────────────────────── */
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#webpage`,
  url: BASE_URL,
  name: "Webpulse Studio | Web Design Agency Leeds, Yorkshire",
  description:
    "Web design agency Leeds & Yorkshire. Custom websites from £499 that rank on Google, drive enquiries & convert visitors into customers.",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  about: { "@id": `${BASE_URL}/#business` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
    ],
  },
  inLanguage: "en-GB",
  datePublished: "2024-01-01",
  dateModified: new Date().toISOString().split("T")[0],
};

export default function StructuredData() {
  const schemas = [
    organizationSchema,
    localBusinessSchema,
    websiteSchema,
    webPageSchema,
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
