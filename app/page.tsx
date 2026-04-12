import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import TrustBar from "@/app/components/TrustBar";
import Services from "@/app/components/Services";
import HowItWorks from "@/app/components/HowItWorks";
import Portfolio from "@/app/components/Portfolio";
import Pricing from "@/app/components/Pricing";
import Testimonials from "@/app/components/Testimonials";
import About from "@/app/components/About";
import FAQ from "@/app/components/FAQ";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
