import { prisma } from "@/lib/prisma";
import { denyUnlessAdmin, fail, ok, parseBody, parseId } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { serviceSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

// Частичное обновление: можно прислать только цену
export async function PATCH(request: Request, { params }: Context) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  const { data, error } = await parseBody(request, serviceSchema.partial());
  if (error) return error;
  const current = id ? await prisma.service.findUnique({ where: { id } }) : null;
  if (!current) return fail("Услуга не найдена", 404);

  const service = await prisma.service.update({ where: { id: current.id }, data });
  await logActivity(
    current.price !== service.price
      ? `Цена «${service.title}»: ${current.price} → ${service.price} ₽`
      : `Изменена услуга «${service.title}»`,
  );
  return ok({ service });
}

export async function DELETE(_request: Request, { params }: Context) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  const current = id ? await prisma.service.findUnique({ where: { id } }) : null;
  if (!current) return fail("Услуга не найдена", 404);

  await prisma.service.delete({ where: { id: current.id } });
  await logActivity(`Удалена услуга «${current.title}»`);
  return ok();
}
