import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { Role } from "@prisma/client";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Hanya Admin Laboratorium yang dapat mengelola peran akun." },
        { status: auth.status }
      );
    }

    const { id } = await context.params;
    const body = await req.json();
    const { role } = body;

    // Find target user
    const targetUser = await prisma.user.findUnique({ where: { id } });
    if (!targetUser) {
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    let newPrismaRole: Role;
    if (role === "ADMIN_LAB" || role === "Admin Laboratorium" || role === "ADMIN") {
      newPrismaRole = Role.ADMIN_LAB;
    } else {
      newPrismaRole = Role.USER_UMUM;
    }

    const isAdmin = newPrismaRole === Role.ADMIN_LAB;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        role: newPrismaRole,
        isAdmin,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Peran pengguna berhasil diubah menjadi ${newPrismaRole}.`,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        role: updatedUser.role,
        isAdmin: updatedUser.isAdmin,
      },
    });
  } catch (error) {
    console.error("Update User Role Error:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui peran pengguna." }, { status: 500 });
  }
}
