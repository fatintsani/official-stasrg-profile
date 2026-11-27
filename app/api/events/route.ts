import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (category && category !== "Semua" && category !== "ALL") {
      where.category = category;
    }
    if (status && status !== "Semua" && status !== "ALL") {
      where.status = status;
    }

    const events = await (prisma as any).event.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, count: events.length, data: events });
  } catch (error) {
    console.error("Fetch Events Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat program laboratorium." },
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
    const {
      title,
      slug,
      category,
      description,
      speaker,
      documentationUrl,
      image,
      status,
    } = body;

    if (!title || !category) {
      return NextResponse.json(
        { success: false, error: "Judul dan kategori program wajib diisi." },
        { status: 400 }
      );
    }

    // 1. Generate unique slug
    const rawSlug = (slug || title).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "program";
    let eventSlug = rawSlug;
    let counter = 1;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    while (await (prisma as any).event.findUnique({ where: { slug: eventSlug } })) {
      eventSlug = `${rawSlug}-${Date.now().toString().slice(-4)}${counter > 1 ? `-${counter}` : ""}`;
      counter++;
    }

    // 2. Create Program / Event in DB
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const newEvent = await (prisma as any).event.create({
      data: {
        title: title.trim(),
        slug: eventSlug,
        category: category.trim(),
        description: description ? description.trim() : "",
        speaker: speaker ? speaker.trim() : null,
        documentationUrl: documentationUrl ? documentationUrl.trim() : null,
        image: image ? image.trim() : "/assets/images/event/20250918.png",
        status: status || "OPEN",
      },
    });

    return NextResponse.json({ success: true, data: newEvent }, { status: 201 });
  } catch (error: any) {
    console.error("Create Program Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Gagal menambahkan program ke database." },
      { status: 500 }
    );
  }
}
