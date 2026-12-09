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
    `relative flex items-center justify-center py-2 px-3.5 text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-colors ${
      isActive ? "text-white font-semibold" : "text-slate-300 hover:text-white font-medium"
    }`;

  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={`site-header w-full z-40 transition-all duration-300 ease-out ${
        isScrolled
          ? "fixed top-2.5 sm:top-3 left-0 right-0 px-3 sm:px-6 lg:px-8"
          : "relative bg-[#080E1A] border-b border-white/10"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 ease-out ${
          isScrolled
            ? "rounded-full bg-[#080E1A]/92 backdrop-blur-xl border border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.35)] px-4 sm:px-6 py-2.5"
            : "px-5 sm:px-6 lg:px-8 py-3.5"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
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
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              style={{ maxHeight: "36px", width: "auto" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary">
            <Link
              href="/"
              onClick={() => setActiveTab("HOME")}
              className={navLinkClass(activeTab === "HOME")}
            >
              <span>Home</span>
              {activeTab === "HOME" && (
                <span className="absolute bottom-0 h-0.5 w-6 rounded-full bg-[#0175ED]" />
              )}
            </Link>

            <Link
              href="/#about"
              onClick={() => setActiveTab("ABOUT US")}
              className={navLinkClass(activeTab === "ABOUT US")}
            >
              <span>About Us</span>
              {activeTab === "ABOUT US" && (
                <span className="absolute bottom-0 h-0.5 w-6 rounded-full bg-[#0175ED]" />
              )}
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
                className={`${navLinkClass(activeTab === "SERVICES" || servicesOpen)} gap-1.5 cursor-pointer`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#0175ED]" : ""
                  }`}
                />
                {(activeTab === "SERVICES" || servicesOpen) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-[#0175ED]" />
                )}
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 pt-3 z-50">
                  <div className="w-64 rounded-2xl bg-(--surface-card) border border-(--border-subtle) shadow-2xl shadow-black/25 py-2">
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
                              className={`flex items-center justify-between px-3.5 py-2 mx-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                                isHovered
                                  ? "bg-(--accent-soft) text-(--brand-accent-text)"
                                  : "text-(--text-secondary) hover:text-(--brand-accent-text) hover:bg-(--surface-subtle)"
                              }`}
                            >
                              <span>{cat.name}</span>
                              <ChevronRight
                                className={`w-3.5 h-3.5 transition-colors ${
                                  isHovered ? "text-(--brand-accent-text)" : "text-(--text-muted)"
                                }`}
                              />
                            </div>
                          ) : (
                            <Link
                              href={cat.href || "/#services"}
                              onClick={() => setServicesOpen(false)}
                              className="block px-3.5 py-2 mx-1.5 rounded-lg text-xs font-semibold text-(--text-secondary) hover:text-(--brand-accent-text) hover:bg-(--surface-subtle) transition-colors"
                            >
                              {cat.name}
                            </Link>
                          )}

                          {cat.subItems && isHovered && (
                            <div className="absolute left-full top-0 pl-2 z-50">
                              <div className="w-60 rounded-2xl bg-(--surface-card) border border-(--border-subtle) shadow-2xl shadow-black/25 py-2">
                                {cat.subItems.map((sub) => (
                                  <Link
                                    key={sub.name}
                                    href={sub.href}
                                    onClick={() => setServicesOpen(false)}
                                    className="block px-3.5 py-2 mx-1.5 rounded-lg text-xs font-medium text-(--text-secondary) hover:text-(--brand-accent-text) hover:bg-(--surface-subtle) transition-colors"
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
              className={navLinkClass(activeTab === "PORTFOLIO")}
            >
              <span>Our Work</span>
              {activeTab === "PORTFOLIO" && (
                <span className="absolute bottom-0 h-0.5 w-6 rounded-full bg-[#0175ED]" />
              )}
            </Link>

            <Link
              href="/contact-us"
              onClick={() => setActiveTab("CONTACT US")}
              className={navLinkClass(activeTab === "CONTACT US")}
            >
              <span>Contact Us</span>
              {activeTab === "CONTACT US" && (
                <span className="absolute bottom-0 h-0.5 w-6 rounded-full bg-[#0175ED]" />
              )}
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/contact-us#project-inquiry"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#0175ED] text-white shadow-[0_4px_16px_rgba(1,117,237,0.28)] hover:brightness-110 transition-all duration-200"
            >
              <span>Start a Project</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-slate-200 transition hover:border-[#0175ED]/70 hover:bg-white/12 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#0175ED]/40 cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5" /> : <Moon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#0175ED]" />
              ) : (
                <Menu className="w-6 h-6" />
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
            className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity"
          />

          <div className="lg:hidden fixed inset-x-3 sm:inset-x-6 top-16 sm:top-20 z-50 rounded-2xl bg-(--surface-card) border border-(--border-subtle) p-5 shadow-2xl max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={() => {
                  setActiveTab("HOME");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "HOME"
                    ? "bg-(--accent-soft) text-(--text-primary) border-l-2 border-[#0175ED]"
                    : "text-(--text-secondary) hover:bg-(--surface-subtle) hover:text-(--text-primary)"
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
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "ABOUT US"
                    ? "bg-(--accent-soft) text-(--text-primary) border-l-2 border-[#0175ED]"
                    : "text-(--text-secondary) hover:bg-(--surface-subtle) hover:text-(--text-primary)"
                }`}
              >
                <span>About Us</span>
              </Link>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedCat(mobileExpandedCat === "ALL" ? null : "ALL")
                  }
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                    activeTab === "SERVICES" || mobileExpandedCat === "ALL"
                      ? "bg-(--accent-soft) text-(--text-primary) border-l-2 border-[#0175ED]"
                      : "text-(--text-secondary) hover:bg-(--surface-subtle) hover:text-(--text-primary)"
                  }`}
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpandedCat === "ALL" ? "rotate-180 text-[#0175ED]" : ""
                    }`}
                  />
                </button>

                {mobileExpandedCat === "ALL" && (
                  <div className="mt-1 pl-3 pr-1 py-1.5 space-y-1.5 bg-(--surface-subtle) rounded-xl border border-(--border-subtle)">
                    {servicesTree.map((cat) => (
                      <div key={cat.name} className="border-b border-(--border-subtle) pb-1.5 last:border-none">
                        {cat.subItems ? (
                          <div>
                            <div className="px-3 py-1.5 text-xs font-semibold text-(--brand-accent-text)">
                              {cat.name}
                            </div>
                            <div className="pl-3 space-y-1">
                              {cat.subItems.map((sub) => (
                                <Link
                                  key={sub.name}
                                  href={sub.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block px-2.5 py-1 text-xs text-(--text-secondary) hover:text-(--brand-accent-text) transition-colors"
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
                            className="block px-3 py-1.5 text-xs font-semibold text-(--text-secondary) hover:text-(--brand-accent-text) transition-colors"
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
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "PORTFOLIO"
                    ? "bg-(--accent-soft) text-(--text-primary) border-l-2 border-[#0175ED]"
                    : "text-(--text-secondary) hover:bg-(--surface-subtle) hover:text-(--text-primary)"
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
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === "CONTACT US"
                    ? "bg-(--accent-soft) text-(--text-primary) border-l-2 border-[#0175ED]"
                    : "text-(--text-secondary) hover:bg-(--surface-subtle) hover:text-(--text-primary)"
                }`}
              >
                <span>Contact Us</span>
              </Link>

              <div className="pt-3 mt-1 border-t border-(--border-subtle)">
                <Link
                  href="/contact-us#project-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#0175ED] text-white shadow-lg transition-all"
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
