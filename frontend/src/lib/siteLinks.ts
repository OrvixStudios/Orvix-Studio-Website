export const pages = {
  home: "/",
  about: "/#about",
  services: "/#services",
  process: "/#process",
  work: "/#local-proof",
  faqs: "/faqs",
  contact: "/contact-us",
  inquiry: "/contact-us#project-inquiry",
} as const;

export const serviceAnchors = {
  web: "web-design-development",
  software: "custom-software",
  mobile: "mobile-apps",
  erp: "erp-crm",
  ai: "ai-automation",
  ecommerce: "ecommerce",
  seo: "seo-digital-marketing",
  design: "ui-ux-design",
} as const;

export type ServiceAnchorId = (typeof serviceAnchors)[keyof typeof serviceAnchors];

export function serviceHref(id: ServiceAnchorId | string) {
  return `/#${id}`;
}
