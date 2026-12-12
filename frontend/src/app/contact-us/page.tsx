import type { Metadata } from "next";
import ContactUsPage from "@/components/page/contact-us/page";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us | Start Your Project | Orvix Studio",
  description:
    "Contact Orvix Studio in Peshawar via email, phone, WhatsApp, or project inquiry form to build your website, mobile app, custom ERP/CRM software, AI automation, or SEO campaign.",
  alternates: {
    canonical: "/contact-us",
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact-us#contactpage`,
      url: `${SITE_URL}/contact-us`,
      name: "Contact Us | Start Your Project | Orvix Studio",
      about: { "@id": `${SITE_URL}/#organization` },
      description:
        "Start a project or consultation with Orvix Studio in Peshawar, Pakistan.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: `${SITE_URL}/contact-us`,
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactUsPage />
    </>
  );
}
