export interface FAQItem {
  question: string;
  answer: string;
  category: "Services" | "Pricing & Process" | "Company & Coverage";
}

export const faqs: FAQItem[] = [
  {
    question: "What services does Orvix Studio provide?",
    answer:
      "We offer web development, custom software development, mobile app development, ERP and CRM systems, AI automation, e-commerce development, SEO, digital marketing, UI/UX design, and graphic design.",
    category: "Services",
  },
  {
    question: "Is Orvix Studio a registered software house?",
    answer: "Yes. Orvix Studio is an SECP-registered software house in Pakistan.",
    category: "Company & Coverage",
  },
  {
    question: "How much does website development cost in Peshawar?",
    answer:
      "The cost depends on the number of pages, required features, design complexity, content, integrations, and whether you need a standard website, e-commerce store, or custom web application. Contact us for a tailored quotation.",
    category: "Pricing & Process",
  },
  {
    question: "Do you develop custom software for businesses?",
    answer:
      "Yes. We build custom software based on your workflows and business requirements, including CRM, ERP, inventory, POS, reporting, and automation systems.",
    category: "Services",
  },
  {
    question: "Do you provide SEO and digital marketing after website launch?",
    answer:
      "Yes. We provide SEO, content strategy, social media marketing, paid advertising, design, and ongoing website support to help your business grow after launch.",
    category: "Services",
  },
  {
    question: "Do you work with clients outside Peshawar?",
    answer:
      "Yes. While we are based in Peshawar, we work with clients throughout Pakistan and internationally through online meetings and structured project communication.",
    category: "Company & Coverage",
  },
];
