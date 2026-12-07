import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageLoader from "@/components/PageLoader";
import WelcomeScreen from "@/components/WelcomeScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0F0F0F] text-[#F8F8F8] min-h-screen flex flex-col relative`}
      >
        {/* Animated Favicon Preloader on Reload */}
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
