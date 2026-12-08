import Image from "next/image";

export default function LocalProofSection() {
  return (
    <section
      id="local-proof"
      aria-labelledby="local-proof-heading"
      className="relative overflow-hidden bg-white py-16 text-[#102B4E] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 top-10 h-96 w-96 rounded-full bg-[#00B8FF]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-7 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075BFF] sm:text-sm">
            <span>Local Proof</span>
            <span className="h-px w-14 bg-linear-to-r from-[#00B8FF] to-transparent sm:w-20" />
          </div>

          <h2
            id="local-proof-heading"
            className="text-3xl font-semibold leading-[1.08] tracking-tight text-[#102B4E] sm:text-4xl lg:text-5xl"
          >
            Your Peshawar-Based
            <span className="mt-1 block bg-linear-to-r from-[#00B8FF] to-[#075BFF] bg-clip-text text-transparent">
              Digital Partner
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#344054] sm:text-lg sm:leading-8">
            <strong className="font-semibold text-[#102B4E]">Orvix Studio</strong> understands the
            needs of businesses in Peshawar and across Pakistan—from local startups and service
            providers to retailers, schools, clinics, real-estate companies, and growing enterprises.
            We bring local accessibility, responsive communication, and modern digital expertise
            under one roof.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div
            className="pointer-events-none absolute inset-10 rounded-full bg-[#B7E9FF]/45 blur-3xl"
            aria-hidden="true"
          />
          <Image
            src="/secp.png"
            alt="SECP registered badge"
            width={1536}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="relative h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
