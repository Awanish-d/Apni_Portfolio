import dynamic from "next/dynamic";
import IndexNavigation from "@/components/index-navigation";
import HeroSection from "@/components/hero-section";
import HeroStage from "@/components/hero-stage";
import IntroSection from "@/components/intro-section";
import StructuredData from "@/components/structured-data";

const DigitalUniverse = dynamic(() => import("@/components/digital-universe"));
const JourneyTimeline = dynamic(() => import("@/components/journey-timeline"));
const FeaturedWork = dynamic(() => import("@/components/featured-work"));
const CapabilitiesSection = dynamic(
  () => import("@/components/capabilities-section")
);
const ContactSection = dynamic(() => import("@/components/contact-section"));
const SiteFooter = dynamic(() => import("@/components/site-footer"));

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#EDEDED] antialiased">
      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#E85B28] focus:px-4 focus:py-2 focus:font-condensed focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-[#050505]"
      >
        Skip to main content
      </a>

      {/* Structured Data: WebSite, ProfilePage, Person & Projects JSON-LD */}
      <StructuredData />

      {/* Global subtle film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Fixed site navigation */}
      <IndexNavigation />

      {/* Particle intro sequence */}
      <HeroSection />

      <main id="main-content">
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
