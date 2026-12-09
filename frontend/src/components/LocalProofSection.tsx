import { Building2, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";

const sectors = [
  "Local Startups",
  "Service Providers",
  "Retailers",
  "Schools & Academies",
  "Clinics & Healthcare",
  "Real Estate",
  "Growing Enterprises",
];

export default function LocalProofSection() {
  return (
    <section
      id="local-proof"
      aria-labelledby="local-proof-heading"
      className="relative overflow-hidden bg-(--surface-canvas) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-8">
        {/* Left Column */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            04 / Local Proof
          </p>

          <h2
            id="local-proof-heading"
            className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-(--text-primary) sm:text-4xl lg:text-5xl"
          >
            Your Peshawar-Based Digital Partner
          </h2>

          <p className="mt-5 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-7">
            <strong className="font-semibold text-(--text-primary)">Orvix Studio</strong> understands the
            needs of businesses in Peshawar and across Pakistan—from local startups and service
            providers to retailers, schools, clinics, real-estate companies, and growing enterprises.
            We bring local accessibility, responsive communication, and modern digital expertise
            under one roof.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-(--border-subtle) bg-(--surface-subtle) px-3.5 py-1.5 text-xs font-medium text-(--text-secondary)"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Precision Corporate Registration & Credentials Card (Replaces secp.png AI seal) */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-(--border-subtle) pb-6">
              <div className="flex items-center gap-4">
                {/* Crisp Geometric Vector Shield Emblem */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0175ED] text-white shadow-[0_8px_20px_rgba(1,117,237,0.26)]">
                  <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-(--brand-accent-text)">
                    Verified Corporate Entity
                  </p>
                  <h3 className="mt-0.5 text-xl font-bold tracking-tight text-(--text-primary)">
                    SECP Registered
                  </h3>
                  <p className="text-xs text-(--text-muted)">
                    Securities &amp; Exchange Commission of Pakistan
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-(--accent-soft-border) bg-(--accent-soft) px-3 py-1 text-xs font-semibold text-[#0175ED]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Registered
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-(--border-subtle) bg-(--surface-subtle) p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-(--text-muted)">
                  <Building2 className="h-3.5 w-3.5 text-[#0175ED]" aria-hidden="true" />
                  Headquarters
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-(--text-primary)">
                  Peshawar, KPK, Pakistan
                </dd>
              </div>

              <div className="rounded-2xl border border-(--border-subtle) bg-(--surface-subtle) p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-(--text-muted)">
                  <Globe2 className="h-3.5 w-3.5 text-[#0175ED]" aria-hidden="true" />
                  Client Operations
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-(--text-primary)">
                  On-Site &amp; Remote Worldwide
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-2xl border border-(--border-subtle) bg-(--surface-subtle) px-4 py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-(--text-secondary)">
                  Direct accountability, formal contracts &amp; local support
                </span>
                <span className="font-mono text-[11px] font-semibold text-(--brand-accent-text)">
                  Orvix Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
