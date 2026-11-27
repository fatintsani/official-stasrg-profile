import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    // 1. Verify Admin Session Security
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Administrator Laboratorium." },
        { status: auth.status || 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const search = searchParams.get("search")?.trim() || "";
    const action = searchParams.get("action")?.trim() || "";
    const resourceType = searchParams.get("resourceType")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const startDate = searchParams.get("startDate")?.trim() || "";
    const endDate = searchParams.get("endDate")?.trim() || "";

    const where: Record<string, any> = {};

    if (action && action !== "ALL") {
      where.action = action;
    }

    if (resourceType && resourceType !== "ALL") {
      where.resourceType = resourceType;
    }

    if (status && status !== "ALL") {
      where.status = status;
    }

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        where.createdAt.lte = end;
      }
    }

    if (search) {
      where.OR = [
        { resourceTitle: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { userEmail: { contains: search, mode: "insensitive" } },
        { userName: { contains: search, mode: "insensitive" } },
        { ipAddress: { contains: search, mode: "insensitive" } },
        { action: { contains: search, mode: "insensitive" } },
        { resourceType: { contains: search, mode: "insensitive" } },
      ];
    }

    const skip = (page - 1) * limit;

    const auditClient = (prisma as any).auditLog;
    if (!auditClient?.findMany) {
      return NextResponse.json({
        success: true,
        data: [],
        total: 0,
        page,
        totalPages: 0,
        stats: {
          total24h: 0,
          totalModifications: 0,
          totalDeletions: 0,
          uniqueAdmins: 0,
          securityAlerts: 0,
          actionBreakdown: {},
          resourceBreakdown: {},
        },
      });
    }

    const [logs, totalCount, recent24hCount, deleteCount, updateCount, warningCount] =
      await Promise.all([
        auditClient.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip,
          take: limit,
        }),
        auditClient.count({ where }),
        auditClient.count({
          where: {
            createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
          },
        }),
        auditClient.count({ where: { action: "DELETE" } }),
        auditClient.count({ where: { action: "UPDATE" } }),
        auditClient.count({ where: { status: { in: ["WARNING", "FAILURE"] } } }),
      ]);

    // Aggregate Action & Resource Distribution
    const recentLogsSample = await auditClient.findMany({
      take: 200,
      orderBy: { createdAt: "desc" },
      select: { action: true, resourceType: true, userEmail: true },
    });

    const actionBreakdown: Record<string, number> = {};
    const resourceBreakdown: Record<string, number> = {};
    const activeAdmins = new Set<string>();

    for (const item of recentLogsSample) {
      actionBreakdown[item.action] = (actionBreakdown[item.action] || 0) + 1;
      resourceBreakdown[item.resourceType] = (resourceBreakdown[item.resourceType] || 0) + 1;
      if (item.userEmail) activeAdmins.add(item.userEmail);
    }

    return NextResponse.json({
      success: true,
      data: logs,
      total: totalCount,
      page,
      limit,
      totalPages: Math.ceil(totalCount / limit) || 1,
      stats: {
        total24h: recent24hCount,
        totalModifications: updateCount,
        totalDeletions: deleteCount,
        uniqueAdmins: activeAdmins.size || 1,
        securityAlerts: warningCount,
        actionBreakdown,
        resourceBreakdown,
      },
    });
  } catch (error: any) {
    console.error("Fetch Audit Logs Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat log audit aktivitas." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Administrator Laboratorium." },
        { status: auth.status || 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const retentionDays = parseInt(searchParams.get("retentionDays") || "180", 10);

    if (isNaN(retentionDays) || retentionDays < 30) {
      return NextResponse.json(
        { success: false, error: "Periode retensi minimum adalah 30 hari untuk kepatuhan audit." },
        { status: 400 }
      );
    }

    const cutoffDate = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000);

    const auditClient = (prisma as any).auditLog;
    const deleteResult = await auditClient.deleteMany({
      where: {
        createdAt: { lt: cutoffDate },
      },
    });

    // Record the purge action itself in the audit trail
    await recordAuditLog({
      req,
      action: "PURGE_LOGS",
      resourceType: "SYSTEM",
      resourceTitle: "Audit Log Retention Purge",
      description: `Pembersihan berkala log audit lama (> ${retentionDays} hari). Sebanyak ${deleteResult.count} entri dihapus.`,
      metadata: { retentionDays, deletedEntries: deleteResult.count, cutoffDate: cutoffDate.toISOString() },
      status: "WARNING",
    });

    return NextResponse.json({
      success: true,
      message: `Berhasil membersihkan ${deleteResult.count} log audit lama (> ${retentionDays} hari).`,
      deletedCount: deleteResult.count,
    });
  } catch (error: any) {
    console.error("Purge Audit Logs Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal membersihkan log audit lama." },
      { status: 500 }
    );
  }
}
