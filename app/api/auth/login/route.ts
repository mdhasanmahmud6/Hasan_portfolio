import { NextRequest, NextResponse } from "next/server";
import { createSession, sessionCookieName } from "@/lib/auth";
import { timingSafeEqual } from "crypto";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json({ error: "Admin environment variables are not configured." }, { status: 503 });
  }
  let password = "";
  try { password = String((await request.json()).password || ""); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  const valid = a.length === b.length && timingSafeEqual(a, b);
  if (!valid) return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieName, createSession(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7
  });
  return response;
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 0
  });
  return response;
}