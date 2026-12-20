import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import Contact from "@/app/components/Contact";

export const metadata = sectionMetadata(
  "/contact",
  "Contact WebPulse Studio",
  "Tell us about your website or automation project, request a quote or book a free strategy call with our UK-based team. We work with businesses worldwide.",
);

export default function ContactPage() {
  return (
    <>
      <div data-tour="Contact|Ready to talk? Let us know what you want to build.">
        <Contact />
      </div>
      <ExploreWebPulse />
    </>
  );
}
