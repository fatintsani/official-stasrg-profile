import prisma from "@/lib/prisma";
import { extractTokenFromRequest, verifyJwt } from "@/lib/auth";

export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "LOGIN"
  | "LOGOUT"
  | "APPROVE_USER"
  | "REJECT_USER"
  | "UPDATE_ROLE"
  | "EXPORT_DATA"
  | "SETTINGS_CHANGE"
  | "DISPOSITION_PROPOSAL"
  | "PURGE_LOGS";

export type AuditResourceType =
  | "RESEARCH_PROJECT"
  | "PUBLICATION"
  | "NEWS"
  | "EVENT"
  | "TEAM_MEMBER"
  | "PARTNER"
  | "USER"
  | "COLLABORATION_PROPOSAL"
  | "SITE_SETTING"
  | "AUTH"
  | "SYSTEM";

export type AuditStatus = "SUCCESS" | "FAILURE" | "WARNING";

export interface RecordAuditParams {
  req?: Request;
  userId?: string;
  userEmail?: string;
  userName?: string;
  userRole?: string;
  action: AuditAction | string;
  resourceType: AuditResourceType | string;
  resourceId?: string;
  resourceTitle?: string;
  description: string;
  oldData?: Record<string, any> | null;
  newData?: Record<string, any> | null;
  diff?: Record<string, { old: any; new: any }> | null;
  status?: AuditStatus;
  metadata?: Record<string, any>;
}

/**
 * Extract Client IP Address from request headers
 */
export function extractClientIp(req?: Request): string {
  if (!req) return "127.0.0.1";

  const headers = req.headers;
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const ips = forwardedFor.split(",").map((ip) => ip.trim());
    if (ips[0]) return ips[0];
  }

  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp;

  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp) return cfIp;

  const clientIp = headers.get("x-client-ip");
  if (clientIp) return clientIp;

  return "127.0.0.1 (Local/Loopback)";
}

/**
 * Extract User Agent and Parse Device / Browser Info
 */
export function extractDeviceInfo(req?: Request): {
  userAgent: string;
  browser: string;
  os: string;
  device: string;
} {
  if (!req) {
    return {
      userAgent: "Unknown / Server Process",
      browser: "Unknown",
      os: "Unknown",
      device: "Desktop",
    };
  }

  const ua = req.headers.get("user-agent") || "Unknown";
  let browser = "Unknown Browser";
  let os = "Unknown OS";
  let device = "Desktop";

  // Browser detection
  if (ua.includes("Firefox/")) browser = "Mozilla Firefox";
  else if (ua.includes("Edg/")) browser = "Microsoft Edge";
  else if (ua.includes("Chrome/") && !ua.includes("Edg/")) browser = "Google Chrome";
  else if (ua.includes("Safari/") && !ua.includes("Chrome/")) browser = "Apple Safari";
  else if (ua.includes("PostmanRuntime/")) browser = "Postman API Client";
  else if (ua.includes("curl/")) browser = "cURL Command";

  // OS detection
  if (ua.includes("Windows NT 10.0")) os = "Windows 10/11";
  else if (ua.includes("Windows NT")) os = "Windows";
  else if (ua.includes("Mac OS X")) os = "macOS";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
  else if (ua.includes("Linux")) os = "Linux";

  // Device detection
  if (ua.includes("Mobile") || ua.includes("Android") || ua.includes("iPhone")) {
    device = "Mobile";
  } else if (ua.includes("iPad") || ua.includes("Tablet")) {
    device = "Tablet";
  }

  return { userAgent: ua, browser, os, device };
}

/**
 * Compute deep property-level difference between oldData and newData
 */
