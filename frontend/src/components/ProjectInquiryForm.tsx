"use client";

import { useState, type FormEvent } from "react";

const services = [
  "Website Development",
  "App Development",
  "Custom Software",
  "Digital Marketing / SEO",
  "UI/UX or Creative Design",
  "Other",
];

interface ProjectInquiryFormProps {
  id?: string;
  theme?: "dark" | "light";
}

export default function ProjectInquiryForm({
  id = "project-inquiry",
  theme = "dark",
}: ProjectInquiryFormProps) {
  const isLight = theme === "light";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const backendUrl = (
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
    ).replace(/\/$/, "");

    try {
      const response = await fetch(`${backendUrl}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message || "We couldn't send your request. Please try again.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thanks! Your project inquiry has been sent. We'll be in touch soon.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again or contact us on WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClassName = `w-full rounded-lg border px-3.5 py-3 text-sm outline-none transition focus:border-[#06B98E] focus:ring-4 focus:ring-[#06FBC0]/15 ${
    isLight
      ? "border-[#D0D5DD] bg-white text-[#101828] placeholder:text-[#98A2B3]"
      : "border-[#3A3A3A] bg-[#0B0B0B] text-[#F8F8F8] placeholder:text-[#8A8A8A]"
  }`;

  return (
    <aside
      id={id}
      className={`w-full max-w-xl justify-self-center rounded-2xl border p-5 sm:p-7 lg:flex lg:flex-col lg:justify-self-end ${
        isLight
          ? "h-auto border-[#E4E7EC] bg-white shadow-[0_20px_60px_rgba(16,24,40,0.10)]"
          : "h-full border-[#2B2B2B] bg-[#111111]/95 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
      }`}
    >
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06FBC0]">
          Start a conversation
        </p>
        <h2 className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${isLight ? "text-[#101828]" : "text-[#F8F8F8]"}`}>
          Tell us about your project
        </h2>
        <p className={`mt-2 text-sm leading-relaxed ${isLight ? "text-[#667085]" : "text-[#B0B0B0]"}`}>
          Share a few details and our team will get back to you.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className={isLight ? "space-y-4" : "flex flex-1 flex-col space-y-4"}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="sr-only">
              Your name
            </label>
            <input
              id={`${id}-name`}
              className={inputClassName}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name *"
              maxLength={100}
              required
            />
          </div>

          <div>
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <input
              id={`${id}-email`}
              className={inputClassName}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email address *"
              maxLength={254}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-phone`} className="sr-only">
              Phone or WhatsApp (optional)
            </label>
            <input
              id={`${id}-phone`}
              className={inputClassName}
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="Phone / WhatsApp (optional)"
              maxLength={30}
            />
          </div>

          <div>
            <label htmlFor={`${id}-service`} className="sr-only">
              What do you need?
            </label>
            <select
              id={`${id}-service`}
              className={`${inputClassName} ${isLight ? "text-[#667085]" : "text-[#B0B0B0]"}`}
              name="service"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a service *
              </option>
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label htmlFor={`${id}-details`} className="sr-only">
          Project details
        </label>
        <div className="flex flex-1 flex-col">
          <textarea
            id={`${id}-details`}
            className={`${inputClassName} mt-0 min-h-28 resize-y ${isLight ? "" : "flex-1"}`}
            name="details"
            placeholder="Describe your project *"
            maxLength={3000}
            required
          />
        </div>

        {/* Honeypot field for basic bot filtering. */}
        <label className="sr-only" aria-hidden="true">
          Leave this field empty
          <input
            type="text"
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>

        {status && (
          <p
            role="status"
            className={`rounded-lg px-3.5 py-3 text-sm ${
              status.type === "success"
                ? isLight
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-emerald-950/70 text-emerald-200"
                : isLight
                  ? "bg-red-50 text-red-700"
                  : "bg-red-950/70 text-red-200"
            }`}
          >
            {status.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-[#06FBC0] to-[#02F962] px-5 py-3 text-sm font-bold text-[#101828] shadow-[0_8px_24px_rgba(6,251,192,0.18)] transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-[#06FBC0]/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending your inquiry…" : "Send project inquiry"}
        </button>
        <p className={`text-center text-xs ${isLight ? "text-[#667085]" : "text-[#8A8A8A]"}`}>
          Your details will only be used to respond to your project inquiry.
        </p>
      </form>
    </aside>
  );
}