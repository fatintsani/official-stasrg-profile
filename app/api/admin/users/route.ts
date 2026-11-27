import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession, hashPassword } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        nimNip: true,
        institution: true,
        phone: true,
        avatar: true,
        isVerified: true,
        isApproved: true,
        isAdmin: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ success: true, count: users.length, users });
  } catch (error) {
    console.error("Fetch Admin Users Error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server saat memuat pengguna." }, { status: 500 });
  }
}

// POST /api/admin/users - Create new user
export async function POST(req: Request) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak." },
        { status: auth.status }
      );
    }

    const body = await req.json();
    const { name, email, password, role, nimNip, institution, phone, isVerified } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Nama lengkap, email, dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email: trimmedEmail } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "Email sudah terdaftar dalam sistem." },
        { status: 400 }
      );
    }

    // Role mapping
    const prismaRole = (role === "ADMIN_LAB" || role === "Admin Laboratorium" || role === "ADMIN")
      ? "ADMIN_LAB"
      : "USER_UMUM";

    const isAdmin = prismaRole === "ADMIN_LAB";

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: trimmedEmail,
        passwordHash,
        role: prismaRole,
        nimNip: nimNip ? nimNip.trim() : null,
        institution: institution ? institution.trim() : "Fakultas Ilmu Terapan, Telkom University",
        phone: phone ? phone.trim() : null,
        isVerified: isVerified !== undefined ? Boolean(isVerified) : true,
        isApproved: true,
        isAdmin,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        nimNip: true,
        institution: true,
        phone: true,
        avatar: true,
        authMethod: true,
        isVerified: true,
        isApproved: true,
        isAdmin: true,
        createdAt: true,
      },
    });

    const { recordAuditLog } = await import("@/lib/audit");
    await recordAuditLog({
      req,
      action: "CREATE",
      resourceType: "USER",
      resourceId: newUser.id,
      resourceTitle: newUser.name,
      description: `Membuat akun pengguna baru: ${newUser.name} (${newUser.email}, Role: ${newUser.role})`,
      newData: newUser,
    });

    return NextResponse.json({
      success: true,
      message: `Pengguna ${newUser.name} berhasil dibuat dengan peran ${newUser.role}.`,
      user: newUser,
    });
  } catch (error) {
    console.error("Create User Error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server saat membuat pengguna." },
      { status: 500 }
    );
  }
}

