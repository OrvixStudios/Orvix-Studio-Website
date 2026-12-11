import type { Metadata } from "next";
import CareersPage from "@/components/page/careers/page";

export const metadata: Metadata = {
  title: "Internships and Tech Jobs in Peshawar | Careers at Orvix Studio",
  description:
    "Explore internship opportunities and future job openings at Orvix Studio in Peshawar. Learn, build a strong portfolio, and grow with a practical technology team.",
};

export default function Page() {
  return <CareersPage />;
}
