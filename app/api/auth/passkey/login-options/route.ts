import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateRandomChallenge, StoredPasskey } from "@/lib/webauthn";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { emailOrUsername } = body;

    const challenge = generateRandomChallenge(32);

    let allowCredentials: any[] = [];

    if (emailOrUsername && typeof emailOrUsername === "string" && emailOrUsername.trim()) {
      const cleanInput = emailOrUsername.trim().toLowerCase();
      const user = await prisma.user.findFirst({
        where: {
          OR: [{ email: cleanInput }, { username: cleanInput }, { nimNip: cleanInput }],
        },
      });

      if (user && user.passkeyData) {
        try {
          const passkeys: StoredPasskey[] = JSON.parse(user.passkeyData);
          allowCredentials = passkeys.map((p) => ({
            id: p.id,
            type: "public-key",
            transports: ["internal", "hybrid", "usb", "ble", "nfc"],
          }));
        } catch {
          allowCredentials = [];
        }
      }
    } else {
      // Find all registered passkeys in the system
      const usersWithPasskeys = await prisma.user.findMany({
        where: { passkeyData: { not: null } },
        select: { passkeyData: true },
      });

      for (const u of usersWithPasskeys) {
        if (u.passkeyData) {
          try {
            const passkeys: StoredPasskey[] = JSON.parse(u.passkeyData);
            for (const p of passkeys) {
              allowCredentials.push({
                id: p.id,
                type: "public-key",
                transports: ["internal", "hybrid", "usb", "ble", "nfc"],
              });
            }
          } catch {
            // ignore
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      options: {
        challenge,
        timeout: 60000,
        rpId: req.headers.get("host")?.split(":")[0] || "localhost",
        userVerification: "preferred",
        allowCredentials: allowCredentials.length > 0 ? allowCredentials : undefined,
      },
    });
  } catch (error) {
    console.error("Passkey Login Options Error:", error);
    return NextResponse.json({ success: false, error: "Gagal menyiapkan login Passkey." }, { status: 500 });
  }
}
