import { NextResponse } from "next/server";
import cloudinary, { cloudinaryReady } from "@/lib/cloudinary";
import { isAdminRequest } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST() {
  if (!isAdminRequest()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!cloudinaryReady()) return NextResponse.json({ error: "Add Cloudinary credentials in Vercel environment variables first." }, { status: 503 });
  const timestamp = Math.round(Date.now() / 1000);
  const folder = "hasan-portfolio";
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, process.env.CLOUDINARY_API_SECRET!);
  return NextResponse.json({ cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY, timestamp, folder, signature });
}