import { NextResponse } from "next/server";
import cloudinary, { cloudinaryReady } from "@/lib/cloudinary";
import { isAdminRequest } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!isAdminRequest()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!cloudinaryReady()) return NextResponse.json({ error: "Cloudinary credentials are missing." }, { status: 503 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image or video." }, { status: 400 });
  if (file.size > 100 * 1024 * 1024) return NextResponse.json({ error: "Maximum upload size is 100 MB." }, { status: 413 });
  const bytes = Buffer.from(await file.arrayBuffer());
  const dataUri = "data:" + (file.type || "application/octet-stream") + ";base64," + bytes.toString("base64");
  const result = await cloudinary.uploader.upload(dataUri, {
    resource_type: file.type.startsWith("video/") ? "video" : "image",
    folder: "hasan-portfolio",
    use_filename: true,
    unique_filename: true
  });
  return NextResponse.json({ url: result.secure_url, publicId: result.public_id, type: result.resource_type, width: result.width, height: result.height });
}
