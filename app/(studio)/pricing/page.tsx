import { PageSchema } from "@/app/components/StructuredData";
import { sectionMetadata } from "@/app/lib/navigation";
import Pricing from "@/app/components/Pricing";

const title = "Website Design Prices & AI Automation Packages";
const description = "Compare UK website packages from £499, £999 and £1,999, monthly website care from £149 and tailored AI automation quotes. See what each package includes.";
export const metadata = sectionMetadata("/pricing", title, description);

export default function PricingPage() {
  return (
    <>
      <PageSchema path="/pricing" title={title} description={description} pageType="WebPage"/>
    <div data-tour="Pricing|Find a package or ask us about a tailored AI solution.">
      <Pricing />
    </div>
    </>
  );
}
