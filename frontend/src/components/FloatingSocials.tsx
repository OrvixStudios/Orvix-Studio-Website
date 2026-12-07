"use client";

import React from "react";

// Official Facebook Circular Logo (as shown in reference image)
const FacebookCircleIcon = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path fill="white" d="M16 0C7.163 0 0 7.163 0 16c0 7.99 5.865 14.61 13.5 15.804V20.6H9.438V16H13.5v-3.5c0-4.01 2.389-6.225 6.043-6.225 1.75 0 3.578.312 3.578.312v3.934h-2.016c-1.988 0-2.605 1.234-2.605 2.502V16h4.437l-.71 4.6h-3.727v11.204C26.135 30.61 32 23.99 32 16c0-8.837-7.163-16-16-16z"/>
    <path fill="#1877F2" d="M20.665 20.6l.71-4.6h-4.437v-2.977c0-1.268.617-2.502 2.605-2.502h2.016V6.587s-1.828-.312-3.578-.312c-3.654 0-6.043 2.215-6.043 6.225V16H9.438v4.6H13.5v11.204a16.2 16.2 0 005.4 0V20.6h1.765z"/>
  </svg>
);

// Official LinkedIn Logo
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

// Official Instagram Camera Outline Logo
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-white stroke-2" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none" />
  </svg>
);

export default function FloatingSocials() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const socialTabs = [
    {
      name: "Facebook",
      icon: FacebookCircleIcon,
      href: "https://facebook.com/orvixstudios",
      bg: "#1877F2",
    },
    {
      name: "LinkedIn",
      icon: LinkedInIcon,
      href: "https://linkedin.com",
      bg: "#0A66C2",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      href: "https://instagram.com/orvix2026",
      bg: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
    },
  ];

  return (
    <aside
      aria-label="Social Media Quick Tabs"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col shadow-2xl"
    >
      {socialTabs.map((social, index) => {
        const Icon = social.icon;
        const isHovered = hoveredIndex === index;

        return (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              background: social.bg,
              width: isHovered ? "150px" : "48px",
              height: "48px",
              borderTopRightRadius: index === 0 || isHovered ? "14px" : "0px",
              borderBottomRightRadius: index === socialTabs.length - 1 || isHovered ? "14px" : "0px",
              transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-radius 0.2s ease",
            }}
            className="flex items-center overflow-hidden cursor-pointer select-none shadow-lg relative"
          >
            {/* Fixed Left Icon inside 48px square */}
            <div className="w-12 h-12 flex items-center justify-center shrink-0">
              <Icon />
            </div>

            {/* Slide-out Text revealed smoothly when hovered */}
            <span
              style={{
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? "translateX(0)" : "translateX(-10px)",
                transition: "opacity 0.2s ease 0.1s, transform 0.2s ease 0.1s",
              }}
              className="text-white font-bold text-sm tracking-wide whitespace-nowrap pl-1 pr-4"
            >
              {social.name}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
