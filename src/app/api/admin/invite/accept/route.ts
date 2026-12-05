import { createHash } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { startSession } from "@/lib/auth";
import { fail, ok, parseBody } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { allow } from "@/lib/rate-limit";
import { inviteAcceptSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!allow(request, "accept", 10, 15 * 60_000)) return fail("Слишком много попыток", 429);
  const { data, error } = await parseBody(request, inviteAcceptSchema);
  if (error) return error;

  const tokenHash = createHash("sha256").update(data.token).digest("hex");
  const passwordHash = await bcrypt.hash(data.password, 12);

  // Атомарно «гасим» ссылку, чтобы ей нельзя было воспользоваться дважды
  const admin = await prisma.$transaction(async (tx) => {
    const { count } = await tx.invite.updateMany({
      where: { tokenHash, usedAt: null, expiresAt: { gt: new Date() } },
      data: { usedAt: new Date() },
    });
    if (count !== 1) return null;
    // Пароль прежнего владельца и все его сессии перестают действовать
    return tx.admin.update({ where: { id: 1 }, data: { passwordHash, tokenVersion: { increment: 1 } } });
  });
  if (!admin) return fail("Ссылка недействительна или просрочена", 410);

  await startSession(admin.tokenVersion);
  await logActivity("Доступ передан по приглашению");
  return ok();
}
