import { sectionMetadata } from "@/app/lib/navigation";
import Portfolio from "@/app/components/Portfolio";

export const metadata = sectionMetadata(
  "/portfolio",
  "Website Design Portfolio",
  "Browse website concepts for restaurants, dental practices, trades and other businesses, and see how we approach design and conversion.",
);

export default function PortfolioPage() {
  return (
    <div data-tour="Portfolio|Explore what your next digital project could look like.">
      <Portfolio />
    </div>
  );
}
