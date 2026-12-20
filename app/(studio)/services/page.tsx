import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import Services from "@/app/components/Services";

const title = "Bespoke Web Design & Development Services";
const description = "Custom website design, responsive development, technical SEO, booking integrations and website care for UK and worldwide businesses.";
export const metadata = sectionMetadata("/services", title, description);

export default function ServicesPage() {
  return (
    <>
      <PageSchema path="/services" title={title} description={description} pageType="WebPage" service={{ name: "Web design and development" }}/>
      <Services />
      <ExploreWebPulse currentSection="services" />
    </>
  );
}
