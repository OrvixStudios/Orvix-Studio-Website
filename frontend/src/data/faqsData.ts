import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

export type FaqSegment = string | { text: string; href: string };

export interface FAQItem {
  question: string;
  answer: FaqSegment[];
  category: "Services" | "Pricing & Process" | "Company & Coverage";
}

export function faqPlainText(item: FAQItem) {
  return item.answer.map((segment) => (typeof segment === "string" ? segment : segment.text)).join("");
}

export const faqs: FAQItem[] = [
  {
    question: "What services does Orvix Studio provide?",
    answer: [
      "We offer ",
      { text: "web development", href: serviceHref(serviceAnchors.web) },
      ", ",
      { text: "custom software development", href: serviceHref(serviceAnchors.software) },
      ", ",
      { text: "mobile app development", href: serviceHref(serviceAnchors.mobile) },
      ", ",
      { text: "ERP and CRM systems", href: serviceHref(serviceAnchors.erp) },
      ", ",
      { text: "AI automation", href: serviceHref(serviceAnchors.ai) },
      ", ",
      { text: "e-commerce development", href: serviceHref(serviceAnchors.ecommerce) },
      ", ",
      { text: "SEO and digital marketing", href: serviceHref(serviceAnchors.seo) },
      ", and ",
      { text: "UI/UX and graphic design", href: serviceHref(serviceAnchors.design) },
      ".",
    ],
    category: "Services",
  },
  {
    question: "Is Orvix Studio a registered software house?",
    answer: [
      "Yes. Orvix Studio is an SECP-registered software house in Pakistan. Read more ",
      { text: "about the studio", href: pages.about },
      " or see ",
      { text: "where we work", href: pages.work },
      ".",
    ],
    category: "Company & Coverage",
  },
  {
    question: "How much does website development cost in Peshawar?",
    answer: [
      "The cost depends on the number of pages, required features, design complexity, content, integrations, and whether you need a standard ",
      { text: "website", href: serviceHref(serviceAnchors.web) },
      ", ",
      { text: "e-commerce store", href: serviceHref(serviceAnchors.ecommerce) },
      ", or ",
      { text: "custom web application", href: serviceHref(serviceAnchors.software) },
      ". ",
      { text: "Contact us", href: pages.inquiry },
      " for a tailored quotation, or review ",
      { text: "how we plan a project", href: pages.process },
      ".",
    ],
    category: "Pricing & Process",
  },
  {
    question: "Do you develop custom software for businesses?",
    answer: [
      "Yes. We build ",
      { text: "custom software", href: serviceHref(serviceAnchors.software) },
      " based on your workflows and business requirements, including ",
      { text: "CRM and ERP", href: serviceHref(serviceAnchors.erp) },
      ", inventory, POS, reporting, and ",
      { text: "automation systems", href: serviceHref(serviceAnchors.ai) },
      ".",
    ],
    category: "Services",
  },
  {
    question: "Do you provide SEO and digital marketing after website launch?",
    answer: [
      "Yes. We provide ",
      { text: "SEO, content strategy, and paid advertising", href: serviceHref(serviceAnchors.seo) },
      ", ",
      { text: "design", href: serviceHref(serviceAnchors.design) },
      ", and ongoing website support to help your business grow after launch. ",
      { text: "Start a project", href: pages.inquiry },
      " when you are ready.",
    ],
    category: "Services",
  },
  {
    question: "Do you work with clients outside Peshawar?",
    answer: [
      "Yes. While we are based in Peshawar, we work with clients throughout Pakistan and internationally through online meetings and structured project communication. See our ",
      { text: "coverage", href: pages.work },
      " or ",
      { text: "talk to the team", href: pages.contact },
      ".",
    ],
    category: "Company & Coverage",
  },
];
