import Image from "next/image";
import { Globe2, MapPin } from "lucide-react";

export default function AreasWeServeSection() {
  return (
    <section
      id="areas-we-serve"
      aria-labelledby="areas-heading"
      className="relative overflow-hidden bg-white py-16 text-[#102B4E] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 top-12 h-96 w-96 rounded-full bg-[#00B8FF]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-7 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075BFF] sm:text-sm">
            <span>Areas We Serve</span>
            <span className="h-px w-14 bg-linear-to-r from-[#00B8FF] to-transparent sm:w-20" />
          </div>

          <h2
            id="areas-heading"
            className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#102B4E] sm:text-4xl xl:text-[44px]"
          >
            Software Development Services
            <span className="mt-1 block bg-linear-to-r from-[#00B8FF] to-[#075BFF] bg-clip-text text-transparent">
              Across Peshawar &amp; Pakistan
            </span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF]" aria-hidden="true" />

          <p className="mt-5 text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
            Orvix Studio serves businesses throughout Peshawar, including Hayatabad, University
            Road, Saddar, Gulbahar, Warsak Road, Ring Road, Industrial Estate, and surrounding areas.
          </p>

          <p className="mt-4 text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
            We also work remotely with clients across Khyber Pakhtunkhwa, Islamabad, Rawalpindi,
            Lahore, Karachi, Faisalabad, and throughout Pakistan.
          </p>

          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center text-[#075BFF]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-[#102B4E] sm:text-base">Peshawar</span>
                <span className="mt-0.5 block text-xs text-[#667085] sm:text-sm">&amp; surrounding areas</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center text-[#075BFF]">
                <Globe2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-[#102B4E] sm:text-base">Across Pakistan</span>
                <span className="mt-0.5 block text-xs text-[#667085] sm:text-sm">Remote services</span>
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div className="pointer-events-none absolute inset-10 rounded-full bg-[#B7E9FF]/45 blur-3xl" aria-hidden="true" />
          <Image
            src="/map.png"
            alt="Map showing Orvix Studio's service coverage across Peshawar and Pakistan"
            width={1536}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="relative h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
