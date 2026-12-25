import IndexNavigation from "@/components/index-navigation";
import HeroSection from "@/components/hero-section";
import HeroStage from "@/components/hero-stage";
import DigitalUniverse from "@/components/digital-universe";
import JourneyTimeline from "@/components/journey-timeline";
import FeaturedWork from "@/components/featured-work";
import CapabilitiesSection from "@/components/capabilities-section";
import IntroSection from "@/components/intro-section";
import ContactSection from "@/components/contact-section";
import SiteFooter from "@/components/site-footer";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#EDEDED] antialiased">
      {/* Structured Data: WebSite, ProfilePage, and Person JSON-LD */}
      <StructuredData />

      {/* Global subtle film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Fixed site navigation */}
      <IndexNavigation />

      {/* Particle intro sequence */}
      <HeroSection />

      <main>
        {/* Opening Stage: AWANISH-D wordmark and portrait */}
        <HeroStage />

        {/* Scene 02: Interactive Creative Universe */}
        <DigitalUniverse />

        {/* Scene 03: Interactive Process Timeline */}
        <JourneyTimeline />

        {/* Scene 04: AnzoBite™ Flagship Case Study & Selected Projects */}
        <FeaturedWork />

        {/* Scene 05: Services Ledger */}
        <CapabilitiesSection />

        {/* Profile, Principles, Experience & Skills */}
        <IntroSection />

        {/* Contact & Mailto Brief Composer */}
        <ContactSection />
      </main>

      {/* Scene 06: Closing Poster Footer */}
      <SiteFooter />
    </div>
  );
}
