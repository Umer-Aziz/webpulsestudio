import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import About from "@/app/components/About";

const title = "About Our UK Web Design & AI Agency";
const description = "Meet WebPulse Studio, the trading name of Aurapulse Ltd. We deliver bespoke web design, AI agents and business automation across the UK and worldwide.";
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
