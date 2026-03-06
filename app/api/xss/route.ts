import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = Object.fromEntries(searchParams.entries());
  console.log("Captured Data:", data);
  return NextResponse.json({ status: "success", data });
}
