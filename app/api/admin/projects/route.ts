import { NextResponse } from "next/server";
import cloudinary, { cloudinaryReady } from "@/lib/cloudinary";
import { isAdminRequest } from "@/lib/auth";
import { defaultProjects } from "@/lib/types";
export const runtime = "nodejs";
const MANIFEST = "hasan-portfolio/projects.json";
export async function GET() {
  if (!isAdminRequest()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!cloudinaryReady()) return NextResponse.json(defaultProjects);
  try {
    const asset: any = await cloudinary.api.resource(MANIFEST, { resource_type: "raw" });
    const response = await fetch(asset.secure_url, { cache: "no-store" });
    if (!response.ok) throw new Error("Manifest unavailable");
    return NextResponse.json(await response.json());
  } catch {
    return NextResponse.json(defaultProjects);
  }
}