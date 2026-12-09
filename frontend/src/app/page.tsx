import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesMarquee from "@/components/ServicesMarquee";
import FAQSection from "@/components/FAQSection";
import AreasWeServeSection from "@/components/AreasWeServeSection";
import LocalProofSection from "@/components/LocalProofSection";
import FooterCTASection from "@/components/FooterCTASection";

export default function Home() {
  return (
    <div className="home-page w-full bg-(--surface-canvas) text-(--text-primary)">
      <HeroSection />
      <ServicesMarquee />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <LocalProofSection />
      <AreasWeServeSection />
      <FAQSection />
      <FooterCTASection />
    </div>
  );
}
