import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/siteConfig";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageLoader from "@/components/PageLoader";
import WebVitalsReporter from "@/components/WebVitalsReporter";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Orvix Studio | Software House in Peshawar",
  description:
    "Orvix Studio is an SECP-registered software house in Peshawar offering web development, mobile apps, custom software, ERP, AI automation, SEO, and digital marketing services across Pakistan.",
  alternates: {
    canonical: "/",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Orvix Studio",
    title: "Orvix Studio | Software House in Peshawar",
    description:
      "SECP-registered software house in Peshawar building websites, mobile apps, custom ERP & CRM systems, AI automation, and SEO growth solutions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Orvix Studio software and digital growth studio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Orvix Studio | Software House in Peshawar",
    description:
      "Web development, mobile apps, custom software, ERP, AI automation & SEO services in Peshawar and worldwide.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/icon.png",
    shortcut: "/images/icon.png",
    apple: "/images/icon.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Orvix Studio",
      url: SITE_URL,
      logo: `${SITE_URL}/images/logoo.png`,
      image: `${SITE_URL}/images/icon.png`,
      email: "orviixstudio.bussiness@gmail.com",
      telephone: "+92-320-8334558",
      description:
        "SECP-registered software house in Peshawar delivering web development, mobile applications, custom ERP/CRM software, AI automation, and digital marketing.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Peshawar",
        addressRegion: "Khyber Pakhtunkhwa",
        addressCountry: "PK",
      },
      areaServed: [
        "Peshawar",
        "Islamabad",
        "Rawalpindi",
        "Lahore",
        "Faisalabad",
        "Karachi",
        "Pakistan",
        "Worldwide",
      ],
      sameAs: [
        "https://instagram.com/orvix2026",
        "https://facebook.com/orvixstudios",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Orvix Studio",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-(--surface-canvas) text-(--text-primary) min-h-screen flex flex-col relative`}
      >
        <WebVitalsReporter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {/* Brand Emblem Preloader */}
        <PageLoader />

        {/* Top Notification Bar */}
        <TopBar />

        {/* Header with Smooth Pill Shape Transition on Scroll */}
        <Header />

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Fixed Right Official WhatsApp Button */}
        <FloatingWhatsApp />

        {/* Clean, Organized Responsive Footer */}
        <Footer />
      </body>
    </html>
  );
}
