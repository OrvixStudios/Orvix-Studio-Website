import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesMarquee from "@/components/ServicesMarquee";
import LocationPresenceSection from "@/components/LocationPresenceSection";
import FooterCTASection from "@/components/FooterCTASection";

export default function Home() {
  return (
    <div className="home-page w-full bg-(--surface-canvas) text-(--text-primary)">
      <HeroSection />
      <ServicesMarquee />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <LocationPresenceSection />
      <FooterCTASection />
    </div>
  );
}
