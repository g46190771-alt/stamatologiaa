import { prisma } from "@/lib/prisma";
import { fail, ok, parseBody } from "@/lib/api";
import { allow } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/validation";

// Публичный приём заявок с сайта
export async function POST(request: Request) {
  if (!allow(request, "lead", 5, 10 * 60_000)) return fail("Слишком много заявок, попробуйте позже", 429);
  const { data, error } = await parseBody(request, leadSchema);
  if (error) return error;
  if (data.website) return ok(); // бот: делаем вид, что всё принято

  const { name, phone, service, comment } = data;
  await prisma.lead.create({ data: { name, phone, service: service || null, comment: comment || null } });
  return ok();
}
