"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ArrowUp,
} from "lucide-react";

// Official WhatsApp icon with phone inside speech bubble
const MiniWhatsApp = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z"/>
  </svg>
);

const MiniFacebook = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const MiniInstagram = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
  </svg>
);

const MiniLinkedIn = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#101010] border-t border-[#222222] text-[#F8F8F8] pt-16 pb-8 relative z-30">
      <div className="max-w-7xl mx-auto px-7 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#242424]">
          {/* Column 1: Original Brand Logo & Social Pills */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Orvix Studio"
                width={160}
                height={44}
                className="h-10 w-auto object-contain object-left"
                style={{ maxHeight: "42px", width: "auto" }}
              />
            </Link>

            <p className="text-xs sm:text-sm text-[#F8F8F8]/70 leading-relaxed">
              A premier digital technology agency dedicated to engineering
              high-performance web solutions, mobile applications, custom software,
              and targeted SEO growth for modern enterprises.
            </p>

            {/* Circular Social Mini-Pills: WhatsApp, Facebook, Instagram, LinkedIn */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://wa.me/923208334558"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-[#202020] border border-[#2F2F2F] hover:border-[#06FBC0] hover:bg-[#06FBC0] hover:text-[#0F0F0F] text-[#F8F8F8] flex items-center justify-center transition-all duration-200"
              >
                <MiniWhatsApp />
              </a>

              <a
                href="https://facebook.com/orvixstudios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#202020] border border-[#2F2F2F] hover:border-[#1877F2] hover:bg-[#1877F2] text-[#F8F8F8] flex items-center justify-center transition-all duration-200"
              >
                <MiniFacebook />
              </a>

              <a
                href="https://instagram.com/orvix2026"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-[#202020] border border-[#2F2F2F] hover:border-[#e1306c] hover:bg-linear-to-tr hover:from-[#f09433] hover:to-[#bc1888] text-[#F8F8F8] flex items-center justify-center transition-all duration-200"
              >
                <MiniInstagram />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-[#202020] border border-[#2F2F2F] hover:border-[#0A66C2] hover:bg-[#0A66C2] text-[#F8F8F8] flex items-center justify-center transition-all duration-200"
              >
                <MiniLinkedIn />
              </a>
            </div>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F8F8F8]">
              QUICK LINKS
            </h4>
            <div className="h-0.5 w-8 bg-linear-to-r from-[#06FBC0] to-[#02F962] mt-1.5 mb-4 rounded-full"></div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#F8F8F8]/75">
              <li>
                <Link href="/" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> About Us
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Our Services
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Portfolio
                </Link>
              </li>
              <li>
                <Link href="#project-inquiry" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: OUR SERVICES */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F8F8F8]">
              OUR SERVICES
            </h4>
            <div className="h-0.5 w-8 bg-linear-to-r from-[#06FBC0] to-[#02F962] mt-1.5 mb-4 rounded-full"></div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#F8F8F8]/75">
              <li>
                <Link href="#web-dev" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Website Development
                </Link>
              </li>
              <li>
                <Link href="#software-custom" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Custom Software Development
                </Link>
              </li>
              <li>
                <Link href="#app-ios" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> App Development (iOS & Android)
                </Link>
              </li>
              <li>
                <Link href="#seo-local" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Local SEO & Technical SEO
                </Link>
              </li>
              <li>
                <Link href="#marketing-google" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Digital Marketing & Ads
                </Link>
              </li>
              <li>
                <Link href="#video-editing" className="hover:text-[#06FBC0] flex items-center gap-1.5 transition-colors">
                  <span className="text-[#06FBC0] font-bold">&rsaquo;</span> Video Editing & Content Writing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT & HEADQUARTERS */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#F8F8F8]">
                CONTACT & HEADQUARTERS
              </h4>
              <div className="h-0.5 w-8 bg-linear-to-r from-[#06FBC0] to-[#02F962] mt-1.5 mb-4 rounded-full"></div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#F8F8F8]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#06FBC0] shrink-0 mt-0.5" />
                <span>Peshawar, Pakistan</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#06FBC0] shrink-0" />
                <a href="tel:+923208334558" className="hover:text-[#06FBC0] transition-colors">
                  +92 320 8334558
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#06FBC0] shrink-0" />
                <a href="mailto:Orvixstack@gmail.com" className="hover:text-[#06FBC0] transition-colors">
                  Orvixstack@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#06FBC0] shrink-0" />
                <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="#project-inquiry"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-linear-to-r from-[#06FBC0] to-[#02F962] text-[#0F0F0F] shadow-lg transition-all duration-200"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Adjusted with Right Spacing so WhatsApp button never overlaps */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F8F8]/60 sm:pr-24">
          <div>
            &copy; 2026 <strong className="text-[#F8F8F8]">Orvix Studio</strong>. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-[#F8F8F8]/50">Official Digital Platform</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#06FBC0] hover:underline cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
