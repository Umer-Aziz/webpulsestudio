import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import About from "@/app/components/About";

const title = "About Our Leeds Web Design & AI Studio";
const description = "Meet WebPulse Studio, a UK-based digital agency designing high-performing websites and AI automation for businesses in Yorkshire and worldwide.";
export const metadata = sectionMetadata("/about", title, description);

export default function AboutPage() {
  return (
    <>
      <PageSchema path="/about" title={title} description={description} pageType="AboutPage"/>
      <div data-tour="About|Meet the studio behind your next project.">
        <About />
      </div>
      <ExploreWebPulse />
    </>
  );
}
