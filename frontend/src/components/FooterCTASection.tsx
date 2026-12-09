import AnimatedButton from "@/components/AnimatedButton";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

function CustomEmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="3.5"
        fill="#0175ED"
        fillOpacity="0.14"
        stroke="#0175ED"
        strokeWidth="1.75"
      />
      <path
        d="M3.5 7.2L10.75 12.6C11.49 13.15 12.51 13.15 13.25 12.6L20.5 7.2"
        stroke="#0175ED"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 17.2L8.4 13.4M20 17.2L15.6 13.4"
        stroke="#3898FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="5.5" r="2.2" fill="#0175ED" />
    </svg>
  );
}

function CustomWhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M12 2.75C6.89 2.75 2.75 6.89 2.75 12C2.75 13.79 3.26 15.46 4.14 16.88L3.05 20.95L7.23 19.88C8.62 20.73 10.25 21.25 12 21.25C17.11 21.25 21.25 17.11 21.25 12C21.25 6.89 17.11 2.75 12 2.75Z"
        fill="#0175ED"
        fillOpacity="0.14"
        stroke="#0175ED"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.45 8.55C9.24 8.08 9.02 8.07 8.81 8.06H8.26C8.05 8.06 7.72 8.14 7.45 8.44C7.17 8.74 6.4 9.46 6.4 10.91C6.4 12.36 7.47 13.76 7.62 13.96C7.77 14.16 9.69 17.26 12.73 18.45C15.26 19.44 15.77 19.24 16.32 19.19C16.87 19.14 18.08 18.47 18.33 17.77C18.58 17.07 18.58 16.47 18.5 16.35C18.42 16.22 18.22 16.14 17.92 15.99C17.62 15.84 16.17 15.12 15.89 15.02C15.62 14.92 15.42 14.87 15.22 15.17C15.02 15.47 14.44 16.14 14.27 16.34C14.1 16.54 13.92 16.57 13.62 16.42C13.32 16.27 12.37 15.96 11.24 14.95C10.36 14.17 9.77 13.21 9.59 12.91C9.42 12.61 9.57 12.44 9.72 12.29C9.86 12.16 10.02 11.95 10.17 11.77C10.32 11.59 10.37 11.46 10.47 11.26C10.57 11.06 10.52 10.89 10.44 10.74C10.37 10.59 9.78 9.09 9.45 8.55Z"
        fill="#0175ED"
      />
    </svg>
  );
}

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
            05 / Let’s Connect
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
              href="mailto:orviixstudio.bussiness@gmail.com"
              className="group flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 transition hover:border-[#0175ED]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border) transition-transform duration-200 group-hover:scale-105">
                <CustomEmailIcon />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-(--text-primary)">Email</span>
                <span className="block truncate text-xs text-(--text-muted) group-hover:text-(--brand-accent-text)">
                  orviixstudio.bussiness@gmail.com
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/923208334558"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 transition hover:border-[#0175ED]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border) transition-transform duration-200 group-hover:scale-105">
                <CustomWhatsAppIcon />
              </span>
              <span>
                <span className="block text-xs font-bold text-(--text-primary)">WhatsApp</span>
                <span className="block text-xs text-(--text-muted) group-hover:text-(--brand-accent-text)">
                  +92 320 8334558
                </span>
              </span>
            </a>
          </div>

          <AnimatedButton
            href="/contact-us#project-inquiry"
            surface="light"
            size="lg"
            className="mt-7"
          >
            Get a Free Consultation
          </AnimatedButton>
        </div>

        <ProjectInquiryForm id="footer-project-inquiry" theme="dark" />
      </div>
    </section>
  );
}
