import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const all = searchParams.get("all");

    const where: Record<string, unknown> = {};
    if (all !== "true") {
      where.isPublished = true;
    }
    if (category && category !== "Semua" && category !== "ALL") {
      where.category = category;
    }

    const newsList = await prisma.news.findMany({
      where,
      orderBy: { publishedAt: "desc" },
    });

    return NextResponse.json({ success: true, count: newsList.length, data: newsList });
  } catch (error) {
    console.error("Fetch News Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat berita." },
      { status: 500 }
    );
  }
}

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
    const { title, slug, category, excerpt, content, coverImage, author } = body;

    if (!title || !category || !content) {
      return NextResponse.json(
        { success: false, error: "Judul, kategori, dan konten berita wajib diisi." },
        { status: 400 }
      );
    }

    const newsSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const newNews = await prisma.news.create({
      data: {
        title,
        slug: newsSlug,
        category,
        excerpt: excerpt || content.substring(0, 160) + "...",
        content,
        coverImage: coverImage || "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&auto=format&fit=crop&q=80",
        author: author || "Humas STAS-RG",
      },
    });

    return NextResponse.json({ success: true, data: newNews }, { status: 201 });
  } catch (error) {
    console.error("Create News Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan berita." },
      { status: 500 }
    );
  }
}
