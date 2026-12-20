import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import Contact from "@/app/components/Contact";

const title = "Contact Our Web Design & AI Agency";
const description = "Get a free strategy call or request a quote for your website, chatbot, AI agent or business automation project. Contact WebPulse Studio in Leeds, UK.";
export const metadata = sectionMetadata("/contact", title, description);

export default function ContactPage() {
  return (
    <>
      <PageSchema path="/contact" title={title} description={description} pageType="ContactPage"/>
      <div data-tour="Contact|Ready to talk? Let us know what you want to build.">
        <Contact />
      </div>
      <ExploreWebPulse />
    </>
  );
}
