import SectionMotion from "@/app/components/SectionMotion";
import TourCompanion from "@/app/components/TourCompanion";

// Both observers need fresh targets when the visitor switches pages.
export default function StudioTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <SectionMotion />
      <TourCompanion>{children}</TourCompanion>
    </main>
  );
}
