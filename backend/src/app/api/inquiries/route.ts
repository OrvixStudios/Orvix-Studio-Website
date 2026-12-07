import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

const allowedServices = new Set([
  "Website Development",
  "App Development",
  "Custom Software",
  "Digital Marketing / SEO",
  "UI/UX or Creative Design",
  "Other",
]);

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json({ message: "Invalid request." }, { status: 400 });
    }
    payload = body as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // Silently accept automated submissions caught by the hidden honeypot field.
  if (readString(payload.companyWebsite)) {
    return NextResponse.json({ message: "Your inquiry has been sent." }, { status: 201 });
  }

  const name = readString(payload.name);
  const email = readString(payload.email).toLowerCase();
  const phone = readString(payload.phone);
  const service = readString(payload.service);
  const details = readString(payload.details);

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 30 ||
    !allowedServices.has(service) ||
    details.length < 10 ||
    details.length > 3000
  ) {
    return NextResponse.json(
      { message: "Please check the form fields and try again." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    await Inquiry.create({ name, email, phone, service, details });

    return NextResponse.json(
      { message: "Thanks! Your project inquiry has been sent." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Unable to save project inquiry:", error);
    return NextResponse.json(
      { message: "We couldn't send your request right now. Please try again later." },
      { status: 503 }
    );
  }
}