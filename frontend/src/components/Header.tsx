"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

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
      { name: "Local SEO", href: serviceHref(serviceAnchors.seo) },
      { name: "International SEO", href: serviceHref(serviceAnchors.seo) },
      { name: "Technical SEO", href: serviceHref(serviceAnchors.seo) },
      { name: "On-Page & Off-Page SEO", href: serviceHref(serviceAnchors.seo) },
      { name: "Local SEO", href: "/services#seo-growth" },
      { name: "International SEO", href: "/services#seo-growth" },
      { name: "Technical SEO", href: "/services#seo-growth" },
      { name: "On-Page & Off-Page SEO", href: "/services#seo-growth" },
    ],
  },
  {
    name: "Web Services",
    subItems: [
      { name: "Website Development", href: serviceHref(serviceAnchors.web) },
      { name: "E-Commerce Development", href: serviceHref(serviceAnchors.ecommerce) },
      { name: "Custom Web Applications", href: serviceHref(serviceAnchors.web) },
      { name: "Website Development", href: "/services#web-platforms" },
      { name: "E-Commerce Development", href: "/services#ecommerce" },
      { name: "Custom Web Applications", href: "/services#web-platforms" },
    ],
  },
  {
    name: "App Development",
    subItems: [
      { name: "iOS App Development", href: serviceHref(serviceAnchors.mobile) },
      { name: "Android App Development", href: serviceHref(serviceAnchors.mobile) },
      { name: "Cross-Platform Apps", href: serviceHref(serviceAnchors.mobile) },
      { name: "iOS App Development", href: "/services#mobile-apps" },
      { name: "Android App Development", href: "/services#mobile-apps" },
      { name: "Cross-Platform Apps", href: "/services#mobile-apps" },
    ],
  },
  {
    name: "Custom Software Development",
    subItems: [
      { name: "Custom Software Development", href: serviceHref(serviceAnchors.software) },
      { name: "SaaS Platforms", href: serviceHref(serviceAnchors.software) },
      { name: "Backend & Cloud Solutions", href: serviceHref(serviceAnchors.software) },
      { name: "Custom Software Development", href: "/services#business-automation" },
      { name: "SaaS Platforms", href: "/services#erp-crm-platforms" },
      { name: "Backend & Cloud Solutions", href: "/services#ai-workflows" },
    ],
  },
  {
    name: "Digital Marketing",
    subItems: [
      { name: "Google Ads", href: serviceHref(serviceAnchors.seo) },
      { name: "Meta Ads (Facebook & Instagram)", href: serviceHref(serviceAnchors.seo) },
      { name: "Social Media Marketing", href: serviceHref(serviceAnchors.seo) },
      { name: "Google Ads", href: "/services#seo-growth" },
      { name: "Meta Ads (Facebook & Instagram)", href: "/services#seo-growth" },
      { name: "Social Media Marketing", href: "/services#seo-growth" },
    ],
  },
  {
    name: "Content Writing",
    href: serviceHref(serviceAnchors.seo),
  },
  {
    name: "Video Editing",
    href: serviceHref(serviceAnchors.design),
    href: "/services#seo-growth",
  },
  {
    name: "Video Editing",
    href: "/services#uiux-branding",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  const currentTab = pathname?.startsWith("/contact")
    ? "CONTACT US"
    : pathname?.startsWith("/careers")
      ? "CAREERS"
      : pathname?.startsWith("/services")
        ? "SERVICES"
        : pathname?.startsWith("/about")
          ? "ABOUT US"
          : activeTab;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
                alt="Orvix Studio logo"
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
                href="/about-us"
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
                <Link
                  href="/services"
                  onClick={() => {
                    setActiveTab("SERVICES");
                    setServicesOpen(false);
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
                </Link>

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
                                href={cat.href || pages.services}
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
                href="/careers"
                onClick={() => setActiveTab("CAREERS")}
                className={navLinkClass(currentTab === "CAREERS")}
              >
                <span>Careers</span>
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
            <div className="hidden sm:inline-flex">
              <AnimatedButton
                href="/contact-us#project-inquiry"
                surface="dark"
                size="sm"
              >
                Start a Project
              </AnimatedButton>
            </div>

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
                href="/about-us"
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
                            href={cat.href || pages.services}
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
                href="/careers"
                onClick={() => {
                  setActiveTab("CAREERS");
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors ${
                  currentTab === "CAREERS"
                    ? "bg-white/12 text-white font-semibold"
                    : "text-white/80 hover:bg-white/8 hover:text-white font-medium"
                }`}
              >
                <span>Careers</span>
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
                <AnimatedButton
                  href="/contact-us#project-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  surface="dark"
                  size="md"
                  fullWidth
                >
                  Start a Project
                </AnimatedButton>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
