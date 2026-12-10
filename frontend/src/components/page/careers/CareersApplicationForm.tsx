"use client";

import { useState, type FormEvent } from "react";
import AnimatedButton from "@/components/AnimatedButton";

const tracksAndRoles = [
  "Internship — Web Development",
  "Internship — Mobile App Development",
  "Internship — UI/UX & Graphic Design",
  "Internship — Digital Marketing",
  "Internship — Business Systems",
  "Job — Web / Full-Stack Developer",
  "Job — Mobile Application Developer",
  "Job — UI/UX & Graphic Designer",
  "Job — Search, Content & Growth Marketing",
  "Job — Business Analyst / QA / Project Coordinator",
  "Job — Client Support & Operations",
  "General Application (Future Openings)",
];

const availabilityOptions = [
  "Current Student — Part-Time",
  "Current Student — Full-Time",
  "Fresh Graduate — Available Immediately",
  "Experienced Professional — Full-Time",
  "Freelance / Project Collaboration",
];

export default function CareersApplicationForm() {
  const [applicationType, setApplicationType] = useState<"internship" | "job">("internship");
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
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const track = String(formData.get("track") || "").trim();
    const availability = String(formData.get("availability") || "").trim();
    const portfolioUrl = String(formData.get("portfolioUrl") || "").trim();
    const note = String(formData.get("note") || "").trim();

    const formattedMessage = [
      `Application Type: ${applicationType === "internship" ? "Internship Program" : "Job / General Application"}`,
      `Track / Role: ${track}`,
      `Education & Availability: ${availability}`,
      `CV / Portfolio / GitHub / LinkedIn: ${portfolioUrl || "Not provided"}`,
      `Note: ${note}`,
    ].join("\n");

    const backendUrl = (
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
    ).replace(/\/$/, "");

    try {
      const response = await fetch(`${backendUrl}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: `Career: ${track}`,
          message: formattedMessage,
        }),
      });

      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(
          result.message || "We couldn't submit your application. Please try again."
        );
      }

      form.reset();
      setStatus({
        type: "success",
        message:
          "Thanks! Your application has been received. Shortlisted candidates will be contacted via email or WhatsApp.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. You can also send your CV directly to orvixstudio.bussiness@gmail.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClassName =
    "w-full rounded-lg border border-[#3A3A3A] bg-[#0B0B0B] px-3.5 py-3 text-sm text-[#F8F8F8] placeholder:text-[#8A8A8A] outline-none transition focus:border-[#00B8FF] focus:ring-4 focus:ring-[#00B8FF]/15";

  return (
    <aside
      id="career-application-form"
      className="w-full max-w-xl justify-self-center rounded-2xl border border-[#2B2B2B] bg-[#111111]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-7 lg:justify-self-end"
    >
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00B8FF]">
          Internships &amp; Future Roles
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8F8F8] sm:text-3xl">
          Apply or Share Your CV
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#B0B0B0]">
          Include your preferred track or role, availability, portfolio or GitHub link, and a short
          note about what you want to learn or contribute.
        </p>

        {/* Path Toggle */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0B0B0B] p-1">
          <button
            type="button"
            onClick={() => setApplicationType("internship")}
            className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              applicationType === "internship"
                ? "bg-[#0175ED] text-white shadow-sm"
                : "text-[#94A3B8] hover:text-white"
            }`}
          >
            Internship Program
          </button>
          <button
            type="button"
            onClick={() => setApplicationType("job")}
            className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              applicationType === "job"
                ? "bg-[#0175ED] text-white shadow-sm"
                : "text-[#94A3B8] hover:text-white"
            }`}
          >
            Job / General Role
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="career-name"
              className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
            >
              Full Name
            </label>
            <input
              id="career-name"
              name="name"
              type="text"
              required
              placeholder="Your full name"
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="career-phone"
              className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
            >
              Phone / WhatsApp
            </label>
            <input
              id="career-phone"
              name="phone"
              type="tel"
              required
              placeholder="+92 320 0000000"
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="career-email"
              className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
            >
              Email Address
            </label>
            <input
              id="career-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="career-availability"
              className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
            >
              Education &amp; Availability
            </label>
            <select
              id="career-availability"
              name="availability"
              required
              defaultValue=""
              className={inputClassName}
            >
              <option value="" disabled>
                Select status &amp; availability
              </option>
              {availabilityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="career-track"
            className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
          >
            {applicationType === "internship" ? "Preferred Internship Track" : "Role / Area of Interest"}
          </label>
          <select
            id="career-track"
            name="track"
            required
            defaultValue=""
            className={inputClassName}
          >
            <option value="" disabled>
              Choose a track or role
            </option>
            {tracksAndRoles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="career-portfolio"
            className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
          >
            CV / Portfolio / GitHub / Behance / LinkedIn Link
          </label>
          <input
            id="career-portfolio"
            name="portfolioUrl"
            type="url"
            placeholder="https://github.com/username or Google Drive CV link"
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="career-note"
            className="mb-1.5 block text-xs font-semibold text-[#D6D6D6]"
          >
            {applicationType === "internship"
              ? "Short Note: What You Want to Learn"
              : "Short Note: Why You Would Be a Good Fit"}
          </label>
          <textarea
            id="career-note"
            name="note"
            rows={3}
            required
            placeholder={
              applicationType === "internship"
                ? "Tell us about your current studies, class projects, and what you hope to learn..."
                : "Share your relevant experience, sample work, and the role you are interested in..."
            }
            className={`${inputClassName} resize-none`}
          />
        </div>

        {status && (
          <p
            role="status"
            className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
              status.type === "success"
                ? "border-[#00B8FF]/30 bg-[#00B8FF]/10 text-[#8FE4FF]"
                : "border-red-400/30 bg-red-500/10 text-red-200"
            }`}
          >
            {status.message}
          </p>
        )}

        <AnimatedButton
          type="submit"
          disabled={isSubmitting}
          surface="dark"
          size="lg"
          fullWidth
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Submitting..."
            : applicationType === "internship"
              ? "Submit Internship Application"
              : "Submit Job Application"}
        </AnimatedButton>
      </form>
    </aside>
  );
}
