import Navbar from "@/components/ui/Navbar";
import SpaceBackdrop from "@/components/animations/SpaceBackdrop";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import TrustedBy from "@/components/sections/TrustedBy";
import Features from "@/components/sections/Features";
import DeveloperExperience from "@/components/sections/DeveloperExperience";
import ApiShowcase from "@/components/sections/ApiShowcase";
import Security from "@/components/sections/Security";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* One continuous space sequence: the Earth scene and the
            payment journey share a single starfield universe, so
            scrolling from one into the other never crosses a seam. */}
        <div className="relative">
          <SpaceBackdrop />
          <div className="relative z-10">
            <Hero />
            <HowItWorks />
          </div>
          {/* The sequence closes softly into the rest of the page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-b from-transparent via-night/60 to-night"
          />
        </div>

        <TrustedBy />
        <Features />
        <DeveloperExperience />
        <ApiShowcase />
        <Security />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
