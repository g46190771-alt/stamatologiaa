// Только jose: модуль используется и в middleware (Edge), Prisma сюда нельзя
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "session";
export const SESSION_TTL = 60 * 60 * 8; // 8 часов

function secret() {
  const value = process.env.JWT_SECRET;
  if (!value || value.length < 32) throw new Error("JWT_SECRET должен быть не короче 32 символов");
  return new TextEncoder().encode(value);
}

export function signSession(tokenVersion: number) {
  return new SignJWT({ v: tokenVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL}s`)
    .sign(secret());
}

export async function verifySession(token?: string): Promise<{ v: number } | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    return typeof payload.v === "number" ? { v: payload.v } : null;
  } catch {
    return null;
  }
}
