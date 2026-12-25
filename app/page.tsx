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

      {/* Restored subtle global film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Architectural Fixed Navigation */}
      <IndexNavigation />

      {/* Approved Cinematic Particle Intro (PROTECTED — unmodified) */}
      <HeroSection />

      <main>
        {/* Opening Stage: Monumental Distressed AWANISH-D + Portrait */}
        <HeroStage />

        {/* Scene 02: Interactive Creative Universe (Canvas Ribbon + 10 3D Floating Cards) */}
        <DigitalUniverse />

        {/* Scene 03: Interactive Celestial Dial Process Timeline */}
        <JourneyTimeline />

        {/* Scene 04: Flagship AnzoBite™ Case Study + Fetchora + Project Atlas */}
        <FeaturedWork />

        {/* Scene 05: All 7 Services Visibly Rendered */}
        <CapabilitiesSection />

        {/* Profile, Philosophy, Verified Experience & Skills */}
        <IntroSection />

        {/* Direct Verified Contact & Brief Composer */}
        <ContactSection />
      </main>

      {/* Scene 06: Monumental Ember Poster Finale (Portrait-Free AWANISH-D) */}
      <SiteFooter />
    </div>
  );
}
