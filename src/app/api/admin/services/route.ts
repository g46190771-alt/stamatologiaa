import { prisma } from "@/lib/prisma";
import { denyUnlessAdmin, ok, parseBody } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { serviceSchema } from "@/lib/validation";

export async function GET() {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  return ok({ services: await prisma.service.findMany({ orderBy: [{ category: "asc" }, { id: "asc" }] }) });
}

export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const { data, error } = await parseBody(request, serviceSchema);
  if (error) return error;

  const service = await prisma.service.create({ data });
  await logActivity(`Добавлена услуга «${service.title}»`);
  return ok({ service });
}
