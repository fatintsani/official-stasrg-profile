import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, generateOtp } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, username, email, password, role, nimNip, institution } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Nama, email, dan password wajib diisi." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanUsername = username ? username.trim().toLowerCase() : cleanEmail.split("@")[0];

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: cleanEmail }, { username: cleanUsername }],
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "Email atau username sudah terdaftar." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        username: cleanUsername,
        email: cleanEmail,
        passwordHash,
        role: "USER_UMUM",
        nimNip: nimNip || "-",
        institution: institution || "Umum / Instansi Terkait",
        isVerified: true,
        isApproved: false, // Menunggu persetujuan Admin
        isAdmin: false,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Registrasi berhasil! Akun Anda telah dibuat dan sedang menunggu persetujuan (approval) dari Administrator sebelum dapat masuk.",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: "Anggota / User",
        isApproved: false,
      },
    });
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Terjadi kesalahan server saat registrasi.",
      },
      { status: 500 }
    );
  }
}
