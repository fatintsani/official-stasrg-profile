import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

// GET /api/partners/[id]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await prisma.partner.findUnique({
      where: { id },
    });

    if (!item) {
      return NextResponse.json(
        { success: false, error: "Mitra tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: item });
  } catch (error) {
    console.error("Get Partner Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat profil mitra." },
      { status: 500 }
    );
  }
}

// PATCH /api/partners/[id]
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const { id } = await params;
    const body = await req.json();

    const existing = await prisma.partner.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Mitra tidak ditemukan." },
        { status: 404 }
      );
    }

    const { name, category, logoUrl, websiteUrl, description } = body;

    const updated = await prisma.partner.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(category !== undefined && { category: category.trim() }),
        ...(logoUrl !== undefined && { logoUrl: logoUrl.trim() }),
        ...(websiteUrl !== undefined && { websiteUrl: websiteUrl ? websiteUrl.trim() : null }),
        ...(description !== undefined && { description: description ? description.trim() : null }),
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update Partner Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui mitra." },
      { status: 500 }
    );
  }
}

// DELETE /api/partners/[id]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const { id } = await params;
    const existing = await prisma.partner.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Mitra tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.partner.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Mitra berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete Partner Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus mitra." },
      { status: 500 }
    );
  }
}
