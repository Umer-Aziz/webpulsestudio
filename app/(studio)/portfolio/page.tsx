import { PageSchema } from "@/app/components/StructuredData";
import { sectionMetadata } from "@/app/lib/navigation";
import Portfolio from "@/app/components/Portfolio";

const title = "Web Design Portfolio & Live Client Projects";
const description = "Explore WebPulse Studio’s live Reckon architecture website alongside eight original website design concepts across industries.";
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
