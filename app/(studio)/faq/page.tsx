import { sectionMetadata } from "@/app/lib/navigation";
import FAQ from "@/app/components/FAQ";

export const metadata = sectionMetadata(
  "/faq",
  "Frequently Asked Questions",
  "Find answers about website costs, timelines, support and what to expect when working with WebPulse Studio.",
);

export default function FAQPage() {
  return (
    <div data-tour="Questions|Have a question? Start with these answers.">
      <FAQ />
    </div>
  );
}
