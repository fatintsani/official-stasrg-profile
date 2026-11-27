import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

// GET /api/publications/[id]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const pub = await prisma.publication.findUnique({
      where: { id },
    });

    if (!pub) {
      return NextResponse.json(
        { success: false, error: "Publikasi tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: pub });
  } catch (error) {
    console.error("Get Publication Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data publikasi." },
      { status: 500 }
    );
  }
}

// PATCH /api/publications/[id]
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

    const existing = await prisma.publication.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Publikasi tidak ditemukan." },
        { status: 404 }
      );
    }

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

    const updated = await prisma.publication.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(authors !== undefined && { authors: authors.trim() }),
        ...(year !== undefined && { year: parseInt(year, 10) || existing.year }),
        ...(type !== undefined && { type: type.trim() }),
        ...(venue !== undefined && { venue: venue.trim() }),
        ...(doi !== undefined && { doi: doi ? doi.trim() : null }),
        ...(link !== undefined && { link: link ? link.trim() : null }),
        ...(citations !== undefined && { citations: parseInt(citations, 10) || 0 }),
        ...(abstract !== undefined && { abstract: abstract ? abstract.trim() : null }),
        ...(indexing !== undefined && { indexing: indexing ? indexing.trim() : "Scopus / IEEE / SINTA Terakreditasi" }),
        ...(contribution !== undefined && { contribution: contribution ? contribution.trim() : null }),
        ...(validation !== undefined && { validation: validation ? validation.trim() : null }),
        ...(impact !== undefined && { impact: impact ? impact.trim() : null }),
        ...(affiliation !== undefined && { affiliation: affiliation ? affiliation.trim() : "CoE STAS-RG Telkom University" }),
      },
    });

    // Record Audit Log for UPDATE
    await recordAuditLog({
      req,
      action: "UPDATE",
      resourceType: "PUBLICATION",
      resourceId: updated.id,
      resourceTitle: updated.title,
      description: `Memperbarui publikasi ilmiah "${updated.title}" (${updated.venue})`,
      oldData: existing,
      newData: updated,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update Publication Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui publikasi." },
      { status: 500 }
    );
  }
}

// DELETE /api/publications/[id]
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
    const existing = await prisma.publication.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Publikasi tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.publication.delete({
      where: { id },
    });

    // Record Audit Log for DELETE
    await recordAuditLog({
      req,
      action: "DELETE",
      resourceType: "PUBLICATION",
      resourceId: existing.id,
      resourceTitle: existing.title,
      description: `Menghapus publikasi ilmiah "${existing.title}" (${existing.venue}, ${existing.year})`,
      oldData: existing,
      status: "WARNING",
    });

    return NextResponse.json({
      success: true,
      message: "Publikasi berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete Publication Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus publikasi." },
      { status: 500 }
    );
  }
}
