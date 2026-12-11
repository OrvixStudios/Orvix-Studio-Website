import { SITE_URL } from "@/lib/siteConfig";

export function GET() {
  const body = `# Orvix Studio

> Orvix Studio is an SECP-registered software house in Peshawar, Pakistan.

## Website
- Homepage: ${SITE_URL}/
- Services: ${SITE_URL}/#services
- About: ${SITE_URL}/#about
- Process: ${SITE_URL}/#process
- Work and coverage: ${SITE_URL}/#local-proof
- FAQs: ${SITE_URL}/faqs
- Contact and project inquiry: ${SITE_URL}/contact-us

## What we do
Orvix Studio builds websites, mobile apps, custom software, ERP and CRM systems, AI automation, UI/UX experiences, e-commerce stores, SEO, and digital marketing campaigns.

## Contact
Email: orviixstudio.bussiness@gmail.com
WhatsApp: https://wa.me/923208334558
Location: Peshawar, Khyber Pakhtunkhwa, Pakistan
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
