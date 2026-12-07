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
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 lg:gap-16 lg:pr-16">
      {serviceNames.map((name) => (
        <span key={name} className="flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-16">
          <span className="whitespace-nowrap text-sm font-medium tracking-wide text-white/90 sm:text-base">
            {name}
          </span>
          <span className="text-lg font-semibold text-[#52CBA9]/75 sm:text-xl" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export default function ServicesMarquee() {
  return (
    <section
      aria-label="Orvix Studio services"
      className="overflow-hidden border-y border-[#242424] bg-black py-4 sm:py-5"
    >
      <div className="services-marquee-track flex w-max" aria-hidden="true">
        <ServiceItems />
        <ServiceItems />
      </div>
      <span className="sr-only">{serviceNames.join(", ")}</span>
    </section>
  );
}
