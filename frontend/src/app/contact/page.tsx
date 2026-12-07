import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Contact Orvix Studio | Get a Custom Project Quote",
  description:
    "Tell Orvix Studio about your project and get in touch with our Peshawar-based software and digital growth team.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-[calc(100vh-95px)] overflow-hidden bg-[#0F0F0F] px-4 py-12 text-[#F8F8F8] sm:px-6 sm:py-16 lg:px-8">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#06FBC0]/8 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#02F962]/6 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <section className="max-w-xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#B8B8B8] transition hover:text-[#06FBC0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06FBC0]">
            Contact Orvix Studio
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Let’s build something that moves your business forward.
          </h1>
          <p className="mt-5 text-base leading-7 text-[#D0D0D0]">
            Tell us what you’re planning. Share your goals and our team will follow up to discuss a
            custom solution and project quote.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="mailto:Orvixstack@gmail.com"
              className="flex items-center gap-3 text-sm text-[#E5E5E5] transition hover:text-[#06FBC0]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#06FBC0]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              Orvixstack@gmail.com
            </a>
            <a
              href="tel:+923208334558"
              className="flex items-center gap-3 text-sm text-[#E5E5E5] transition hover:text-[#06FBC0]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#06FBC0]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              +92 320 8334558
            </a>
          </div>
        </section>

        <ProjectInquiryForm />
      </div>
    </main>
  );
}
