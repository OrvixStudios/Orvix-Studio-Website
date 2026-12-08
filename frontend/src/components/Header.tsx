"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, Menu, Moon, Sun, X, ArrowRight } from "lucide-react";

interface SubMenuItem {
  name: string;
  href: string;
}

interface ServiceCategory {
  name: string;
  href?: string;
  subItems?: SubMenuItem[];
}

const servicesTree: ServiceCategory[] = [
  {
    name: "SEO",
    subItems: [
      { name: "Local SEO", href: "/#services" },
      { name: "International SEO", href: "/#services" },
      { name: "Technical SEO", href: "/#services" },
      { name: "On-Page & Off-Page SEO", href: "/#services" },
    ],
  },
  {
    name: "Web Services",
    subItems: [
      { name: "Website Development", href: "/#services" },
      { name: "E-Commerce Development", href: "/#services" },
      { name: "Custom Web Applications", href: "/#services" },
    ],
  },
  {
    name: "App Development",
    subItems: [
      { name: "iOS App Development", href: "/#services" },
      { name: "Android App Development", href: "/#services" },
      { name: "Cross-Platform Apps", href: "/#services" },
    ],
  },
  {
    name: "Custom Software Development",
    subItems: [
      { name: "Custom Software Development", href: "/#services" },
      { name: "SaaS Platforms", href: "/#services" },
      { name: "Backend & Cloud Solutions", href: "/#services" },
    ],
  },
  {
    name: "Digital Marketing",
    subItems: [
      { name: "Google Ads", href: "/#services" },
      { name: "Meta Ads (Facebook & Instagram)", href: "/#services" },
      { name: "Social Media Marketing", href: "/#services" },
    ],
  },
  {
    name: "Content Writing",
    href: "/#services",
  },
  {
    name: "Video Editing",
    href: "/#services",
  },
];

const THEME_STORAGE_KEY = "orvix-theme";
let fallbackTheme: "light" | "dark" = "light";

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("orvix-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("orvix-theme-change", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return fallbackTheme;
  }
}

