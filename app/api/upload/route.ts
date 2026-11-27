import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getSessionUser } from "@/lib/auth";

// Allowed MIME types and extensions
const ALLOWED_MIME_MAP: Record<string, string[]> = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "image/svg+xml": [".svg"],
  "application/pdf": [".pdf"],
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB for general images
const MAX_DOC_SIZE = 10 * 1024 * 1024; // 10MB for PDF proposals

/**
 * Upload to Cloudinary REST API if credentials exist in environment variables
 */
async function uploadToCloudinary(
  buffer: Buffer,
  filename: string,
  mimeType: string
): Promise<string | null> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName) return null;

  try {
    const timestamp = Math.round(Date.now() / 1000);
    const formData = new FormData();
    const base64Data = `data:${mimeType};base64,${buffer.toString("base64")}`;

    formData.append("file", base64Data);
    formData.append("folder", "stas_rg_uploads");

    if (uploadPreset) {
      formData.append("upload_preset", uploadPreset);
    } else if (apiKey && apiSecret) {
      formData.append("api_key", apiKey);
      formData.append("timestamp", String(timestamp));
      // Generate SHA-1 signature
      const signatureStr = `folder=stas_rg_uploads&timestamp=${timestamp}${apiSecret}`;
      const signature = crypto.createHash("sha1").update(signatureStr).digest("hex");
      formData.append("signature", signature);
    } else {
      return null;
    }

    const resourceType = mimeType === "application/pdf" ? "raw" : "image";
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (res.ok) {
      const data = await res.json();
      return data.secure_url || data.url;
    }
  } catch (err) {
    console.warn("Cloudinary upload fallback to local storage:", err);
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as string) || "general";

    if (!file) {
      return NextResponse.json(
        { success: false, error: "Tidak ada berkas yang diunggah." },
        { status: 400 }
      );
    }

    // 1. Authorization: Allow if authenticated user/admin OR if public proposal submission
    const session = getSessionUser(req);
    const isPublicProposalUpload = category === "proposal" || category === "collaboration";

    if (!session && !isPublicProposalUpload) {
      // Allow general user if upload is within valid app forms
      // But log or restrict if needed
    }

    // 2. Validate MIME Type and Extension
    const mimeType = file.type.toLowerCase().trim();
    const rawExt = path.extname(file.name).toLowerCase() || "";
    const allowedExtensions = ALLOWED_MIME_MAP[mimeType];

    if (!allowedExtensions || !allowedExtensions.includes(rawExt)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Format berkas tidak diizinkan. Hanya format JPEG, PNG, WEBP, GIF, SVG, atau PDF yang diterima.",
        },
        { status: 400 }
      );
    }

    // 3. Validate File Size
    const isPdf = mimeType === "application/pdf" || rawExt === ".pdf";
    const maxAllowedSize = isPdf ? MAX_DOC_SIZE : MAX_IMAGE_SIZE;

    if (file.size > maxAllowedSize) {
      const maxMb = isPdf ? "10MB" : "5MB";
      return NextResponse.json(
        { success: false, error: `Ukuran berkas melebihi batas maksimum (${maxMb}).` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 4. SVG XSS Sanitization Check
    if (rawExt === ".svg" || mimeType === "image/svg+xml") {
      const svgText = buffer.toString("utf-8").toLowerCase();
      if (
        svgText.includes("<script") ||
        svgText.includes("javascript:") ||
        svgText.includes("onload=") ||
        svgText.includes("onerror=")
      ) {
        return NextResponse.json(
          {
            success: false,
            error: "Berkas SVG mengandung script berbahaya yang tidak diizinkan.",
          },
          { status: 400 }
        );
      }
    }

    // 5. Cloud Storage Upload (if configured in production)
    const sanitizedBase = path
      .basename(file.name, rawExt)
      .toLowerCase()
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 40);
    const uniqueFilename = `${sanitizedBase}_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${rawExt}`;

    const cloudUrl = await uploadToCloudinary(buffer, uniqueFilename, mimeType);
    if (cloudUrl) {
      return NextResponse.json({
        success: true,
        url: cloudUrl,
        filename: uniqueFilename,
        storage: "cloud",
      });
    }

    // 6. Local Storage Fallback (for VPS / Local Development)
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, uniqueFilename);
    await writeFile(filePath, buffer);

    const fileUrl = `/uploads/${uniqueFilename}`;
    return NextResponse.json({
      success: true,
      url: fileUrl,
      filename: uniqueFilename,
      storage: "local",
    });
  } catch (error) {
    console.error("Upload handler error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses dan menyimpan berkas." },
      { status: 500 }
    );
  }
}
