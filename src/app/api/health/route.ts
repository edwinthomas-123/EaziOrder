import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    app: "eaziorder",
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
