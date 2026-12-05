import { prisma } from "@/lib/prisma";
import { denyUnlessAdmin, fail, ok, parseBody, parseId } from "@/lib/api";
import { leadStatusSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  const { data, error } = await parseBody(request, leadStatusSchema);
  if (error) return error;
  if (!id) return fail("Заявка не найдена", 404);

  const { count } = await prisma.lead.updateMany({ where: { id }, data });
  return count ? ok() : fail("Заявка не найдена", 404);
}

export async function DELETE(_request: Request, { params }: Context) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail("Заявка не найдена", 404);

  const { count } = await prisma.lead.deleteMany({ where: { id } });
  return count ? ok() : fail("Заявка не найдена", 404);
}
