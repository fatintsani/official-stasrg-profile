import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { signJwt } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, code, otpCode, otp } = body;
    const finalCode = code || otpCode || otp;

    if (!email || !finalCode) {
      return NextResponse.json(
        { success: false, error: "Email dan kode OTP wajib disertakan." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = String(finalCode).trim();

    const otpRecord = await prisma.otpVerification.findFirst({
      where: {
        email: cleanEmail,
        code: cleanCode,
        isUsed: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRecord) {
      return NextResponse.json(
        { success: false, error: "Kode OTP tidak valid atau telah kedaluwarsa." },
        { status: 400 }
      );
    }

    // Mark OTP as used
    await prisma.otpVerification.update({
      where: { id: otpRecord.id },
      data: { isUsed: true },
    });

    // Mark user as email-verified
    const user = await prisma.user.update({
      where: { email: cleanEmail },
      data: { isVerified: true },
    });

    // If user is not yet approved by Lab Admin and not an Admin, do NOT issue login token
    if (!user.isApproved && !user.isAdmin) {
      return NextResponse.json({
        success: true,
        requiresApproval: true,
        message:
          "Email Anda berhasil diverifikasi! Akun Anda sedang menunggu persetujuan (approval) dari Administrator Laboratorium sebelum dapat masuk ke dasbor.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: "Anggota / User",
          isVerified: true,
          isApproved: false,
        },
      });
    }

    const roleLabel = user.isAdmin || user.role === "ADMIN_LAB" ? "Admin Laboratorium" : "Anggota / User";

    const token = signJwt({
      userId: user.id,
      email: user.email,
      role: user.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
      isAdmin: user.isAdmin,
    });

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
      message: "Verifikasi email berhasil!",
      user: safeUser,
      token,
    });

    // Set secure HTTP-Only session cookie
    response.cookies.set("stas_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server saat verifikasi OTP." },
      { status: 500 }
    );
  }
}
