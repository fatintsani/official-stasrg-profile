import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

// GET /api/partners
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const where: Record<string, unknown> = {};
    if (category && category !== "Semua" && category !== "ALL") {
      where.category = category;
    }

    const partners = await prisma.partner.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, count: partners.length, data: partners });
  } catch (error) {
    console.error("Fetch Partners Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat mitra kerjasama." },
      { status: 500 }
    );
  }
}

// POST /api/partners
export async function POST(req: Request) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const body = await req.json();
    const { name, category, logoUrl, websiteUrl, description } = body;

    if (!name || !logoUrl) {
      return NextResponse.json(
        { success: false, error: "Nama mitra dan logo URL wajib diisi." },
        { status: 400 }
      );
    }

    const newPartner = await prisma.partner.create({
      data: {
        name: name.trim(),
        category: category || "Mitra Industri & Riset",
        logoUrl: logoUrl.trim(),
        websiteUrl: websiteUrl ? websiteUrl.trim() : null,
        description: description ? description.trim() : null,
      },
    });

    return NextResponse.json({ success: true, data: newPartner }, { status: 201 });
  } catch (error) {
    console.error("Create Partner Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan mitra kerjasama." },
      { status: 500 }
    );
  }
}
