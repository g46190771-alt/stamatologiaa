import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";
import { SESSION_COOKIE, SESSION_TTL, signSession, verifySession } from "./jwt";

// Полная проверка сессии: подпись + актуальная версия пароля в базе
export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const session = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!session) return false;
  const admin = await prisma.admin.findUnique({ where: { id: 1 } });
  return admin?.tokenVersion === session.v;
}

export async function requireAdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function startSession(tokenVersion: number) {
  const store = await cookies();
  store.set(SESSION_COOKIE, await signSession(tokenVersion), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
