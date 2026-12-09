"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => "light");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  const currentTab = pathname?.startsWith("/contact") ? "CONTACT US" : activeTab;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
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

  const navLinkClass = (isActive: boolean) =>
    `relative flex items-center justify-center py-1.5 px-3 text-xs sm:text-[13px] tracking-[0.04em] transition-colors duration-200 ${
      isActive ? "text-white font-semibold" : "text-white/78 hover:text-white font-medium"
    }`;

  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={`site-header w-full z-40 transition-all duration-300 ease-out ${
        isScrolled
          ? "fixed top-2.5 sm:top-3 left-0 right-0 px-3 sm:px-6 lg:px-8"
          : "relative bg-linear-to-b from-[#040B18] to-[#04070D] py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8"
      }`}
    >
      <div className="glass-navbar max-w-7xl mx-auto rounded-full px-4 sm:px-6 py-2 sm:py-2.5 transition-all duration-300 ease-out">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 xl:gap-5">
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
                className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                style={{ maxHeight: "34px", width: "auto" }}
              />
            </Link>

            <span className="hidden lg:block h-5 w-px bg-white/18" aria-hidden="true" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary">
              <Link
                href="/"
                onClick={() => setActiveTab("HOME")}
                className={navLinkClass(currentTab === "HOME")}
              >
                <span>Home</span>
              </Link>

              <Link
                href="/#about"
                onClick={() => setActiveTab("ABOUT US")}
                className={navLinkClass(currentTab === "ABOUT US")}
              >
                <span>About Us</span>
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative flex items-center"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => {
                  setServicesOpen(false);
                  setActiveSubMenu(null);
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("SERVICES");
                    setServicesOpen((open) => !open);
                  }}
                  aria-expanded={servicesOpen}
                  className={`${navLinkClass(currentTab === "SERVICES" || servicesOpen)} gap-1 cursor-pointer`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="absolute top-full left-0 pt-3.5 z-50">
                    <div className="glass-navbar-popover w-64 rounded-2xl py-2">
                      {servicesTree.map((cat) => {
                        const isHovered = activeSubMenu === cat.name;

                        return (
                          <div
                            key={cat.name}
                            className="relative"
                            onMouseEnter={() => cat.subItems && setActiveSubMenu(cat.name)}
                          >
                            {cat.subItems ? (
                              <div
                                className={`flex items-center justify-between px-3.5 py-2 mx-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                                  isHovered
                                    ? "bg-white/12 text-white"
                                    : "text-slate-200 hover:text-white hover:bg-white/8"
                                }`}
                              >
                                <span>{cat.name}</span>
                                <ChevronRight
                                  className={`w-3.5 h-3.5 transition-colors ${
                                    isHovered ? "text-white" : "text-slate-400"
                                  }`}
                                />
                              </div>
                            ) : (
                              <Link
                                href={cat.href || "/#services"}
                                onClick={() => setServicesOpen(false)}
                                className="block px-3.5 py-2 mx-1.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/8 transition-colors"
                              >
                                {cat.name}
                              </Link>
                            )}

                            {cat.subItems && isHovered && (
                              <div className="absolute left-full top-0 pl-2 z-50">
                                <div className="glass-navbar-popover w-60 rounded-2xl py-2">
                                  {cat.subItems.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      href={sub.href}
                                      onClick={() => setServicesOpen(false)}
                                      className="block px-3.5 py-2 mx-1.5 rounded-xl text-xs font-medium text-slate-200 hover:text-white hover:bg-white/8 transition-colors"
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

              <Link
                href="/#local-proof"
                onClick={() => setActiveTab("PORTFOLIO")}
                className={navLinkClass(currentTab === "PORTFOLIO")}
              >
                <span>Our Work</span>
              </Link>

              <Link
                href="/contact-us"
                onClick={() => setActiveTab("CONTACT US")}
                className={navLinkClass(currentTab === "CONTACT US")}
              >
                <span>Contact Us</span>
              </Link>
            </nav>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex items-center gap-0.5 rounded-full border border-white/20 bg-white/12 p-1 backdrop-blur-md transition hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
            >
              <span
                className={`inline-flex h-6.5 w-6.5 items-center justify-center rounded-full transition-all duration-200 ${
                  theme === "light"
                    ? "bg-white text-[#080E1A] shadow-xs"
                    : "text-white/75"
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
              </span>
              <span
                className={`inline-flex h-6.5 w-6.5 items-center justify-center rounded-full transition-all duration-200 ${
                  theme === "dark"
                    ? "bg-white text-[#080E1A] shadow-xs"
                    : "text-white/75"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
              </span>
            </button>

            <Link
              href="/contact-us#project-inquiry"
              className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold bg-white text-[#080E1A] hover:bg-white/90 shadow-xs transition-colors duration-200"
            >
              <span>Start a Project</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/15 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          />

          <div className="glass-navbar-popover lg:hidden fixed inset-x-3 sm:inset-x-6 top-20 sm:top-24 z-50 rounded-3xl p-4 sm:p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => {
                  setActiveTab("HOME");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                  currentTab === "HOME"
                    ? "bg-white/12 text-white font-semibold"
                    : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                }`}
              >
                <span>Home</span>
              </Link>

              <Link
                href="/#about"
                onClick={() => {
                  setActiveTab("ABOUT US");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                  currentTab === "ABOUT US"
                    ? "bg-white/12 text-white font-semibold"
                    : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                }`}
              >
                <span>About Us</span>
              </Link>

              <div className="py-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedCat(mobileExpandedCat === "ALL" ? null : "ALL")
                  }
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                    currentTab === "SERVICES" || mobileExpandedCat === "ALL"
                      ? "bg-white/12 text-white font-semibold"
                      : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                  }`}
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpandedCat === "ALL" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileExpandedCat === "ALL" && (
                  <div className="mt-1.5 pl-3 pr-1 py-2 space-y-1.5 bg-white/6 rounded-2xl border border-white/12">
                    {servicesTree.map((cat) => (
                      <div key={cat.name} className="border-b border-white/10 pb-1.5 last:border-none">
                        {cat.subItems ? (
                          <div>
                            <div className="px-3 py-1.5 text-xs font-semibold text-white">
                              {cat.name}
                            </div>
                            <div className="pl-3 space-y-1">
                              {cat.subItems.map((sub) => (
                                <Link
                                  key={sub.name}
                                  href={sub.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block px-2.5 py-1 text-xs text-slate-200 hover:text-white transition-colors"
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
                            className="block px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                          >
                            {cat.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#local-proof"
                onClick={() => {
                  setActiveTab("PORTFOLIO");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                  currentTab === "PORTFOLIO"
                    ? "bg-white/12 text-white font-semibold"
                    : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                }`}
              >
                <span>Our Work</span>
              </Link>

              <Link
                href="/contact-us"
                onClick={() => {
                  setActiveTab("CONTACT US");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                  currentTab === "CONTACT US"
                    ? "bg-white/12 text-white font-semibold"
                    : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                }`}
              >
                <span>Contact Us</span>
              </Link>

              <div className="pt-3 mt-1 border-t border-white/15">
                <Link
                  href="/contact-us#project-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#080E1A] hover:bg-white/90 transition-colors"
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
