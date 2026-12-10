import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesMarquee from "@/components/ServicesMarquee";
import LocationPresenceSection from "@/components/LocationPresenceSection";
import FooterCTASection from "@/components/FooterCTASection";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Orvix Studio | Software House in Peshawar",
  description:
    "Orvix Studio is an SECP-registered software house in Peshawar offering custom websites, mobile apps, ERP & CRM systems, AI automation, SEO, and digital marketing across Pakistan.",
  alternates: {
    canonical: "/",
  },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "Orvix Studio | Software House in Peshawar",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  description:
    "SECP-registered software house in Peshawar delivering web platforms, mobile apps, custom ERP & CRM software, AI automation, and SEO growth.",
};

export default function Home() {
  return (
    <div className="home-page w-full bg-(--surface-canvas) text-(--text-primary)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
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
