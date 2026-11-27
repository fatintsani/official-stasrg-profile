import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateIcsContent } from "@/lib/utils/calendar";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { searchParams } = new URL(request.url);
    const ticketCode = searchParams.get("ticketCode") || "";

    const event: any = await prisma.event.findUnique({
      where: { id },
    });

    if (!event) {
      return NextResponse.json({ error: "Program tidak ditemukan." }, { status: 404 });
    }

    const icsContent = generateIcsContent({
      title: event.title,
      description: event.description || `Inisiatif program dari Center of Excellence STAS-RG Telkom University.`,
      location: "Laboratorium STAS-RG, Telkom University Bandung",
      startDate: event.createdAt || new Date(),
      timeString: "Terjadwal",
      ticketCode,
      eventUrl: `https://stas-rg.telkomuniversity.ac.id/programs/${event.slug || event.id}`,
    });

    const safeFilename = `${event.title.replace(/[^a-zA-Z0-9]/g, "_").slice(0, 30)}.ics`;

    return new Response(icsContent, {
      status: 200,
      headers: {
        "Content-Type": "text/calendar; charset=utf-8; method=REQUEST",
        "Content-Disposition": `attachment; filename="${safeFilename}"`,
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (error) {
    console.error("Generate ICS error:", error);
    return NextResponse.json({ error: "Gagal membuat file kalender." }, { status: 500 });
  }
}
