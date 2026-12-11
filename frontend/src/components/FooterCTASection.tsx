import AnimatedButton from "@/components/AnimatedButton";
import { GlossyActionButton } from "@/components/GlossyContactButton";
import InternalLink from "@/components/InternalLink";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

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
            Whether you need a professional{" "}
            <InternalLink href={serviceHref(serviceAnchors.web)}>website</InternalLink>,{" "}
            <InternalLink href={serviceHref(serviceAnchors.software)}>
              custom business software
            </InternalLink>
            , <InternalLink href={serviceHref(serviceAnchors.mobile)}>mobile app</InternalLink>,{" "}
            <InternalLink href={serviceHref(serviceAnchors.ai)}>AI automation</InternalLink>, or{" "}
            <InternalLink href={serviceHref(serviceAnchors.seo)}>digital marketing</InternalLink>{" "}
            strategy, Orvix Studio is ready to turn your idea into a practical digital solution.
            Browse <InternalLink href={pages.faqs}>common questions</InternalLink> or review the{" "}
            <InternalLink href={pages.services}>full services list</InternalLink>.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <GlossyActionButton
              icon="email"
              label="Email"
              detail="orviixstudio.bussiness@gmail.com"
              href="mailto:orviixstudio.bussiness@gmail.com"
              variant="card"
            />

            <GlossyActionButton
              icon="whatsapp"
              label="WhatsApp"
              detail="+92 320 8334558"
              href="https://wa.me/923208334558"
              variant="card"
              external
            />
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
