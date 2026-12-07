import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Orvix Studios Backend API is running",
  });
}
