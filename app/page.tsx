import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import TrustBar from "@/app/components/TrustBar";
import HowItWorks from "@/app/components/HowItWorks";
import ExploreWebPulse from "@/app/components/ExploreWebPulse";
import SectionMotion from "@/app/components/SectionMotion";
import TourCompanion from "@/app/components/TourCompanion";
import Footer from "@/app/components/Footer";
import { HomePageSchema } from "@/app/components/StructuredData";

export default function Home() {
  return (
    <>
      <HomePageSchema />
      <Navbar />
      <main>
        <SectionMotion />
        <Hero />
        <TrustBar />
        <TourCompanion>
          <div data-tour="Our process|I can guide you through our four-step process.">
            <HowItWorks />
          </div>
          <ExploreWebPulse />
        </TourCompanion>
      </main>
      <Footer />
    </>
  );
}
