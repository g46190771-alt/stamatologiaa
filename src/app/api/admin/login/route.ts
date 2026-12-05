import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { startSession } from "@/lib/auth";
import { fail, ok, parseBody } from "@/lib/api";
import { allow } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  // Защита от перебора пароля
  if (!allow(request, "login", 5, 15 * 60_000)) return fail("Слишком много попыток, подождите 15 минут", 429);
  const { data, error } = await parseBody(request, loginSchema);
  if (error) return error;

  const admin = await prisma.admin.findUnique({ where: { id: 1 } });
  if (!admin || !(await bcrypt.compare(data.password, admin.passwordHash))) return fail("Неверный пароль", 401);

  await startSession(admin.tokenVersion);
  return ok();
}
