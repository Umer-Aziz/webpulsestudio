import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import AIServices from "@/app/components/AIServices";

const title = "AI Automation Agency UK | AI Agents & Chatbots";
const description = "Build AI agents, customer support chatbots, RAG knowledge assistants and workflow automation with WebPulse Studio. Custom solutions for businesses worldwide.";
export const metadata = sectionMetadata("/ai-automation", title, description);

export default function AIServicesPage() {
  return (
    <>
      <PageSchema path="/ai-automation" title={title} description={description} pageType="WebPage" service={{ name: "AI and business automation" }}/>
      <AIServices />
      <ExploreWebPulse currentSection="ai-automation" />
    </>
  );
}
