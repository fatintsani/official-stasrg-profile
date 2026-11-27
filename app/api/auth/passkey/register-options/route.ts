import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyJwt } from "@/lib/auth";
import { generateRandomChallenge, bufferToBase64URL } from "@/lib/webauthn";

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

    const challenge = generateRandomChallenge(32);
    const userIdBuffer = new TextEncoder().encode(user.id);
    const userIdBase64 = bufferToBase64URL(userIdBuffer);

    // Existing passkeys to exclude from re-registration
    let existingPasskeys: any[] = [];
    if (user.passkeyData) {
      try {
        existingPasskeys = JSON.parse(user.passkeyData);
      } catch {
        existingPasskeys = [];
      }
    }

    const excludeCredentials = existingPasskeys.map((p) => ({
      id: p.id,
      type: "public-key",
      transports: ["internal", "hybrid", "usb", "ble", "nfc"],
    }));

    return NextResponse.json({
      success: true,
      options: {
        challenge,
        rp: {
          name: "CoE STAS-RG Laboratory Portal",
          id: req.headers.get("host")?.split(":")[0] || "localhost",
        },
        user: {
          id: userIdBase64,
          name: user.email,
          displayName: user.name,
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },   // ES256
          { type: "public-key", alg: -257 }, // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "preferred",
          residentKey: "preferred",
        },
        timeout: 60000,
        attestation: "none",
        excludeCredentials,
      },
    });
  } catch (error) {
    console.error("Passkey Register Options Error:", error);
    return NextResponse.json({ success: false, error: "Gagal menyiapkan pendaftaran Passkey." }, { status: 500 });
  }
}
