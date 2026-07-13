import { NextResponse } from "next/server";

let totalClicks = 0;

export async function GET() {
  return NextResponse.json({ totalClicks });
}

export async function POST() {
  totalClicks++;
  return NextResponse.json({ success: true, totalClicks, mesaage:"Tracker Showing" });
}
