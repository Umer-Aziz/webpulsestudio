import { PageSchema } from "@/app/components/StructuredData";
import { sectionMetadata } from "@/app/lib/navigation";
import Portfolio from "@/app/components/Portfolio";

const title = "Web Design Portfolio & Website Concepts";
const description = "Explore eight original website design concepts for restaurants, dental practices, trades, fashion, property and more. See WebPulse Studio's approach.";
export const metadata = sectionMetadata("/portfolio", title, description);

export default function PortfolioPage() {
  return (
    <>
      <PageSchema path="/portfolio" title={title} description={description} pageType="CollectionPage"/>
    <div data-tour="Portfolio|Explore what your next digital project could look like.">
      <Portfolio />
    </div>
    </>
  );
}
