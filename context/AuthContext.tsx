"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole =
  | "Admin Laboratorium"
  | "Anggota / User";

export function getDashboardPath(role?: UserRole | string | null): string {
  return "/dashboard/admin";
}

export interface User {
  id: string;
  name: string;
  username?: string;
  email: string;
  role: UserRole;
  nimNip?: string;
  institution: string;
  phone?: string;
  avatar?: string;
  authMethod?: "password" | "google" | "passkey";
  joinedDate: string;
  isVerified: boolean;
  isAdmin?: boolean;
  isDeveloper?: boolean;
}

export interface RegisterData {
  name: string;
  username?: string;
  email: string;
  password: string;
  role?: UserRole;
  nimNip?: string;
  institution?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  pendingEmailForVerification: string | null;
  setPendingEmailForVerification: (email: string | null) => void;
  login: (emailOrUsername: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string; requiresVerification?: boolean; email?: string }>;
  loginWithGoogle: (email?: string, name?: string) => Promise<{ success: boolean; error?: string }>;
  loginWithPasskey: (emailOrUsername?: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  verifyOtp: (email: string, code: string) => Promise<{ success: boolean; requiresApproval?: boolean; message?: string; error?: string }>;
  resendOtp: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updatedData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  elevateUserRole: (targetEmail: string, newRole: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = "stas_auth_user";
const AUTH_TOKEN_KEY = "stas_auth_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pendingEmailForVerification, setPendingEmailForVerification] = useState<string | null>(null);

  // Initialize from storage or /api/auth/me
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persistUserSession = (authedUser: User, token?: string, rememberMe = true) => {
    setUser(authedUser);
    try {
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authedUser));
      if (token) {
        storage.setItem(AUTH_TOKEN_KEY, token);
      }
    } catch {
      // ignore
    }
  };

