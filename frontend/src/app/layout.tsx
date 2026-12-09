import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageLoader from "@/components/PageLoader";
import WelcomeScreen from "@/components/WelcomeScreen";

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
  title: "Software House in Peshawar | Web, App, AI & SEO Services | Orvix Studio",
  description:
    "Orvix Studio is an SECP-registered software house in Peshawar offering web development, mobile apps, custom software, ERP, AI automation, SEO, and digital marketing services across Pakistan.",
  icons: {
    icon: "/images/icon.png",
    shortcut: "/images/icon.png",
    apple: "/images/icon.png",
  },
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
        {/* Brand Emblem Preloader */}
        <PageLoader />

        {/* First-Time Welcome Intro Screen */}
        <WelcomeScreen />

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
