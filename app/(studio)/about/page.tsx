import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import { sectionMetadata } from "@/app/lib/navigation";
import About from "@/app/components/About";

export const metadata = sectionMetadata(
  "/about",
  "About Our Leeds Studio",
  "Meet WebPulse Studio and learn how our UK-based team designs and develops websites for growing businesses worldwide.",
);

export default function AboutPage() {
  return (
    <>
      <div data-tour="About|Meet the studio behind your next project.">
        <About />
      </div>
      <ExploreWebPulse />
    </>
  );
}
