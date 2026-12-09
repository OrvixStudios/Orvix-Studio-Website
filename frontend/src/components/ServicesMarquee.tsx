const serviceNames = [
  "Web Development",
  "Mobile Apps",
  "Custom Software",
  "ERP & CRM Systems",
  "AI & Automation",
  "E-Commerce",
  "SEO & Digital Marketing",
  "UI/UX & Graphic Design",
];

function ServiceItems() {
  return (
    <div className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10">
      {serviceNames.map((name) => (
        <span key={name} className="flex shrink-0 items-center gap-7 sm:gap-10">
          <span className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.14em] text-slate-200 sm:text-[13px]">
            {name}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#0175ED]"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export default function ServicesMarquee() {
  return (
    <section
      aria-label="Orvix Studio services"
      className="services-marquee-wrapper overflow-hidden border-b border-white/10 bg-[#080E1A] py-3.5 sm:py-4"
    >
      <div className="services-marquee-track flex w-max" aria-hidden="true">
        <ServiceItems />
        <ServiceItems />
      </div>
      <span className="sr-only">{serviceNames.join(", ")}</span>
    </section>
  );
}
