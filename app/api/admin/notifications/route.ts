import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyJwt } from "@/lib/auth";

export interface NotificationItem {
  id: string;
  category: "user" | "event" | "system";
  title: string;
  description: string;
  timestamp: string;
  targetTab: string;
  status?: string;
  meta?: Record<string, any>;
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    let token = authHeader ? authHeader.replace("Bearer ", "") : null;

    if (!token) {
      const cookieHeader = req.headers.get("cookie");
      const match = cookieHeader?.match(/stas_session=([^;]+)/);
      token = match ? match[1] : null;
    }

    if (!token) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const payload = verifyJwt(token);
    if (!payload || (!payload.isAdmin && !payload.isDeveloper)) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak. Khusus Admin atau Developer." },
        { status: 403 }
      );
    }

    const notifications: NotificationItem[] = [];

    // 2. Fetch Pending Users awaiting admin approval
    const pendingUsers = await prisma.user.findMany({
      where: { isApproved: false },
      orderBy: { createdAt: "desc" },
      take: 6,
    });

    pendingUsers.forEach((usr) => {
      notifications.push({
        id: `user-${usr.id}`,
        category: "user",
        title: `Persetujuan Akun: ${usr.name}`,
        description: `Pengguna baru (${usr.email}) dari ${usr.institution || "Instansi"} mendaftar dan membutuhkan persetujuan login.`,
        timestamp: usr.createdAt.toISOString(),
        targetTab: "users",
        status: "PENDING_APPROVAL",
        meta: { email: usr.email },
      });
    });

    // 3. Fetch Recent Programs
    try {
      const recentPrograms = await (prisma as any).event.findMany({
        orderBy: { createdAt: "desc" },
        take: 4,
      });

      recentPrograms.forEach((prog: any) => {
        notifications.push({
          id: `prog-${prog.id}`,
          category: "event",
          title: `Program Inisiatif: ${prog.title}`,
          description: `Program kategori ${prog.category} aktif di portal laboratorium.`,
          timestamp: prog.createdAt ? new Date(prog.createdAt).toISOString() : new Date().toISOString(),
          targetTab: "events",
        });
      });
    } catch {
      // ignore
    }

    // Sort all notifications by timestamp desc
    notifications.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return NextResponse.json({
      success: true,
      data: {
        total: notifications.length,
        notifications,
      },
    });
  } catch (error) {
    console.error("Fetch Admin Notifications Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat notifikasi sistem." },
      { status: 500 }
    );
  }
}
