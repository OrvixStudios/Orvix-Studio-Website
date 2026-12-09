import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

export default function FooterCTASection() {
  return (
    <section
      id="footer-cta"
      aria-labelledby="footer-cta-heading"
      className="relative overflow-hidden bg-(--surface-subtle) py-16 text-(--text-primary) sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            07 / Let’s Connect
          </p>

          <h2
            id="footer-cta-heading"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-(--text-primary) sm:text-4xl lg:text-5xl"
          >
            Ready to Build{" "}
            <span className="text-[#0175ED]">
              Something Better?
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-7">
            Whether you need a professional website, custom business software, mobile app, AI
            automation, or digital marketing strategy, Orvix Studio is ready to turn your idea into
            a practical digital solution.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <a
              href="mailto:orvixstudio.bussiness@gmail.com"
              className="group flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 transition hover:border-[#0175ED]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-(--text-primary)">Email</span>
                <span className="block truncate text-xs text-(--text-muted) group-hover:text-(--brand-accent-text)">
                  orvixstudio.bussiness@gmail.com
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/923208334558"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 transition hover:border-[#0175ED]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-bold text-(--text-primary)">WhatsApp</span>
                <span className="block text-xs text-(--text-muted) group-hover:text-(--brand-accent-text)">
                  +92 320 8334558
                </span>
              </span>
            </a>
          </div>

          <Link
            href="/contact-us#project-inquiry"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#0175ED] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(1,117,237,0.24)] transition hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#0175ED]/25"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <ProjectInquiryForm id="footer-project-inquiry" theme="light" />
      </div>
    </section>
  );
}
