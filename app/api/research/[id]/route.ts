import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await prisma.researchProject.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Proyek penelitian tidak ditemukan." },
        { status: 404 }
      );
    }

    // 1. Fetch all team members to match researchers & team members
    const allMembers = await prisma.teamMember.findMany({
      orderBy: { displayOrder: "asc" },
    });

    const cleanWords = (str: string) =>
      str
        .replace(/(Dr\.|Ir\.|Prof\.|S\.T\.|M\.T\.|M\.Eng\.|S\.Tr\.Kom\.|S\.Kom\.|M\.Kom\.|Ph\.D\.|M\.Sc\.|B\.Sc\.|,)/gi, "")
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length > 2);

    const matchMember = (nameStr: string) => {
      if (!nameStr) return null;
      const lower = nameStr.toLowerCase().trim();
      const exact = allMembers.find((m) => m.name.toLowerCase().trim() === lower);
      if (exact) return exact;

      const words = cleanWords(nameStr);
      if (words.length === 0) return null;

      return allMembers.find((m) => {
        const mWords = cleanWords(m.name);
        const matchCount = words.filter((w) => mWords.some((mw) => mw.includes(w) || w.includes(mw))).length;
        return matchCount >= Math.min(words.length, 2);
      }) || null;
    };

    const leadAuthorMember = matchMember(project.leadAuthor);

    // Map each team member string to structured detail
    const teamMemberDetails = (project.teamMembers || []).map((tmStr) => {
      const matched = matchMember(tmStr);
      return {
        rawName: tmStr,
        member: matched,
      };
    });

    // Explicitly linked members (via projectIds array)
    const explicitMembers = allMembers.filter(
      (m) => Array.isArray(m.projectIds) && m.projectIds.includes(project.id)
    );

    // 2. Fetch Related Publications
    const allPubs = await prisma.publication.findMany({
      orderBy: { year: "desc" },
    });

    const allResearcherNames = [
      project.leadAuthor,
      ...(project.teamMembers || []),
      ...(leadAuthorMember ? [leadAuthorMember.name] : []),
      ...teamMemberDetails.map((t) => t.member?.name).filter(Boolean),
      ...explicitMembers.map((m) => m.name),
    ];

    const researcherKeywords = Array.from(
      new Set(allResearcherNames.flatMap((n) => (n ? cleanWords(n) : [])))
    ).filter((w) => w.length > 2);

    const projectKeywords = project.title
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.replace(/[^a-z0-9]/gi, ""))
      .filter((w) => w.length > 3);

    const relatedPublications = allPubs.filter((pub) => {
      const authorMatch = researcherKeywords.some((kw) =>
        pub.authors.toLowerCase().includes(kw)
      );
      const memberPubMatch = explicitMembers.some(
        (m) => Array.isArray(m.publicationIds) && m.publicationIds.includes(pub.id)
      ) || (leadAuthorMember && Array.isArray(leadAuthorMember.publicationIds) && leadAuthorMember.publicationIds.includes(pub.id));
      
      const titleMatch = projectKeywords.filter((kw) =>
        pub.title.toLowerCase().includes(kw) || (pub.abstract && pub.abstract.toLowerCase().includes(kw))
      ).length >= 2;

      return authorMatch || memberPubMatch || titleMatch;
    });

    return NextResponse.json({
      success: true,
      data: {
        ...project,
        leadAuthorMember,
        teamMemberDetails,
        explicitMembers,
        relatedPublications,
      },
    });
  } catch (error) {
    console.error("Get Single Research Project Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data proyek riset." },
      { status: 500 }
    );
  }
}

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

    const existing = await prisma.researchProject.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Proyek penelitian tidak ditemukan." },
        { status: 404 }
      );
    }

    const {
      title,
      titleEn,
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

    const updated = await prisma.researchProject.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(titleEn !== undefined && { titleEn: titleEn ? titleEn.trim() : null }),
        ...(category !== undefined && { category: category.trim() }),
        ...(partner !== undefined && { partner: partner.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(specs !== undefined && {
          specs: Array.isArray(specs) ? specs.filter((s: string) => s && s.trim()) : [],
        }),
        ...(status !== undefined && { status }),
        ...(image !== undefined && { image: image ? image.trim() : existing.image }),
        ...(year !== undefined && { year: parseInt(year, 10) || existing.year }),
        ...(leadAuthor !== undefined && { leadAuthor: leadAuthor.trim() }),
        ...(teamMembers !== undefined && {
          teamMembers: Array.isArray(teamMembers) ? teamMembers.filter((m: string) => m && m.trim()) : [],
        }),
        ...(tags !== undefined && {
          tags: Array.isArray(tags) ? tags.filter((t: string) => t && t.trim()) : [],
        }),
        ...(featured !== undefined && { featured: Boolean(featured) }),
        ...(link !== undefined && { link: link ? link.trim() : existing.link }),
        ...(standards !== undefined && { standards: standards ? standards.trim() : null }),
        ...(impact !== undefined && { impact: impact ? impact.trim() : null }),
        ...(trl !== undefined && { trl: trl ? trl.trim() : existing.trl }),
        ...(facility !== undefined && { facility: facility ? facility.trim() : existing.facility }),
        ...(partnershipStatus !== undefined && { partnershipStatus: partnershipStatus ? partnershipStatus.trim() : existing.partnershipStatus }),
      },
    });

    // Auto-sync projectIds to TeamMember records
    try {
      const allMembers = await prisma.teamMember.findMany();
      const allTeamStrings = [updated.leadAuthor, ...(updated.teamMembers || [])];
      for (const m of allMembers) {
        const nameKeywords = m.name
          .replace(/(Dr\.|Ir\.|S\.T\.|M\.T\.|M\.Eng\.|S\.Tr\.Kom\.|Prof\.|,)/gi, "")
          .trim()
          .split(/\s+/)
          .filter((w) => w.length > 2);

        const isMatch = allTeamStrings.some((ts) =>
          nameKeywords.some((kw) => ts.toLowerCase().includes(kw.toLowerCase()))
        );

        if (isMatch) {
          const currentIds = new Set(Array.isArray(m.projectIds) ? m.projectIds : []);
          if (!currentIds.has(updated.id)) {
            currentIds.add(updated.id);
            await prisma.teamMember.update({
              where: { id: m.id },
              data: { projectIds: Array.from(currentIds) },
            });
          }
        }
      }
    } catch (syncErr) {
      console.warn("Auto-sync projectIds to TeamMember error:", syncErr);
    }

    // Record Audit Log for UPDATE
    await recordAuditLog({
      req,
      action: "UPDATE",
      resourceType: "RESEARCH_PROJECT",
      resourceId: updated.id,
      resourceTitle: updated.title,
      description: `Memperbarui proyek riset "${updated.title}"`,
      oldData: existing,
      newData: updated,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update Research Project Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui proyek riset." },
      { status: 500 }
    );
  }
}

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
    const existing = await prisma.researchProject.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Proyek penelitian tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.researchProject.delete({
      where: { id },
    });

    // Record Audit Log for DELETE
    await recordAuditLog({
      req,
      action: "DELETE",
      resourceType: "RESEARCH_PROJECT",
      resourceId: existing.id,
      resourceTitle: existing.title,
      description: `Menghapus proyek riset "${existing.title}" (Kategori: ${existing.category})`,
      oldData: existing,
      status: "WARNING",
    });

    return NextResponse.json({
      success: true,
      message: "Proyek riset berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete Research Project Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus proyek riset." },
      { status: 500 }
    );
  }
}
