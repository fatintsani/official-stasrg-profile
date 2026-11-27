import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyJwt, verifyPassword, hashPassword } from "@/lib/auth";

// GET /api/admin/profile - Load full profile for current admin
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

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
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
        authMethod: true,
        isVerified: true,
        isApproved: true,
        isAdmin: true,
        passkeyData: true,
        joinedDate: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({ success: true, profile: user });
  } catch (error) {
    console.error("Fetch Admin Profile Error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server saat memuat profil." }, { status: 500 });
  }
}

// PATCH /api/admin/profile - Update admin profile & password
export async function PATCH(req: Request) {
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
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    const body = await req.json();
    const {
      name,
      username,
      email,
      nimNip,
      institution,
      phone,
      avatar,
      currentPassword,
      newPassword,
    } = body;

    // Check email / username uniqueness if changing
    if (email && email.trim().toLowerCase() !== user.email.toLowerCase()) {
      const existingEmail = await prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() },
      });
      if (existingEmail && existingEmail.id !== user.id) {
        return NextResponse.json({ success: false, error: "Alamat email sudah digunakan oleh akun lain." }, { status: 400 });
      }
    }

    if (username && username.trim().toLowerCase() !== (user.username || "").toLowerCase()) {
      const existingUser = await prisma.user.findUnique({
        where: { username: username.trim().toLowerCase() },
      });
      if (existingUser && existingUser.id !== user.id) {
        return NextResponse.json({ success: false, error: "Username sudah digunakan oleh akun lain." }, { status: 400 });
      }
    }

    // Password change validation if requested
    let newPasswordHash: string | undefined = undefined;
    if (newPassword && newPassword.trim()) {
      if (!currentPassword) {
        return NextResponse.json(
          { success: false, error: "Kata sandi saat ini wajib diisi untuk verifikasi perubahan kata sandi." },
          { status: 400 }
        );
      }

      const isCurrentPasswordValid = await verifyPassword(currentPassword, user.passwordHash);
      if (!isCurrentPasswordValid) {
        return NextResponse.json(
          { success: false, error: "Kata sandi saat ini yang Anda masukkan tidak sesuai." },
          { status: 400 }
        );
      }

      if (newPassword.trim().length < 6) {
        return NextResponse.json(
          { success: false, error: "Kata sandi baru minimal harus 6 karakter." },
          { status: 400 }
        );
      }

      newPasswordHash = await hashPassword(newPassword.trim());
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(username !== undefined && { username: username ? username.trim().toLowerCase() : null }),
        ...(email !== undefined && { email: email.trim().toLowerCase() }),
        ...(nimNip !== undefined && { nimNip: nimNip ? nimNip.trim() : null }),
        ...(institution !== undefined && { institution: institution ? institution.trim() : null }),
        ...(phone !== undefined && { phone: phone ? phone.trim() : null }),
        ...(avatar !== undefined && { avatar: avatar ? avatar.trim() : null }),
        ...(newPasswordHash && { passwordHash: newPasswordHash }),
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
        authMethod: true,
        isVerified: true,
        isApproved: true,
        isAdmin: true,
        joinedDate: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profil dan pengaturan akun berhasil diperbarui!",
      user: {
        ...updatedUser,
        role: updatedUser.isAdmin ? "Admin Laboratorium" : "Anggota / User",
        joinedDate: updatedUser.joinedDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      },
    });
  } catch (error) {
    console.error("Update Admin Profile Error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server saat memperbarui profil." }, { status: 500 });
  }
}
