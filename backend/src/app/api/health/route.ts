import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";

export async function GET() {
  let dbStatus = "disconnected";

  try {
    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      const state = mongoose.connection.readyState;
      // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
      dbStatus = state === 1 ? "connected" : state === 2 ? "connecting" : "disconnected";
    } else {
      dbStatus = "not_configured (MONGODB_URI missing)";
    }

    return NextResponse.json({
      status: "healthy",
      service: "Orvix Studios Backend",
      database: dbStatus,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "unhealthy",
        service: "Orvix Studios Backend",
        database: "error",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
