import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/site-settings/[key]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;
    let setting: any = null;
    if ((prisma as any).siteSetting?.findUnique) {
      setting = await (prisma as any).siteSetting.findUnique({
        where: { key },
      });
    } else {
      const rows: any[] = await prisma.$queryRaw`SELECT key, value FROM site_settings WHERE key = ${key} LIMIT 1`;
      setting = rows[0] || null;
    }

    let parsed = setting?.value ? (typeof setting.value === "string" ? JSON.parse(setting.value) : setting.value) : null;

    if (key === "stats") {
      try {
        let researchCount = 0;
        let pubsCount = 0;
        let partnersCount = 0;

        if ((prisma as any).researchProject?.count) {
          researchCount = await (prisma as any).researchProject.count();
          pubsCount = await (prisma as any).publication.count();
          partnersCount = await (prisma as any).partner.count();
        } else {
          const resCountRaw: any[] = await prisma.$queryRaw`SELECT COUNT(*)::int as count FROM research_projects`;
          const pubsCountRaw: any[] = await prisma.$queryRaw`SELECT COUNT(*)::int as count FROM publications`;
          const ptrCountRaw: any[] = await prisma.$queryRaw`SELECT COUNT(*)::int as count FROM partners`;
          researchCount = resCountRaw[0]?.count || 0;
          pubsCount = pubsCountRaw[0]?.count || 0;
          partnersCount = ptrCountRaw[0]?.count || 0;
        }

        const defaultStatsItems = [
          {
            number: researchCount > 0 ? `${researchCount}+` : "0",
            label: "Prototipe Terapan",
            sub: "Pertahanan, Biomedis & IoT",
          },
          {
            number: pubsCount > 0 ? `${pubsCount}+` : "0",
            label: "Publikasi Bereputasi",
            sub: "Scopus Q1/Q2 & IEEE Indexed",
          },
          {
            number: partnersCount > 0 ? `${partnersCount}+` : "0",
            label: "Mitra Industri & BUMN",
            sub: "PT Pindad, PT Len, Bio Farma",
          },
          {
            number: "100%",
            label: "Karya Terverifikasi",
            sub: "Uji Lapangan & Mil-Std",
          },
        ];

        if (!parsed) {
          parsed = {
            tag: "Statistik & Dampak Nyata",
            title: "Pencapaian Riset Laboratorium",
            items: defaultStatsItems,
          };
        } else {
          const customItems = parsed.items || defaultStatsItems;
          parsed.items = customItems.map((it: any, idx: number) => {
            let liveNum = it.number;
            if (idx === 0) liveNum = researchCount > 0 ? `${researchCount}+` : "0";
            if (idx === 1) liveNum = pubsCount > 0 ? `${pubsCount}+` : "0";
            if (idx === 2) liveNum = partnersCount > 0 ? `${partnersCount}+` : "0";
            if (idx === 3 && (!it.number || it.number === "100%")) liveNum = "100%";
            return { ...it, number: liveNum };
          });
        }
      } catch (e) {
        console.error("Error computing dynamic single stat:", e);
      }
    }

    if (!setting && !parsed) {
      return NextResponse.json({ success: true, data: null });
    }

    return NextResponse.json({ success: true, data: parsed });
  } catch (error) {
    console.error("Fetch Single Site Setting Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat pengaturan." },
      { status: 500 }
    );
  }
}

// PUT /api/site-settings/[key]
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;
    const body = await req.json();

    const valueStr = typeof body === "object" ? JSON.stringify(body) : String(body);

    if ((prisma as any).siteSetting?.upsert) {
      await (prisma as any).siteSetting.upsert({
        where: { key },
        update: { value: valueStr },
        create: { key, value: valueStr },
      });
    } else {
      await prisma.$executeRaw`
        INSERT INTO site_settings (key, value, "createdAt", "updatedAt")
        VALUES (${key}, ${valueStr}, NOW(), NOW())
        ON CONFLICT (key) DO UPDATE SET value = ${valueStr}, "updatedAt" = NOW()
      `;
    }

    let parsed = body;
    try {
      parsed = JSON.parse(valueStr);
    } catch {
      parsed = valueStr;
    }

    return NextResponse.json({ success: true, data: parsed });
  } catch (error) {
    console.error("Update Single Site Setting Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui pengaturan." },
      { status: 500 }
    );
  }
}
