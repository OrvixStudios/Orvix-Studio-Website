import type { Metadata } from "next";
import AboutUsPage from "@/components/page/about-us/page";

export const metadata: Metadata = {
  title: "About Orvix Studio | Digital Innovation Partner in Peshawar",
  description:
    "Meet Orvix Studio, an SECP-registered team in Peshawar helping businesses turn ambitious ideas into useful technology, clear digital experiences, and long-term progress.",
};

export default function Page() {
  return <AboutUsPage />;
}
