import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyJwt } from "@/lib/auth";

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
      return NextResponse.json({ success: false, user: null }, { status: 401 });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ success: false, user: null }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });

    if (!user) {
      return NextResponse.json({ success: false, user: null }, { status: 404 });
    }

    const roleLabel = user.isAdmin || user.role === "ADMIN_LAB" ? "Admin Laboratorium" : "Anggota / User";

    return NextResponse.json({
      success: true,
      user: {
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
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    console.error("Auth Me Error:", error);
    return NextResponse.json({ success: false, user: null }, { status: 500 });
  }
}