export function computeDataDiff(
  oldData?: Record<string, any> | null,
  newData?: Record<string, any> | null
): Record<string, { old: any; new: any }> | null {
  if (!oldData && !newData) return null;
  if (!oldData && newData) {
    const diff: Record<string, { old: any; new: any }> = {};
    for (const [key, val] of Object.entries(newData)) {
      if (key === "updatedAt" || key === "createdAt" || key === "passwordHash") continue;
      diff[key] = { old: null, new: val };
    }
    return Object.keys(diff).length > 0 ? diff : null;
  }

  if (oldData && !newData) {
    const diff: Record<string, { old: any; new: any }> = {};
    for (const [key, val] of Object.entries(oldData)) {
      if (key === "updatedAt" || key === "createdAt" || key === "passwordHash") continue;
      diff[key] = { old: val, new: null };
    }
    return Object.keys(diff).length > 0 ? diff : null;
  }

  const diff: Record<string, { old: any; new: any }> = {};
  const ignoredKeys = new Set(["updatedAt", "createdAt", "passwordHash"]);
  const allKeys = new Set([...Object.keys(oldData || {}), ...Object.keys(newData || {})]);

  for (const key of allKeys) {
    if (ignoredKeys.has(key)) continue;

    const oldVal = oldData ? oldData[key] : undefined;
    const newVal = newData ? newData[key] : undefined;

    // Check value difference
    const isOldArray = Array.isArray(oldVal);
    const isNewArray = Array.isArray(newVal);

    if (isOldArray || isNewArray) {
      const oldStr = JSON.stringify(oldVal || []);
      const newStr = JSON.stringify(newVal || []);
      if (oldStr !== newStr) {
        diff[key] = { old: oldVal ?? [], new: newVal ?? [] };
      }
    } else if (typeof oldVal === "object" && oldVal !== null && typeof newVal === "object" && newVal !== null) {
      if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
        diff[key] = { old: oldVal, new: newVal };
      }
    } else if (oldVal !== newVal) {
      diff[key] = { old: oldVal ?? null, new: newVal ?? null };
    }
  }

  return Object.keys(diff).length > 0 ? diff : null;
}

/**
 * Record an immutable audit log entry into PostgreSQL
 */
export async function recordAuditLog(params: RecordAuditParams): Promise<void> {
  try {
    const {
      req,
      action,
      resourceType,
      resourceId,
      resourceTitle,
      description,
      oldData,
      newData,
      status = "SUCCESS",
    } = params;

    let userId = params.userId;
    let userEmail = params.userEmail;
    let userName = params.userName;
    let userRole = params.userRole || "ADMIN_LAB";

    // Auto-resolve user from request token if not passed
    if (req && (!userId || !userEmail)) {
      const token = extractTokenFromRequest(req);
      if (token) {
        const payload = verifyJwt(token);
        if (payload) {
          userId = userId || payload.userId;
          userEmail = userEmail || payload.email;
          userRole = userRole || (payload.isAdmin ? "ADMIN_LAB" : payload.role || "USER_UMUM");
        }
      }
    }

    // Try finding user's name if we have email or userId
    if (!userName && (userId || userEmail)) {
      try {
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              ...(userId ? [{ id: userId }] : []),
              ...(userEmail ? [{ email: userEmail }] : []),
            ],
          },
          select: { name: true, email: true, role: true },
        });
        if (user) {
          userName = user.name;
          userEmail = userEmail || user.email;
          userRole = user.role;
        }
      } catch (e) {
        // silent fallback
      }
    }

    const ipAddress = extractClientIp(req);
    const { userAgent, browser, os, device } = extractDeviceInfo(req);

    const diffCalculated = params.diff || computeDataDiff(oldData, newData);
    const diffChanges = diffCalculated ? JSON.stringify(diffCalculated) : null;

    const metadataCombined = JSON.stringify({
      browser,
      os,
      device,
      timestampUtc: new Date().toISOString(),
      ...(params.metadata || {}),
    });

    const auditClient = (prisma as any).auditLog;
    if (auditClient?.create) {
      await auditClient.create({
        data: {
          userId: userId || null,
          userEmail: userEmail || "system@stas-rg.lab",
          userName: userName || (userEmail ? userEmail.split("@")[0] : "Admin STAS-RG"),
          userRole: userRole || "ADMIN_LAB",
          action: action.toUpperCase(),
          resourceType: resourceType.toUpperCase(),
          resourceId: resourceId || null,
          resourceTitle: resourceTitle || null,
          description: description || `Operasi ${action} pada ${resourceType}`,
          diffChanges,
          ipAddress,
          userAgent,
          status,
          metadata: metadataCombined,
        },
      });
    }
  } catch (error) {
    console.error("[Audit Log Error] Failed to write audit record:", error);
  }
}
