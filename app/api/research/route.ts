import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const featured = searchParams.get("featured");
    const q = searchParams.get("q");

    const where: Record<string, unknown> = {};

    if (featured === "true") {
      where.featured = true;
    }

    if (category && category !== "Semua Kategori" && category !== "All" && category !== "Semua") {
      where.category = { contains: category, mode: "insensitive" };
    }

    if (status && status !== "Semua" && status !== "All") {
      where.status = status;
    }

    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { partner: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { leadAuthor: { contains: q, mode: "insensitive" } },
      ];
    }

    const projects = await prisma.researchProject.findMany({
      where,
      orderBy: [{ featured: "desc" }, { year: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    console.error("Fetch Research Projects Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat data penelitian." },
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
      titleEn,
      slug,
      category,
      partner,
      description,
      specs,
      status,
      image,
      year,
      leadAuthor,
      teamMembers,
      tags,
      featured,
      link,
      standards,
      impact,
      trl,
      facility,
      partnershipStatus,
    } = body;

    if (!title || !category || !description) {
      return NextResponse.json(
        { success: false, error: "Judul, kategori, dan deskripsi proyek wajib diisi." },
        { status: 400 }
      );
    }

    const cleanTitle = title.trim();
    let projectSlug = slug
      ? slug.trim().toLowerCase()
      : cleanTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");

    // Ensure unique slug
    const existingSlug = await prisma.researchProject.findUnique({
      where: { slug: projectSlug },
    });
    if (existingSlug) {
      projectSlug = `${projectSlug}-${Date.now().toString().slice(-4)}`;
    }

    const newProject = await prisma.researchProject.create({
      data: {
        title: cleanTitle,
        titleEn: titleEn ? titleEn.trim() : undefined,
        slug: projectSlug,
        category: category.trim(),
        partner: partner ? partner.trim() : "Telkom University Lab",
        description: description.trim(),
        specs: Array.isArray(specs) ? specs.filter((s: string) => s && s.trim()) : [],
        status: status || "Active",
        image:
          image && image.trim()
            ? image.trim()
            : "/assets/icon_old/manekin.png",
        year: year ? parseInt(year, 10) : new Date().getFullYear(),
        leadAuthor: leadAuthor ? leadAuthor.trim() : "Tim Peneliti CoE STAS-RG",
        teamMembers: Array.isArray(teamMembers) ? teamMembers.filter((m: string) => m && m.trim()) : [],
        tags: Array.isArray(tags) ? tags.filter((t: string) => t && t.trim()) : [],
        featured: Boolean(featured),
        link: link ? link.trim() : `/research#${projectSlug}`,
        standards: standards ? standards.trim() : undefined,
        impact: impact ? impact.trim() : undefined,
        trl: trl ? trl.trim() : "TRL Level 7 - 8 (Teruji Lapangan)",
        facility: facility ? facility.trim() : "Lab STAS-RG Lt. 2 / Anechoic Chamber",
        partnershipStatus: partnershipStatus ? partnershipStatus.trim() : "Terbuka untuk Joint R&D & Lisensi",
      } as any,
    });

    // Auto-sync projectIds to TeamMember records
    try {
      const allMembers = await prisma.teamMember.findMany();
      const allTeamStrings = [newProject.leadAuthor, ...(newProject.teamMembers || [])];
      for (const m of allMembers) {
        const nameKeywords = m.name
          .replace(/(Dr\.|Ir\.|S\.T\.|M\.T\.|M\.Eng\.|S\.Tr\.Kom\.|Prof\.|,)/gi, "")
          .trim()
          .split(/\s+/)
          .filter((w) => w.length > 2);

        const isMatch = allTeamStrings.some((ts) =>
          nameKeywords.some((kw) => ts && ts.toLowerCase().includes(kw.toLowerCase()))
        );

        if (isMatch) {
          const currentIds = new Set(Array.isArray((m as any).projectIds) ? (m as any).projectIds : []);
          if (!currentIds.has(newProject.id)) {
            currentIds.add(newProject.id);
            await prisma.teamMember.update({
              where: { id: m.id },
              data: { projectIds: Array.from(currentIds) } as any,
            });
          }
        }
      }
    } catch (syncErr) {
      console.warn("Auto-sync projectIds to TeamMember error:", syncErr);
    }

    // Record Audit Log
    await recordAuditLog({
      req,
      action: "CREATE",
      resourceType: "RESEARCH_PROJECT",
      resourceId: newProject.id,
      resourceTitle: newProject.title,
      description: `Menambahkan proyek riset baru "${newProject.title}" (Kategori: ${newProject.category}, Mitra: ${newProject.partner || "-"})`,
      newData: newProject,
    });

    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error) {
    console.error("Create Research Project Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan proyek penelitian ke database." },
      { status: 500 }
    );
  }
}
