import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { denyUnlessAdmin, ok, parseBody } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { CONTENT_FIELDS } from "@/lib/content-fields";

// Принимаем только известные ключи
const schema = z.object(
  Object.fromEntries(CONTENT_FIELDS.map(([key]) => [key, z.string().trim().max(1000, "Слишком длинный текст")])),
);

export async function PUT(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const { data, error } = await parseBody(request, schema);
  if (error) return error;

  await prisma.$transaction(
    Object.entries(data as Record<string, string>).map(([key, value]) =>
      prisma.setting.upsert({ where: { key }, create: { key, value }, update: { value } }),
    ),
  );
  await logActivity("Обновлены тексты и контакты");
  return ok();
}
