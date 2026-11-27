import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyJwt } from "@/lib/auth";
import { StoredPasskey } from "@/lib/webauthn";

export async function POST(req: Request) {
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
    if (!payload) {
      return NextResponse.json({ success: false, error: "Session invalid" }, { status: 401 });
    }

    const body = await req.json();
    const { credentialId, rawId, deviceName, clientDataJSON, attestationObject } = body;

    if (!credentialId) {
      return NextResponse.json({ success: false, error: "Data kredensial Passkey tidak lengkap." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) {
      return NextResponse.json({ success: false, error: "User tidak ditemukan." }, { status: 404 });
    }

    let existingPasskeys: StoredPasskey[] = [];
    if (user.passkeyData) {
      try {
        existingPasskeys = JSON.parse(user.passkeyData);
      } catch {
        existingPasskeys = [];
      }
    }

    // Check if duplicate credential
    const isDuplicate = existingPasskeys.some((p) => p.id === credentialId);
    if (!isDuplicate) {
      const newPasskey: StoredPasskey = {
        id: credentialId,
        rawId: rawId || credentialId,
        deviceName: deviceName || "Perangkat Terverifikasi (Biometrik / Windows Hello)",
        createdAt: new Date().toISOString(),
      };
      existingPasskeys.push(newPasskey);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passkeyData: JSON.stringify(existingPasskeys),
        authMethod: "passkey",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Passkey biometrik berhasil didaftarkan dan dihubungkan ke akun Anda.",
      passkeys: existingPasskeys,
    });
  } catch (error) {
    console.error("Passkey Register Error:", error);
    return NextResponse.json({ success: false, error: "Gagal mendaftarkan Passkey." }, { status: 500 });
  }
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
    if (!payload) {
      return NextResponse.json({ success: false, error: "Session invalid" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    let passkeys: StoredPasskey[] = [];
    if (user.passkeyData) {
      try {
        passkeys = JSON.parse(user.passkeyData);
      } catch {
        passkeys = [];
      }
    }

    return NextResponse.json({ success: true, count: passkeys.length, passkeys });
  } catch (error) {
    console.error("Fetch Passkeys Error:", error);
    return NextResponse.json({ success: false, error: "Gagal memuat data Passkey." }, { status: 500 });
  }
}
