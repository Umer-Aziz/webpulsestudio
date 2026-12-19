import { sectionMetadata } from "@/app/lib/navigation";
import Pricing from "@/app/components/Pricing";
import Testimonials from "@/app/components/Testimonials";

export const metadata = sectionMetadata(
  "/pricing",
  "Website Packages and AI Pricing",
  "Compare website packages, monthly care plans and custom AI solutions. See what each includes and explore our founding client offer.",
);

export default function PricingPage() {
  return (
    <>
      <div data-tour="Pricing|Find a package or ask us about a tailored AI solution.">
        <Pricing />
      </div>
      <div data-tour="Client experience|Discover how we approach client relationships.">
        <Testimonials />
      </div>
    </>
  );
}
