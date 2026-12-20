import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import Services from "@/app/components/Services";

const title = "Web Design & Development Services UK";
const description = "Bespoke web design, mobile-responsive development, SEO and ongoing website support for UK and international businesses.";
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
