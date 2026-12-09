import { Globe2, MapPin } from "lucide-react";

const peshawarHubs = [
  "Hayatabad",
  "University Road",
  "Saddar",
  "Gulbahar",
  "Warsak Road",
  "Ring Road",
  "Industrial Estate",
];

const nationalHubs = [
  "Islamabad",
  "Rawalpindi",
  "Lahore",
  "Karachi",
  "Faisalabad",
  "Khyber Pakhtunkhwa",
  "International Remote",
];

export default function AreasWeServeSection() {
  return (
    <section
      id="areas-we-serve"
      aria-labelledby="areas-heading"
      className="relative overflow-hidden bg-(--surface-subtle) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8">
        {/* Left Column */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            05 / Areas We Serve
          </p>

          <h2
            id="areas-heading"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-(--text-primary) sm:text-4xl xl:text-[42px]"
          >
            Software Development Services Across Peshawar &amp; Pakistan
          </h2>

          <p className="mt-5 text-sm leading-7 text-(--text-secondary) sm:text-base">
            Orvix Studio serves businesses throughout Peshawar, including Hayatabad, University
            Road, Saddar, Gulbahar, Warsak Road, Ring Road, Industrial Estate, and surrounding areas.
          </p>

          <p className="mt-4 text-sm leading-7 text-(--text-muted) sm:text-base">
            We also work remotely with clients across Khyber Pakhtunkhwa, Islamabad, Rawalpindi,
            Lahore, Karachi, Faisalabad, and throughout Pakistan.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-(--text-primary)">Peshawar</p>
                <p className="text-xs text-(--text-muted)">&amp; surrounding areas</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-(--text-primary)">Across Pakistan</p>
                <p className="text-xs text-(--text-muted)">Remote services</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Coverage Network Matrix (Replaces map.png AI illustration) */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
            <div className="flex items-center justify-between border-b border-(--border-subtle) pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text)">
                  Service Footprint
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-(--text-primary)">
                  Local Presence &amp; National Reach
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-(--accent-soft-border) bg-(--accent-soft) px-3 py-1 font-mono text-[11px] font-semibold text-(--brand-accent-text)">
                PK + Global
              </span>
            </div>

            {/* Peshawar Local Zones */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-semibold text-(--text-primary)">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#0175ED]" aria-hidden="true" />
                  Peshawar Commercial &amp; Academic Zones
                </span>
                <span className="font-mono text-[11px] text-(--text-muted)">On-Site Meetings</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {peshawarHubs.map((hub) => (
                  <span
                    key={hub}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-(--border-subtle) bg-(--surface-subtle) px-3 py-1.5 text-xs font-medium text-(--text-primary)"
                  >
                    <MapPin className="h-3 w-3 text-[#0175ED]" aria-hidden="true" />
                    {hub}
                  </span>
                ))}
              </div>
            </div>

            {/* National & Remote Reach */}
            <div className="mt-6 border-t border-(--border-subtle) pt-6">
              <div className="flex items-center justify-between text-xs font-semibold text-(--text-primary)">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#0175ED]" aria-hidden="true" />
                  Major Cities &amp; Remote Delivery
                </span>
                <span className="font-mono text-[11px] text-(--text-muted)">Structured Online</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {nationalHubs.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-(--border-subtle) bg-(--surface-subtle) px-3 py-1.5 text-xs font-medium text-(--text-secondary)"
                  >
                    <Globe2 className="h-3 w-3 text-(--brand-accent-text)" aria-hidden="true" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
