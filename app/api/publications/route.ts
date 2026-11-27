import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const year = searchParams.get("year");

    const where: Record<string, unknown> = {};
    if (type && type !== "Semua") {
      where.type = type;
    }
    if (year && year !== "Semua") {
      where.year = parseInt(year);
    }

    const publications = await prisma.publication.findMany({
      where,
      orderBy: { year: "desc" },
    });

    return NextResponse.json({ success: true, count: publications.length, data: publications });
  } catch (error) {
    console.error("Fetch Publications Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat data publikasi." },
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
      authors,
      year,
      type,
      venue,
      doi,
      link,
      citations,
      abstract,
      indexing,
      contribution,
      validation,
      impact,
      affiliation,
    } = body;

    if (!title || !authors || !year || !type || !venue) {
      return NextResponse.json(
        { success: false, error: "Data publikasi belum lengkap." },
        { status: 400 }
      );
    }

    const newPub = await prisma.publication.create({
      data: {
        title,
        authors,
        year: parseInt(year),
        type,
        venue,
        doi: doi || null,
        link: link || null,
        citations: citations ? parseInt(citations) : 0,
        abstract: abstract || null,
        indexing: indexing || "Scopus / IEEE / SINTA Terakreditasi",
        contribution: contribution || null,
        validation: validation || null,
        impact: impact || null,
        affiliation: affiliation || "CoE STAS-RG Telkom University",
      },
    });

    // Record Audit Log
    await recordAuditLog({
      req,
      action: "CREATE",
      resourceType: "PUBLICATION",
      resourceId: newPub.id,
      resourceTitle: newPub.title,
      description: `Menambahkan publikasi ilmiah baru "${newPub.title}" (${newPub.venue}, ${newPub.year})`,
      newData: newPub,
    });

    return NextResponse.json({ success: true, data: newPub }, { status: 201 });
  } catch (error) {
    console.error("Create Publication Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan publikasi." },
      { status: 500 }
    );
  }
}
