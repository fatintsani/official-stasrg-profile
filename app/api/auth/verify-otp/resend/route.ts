import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateOtp } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email wajib disertakan." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Pengguna dengan email ini tidak ditemukan." },
        { status: 404 }
      );
    }

    if (user.isVerified) {
      return NextResponse.json(
        { success: false, error: "Akun ini sudah terverifikasi sebelumnya. Silakan login." },
        { status: 400 }
      );
    }

    // Invalidate previous unused OTPs
    await prisma.otpVerification.updateMany({
      where: { email: cleanEmail, isUsed: false },
      data: { isUsed: true },
    });

    // Generate new OTP
    const otpCode = generateOtp();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

    await prisma.otpVerification.create({
      data: {
        email: cleanEmail,
        code: otpCode,
        expiresAt,
      },
    });

    // Send email via Mailpit SMTP
    await sendOtpEmail({
      to: cleanEmail,
      name: user.name,
      otpCode,
    });

    return NextResponse.json({
      success: true,
      message: "Kode OTP baru telah dikirim ke email Anda.",
      debugOtp: process.env.NODE_ENV === "development" ? otpCode : undefined,
    });
  } catch (error) {
    console.error("Resend OTP Error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server saat mengirim ulang OTP." },
      { status: 500 }
    );
  }
}
