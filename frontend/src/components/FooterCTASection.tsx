import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

export default function FooterCTASection() {
  return (
    <section
      id="footer-cta"
      aria-labelledby="footer-cta-heading"
      className="relative overflow-hidden bg-[#F8FCFA] py-12 text-[#102B4E] sm:py-16 lg:py-20"
    >
      <div
        className="pointer-events-none absolute -left-36 top-8 h-96 w-96 rounded-full bg-[#00B8FF]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-9 px-7 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075BFF] sm:text-sm">
            <span>Let’s Connect</span>
            <span className="h-px w-14 bg-linear-to-r from-[#00B8FF] to-transparent sm:w-20" />
          </div>

          <h2
            id="footer-cta-heading"
            className="text-4xl font-semibold leading-[1.2] tracking-tight text-[#102B4E] sm:text-5xl lg:text-6xl"
          >
            Ready to Build
            <span className="mt-1 block pb-1 bg-linear-to-r from-[#00B8FF] to-[#075BFF] bg-clip-text text-transparent">
              Something Better?
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#475467] sm:text-lg sm:leading-8">
            Whether you need a professional website, custom business software, mobile app, AI
            automation, or digital marketing strategy, Orvix Studio is ready to turn your idea into
            a practical digital solution.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-7">
            <a
              href="mailto:orvixstudio.bussiness@gmail.com"
              className="inline-flex items-center gap-3 text-left transition hover:text-[#075BFF]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#075BFF]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-[#102B4E]">Email</span>
                <span className="block break-all text-xs text-[#667085] sm:text-sm">
                  orvixstudio.bussiness@gmail.com
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/923208334558"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-left transition hover:text-[#075BFF]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#075BFF]">
                <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-bold text-[#102B4E]">WhatsApp</span>
                <span className="block text-xs text-[#667085] sm:text-sm">+92 320 8334558</span>
              </span>
            </a>
          </div>

          <Link
            href="/contact-us#project-inquiry"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,120,255,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,120,255,0.28)] focus:outline-none focus:ring-4 focus:ring-[#00B8FF]/25"
          >
            Get a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <ProjectInquiryForm id="footer-project-inquiry" theme="light" />
      </div>
    </section>
  );
}
