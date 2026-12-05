import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { startSession } from "@/lib/auth";
import { denyUnlessAdmin, fail, ok, parseBody } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { allow } from "@/lib/rate-limit";
import { changePasswordSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  if (!allow(request, "password", 5, 15 * 60_000)) return fail("Слишком много попыток", 429);
  const { data, error } = await parseBody(request, changePasswordSchema);
  if (error) return error;

  const admin = await prisma.admin.findUniqueOrThrow({ where: { id: 1 } });
  if (!(await bcrypt.compare(data.oldPassword, admin.passwordHash))) return fail("Старый пароль неверен");

  const updated = await prisma.admin.update({
    where: { id: 1 },
    data: { passwordHash: await bcrypt.hash(data.newPassword, 12), tokenVersion: { increment: 1 } },
  });
  await prisma.invite.deleteMany(); // старые приглашения больше не действуют
  await startSession(updated.tokenVersion); // текущее устройство остаётся в системе
  await logActivity("Изменён пароль администратора");
  return ok();
}
