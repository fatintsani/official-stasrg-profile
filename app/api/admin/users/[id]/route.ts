import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/auth";
import { Role } from "@prisma/client";

// PATCH /api/admin/users/[id]
export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const { id } = await context.params;
    const body = await req.json();

    const targetUser = await prisma.user.findUnique({ where: { id } });
    if (!targetUser) {
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    const { name, email, nimNip, institution, phone, isVerified, isApproved, isAdmin, newPassword, role } = body;

    // Email uniqueness check if changed
    if (email && email.toLowerCase().trim() !== targetUser.email.toLowerCase()) {
      const existingEmail = await prisma.user.findUnique({
        where: { email: email.toLowerCase().trim() },
      });
      if (existingEmail && existingEmail.id !== id) {
        return NextResponse.json(
          { success: false, error: "Email baru sudah digunakan oleh akun lain." },
          { status: 400 }
        );
      }
    }

    // Password hash if newPassword provided
    let passwordHash: string | undefined = undefined;
    if (newPassword && typeof newPassword === "string" && newPassword.trim().length >= 6) {
      const { hashPassword } = await import("@/lib/auth");
      passwordHash = await hashPassword(newPassword.trim());
    }

    // Role handling if provided
    let updatedRole: Role | undefined = undefined;
    let isAdminFlag: boolean | undefined = isAdmin;

    if (role !== undefined) {
      if (role === "ADMIN_LAB" || role === "Admin Laboratorium" || role === "ADMIN") {
        updatedRole = Role.ADMIN_LAB;
        isAdminFlag = true;
      } else {
        updatedRole = Role.USER_UMUM;
        if (isAdminFlag === undefined) isAdminFlag = false;
      }
    } else if (isAdmin !== undefined) {
      updatedRole = isAdmin ? Role.ADMIN_LAB : Role.USER_UMUM;
      isAdminFlag = Boolean(isAdmin);
    }

    const updated = await prisma.user.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(email !== undefined && { email: email.toLowerCase().trim() }),
        ...(nimNip !== undefined && { nimNip: nimNip ? nimNip.trim() : null }),
        ...(institution !== undefined && { institution: institution ? institution.trim() : null }),
        ...(phone !== undefined && { phone: phone ? phone.trim() : null }),
        ...(isVerified !== undefined && { isVerified: Boolean(isVerified) }),
        ...(isApproved !== undefined && { isApproved: Boolean(isApproved) }),
        ...(passwordHash !== undefined && { passwordHash }),
        ...(updatedRole !== undefined && { role: updatedRole }),
        ...(isAdminFlag !== undefined && { isAdmin: isAdminFlag }),
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        nimNip: true,
        institution: true,
        phone: true,
        avatar: true,
        isVerified: true,
        isApproved: true,
        isAdmin: true,
      },
    });

    const { recordAuditLog } = await import("@/lib/audit");
    
    // Determine action nuance
    let actionType = "UPDATE";
    let desc = `Memperbarui data pengguna ${updated.name} (${updated.email})`;
    if (isApproved === true && targetUser.isApproved === false) {
      actionType = "APPROVE_USER";
      desc = `Menyetujui pendaftaran akun pengguna (ACC): ${updated.name} (${updated.email})`;
    } else if (updatedRole && updatedRole !== targetUser.role) {
      actionType = "UPDATE_ROLE";
      desc = `Mengubah peran pengguna ${updated.name} dari ${targetUser.role} menjadi ${updatedRole}`;
    }

    await recordAuditLog({
      req,
      action: actionType,
      resourceType: "USER",
      resourceId: updated.id,
      resourceTitle: updated.name,
      description: desc,
      oldData: targetUser,
      newData: updated,
    });

    return NextResponse.json({
      success: true,
      message: "Profil pengguna berhasil diperbarui.",
      user: updated,
    });
  } catch (error) {
    console.error("Update User Error:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui profil pengguna." }, { status: 500 });
  }
}

// DELETE /api/admin/users/[id]
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = verifyAdminSession(req);
    if (!auth.isAuthorized) {
      return NextResponse.json(
        { success: false, error: auth.error || "Akses ditolak. Khusus Admin Laboratorium." },
        { status: auth.status }
      );
    }

    const { id } = await context.params;

    const targetUser = await prisma.user.findUnique({ where: { id } });
    if (!targetUser) {
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    await prisma.user.delete({ where: { id } });

    const { recordAuditLog } = await import("@/lib/audit");
    await recordAuditLog({
      req,
      action: "DELETE",
      resourceType: "USER",
      resourceId: targetUser.id,
      resourceTitle: targetUser.name,
      description: `Menghapus akun pengguna ${targetUser.name} (${targetUser.email}, Role: ${targetUser.role})`,
      oldData: targetUser,
      status: "WARNING",
    });

    return NextResponse.json({ success: true, message: "Pengguna berhasil dihapus." });
  } catch (error) {
    console.error("Delete User Error:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus pengguna." }, { status: 500 });
  }
}
