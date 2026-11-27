import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";

// GET /api/site-settings
export async function GET() {
  try {
    let settings: any[] = [];
    if ((prisma as any).siteSetting?.findMany) {
      settings = await (prisma as any).siteSetting.findMany();
    } else {
      settings = await prisma.$queryRaw`SELECT key, value FROM site_settings`;
    }

    const settingsMap: Record<string, any> = {};
    for (const item of settings) {
      try {
        settingsMap[item.key] = JSON.parse(item.value);
      } catch {
        settingsMap[item.key] = item.value;
      }
    }

    // Compute live database counts for stats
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

      if (!settingsMap.stats) {
        settingsMap.stats = {
          tag: "Statistik & Dampak Nyata",
          title: "Pencapaian Riset Laboratorium",
          items: defaultStatsItems,
        };
      } else {
        const customItems = settingsMap.stats.items || defaultStatsItems;
        settingsMap.stats.items = customItems.map((it: any, idx: number) => {
          let liveNum = it.number;
          if (idx === 0) liveNum = researchCount > 0 ? `${researchCount}+` : "0";
          if (idx === 1) liveNum = pubsCount > 0 ? `${pubsCount}+` : "0";
          if (idx === 2) liveNum = partnersCount > 0 ? `${partnersCount}+` : "0";
          if (idx === 3 && (!it.number || it.number === "100%")) liveNum = "100%";
          return { ...it, number: liveNum };
        });
      }
    } catch (e) {
      console.error("Error computing dynamic stats:", e);
    }

    return NextResponse.json({ success: true, data: settingsMap });
  } catch (error) {
    console.error("Fetch Site Settings Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat pengaturan situs." },
      { status: 500 }
    );
  }
}

// POST /api/site-settings (Batch or single key update)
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
    const { key, value } = body;

    if (!key) {
      return NextResponse.json(
        { success: false, error: "Key pengaturan diperlukan." },
        { status: 400 }
      );
    }

    const valueStr = typeof value === "object" ? JSON.stringify(value) : String(value);

    let savedKey = key;
    if ((prisma as any).siteSetting?.upsert) {
      const setting = await (prisma as any).siteSetting.upsert({
        where: { key },
        update: { value: valueStr },
        create: { key, value: valueStr },
      });
      savedKey = setting.key;
    } else {
      await prisma.$executeRaw`
        INSERT INTO site_settings (key, value, "createdAt", "updatedAt")
        VALUES (${key}, ${valueStr}, NOW(), NOW())
        ON CONFLICT (key) DO UPDATE SET value = ${valueStr}, "updatedAt" = NOW()
      `;
    }

    let parsed = value;
    try {
      parsed = JSON.parse(valueStr);
    } catch {
      parsed = valueStr;
    }

    return NextResponse.json({ success: true, data: { key: savedKey, value: parsed } });
  } catch (error) {
    console.error("Save Site Setting Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menyimpan pengaturan situs." },
      { status: 500 }
    );
  }
}
