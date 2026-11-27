import { NextResponse } from "next/server";
import { verifyJwt } from "@/lib/auth";
import { verifySmtpConnection } from "@/lib/email";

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
    if (!payload || (!payload.isAdmin && !payload.isDeveloper)) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak: Hanya Admin atau Developer yang dapat menguji email." },
        { status: 403 }
      );
    }

    const smtpStatus = await verifySmtpConnection();

    return NextResponse.json({
      success: true,
      smtp: smtpStatus,
      mailpitWebUrl: "http://localhost:8025",
    });
  } catch (error) {
    console.error("Check SMTP status error:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
