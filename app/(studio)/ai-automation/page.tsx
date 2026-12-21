import { PageSchema } from "@/app/components/StructuredData";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import { seoPages } from "@/app/lib/seoPages";
import { aiServiceContent } from "@/app/lib/aiServiceContent";
import AIServices from "@/app/components/AIServices";

const title = "AI Automation Services | Agents & Workflows";
const description = "Explore custom AI agents, chatbots, RAG development, workflow automation, business process automation and AI integrations for businesses worldwide.";
export const metadata = sectionMetadata("/ai-automation", title, description);

export default function AIServicesPage() {
  return (
    <>
      <PageSchema path="/ai-automation" title={title} description={description} pageType="WebPage" service={{ name: "AI and business automation", catalog: seoPages.filter(page => !!aiServiceContent[page.slug]).map(page => ({ name: page.title, path: `/${page.slug}` })) }}/>
      <AIServices />
      <ExploreWebPulse currentSection="ai-automation" />
    </>
  );
}
