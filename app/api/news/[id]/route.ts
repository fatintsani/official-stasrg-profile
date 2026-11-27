import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

// GET /api/news/[id]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const decoded = decodeURIComponent(id).trim();

    // 1. Find by slug first, then by id, then by partial match
    let item = await prisma.news.findUnique({
      where: { slug: decoded },
    });

    if (!item) {
      item = await prisma.news.findUnique({
        where: { id: decoded },
      });
    }

    if (!item) {
      item = await prisma.news.findFirst({
        where: {
          OR: [
            { slug: { contains: decoded, mode: "insensitive" } },
            { title: { contains: decoded, mode: "insensitive" } },
          ],
        },
      });
    }

    if (!item) {
      return NextResponse.json(
        { success: false, error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    // 2. Fetch related articles (same category or recent)
    const related = await prisma.news.findMany({
      where: {
        id: { not: item.id },
        isPublished: true,
      },
      take: 3,
      orderBy: { publishedAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...item,
        relatedArticles: related,
      },
    });
  } catch (error) {
    console.error("Get News Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat berita." },
      { status: 500 }
    );
  }
}

// PATCH /api/news/[id]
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

    const existing = await prisma.news.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    const { title, titleEn, category, excerpt, content, coverImage, author, isPublished } = body;

    const updated = await prisma.news.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(titleEn !== undefined && { titleEn: titleEn ? titleEn.trim() : null }),
        ...(category !== undefined && { category: category.trim() }),
        ...(excerpt !== undefined && { excerpt: excerpt.trim() }),
        ...(content !== undefined && { content: content.trim() }),
        ...(coverImage !== undefined && { coverImage: coverImage ? coverImage.trim() : null }),
        ...(author !== undefined && { author: author.trim() }),
        ...(isPublished !== undefined && { isPublished: Boolean(isPublished) }),
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update News Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui berita." },
      { status: 500 }
    );
  }
}

// DELETE /api/news/[id]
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
    const existing = await prisma.news.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.news.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Berita berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete News Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus berita." },
      { status: 500 }
    );
  }
}

