import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = NextResponse.json({
      success: true,
      message: "Berhasil keluar dari sesi.",
    });

    // Clear HTTP-only session cookie
    response.cookies.set("stas_session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Logout Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memproses keluar sesi." },
      { status: 500 }
    );
  }
}
