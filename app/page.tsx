import Hero from "@/app/components/Hero";
import TrustBar from "@/app/components/TrustBar";
import FeaturedLiveProject from "@/app/components/FeaturedLiveProject";
import HowItWorks from "@/app/components/HowItWorks";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import SectionMotion from "@/app/components/SectionMotion";
import TourCompanion from "@/app/components/TourCompanion";
import Footer from "@/app/components/Footer";
import StructuredData, { HomePageSchema } from "@/app/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <HomePageSchema />
      <main>
        <SectionMotion />
        <Hero />
        <TrustBar />
        <TourCompanion>
          <HowItWorks />
          <FeaturedLiveProject />
          <ExploreWebPulse />
        </TourCompanion>
      </main>
      <Footer />
    </>
  );
}
