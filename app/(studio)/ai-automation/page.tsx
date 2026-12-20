import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import AIServices from "@/app/components/AIServices";

export const metadata = sectionMetadata(
  "/ai-automation",
  "AI and Business Automation",
  "Explore chatbots, AI agents and workflow automation for businesses worldwide. Try an interactive example of how a customer enquiry moves through a workflow.",
);

export default function AIServicesPage() {
  return (
    <>
      <AIServices />
      <ExploreWebPulse currentSection="ai-automation" />
    </>
  );
}
