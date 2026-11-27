import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import crypto from "crypto";
import { sendResetPasswordEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ success: false, error: "Email wajib diisi." }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: cleanEmail } });

    if (!user) {
      // Return success for security obfuscation or return message
      return NextResponse.json({
        success: true,
        message: "Jika email terdaftar, tautan reset kata sandi telah dikirim.",
      });
    }

    const token = "rst_" + crypto.randomBytes(24).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.passwordReset.create({
      data: {
        email: cleanEmail,
        token,
        expiresAt,
      },
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const resetUrl = `${appUrl}/reset-password?token=${token}`;

    await sendResetPasswordEmail({
      to: cleanEmail,
      name: user.name,
      resetUrl,
    });

    return NextResponse.json({
      success: true,
      message: "Tautan reset kata sandi telah dikirim ke email Anda. Silakan periksa kotak masuk atau folder spam email Anda.",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server." }, { status: 500 });
  }
}
