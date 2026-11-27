import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyPassword, signJwt } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { emailOrUsername, password, rememberMe } = body;

    if (!emailOrUsername || !password) {
      return NextResponse.json(
        { success: false, error: "Email/Username dan Password wajib diisi." },
        { status: 400 }
      );
    }

    const cleanInput = emailOrUsername.trim().toLowerCase();

    // Find user by email, username, or nimNip
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanInput },
          { username: cleanInput },
          { nimNip: cleanInput },
        ],
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Email, Username, atau NIM/NIP tidak ditemukan." },
        { status: 401 }
      );
    }

    const isValidPassword = await verifyPassword(password, user.passwordHash);
    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: "Kata sandi yang Anda masukkan salah." },
        { status: 401 }
      );
    }

    // Check if account is approved by Admin (Admins and approved users can log in)
    if (!user.isApproved && !user.isAdmin) {
      return NextResponse.json(
        {
          success: false,
          error: "Akun Anda sedang menunggu persetujuan (approval) dari Administrator Laboratorium. Silakan tunggu atau hubungi admin untuk verifikasi akun Anda.",
        },
        { status: 403 }
      );
    }

    // Simplified Role label: Admin or Member
    const roleLabel = user.isAdmin ? "Admin Laboratorium" : "Anggota / User";

    const token = signJwt(
      {
        userId: user.id,
        email: user.email,
        role: user.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
        isAdmin: user.isAdmin,
      },
      rememberMe ? "30d" : "1d"
    );

    const safeUser = {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      role: roleLabel,
      nimNip: user.nimNip,
      institution: user.institution,
      phone: user.phone,
      avatar: user.avatar,
      authMethod: user.authMethod,
      joinedDate: user.joinedDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      isVerified: user.isVerified,
      isApproved: user.isApproved,
      isAdmin: user.isAdmin,
    };

    const response = NextResponse.json({
      success: true,
      user: safeUser,
      token,
    });

    // Set HTTP-only Cookie for security
    response.cookies.set("stas_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60,
      path: "/",
    });

    // Record Login Audit Log
    const { recordAuditLog } = await import("@/lib/audit");
    await recordAuditLog({
      req,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      userRole: user.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
      action: "LOGIN",
      resourceType: "AUTH",
      resourceTitle: "Sesi Masuk Pengguna",
      description: `Pengguna ${user.name} (${user.email}) berhasil masuk ke portal sistem. Role: ${roleLabel}`,
      metadata: { authMethod: "password", rememberMe: Boolean(rememberMe) },
    });

    return response;
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server saat masuk." },
      { status: 500 }
    );
  }
}
