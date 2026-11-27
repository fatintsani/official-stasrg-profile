import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { signJwt } from "@/lib/auth";
import { StoredPasskey } from "@/lib/webauthn";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { credentialId, emailOrUsername } = body;

    if (!credentialId) {
      return NextResponse.json(
        { success: false, error: "Data kredensial biometrik Passkey tidak valid." },
        { status: 400 }
      );
    }

    // Look for user matching this credentialId
    let user: any = null;

    if (emailOrUsername && typeof emailOrUsername === "string" && emailOrUsername.trim()) {
      const cleanInput = emailOrUsername.trim().toLowerCase();
      user = await prisma.user.findFirst({
        where: {
          OR: [{ email: cleanInput }, { username: cleanInput }, { nimNip: cleanInput }],
        },
      });
    }

    // If not found by email/username or email not provided, search across users having passkeyData
    if (!user) {
      const users = await prisma.user.findMany({
        where: { passkeyData: { not: null } },
      });

      for (const u of users) {
        if (u.passkeyData) {
          try {
            const passkeys: StoredPasskey[] = JSON.parse(u.passkeyData);
            if (passkeys.some((p) => p.id === credentialId || p.rawId === credentialId)) {
              user = u;
              break;
            }
          } catch {
            // ignore
          }
        }
      }
    }

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "Passkey tidak dikenali. Silakan login dengan kata sandi terlebih dahulu, kemudian daftarkan Passkey perangkat ini di menu Pengaturan Akun.",
        },
        { status: 404 }
      );
    }

    // Check if account is approved
    if (!user.isApproved && !user.isAdmin) {
      return NextResponse.json(
        {
          success: false,
          error: "Akun Anda sedang menunggu persetujuan dari Administrator sebelum dapat masuk.",
        },
        { status: 403 }
      );
    }

    const roleLabel = user.isAdmin ? "Admin Laboratorium" : "Anggota / User";

    const token = signJwt(
      {
        userId: user.id,
        email: user.email,
        role: user.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
        isAdmin: user.isAdmin,
      },
      "30d"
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
      authMethod: "passkey",
      joinedDate: user.joinedDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      isVerified: user.isVerified,
      isApproved: user.isApproved,
      isAdmin: user.isAdmin,
    };

    const response = NextResponse.json({
      success: true,
      message: `Selamat datang kembali, ${user.name}! Autentikasi biometrik Passkey berhasil.`,
      user: safeUser,
      token,
    });

    response.cookies.set("stas_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Passkey Login Error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server saat memproses login Passkey." },
      { status: 500 }
    );
  }
}
