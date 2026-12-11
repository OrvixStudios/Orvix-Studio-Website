import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const metric = (await request.json()) as {
      id?: string;
      name?: string;
      value?: number;
      rating?: string;
      path?: string;
    };

    if (!metric.id || !metric.name || typeof metric.value !== "number") {
      return NextResponse.json({ error: "Invalid metric" }, { status: 400 });
    }

    console.info("web-vital", metric);
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
