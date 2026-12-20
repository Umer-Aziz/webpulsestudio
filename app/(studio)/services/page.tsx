import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import Services from "@/app/components/Services";

export const metadata = sectionMetadata(
  "/services",
  "Web Design and Development Services",
  "Explore custom website design, mobile development, local SEO, booking automation and website maintenance for businesses worldwide.",
);

export default function ServicesPage() {
  return (
    <>
      <Services />
      <ExploreWebPulse currentSection="services" />
    </>
  );
}