  // Standard Login (PostgreSQL Database Verification)
  const login = async (
    emailOrUsername: string,
    password: string,
    rememberMe = true
  ): Promise<{ success: boolean; error?: string; requiresVerification?: boolean; email?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrUsername, password, rememberMe }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        persistUserSession(data.user, data.token, rememberMe);
        setIsLoading(false);
        return { success: true };
      }

      setIsLoading(false);
      return {
        success: false,
        error: data.error || "Kredensial tidak valid.",
        requiresVerification: data.requiresVerification,
        email: data.email,
      };
    } catch (err) {
      setIsLoading(false);
      return {
        success: false,
        error: "Gagal terhubung ke server autentikasi.",
      };
    }
  };

  // Google OAuth Login
  const loginWithGoogle = async (
    _customEmail?: string,
    _customName?: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(false);
    return {
      success: false,
      error: "Fitur login dengan Google sedang dalam tahap integrasi dan pengembangan sistem.",
    };
  };

  // Passkey / WebAuthn Biometric Login
  const loginWithPasskey = async (emailOrUsername?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    if (typeof window === "undefined" || !window.PublicKeyCredential) {
      setIsLoading(false);
      return {
        success: false,
        error: "Perangkat atau peramban ini tidak mendukung autentikasi WebAuthn / Passkey.",
      };
    }

    try {
      // 1. Fetch challenge and options from server
      const optRes = await fetch("/api/auth/passkey/login-options", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrUsername }),
      });

      const optData = await optRes.json();
      if (!optRes.ok || !optData.success) {
        setIsLoading(false);
        return { success: false, error: optData.error || "Gagal menyiapkan autentikasi Passkey." };
      }

      const { challenge, rpId, timeout, allowCredentials, userVerification } = optData.options;

      const { base64URLToBuffer, bufferToBase64URL } = await import("@/lib/webauthn");
      const challengeBuffer = base64URLToBuffer(challenge);

      const credentialRequestOptions: PublicKeyCredentialRequestOptions = {
        challenge: challengeBuffer.buffer as ArrayBuffer,
        timeout: timeout || 60000,
        rpId: rpId || window.location.hostname,
        userVerification: userVerification || "preferred",
      };

      if (allowCredentials && allowCredentials.length > 0) {
        credentialRequestOptions.allowCredentials = allowCredentials.map((c: any) => ({
          id: base64URLToBuffer(c.id).buffer as ArrayBuffer,
          type: "public-key",
          transports: c.transports,
        }));
      }

      // 2. Prompt biometric / Windows Hello / Security key
      const credential = (await navigator.credentials.get({
        publicKey: credentialRequestOptions,
      })) as PublicKeyCredential | null;

      if (!credential) {
        setIsLoading(false);
        return { success: false, error: "Autentikasi Passkey dibatalkan oleh pengguna." };
      }

      const credentialId = bufferToBase64URL(credential.rawId);

      // 3. Authenticate with server
      const verifyRes = await fetch("/api/auth/passkey/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credentialId,
          emailOrUsername,
        }),
      });

      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.success && verifyData.user) {
        persistUserSession(verifyData.user, verifyData.token, true);
        setIsLoading(false);
        return { success: true };
      }

      setIsLoading(false);
      return {
        success: false,
        error: verifyData.error || "Autentikasi Passkey tidak dikenali.",
      };
    } catch (err: any) {
      setIsLoading(false);
      if (err.name === "NotAllowedError" || err.message?.includes("canceled") || err.message?.includes("denied")) {
        return { success: false, error: "Autentikasi Passkey dibatalkan oleh pengguna." };
      }
      return {
        success: false,
        error: err?.message || "Terjadi kesalahan saat memverifikasi Passkey.",
      };
    }
  };

  // Registration: Creates account in PostgreSQL DB & Sends OTP to Mailpit
  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        setPendingEmailForVerification(data.email.trim().toLowerCase());
        setIsLoading(false);
        return { success: true };
      }
      setIsLoading(false);
      return { success: false, error: resData.error || "Pendaftaran gagal." };
    } catch {
      setIsLoading(false);
      return { success: false, error: "Terjadi kesalahan server saat registrasi." };
    }
  };

  // OTP Verification against PostgreSQL Database
  const verifyOtp = async (
    email: string,
    code: string
  ): Promise<{ success: boolean; requiresApproval?: boolean; message?: string; error?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        if (resData.requiresApproval) {
          setIsLoading(false);
          return {
            success: true,
            requiresApproval: true,
            message: resData.message,
          };
        }
        if (resData.user) {
          persistUserSession(resData.user, resData.token, true);
        }
        setIsLoading(false);
        return { success: true, message: resData.message };
      }
      setIsLoading(false);
      return { success: false, error: resData.error || "Kode OTP tidak valid atau telah kedaluwarsa." };
    } catch {
      setIsLoading(false);
      return { success: false, error: "Terjadi kesalahan saat memverifikasi OTP." };
    }
  };

  // Resend OTP to Mailpit
  const resendOtp = async (email: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    try {
      const res = await fetch("/api/auth/verify-otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        return { success: true, message: resData.message };
      }
      return { success: false, error: resData.error || "Gagal mengirim ulang OTP." };
    } catch {
      return { success: false, error: "Terjadi kesalahan saat mengirim ulang OTP." };
    }
  };

  const forgotPassword = async (
    email: string
  ): Promise<{ success: boolean; message?: string; error?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        setIsLoading(false);
        return { success: true, message: resData.message };
      }
      setIsLoading(false);
      return { success: false, error: resData.error || "Gagal memproses reset kata sandi." };
    } catch {
      setIsLoading(false);
      return { success: false, error: "Terjadi kesalahan koneksi server." };
    }
  };

  const resetPassword = async (
    token: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        setIsLoading(false);
        return { success: true };
      }
      setIsLoading(false);
      return { success: false, error: resData.error || "Token tidak valid atau kedaluwarsa." };
    } catch {
      setIsLoading(false);
      return { success: false, error: "Terjadi kesalahan saat mereset kata sandi." };
    }
  };

  // Update Profile with PostgreSQL Database Persistence
  const updateProfile = async (
    updatedData: Partial<User>
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "No authenticated user" };

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        const mergedUser: User = { ...user, ...data.user };
        setUser(mergedUser);
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mergedUser));
        } catch {
          // ignore
        }
        return { success: true };
      }

      return { success: false, error: data.error || "Gagal menyimpan pembaruan profil." };
    } catch {
      // Fallback local update
      const updatedUser: User = { ...user, ...updatedData };
      setUser(updatedUser);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
      } catch {
        // ignore
      }
      return { success: true };
    }
  };

  // Only callable by Lab Admin to elevate roles in PostgreSQL
  const elevateUserRole = async (
    targetEmail: string,
    newRole: UserRole
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user || !user.isAdmin) {
      return { success: false, error: "Hanya Admin Laboratorium yang dapat mengelola peran akun." };
    }

    try {
      // Map display name to DB enum
      const roleEnum = newRole.includes("Admin") ? "ADMIN_LAB" : "USER_UMUM";

      // First fetch user by email from admin endpoint
      const usersRes = await fetch("/api/admin/users");
      const usersData = await usersRes.json();
      const targetUser = usersData.users?.find((u: { email: string }) => u.email.toLowerCase() === targetEmail.trim().toLowerCase());

      if (targetUser) {
        const patchRes = await fetch(`/api/admin/users/${targetUser.id}/role`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: roleEnum }),
        });
        const patchData = await patchRes.json();
        if (patchRes.ok && patchData.success) {
          if (user.email.toLowerCase() === targetEmail.trim().toLowerCase()) {
            setUser({ ...user, role: newRole });
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ ...user, role: newRole }));
          }
          return { success: true };
        }
        return { success: false, error: patchData.error || "Gagal memperbarui peran." };
      }
      return { success: false, error: "Pengguna tidak ditemukan di database." };
    } catch {
      return { success: false, error: "Terjadi kesalahan server saat memperbarui peran." };
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
    } catch {
      // ignore
    }

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        pendingEmailForVerification,
        setPendingEmailForVerification,
        login,
        loginWithGoogle,
        loginWithPasskey,
        register,
        verifyOtp,
        resendOtp,
        forgotPassword,
        resetPassword,
        updateProfile,
        elevateUserRole,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
