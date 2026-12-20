import { PageSchema } from "@/app/components/StructuredData";
import { sectionMetadata } from "@/app/lib/navigation";
import FAQ from "@/app/components/FAQ";

const title = "Web Design & AI Automation FAQs";
const description = "Answers to common questions about website design pricing, delivery times, maintenance, AI automation and working with WebPulse Studio.";
export const metadata = sectionMetadata("/faq", title, description);

export default function FAQPage() {
  return (
    <>
      <PageSchema path="/faq" title={title} description={description} pageType="WebPage"/>
    <div data-tour="Questions|Have a question? Start with these answers.">
      <FAQ />
    </div>
    </>
  );
}
