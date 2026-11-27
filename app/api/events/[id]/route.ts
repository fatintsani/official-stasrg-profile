import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

// GET /api/events/[id]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await (prisma as any).event.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!item) {
      return NextResponse.json(
        { success: false, error: "Program laboratorium tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: item });
  } catch (error) {
    console.error("Get Event Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat program laboratorium." },
      { status: 500 }
    );
  }
}

// PATCH /api/events/[id]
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

    const existing = await (prisma as any).event.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Program laboratorium tidak ditemukan." },
        { status: 404 }
      );
    }

    const {
      title,
      category,
      description,
      speaker,
      documentationUrl,
      image,
      status,
    } = body;

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title.trim();
    if (category !== undefined) updateData.category = category.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (speaker !== undefined) updateData.speaker = speaker ? speaker.trim() : null;
    if (documentationUrl !== undefined) updateData.documentationUrl = documentationUrl ? documentationUrl.trim() : null;
    if (image !== undefined) updateData.image = image ? image.trim() : null;
    if (status !== undefined) updateData.status = status;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updated = await (prisma as any).event.update({
      where: { id: existing.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error("Update Event Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Gagal memperbarui program laboratorium." },
      { status: 500 }
    );
  }
}

// DELETE /api/events/[id]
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
    const existing = await (prisma as any).event.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Program laboratorium tidak ditemukan." },
        { status: 404 }
      );
    }

    await (prisma as any).event.delete({
      where: { id: existing.id },
    });

    return NextResponse.json({
      success: true,
      message: "Program laboratorium berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete Event Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus program laboratorium." },
      { status: 500 }
    );
  }
}
