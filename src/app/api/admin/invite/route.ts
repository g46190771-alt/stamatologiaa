import { createHash, randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { denyUnlessAdmin, fail, ok, parseBody } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { allow } from "@/lib/rate-limit";
import { inviteCreateSchema } from "@/lib/validation";

// Создание ссылки передачи доступа; требует повторного ввода пароля
export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  if (!allow(request, "invite", 5, 15 * 60_000)) return fail("Слишком много попыток", 429);
  const { data, error } = await parseBody(request, inviteCreateSchema);
  if (error) return error;

  const admin = await prisma.admin.findUniqueOrThrow({ where: { id: 1 } });
  if (!(await bcrypt.compare(data.password, admin.passwordHash))) return fail("Пароль неверен");

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + data.hours * 3_600_000);
  // Действует только последняя выданная ссылка
  await prisma.$transaction([
    prisma.invite.deleteMany(),
    prisma.invite.create({ data: { tokenHash: createHash("sha256").update(token).digest("hex"), expiresAt } }),
  ]);
  await logActivity("Создана ссылка-приглашение");
  return ok({ path: `/admin/invite/${token}`, expiresAt });
}