export default function Header() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => "light");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    fallbackTheme = nextTheme;
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Use the in-memory preference for this page if storage is unavailable.
    }
    window.dispatchEvent(new Event("orvix-theme-change"));
  };

  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={`site-header w-full z-40 transition-all duration-300 ease-in-out ${
        isScrolled
          ? "fixed top-2 sm:top-3 left-0 right-0 px-3 sm:px-6 lg:px-8"
          : "relative bg-[#F8FCFA] border-b border-[#E4E7EC]"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 ease-in-out ${
          isScrolled
            ? "rounded-full bg-[#F8FCFA]/95 backdrop-blur-md border border-[#E4E7EC] shadow-xl shadow-slate-900/10 px-4 sm:px-6 py-2"
            : "px-7 sm:px-6 lg:px-8 py-3.5"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo with Responsive Max Height */}
          <Link
            href="/"
            onClick={() => setActiveTab("HOME")}
            className="flex items-center gap-2 group shrink-0"
          >
            <Image
              src="/images/logoo.png"
              alt="Orvix Studio"
              width={140}
              height={38}
              priority
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              style={{ maxHeight: "36px", width: "auto" }}
            />
          </Link>

          {/* Desktop Navigation with Glowing Underline Active Indicator */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-4">
            {/* HOME */}
            <Link
              href="/"
              onClick={() => setActiveTab("HOME")}
              className={`relative flex flex-col items-center justify-center py-2.5 px-4 text-xs sm:text-sm tracking-widest uppercase transition-colors ${
                activeTab === "HOME"
                  ? "text-[#102B4E] font-bold"
                  : "text-[#475467] hover:text-[#075BFF] font-medium"
              }`}
            >
              <span>HOME</span>
              {activeTab === "HOME" && (
                <span className="absolute bottom-0 h-0.75 w-7 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] shadow-[0_0_8px_rgba(0,120,255,0.4)]" />
              )}
            </Link>

            {/* ABOUT US */}
            <Link
              href="/#about"
              onClick={() => setActiveTab("ABOUT US")}
              className={`relative flex flex-col items-center justify-center py-2.5 px-4 text-xs sm:text-sm tracking-widest uppercase transition-colors ${
                activeTab === "ABOUT US"
                  ? "text-[#102B4E] font-bold"
                  : "text-[#475467] hover:text-[#075BFF] font-medium"
              }`}
            >
              <span>ABOUT US</span>
              {activeTab === "ABOUT US" && (
                  <span className="absolute bottom-0 h-0.75 w-7 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] shadow-[0_0_8px_rgba(0,120,255,0.4)]" />
              )}
            </Link>

            {/* OUR SERVICES */}
            <div
              className="relative flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => {
                setServicesOpen(false);
                setActiveSubMenu(null);
              }}
            >
              <button
                onClick={() => {
                  setActiveTab("SERVICES");
                  setServicesOpen(true);
                }}
                className={`relative flex items-center gap-1.5 py-2.5 px-4 text-xs sm:text-sm tracking-widest uppercase transition-colors ${
                  activeTab === "SERVICES" || servicesOpen
                    ? "text-[#102B4E] font-bold"
                    : "text-[#475467] hover:text-[#075BFF] font-medium"
                }`}
              >
                <span>SERVICES</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#075BFF]" : ""
                  }`}
                />
                {(activeTab === "SERVICES" || servicesOpen) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.75 w-7 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] shadow-[0_0_8px_rgba(0,120,255,0.35)]" />
                )}
              </button>

              {/* Main Services Dropdown Box */}
              {servicesOpen && (
                <div className="absolute top-full left-0 pt-2.5 z-50">
                  <div className="w-64 rounded-2xl bg-white border border-[#E4E7EC] shadow-xl shadow-slate-900/15 py-2.5">
                    {servicesTree.map((cat, idx) => {
                      const isHovered = activeSubMenu === cat.name;

                      return (
                        <div
                          key={idx}
                          className="relative"
                          onMouseEnter={() => cat.subItems && setActiveSubMenu(cat.name)}
                        >
                          {cat.subItems ? (
                            <div
                              className={`flex items-center justify-between px-3.5 py-2 mx-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                                isHovered
                                  ? "bg-[#EAF4FF] text-[#075BFF]"
                                  : "text-[#344054] hover:text-[#075BFF] hover:bg-[#F8FAFC]"
                              }`}
                            >
                              <span>{cat.name}</span>
                              <ChevronRight
                                className={`w-3.5 h-3.5 transition-colors ${
                                  isHovered ? "text-[#075BFF]" : "text-[#667085]"
                                }`}
                              />
                            </div>
                          ) : (
                            <Link
                              href={cat.href || "/#services"}
                              className="block px-3.5 py-2 mx-1.5 rounded-lg text-xs font-semibold text-[#344054] hover:text-[#075BFF] hover:bg-[#F8FAFC] transition-colors"
                            >
                              {cat.name}
                            </Link>
                          )}

                          {/* Sub Dropdown Box: Solid, Clean Box, No Green Border */}
                          {cat.subItems && isHovered && (
                            <div className="absolute left-full top-0 pl-2 z-50">
                              <div className="w-60 rounded-2xl bg-white border border-[#E4E7EC] shadow-xl shadow-slate-900/15 py-2.5">
                                {cat.subItems.map((sub, sIdx) => (
                                  <Link
                                    key={sIdx}
                                    href={sub.href}
                                    className="block px-3.5 py-2 mx-1.5 rounded-lg text-xs font-medium text-[#475467] hover:text-[#075BFF] hover:bg-[#F8FAFC] transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* OUR WORK */}
            <Link
              href="/#local-proof"
              onClick={() => setActiveTab("PORTFOLIO")}
              className={`relative flex flex-col items-center justify-center py-2.5 px-4 text-xs sm:text-sm tracking-widest uppercase transition-colors ${
                activeTab === "PORTFOLIO"
                  ? "text-[#102B4E] font-bold"
                  : "text-[#475467] hover:text-[#075BFF] font-medium"
              }`}
            >
              <span>OUR WORK</span>
              {activeTab === "PORTFOLIO" && (
                <span className="absolute bottom-0 h-0.75 w-7 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] shadow-[0_0_8px_rgba(0,120,255,0.35)]" />
              )}
            </Link>

            {/* CONTACT US */}
            <Link
              href="/contact-us"
              onClick={() => setActiveTab("CONTACT US")}
              className={`relative flex flex-col items-center justify-center py-2.5 px-4 text-xs sm:text-sm tracking-widest uppercase transition-colors ${
                activeTab === "CONTACT US"
                  ? "text-[#102B4E] font-bold"
                  : "text-[#475467] hover:text-[#075BFF] font-medium"
              }`}
            >
              <span>CONTACT US</span>
              {activeTab === "CONTACT US" && (
                <span className="absolute bottom-0 h-0.75 w-7 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] shadow-[0_0_8px_rgba(0,120,255,0.35)]" />
              )}
            </Link>
          </nav>

          {/* Right Section: Button & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact-us#project-inquiry"
              className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-linear-to-r from-[#00B8FF] to-[#075BFF] text-white shadow-lg shadow-[#00B8FF]/20 hover:scale-105 transition-all duration-200"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D0D5DD] bg-white/80 text-[#344054] shadow-sm transition hover:border-[#00B8FF] hover:text-[#075BFF] focus:outline-none focus:ring-4 focus:ring-[#00B8FF]/20"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#344054] hover:text-[#075BFF] hover:bg-[#F2F4F7] transition-colors focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#075BFF]" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu (Polished & Fully Responsive) */}
      {mobileMenuOpen && (
        <>
          {/* Dark Backdrop Overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity"
          />

          {/* Drawer Box */}
          <div className="lg:hidden fixed inset-x-3 sm:inset-x-6 top-16 sm:top-20 z-50 rounded-2xl bg-white border border-[#E4E7EC] p-5 shadow-2xl shadow-slate-900/20 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col gap-1.5">
              {/* HOME */}
              <Link
                href="/"
                onClick={() => {
                  setActiveTab("HOME");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "HOME"
                    ? "bg-[#EAF4FF] text-[#102B4E] border-l-2 border-[#075BFF]"
                    : "text-[#475467] hover:bg-[#F2F4F7] hover:text-[#102B4E]"
                }`}
              >
                <span>HOME</span>
                {activeTab === "HOME" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#075BFF] shadow-[0_0_8px_rgba(7,91,255,0.45)]"></span>
                )}
              </Link>

              {/* ABOUT US */}
              <Link
                href="/#about"
                onClick={() => {
                  setActiveTab("ABOUT US");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "ABOUT US"
                    ? "bg-[#EAF4FF] text-[#102B4E] border-l-2 border-[#075BFF]"
                    : "text-[#475467] hover:bg-[#F2F4F7] hover:text-[#102B4E]"
                }`}
              >
                <span>ABOUT US</span>
                {activeTab === "ABOUT US" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#075BFF] shadow-[0_0_8px_rgba(7,91,255,0.45)]"></span>
                )}
              </Link>

              {/* SERVICES (Expandable Accordion) */}
              <div className="py-1">
                <button
                  onClick={() =>
                    setMobileExpandedCat(
                      mobileExpandedCat === "ALL" ? null : "ALL"
                    )
                  }
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                    activeTab === "SERVICES" || mobileExpandedCat === "ALL"
                      ? "bg-[#EAF4FF] text-[#102B4E] border-l-2 border-[#075BFF]"
                      : "text-[#475467] hover:bg-[#F2F4F7] hover:text-[#102B4E]"
                  }`}
                >
                  <span>OUR SERVICES</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpandedCat === "ALL" ? "rotate-180 text-[#075BFF]" : ""
                    }`}
                  />
                </button>

                {mobileExpandedCat === "ALL" && (
                  <div className="mt-1 pl-3 pr-1 py-1 space-y-1.5 bg-[#F8FAFC] rounded-xl border border-[#E4E7EC]">
                    {servicesTree.map((cat, idx) => (
                      <div key={idx} className="border-b border-[#E4E7EC] pb-1.5 last:border-none">
                        {cat.subItems ? (
                          <div>
                            <div className="px-3 py-1.5 text-xs font-semibold text-[#075BFF]">
                              {cat.name}
                            </div>
                            <div className="pl-3 space-y-1">
                              {cat.subItems.map((sub, sIdx) => (
                                <Link
                                  key={sIdx}
                                  href={sub.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block px-2.5 py-1 text-xs text-[#475467] hover:text-[#075BFF] transition-colors"
                                >
                                  &bull; {sub.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <Link
                            href={cat.href || "/#services"}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-1.5 text-xs font-semibold text-[#475467] hover:text-[#075BFF] transition-colors"
                          >
                            {cat.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* OUR WORK */}
              <Link
                href="/#local-proof"
                onClick={() => {
                  setActiveTab("PORTFOLIO");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "PORTFOLIO"
                    ? "bg-[#EAF4FF] text-[#102B4E] border-l-2 border-[#075BFF]"
                    : "text-[#475467] hover:bg-[#F2F4F7] hover:text-[#102B4E]"
                }`}
              >
                <span>OUR WORK</span>
                {activeTab === "PORTFOLIO" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#075BFF] shadow-[0_0_8px_rgba(7,91,255,0.45)]"></span>
                )}
              </Link>

              {/* CONTACT US */}
              <Link
                href="/contact-us"
                onClick={() => {
                  setActiveTab("CONTACT US");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "CONTACT US"
                    ? "bg-[#EAF4FF] text-[#102B4E] border-l-2 border-[#075BFF]"
                    : "text-[#475467] hover:bg-[#F2F4F7] hover:text-[#102B4E]"
                }`}
              >
                <span>CONTACT US</span>
                {activeTab === "CONTACT US" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#075BFF] shadow-[0_0_8px_rgba(7,91,255,0.45)]"></span>
                )}
              </Link>

              {/* CTA Button in Drawer */}
              <div className="pt-3 mt-1 border-t border-[#E4E7EC]">
                <Link
                  href="/contact-us#project-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-linear-to-r from-[#00B8FF] to-[#075BFF] text-white shadow-lg shadow-[#00B8FF]/20 transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
