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
    const { passkeyId } = body;

    if (!passkeyId) {
      return NextResponse.json({ success: false, error: "ID Passkey diperlukan." }, { status: 400 });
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

    const filtered = existingPasskeys.filter((p) => p.id !== passkeyId && p.rawId !== passkeyId);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passkeyData: filtered.length > 0 ? JSON.stringify(filtered) : null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Passkey berhasil dihapus.",
      passkeys: filtered,
    });
  } catch (error) {
    console.error("Delete Passkey Error:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus Passkey." }, { status: 500 });
  }
}
