import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "stas-rg-super-secret-jwt-key-2025-telkom-university";

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
  isAdmin: boolean;
  isDeveloper?: boolean;
}

// Hash password with bcrypt
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// Verify plain password against hash
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Sign JWT token
export function signJwt(payload: JwtPayload, expiresIn = "7d"): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as jwt.SignOptions);
}

// Verify JWT token
export function verifyJwt(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

// Generate a random 6-digit verification code
export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Extract JWT token from Authorization header or stas_session cookie
export function extractTokenFromRequest(req: Request): string | null {
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const headerToken = authHeader.substring(7).trim();
    if (headerToken && verifyJwt(headerToken)) {
      return headerToken;
    }
  }

  const cookieHeader = req.headers.get("cookie");
  if (cookieHeader) {
    const match = cookieHeader.match(/stas_session=([^;]+)/);
    if (match) {
      const cookieToken = match[1].trim();
      if (cookieToken && verifyJwt(cookieToken)) {
        return cookieToken;
      }
      return cookieToken;
    }
  }

  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }

  return null;
}

// Get authenticated user payload from request
export function getSessionUser(req: Request): JwtPayload | null {
  const token = extractTokenFromRequest(req);
  if (!token) return null;
  return verifyJwt(token);
}

// Verify that the request has an authenticated Admin or Developer session
export function verifyAdminSession(req: Request): {
  isAuthorized: boolean;
  payload: JwtPayload | null;
  error?: string;
  status: number;
} {
  const token = extractTokenFromRequest(req);
  if (!token) {
    return {
      isAuthorized: false,
      payload: null,
      error: "Akses ditolak. Silakan masuk terlebih dahulu.",
      status: 401,
    };
  }

  const payload = verifyJwt(token);
  if (!payload) {
    return {
      isAuthorized: false,
      payload: null,
      error: "Sesi tidak valid atau telah kedaluwarsa. Silakan masuk kembali.",
      status: 401,
    };
  }

  const isRoleAdmin =
    payload.isAdmin ||
    payload.role === "ADMIN_LAB" ||
    payload.role === "Admin Laboratorium" ||
    payload.isDeveloper;

  if (!isRoleAdmin) {
    return {
      isAuthorized: false,
      payload,
      error: "Akses ditolak. Anda tidak memiliki izin Admin Laboratorium untuk melakukan aksi ini.",
      status: 403,
    };
  }

  return {
    isAuthorized: true,
    payload,
    status: 200,
  };
}
