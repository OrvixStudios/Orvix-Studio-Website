"use client";

import { useState, type FormEvent } from "react";
import AnimatedButton from "@/components/AnimatedButton";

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
	eyebrow?: string;
	heading?: string;
	description?: string;
	submitLabel?: string;
}

export default function ProjectInquiryForm({
	id = "project-inquiry",
	theme = "dark",
	eyebrow = "Start a conversation",
	heading = "Tell us about your project",
	description = "Share a few details and our team will get back to you.",
	submitLabel = "Send project inquiry",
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
		const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(
			/^http:\/\/(?!localhost(?::\d+)?$)/i,
			"https://"
		).replace(/\/$/, "");

		try {
			const response = await fetch(`${backendUrl}/api/inquiries`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(Object.fromEntries(formData.entries())),
			});

			const result = (await response.json()) as { message?: string };
			if (!response.ok) {
				throw new Error(
					result.message ||
						"We couldn't send your request. Please try again."
				);
			}

			form.reset();
			setStatus({
				type: "success",
				message:
					"Thanks! Your project inquiry has been sent. We'll be in touch soon.",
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

	const inputClassName = `w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#0175ED] focus:ring-4 focus:ring-[#0175ED]/20 ${
		isLight
			? "border-(--border-subtle) bg-(--surface-subtle) text-(--text-primary) placeholder:text-(--text-muted)"
			: "border-white/12 bg-white/[0.04] text-white placeholder:text-slate-400 [color-scheme:dark]"
	}`;

	return (
		<aside
			id={id}
			className={`w-full max-w-xl justify-self-center rounded-3xl border p-5 sm:p-7 lg:flex lg:flex-col lg:justify-self-end ${
				isLight
					? "h-auto border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card)"
					: "h-auto border-white/12 bg-(--surface-contrast) text-(--text-on-contrast) shadow-[0_20px_50px_rgba(8,14,26,0.45)]"
			}`}
		>
			<div className="mb-5">
				<p
					className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
						isLight ? "text-(--brand-accent-text)" : "text-[#3898FF]"
					}`}
				>
					{eyebrow}
				</p>
				<h2
					className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
						isLight ? "text-(--text-primary)" : "text-white"
					}`}
				>
					{heading}
				</h2>
				<p
					className={`mt-2 text-sm leading-relaxed ${
						isLight ? "text-(--text-muted)" : "text-slate-300"
					}`}
				>
					{description}
				</p>
			</div>

			<form onSubmit={handleSubmit} className="space-y-4">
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
							className={`${
								inputClassName
							} ${isLight ? "text-(--text-secondary)" : "text-slate-300 [&>option]:bg-[#080E1A] [&>option]:text-white"}`}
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
						className={`${inputClassName} mt-0 min-h-28 resize-y`}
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

				<AnimatedButton
					type="submit"
					disabled={isSubmitting}
					surface={isLight ? "light" : "dark"}
					size="lg"
					fullWidth
				>
					{isSubmitting ? "Sending your inquiry…" : submitLabel}
				</AnimatedButton>
				<p
					className={`text-center text-xs ${
						isLight ? "text-(--text-muted)" : "text-slate-400"
					}`}
				>
					Your details will only be used to respond to your project inquiry.
				</p>
			</form>
		</aside>
	);
}
