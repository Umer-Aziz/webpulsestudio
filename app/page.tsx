import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import TrustBar from "@/app/components/TrustBar";
import Footer from "@/app/components/Footer";
import { HomePageSchema } from "@/app/components/StructuredData";

export default function Home() {
  return (
    <>
      <HomePageSchema />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
      </main>
      <Footer />
    </>
  );
}
