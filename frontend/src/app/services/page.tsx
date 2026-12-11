import type { Metadata } from "next";
import ServicesPage from "@/components/page/services/page";

export const metadata: Metadata = {
  title: "Custom Digital Solutions in Pakistan | Apps, Automation & Growth | Orvix Studio",
  description:
    "Explore custom digital solutions from Orvix Studio: business automation, websites, mobile apps, ERP, e-commerce, AI workflows, branding, and growth marketing for ambitious teams in Pakistan.",
};

export default function Page() {
  return <ServicesPage />;
}
