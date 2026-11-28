import { NextResponse } from "next/server";
import cloudinary, { cloudinaryReady } from "@/lib/cloudinary";
import { isAdminRequest } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PUBLIC_ID = "hasan-portfolio/profile-image.json";

async function readProfileImage(): Promise<string> {
  if (!cloudinaryReady()) return "";
  try {
    const asset: any = await cloudinary.api.resource(PUBLIC_ID, { resource_type: "raw" });
    const response = await fetch(asset.secure_url, { cache: "no-store" });
    if (!response.ok) return "";
    const data = await response.json();
    return typeof data.url === "string" ? data.url : "";
  } catch {
    return "";
  }
}

export async function GET() {
  return NextResponse.json({ url: await readProfileImage() });
}

export async function PUT(req: Request) {
  if (!isAdminRequest()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!cloudinaryReady()) return NextResponse.json({ error: "Cloudinary is not configured." }, { status: 503 });
  const body = await req.json();
  if (typeof body.url !== "string" || !body.url.startsWith("https://")) {
    return NextResponse.json({ error: "A valid profile image URL is required." }, { status: 400 });
  }
  const encoded = Buffer.from(JSON.stringify({ url: body.url })).toString("base64");
  await cloudinary.uploader.upload("data:application/json;base64," + encoded, {
    resource_type: "raw", public_id: PUBLIC_ID, overwrite: true, invalidate: true,
  });
  return NextResponse.json({ ok: true });
}
