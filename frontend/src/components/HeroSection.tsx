"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-95px)] w-full items-center justify-center overflow-hidden bg-[#F8FCFA] py-10 text-[#102B4E] sm:py-12 lg:py-14">

      {/* =========================================================================
          HERO CONTENT CONTAINER (EQUAL MARGINS MATCHING HEADER: max-w-7xl px-4 sm:px-6 lg:px-8)
          ========================================================================= */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-7 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8 xl:gap-12">
        <div className="flex max-w-3xl flex-col items-start justify-center text-left">
          <div>
          {/* "WELCOME TO" Eyebrow Text (with subtle green gradient line) */}
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#075BFF] mb-2 sm:mb-3 select-none">
            <span>Welcome to</span>
            <span className="h-[1.5px] w-10 sm:w-14 bg-linear-to-r from-[#00B8FF] to-transparent" />
          </div>

          {/* Main Headline: "Orvix Studios" */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#102B4E] leading-[1.12] mb-4 sm:mb-5">
            Software House in Peshawar for{" "}
            <span className="bg-linear-to-r from-[#00B8FF] to-[#075BFF] bg-clip-text text-transparent">
              Websites, Apps, AI &amp; Business Growth
            </span>
          </h1>

          {/* Hero introduction */}
          <p className="max-w-xl text-sm sm:text-base text-[#344054] leading-relaxed font-normal mb-4">
            Orvix Studio is an SECP-registered software house in Peshawar, Pakistan, helping startups, growing businesses, and established companies turn ideas into high-performing digital products. From custom websites and mobile applications to ERP systems, AI automation, SEO, and digital marketing, we build practical solutions designed around your business goals.
          </p>
          <p className="max-w-xl text-sm sm:text-base text-[#475467] leading-relaxed font-normal mb-6 sm:mb-8">
            Whether you need a new website, a business management system, or a complete digital-growth partner, Orvix Studio is ready to help.
          </p>

          {/* Action Buttons: "Explore Our Services →" + "Contact Us" */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 mb-7 sm:mb-9">
            {/* Primary Button: Explore Our Services */}
            <Link
              href="#services"
              className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] text-white font-bold text-xs sm:text-sm md:text-base tracking-wide shadow-[0_0_18px_rgba(0,184,255,0.28)] hover:shadow-[0_0_24px_rgba(0,184,255,0.4)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Secondary Button: Contact Us (Clean Dark Transparent Pill - No Icon) */}
            <Link
              href="/contact-us#project-inquiry"
              className="inline-flex items-center justify-center px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border border-[#D0D5DD] bg-white/80 text-[#344054] font-semibold text-xs sm:text-sm md:text-base shadow-sm transition-all duration-300 hover:border-[#00B8FF] hover:text-[#075BFF]"
            >
              <span>Contact Us</span>
            </Link>
          </div>

          </div>
        </div>

        <div className="hero-art relative mx-auto w-full max-w-2xl lg:ml-0 lg:w-full lg:max-w-none">
          <Image
            src="/hero.png"
            alt="Orvix Studio digital services displayed around a laptop"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
