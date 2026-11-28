import { NextResponse } from "next/server";
import cloudinary, { cloudinaryReady } from "@/lib/cloudinary";
import { isAdminRequest } from "@/lib/auth";
import { defaultProjects, type Project } from "@/lib/types";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PUBLIC_ID = "hasan-portfolio/projects.json";
async function readProjects(): Promise<Project[]> {
  if (!cloudinaryReady()) return defaultProjects;
  try {
    const asset: any = await cloudinary.api.resource(PUBLIC_ID, { resource_type: "raw" });
    const response = await fetch(asset.secure_url, { cache: "no-store" });
    if (!response.ok) return defaultProjects;
    const data = await response.json();
    return Array.isArray(data) ? data : defaultProjects;
  } catch { return defaultProjects; }
}
export async function GET() {
  const projects = await readProjects();
  return NextResponse.json(projects.filter(p => p.published).sort((a,b) => a.order - b.order));
}
export async function PUT(req: Request) {
  if (!isAdminRequest()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!cloudinaryReady()) return NextResponse.json({ error: "Add Cloudinary credentials in Vercel environment variables first." }, { status: 503 });
  const projects: Project[] = await req.json();
  if (!Array.isArray(projects)) return NextResponse.json({ error: "Expected a project array." }, { status: 400 });
  const encoded = Buffer.from(JSON.stringify(projects, null, 2)).toString("base64");
  const dataUri = "data:application/json;base64," + encoded;
  await cloudinary.uploader.upload(dataUri, { resource_type: "raw", public_id: PUBLIC_ID, overwrite: true, invalidate: true });
  return NextResponse.json({ ok: true, count: projects.length });
}
